import { jwt } from 'better-auth/plugins';
import { mcp } from '@better-auth/mcp';

export const mcpResource = (env) => `${env.BETTER_AUTH_URL.replace(/\/$/, '')}/mcp`;

export const mcpAuthPlugins = (env) => [
  jwt({ disableSettingJwtHeader: true }),
  mcp({
    resource: mcpResource(env),
    loginPage: '/conectar/ingresar',
    consentPage: '/conectar/permitir',
    scopes: ['openid', 'profile', 'email', 'offline_access', 'flashcardia'],
    refreshTokenReuseInterval: 0, // un refresh token rotado no se puede reusar (invalid_grant)
    allowDynamicClientRegistration: true,
    allowUnauthenticatedClientRegistration: true,
  }),
];
