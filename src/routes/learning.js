import { Hono } from 'hono';
import { requireUser } from '../middleware/requireUser.js';
import { parseUpload } from '../lib/upload.js';
import { sendAiError } from '../services/ai/gateway.js';
import { aiDefine, aiTranslate, aiCapture, aiReading, aiPronounce } from '../services/ai/tasks.js';
import { fetchCaptions, VIDEO_ID_RE } from '../lib/youtube.js';

const routes = new Hono();
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

function looksLikeImage(buf, mime) {
  if (!buf || buf.length < 12) return false;
  if (mime === 'image/jpeg') return buf[0] === 0xff && buf[1] === 0xd8;
  if (mime === 'image/png') return buf.slice(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  if (mime === 'image/webp') return buf.slice(0, 4).toString() === 'RIFF' && buf.slice(8, 12).toString() === 'WEBP';
  return buf.slice(4, 8).toString() === 'ftyp';
}

const strList = (v, maxLen, maxItems) =>
  Array.isArray(v) ? v.filter((x) => typeof x === 'string').map((x) => x.trim()).filter((x) => x && x.length <= maxLen).slice(0, maxItems) : [];

routes.post('/define', requireUser, async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: 'bad_request' }, 400); }
  const word = typeof body?.word === 'string' ? body.word.trim() : '';
  const sentence = typeof body?.sentence === 'string' ? body.sentence.trim() : '';
  if (!word || word.length > 60 || sentence.length > 400) return c.json({ error: 'bad_request' }, 400);
  try {
    return c.json(await aiDefine(c, { word, sentence }));
  } catch (e) { return sendAiError(c, e, '/api/define'); }
});

routes.post('/translate', requireUser, async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: 'bad_request' }, 400); }
  const lines = body?.lines;
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > 20
    || !lines.every((l) => typeof l === 'string' && l.trim() && l.length <= 300)) return c.json({ error: 'bad_request' }, 400);
  try {
    return c.json(await aiTranslate(c, lines.map((l) => l.trim())));
  } catch (e) { return sendAiError(c, e, '/api/translate'); }
});

// Modo preciso del acompanante: Whisper sobre un tramo corto (<= 15 s). Cuenta en el tope de pronunciacion; el audio no se guarda.
routes.post('/transcribe', requireUser, async (c) => {
  const upload = await parseUpload(c, 'audio');
  if (upload.error) return c.json({ error: upload.error }, upload.status);
  try {
    const { text, duration, doubtful, doubt_reason } = await aiPronounce(c, { buffer: upload.buffer, mime: upload.file.type });
    if (duration > 15.5) return c.json({ error: 'too_long' }, 400);
    if (!text) return c.json({ error: 'no_speech' }, 422);
    return c.json({ text, duration, doubtful, doubt_reason });
  } catch (e) { return sendAiError(c, e, '/api/transcribe'); }
});

// Subtitulos en ingles de un video de YouTube (sin IA). El espanol lo pide la app a /api/translate.
routes.get('/youtube/captions', requireUser, async (c) => {
  const v = c.req.query('v') || '';
  if (!VIDEO_ID_RE.test(v)) return c.json({ error: 'bad_request' }, 400);
  const out = await fetchCaptions(v);
  if (out.error === 'fetch_failed') return c.json(out, 502);
  if (out.error === 'unavailable') return c.json(out, 404);
  if (out.error) return c.json(out, 422);
  return c.json(out);
});

routes.post('/capture/photo', requireUser, async (c) => {
  const upload = await parseUpload(c, 'image');
  if (upload.error) return c.json({ error: upload.error }, upload.status);
  const { file, buffer, body } = upload;
  if (!IMAGE_TYPES.includes(file.type) || !looksLikeImage(buffer, file.type)) return c.json({ error: 'bad_upload' }, 400);
  const mode = body.mode === undefined || body.mode === '' ? 'photo' : body.mode;
  if (mode !== 'photo' && mode !== 'subtitle') return c.json({ error: 'bad_upload' }, 400);
  let knownWords = [];
  if (mode === 'photo' && body.known_words) {
    try { knownWords = strList(JSON.parse(body.known_words), 60, 500); } catch { return c.json({ error: 'bad_upload' }, 400); }
  }
  try {
    return c.json(await aiCapture(c, { buffer, mimeType: file.type, knownWords, mode }));
  } catch (e) { return sendAiError(c, e, '/api/capture/photo'); }
});

routes.post('/reading/generate', requireUser, async (c) => {
  let body;
  try { body = await c.req.json(); } catch { return c.json({ error: 'bad_request' }, 400); }
  const words = strList(body?.words, 60, 12);
  const level = body?.level;
  const topic = typeof body?.topic === 'string' ? body.topic.trim() : '';
  if (!Array.isArray(body?.words) || words.length < 1 || words.length > 12 || words.length !== body.words.length
    || !['A2', 'B1', 'B2'].includes(level) || topic.length > 80) return c.json({ error: 'bad_request' }, 400);
  try {
    return c.json(await aiReading(c, { words, level, topic }));
  } catch (e) { return sendAiError(c, e, '/api/reading/generate'); }
});

export default routes;
