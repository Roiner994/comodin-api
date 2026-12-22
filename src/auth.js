import { betterAuth } from 'better-auth';
import { bearer } from 'better-auth/plugins';
import { expo } from '@better-auth/expo';
import { passwordHasher } from './password.js';
import { mcpAuthPlugins } from './mcp/auth-plugins.js';

// Se reutiliza por aislamiento mientras `env` sea el mismo objeto: evita rearmar Better Auth y sus plugins en cada pedido (límite de CPU de 10 ms).
let cache;
export function createAuth(env) {
  if (cache?.env === env) return cache.auth;
  const auth = buildAuth(env);
  cache = { env, auth };
  return auth;
}

function buildAuth(env) {
  return betterAuth({
    database: env.DB,
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    basePath: '/api/auth',
    emailAndPassword: { enabled: true, autoSignIn: true, ...(env.PASSWORD_HASH === 'scrypt' ? {} : { password: passwordHasher(env) }) },
    ...(env.GOOGLE_CLIENT_ID ? { socialProviders: { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } } } : {}),
    session: { expiresIn: 604800, updateAge: 86400 },
    databaseHooks: { user: { create: { after: async (user) => {
      await env.DB.prepare('INSERT OR IGNORE INTO profiles (id, current_streak, longest_streak, streak_shields_count, full_name, avatar_url) VALUES (?,0,0,0,?,?)').bind(user.id, user.name || null, user.image || null).run();
    } } },
      // Google con el mismo correo que una cuenta con contraseña: se une a esa cuenta (abajo, accountLinking).
      // Como la app no verifica correos, alguien pudo registrar ese correo antes con su propia contraseña:
      // al unir, Google prueba el correo, se borra la contraseña y se cierran las sesiones previas.
      account: { create: { after: async (account) => {
        if (account.providerId !== 'google') return;
        const credential = await env.DB.prepare("SELECT id FROM account WHERE userId = ? AND providerId = 'credential'").bind(account.userId).first();
        await env.DB.prepare('UPDATE user SET emailVerified = 1 WHERE id = ?').bind(account.userId).run();
        if (!credential) return;
        await env.DB.batch([
          env.DB.prepare("DELETE FROM account WHERE userId = ? AND providerId = 'credential'").bind(account.userId),
          env.DB.prepare('DELETE FROM session WHERE userId = ?').bind(account.userId),
        ]);
      } } },
    },
    account: { accountLinking: { enabled: true, trustedProviders: ['google'], requireLocalEmailVerified: false } },
    plugins: [bearer(), expo(), ...mcpAuthPlugins(env)],
    disabledPaths: ['/token'],
    advanced: { database: { generateId: () => crypto.randomUUID() } },
    // `comodin://` es el esquema de la app nativa: Google vuelve ahí tras el ingreso en el navegador.
    trustedOrigins: [...(env.APP_ORIGINS || '').split(',').map((origin) => origin.trim()).filter(Boolean), 'comodin://'],
  });
}
