// Genera migrations/0010_mcp_oauth.sql a partir de los plugins de Better Auth.
// Uso: node scripts/gen-mcp-oauth-sql.mjs > migrations/0010_mcp_oauth.sql
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { betterAuth } from 'better-auth';
import { bearer } from 'better-auth/plugins';
import { getMigrations } from 'better-auth/db/migration';
import { mcpAuthPlugins } from '../src/mcp/auth-plugins.js';

const db = new DatabaseSync(':memory:');
for (const f of ['0001_better_auth', '0002_app_schema', '0003_ai_usage_translate', '0004_cards_source_url']) {
  db.exec(readFileSync(new URL(`../migrations/${f}.sql`, import.meta.url), 'utf8'));
}
const options = {
  database: db, secret: 'x'.repeat(32), baseURL: 'http://localhost:3055', basePath: '/api/auth',
  emailAndPassword: { enabled: true },
  plugins: [bearer(), ...mcpAuthPlugins({ BETTER_AUTH_URL: 'http://localhost:3055' })],
};
const { compileMigrations } = await getMigrations(options);
console.log(await compileMigrations());
