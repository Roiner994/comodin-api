import llmService from '../../../api/services/llmService.js';

export const { UserKeyError, classifyKeyError } = llmService;

// Cabeceras mal formadas (una sola, proveedor desconocido, clave rara): 400 bad_request.
export class BadUserKeyHeaders extends Error {
  constructor() { super('bad_request'); }
}

// null si no viene ninguna cabecera; { provider, key } si vienen las dos y son validas.
export function readUserKey(c) {
  const provider = c.req.header('X-AI-Provider');
  const key = c.req.header('X-AI-Key');
  if (provider == null && key == null) return null;
  if (!provider || !key) throw new BadUserKeyHeaders();
  const p = provider.trim().toLowerCase();
  const k = key.trim();
  if (!['groq', 'gemini'].includes(p) || k.length < 10 || k.length > 200 || /\s/.test(k)) throw new BadUserKeyHeaders();
  return { provider: p, key: k };
}

// Quita la clave de cualquier texto que vaya a un registro.
export function redact(text, key) {
  const s = String(text ?? '');
  return key ? s.split(key).join('[redacted]') : s;
}
