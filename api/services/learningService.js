const llmService = require('./llmService');

class LlmFailedError extends Error {
  constructor(msg) { super(msg || 'llm_failed'); this.code = 'llm_failed'; }
}
class NoTextError extends Error {
  constructor() { super('no_text'); this.code = 'no_text'; }
}

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const cleanPhonetic = (v) => str(v, 80).replace(/[\/\[\]]/g, '').trim();
const wordCount = (t) => (String(t).trim().match(/\S+/g) || []).length;

// Un intento + un reintento; si ambos fallan (llamada o salida inválida) → llm_failed.
async function withRetry(fn) {
  let lastErr;
  for (let i = 0; i < 2; i++) {
    try {
      const out = await fn();
      if (out) return out;
      lastErr = new Error('invalid llm output');
    } catch (e) {
      if (e instanceof NoTextError) throw e;
      // Clave propia invalida o sin cuota: reintentar no sirve (A5-4).
      if (e && e.code === 'user_key_failed' && e.reason !== 'other') throw e;
      lastErr = e;
    }
  }
  if (lastErr && lastErr.code === 'user_key_failed') throw lastErr;
  console.error('LLM failed after retry:', lastErr && lastErr.message);
  throw new LlmFailedError(lastErr && lastErr.message);
}

// ── define ───────────────────────────────────────────────────────────
function sanitizeDefinition(raw, input) {
  if (!raw || typeof raw !== 'object') return null;
  const word = str(raw.word, 60) || input.word;
  const spanish_meaning = str(raw.spanish_meaning, 200);
  const definition = str(raw.definition, 300);
  if (!word || !spanish_meaning || !definition) return null;
  const examples = [];
  if (input.sentence) examples.push(input.sentence);
  if (Array.isArray(raw.examples)) {
    for (const e of raw.examples) {
      const s = str(e, 250);
      if (s && !examples.some((x) => norm(x) === norm(s))) examples.push(s);
    }
  }
  if (!examples.length) return null;
  return {
    word,
    spanish_meaning,
    definition,
    phonetic: cleanPhonetic(raw.phonetic),
    part_of_speech: str(raw.part_of_speech, 30).toLowerCase(),
    examples: examples.slice(0, 3),
  };
}

async function define({ word, sentence }, llm = llmService) {
  const input = { word: str(word, 60), sentence: str(sentence, 400) };
  const system = `Eres un diccionario inglés-español para hispanohablantes que aprenden inglés. Responde SOLO un JSON válido con esta forma exacta:
{"word": string, "spanish_meaning": string, "definition": string, "phonetic": string, "part_of_speech": string, "examples": string[]}
Reglas:
- "word": la forma base (lema) de la palabra SEGÚN SU FUNCIÓN en la frase: verbo conjugado -> infinitivo ("booked" -> "book", "is running" -> "run"); sustantivo plural -> singular. Si en la frase funciona como adjetivo o sustantivo, se queda como está ("an overwhelming crowd" -> "overwhelming", "a tall building" -> "building"). Si es una expresión o frase de varias palabras, devuélvela tal cual. "word", "spanish_meaning" y "part_of_speech" deben corresponder a la misma función.
- Si el texto dado tiene VARIAS palabras, todo el JSON describe ese texto completo, nunca una sola de sus palabras: "word" es el texto tal cual, "spanish_meaning" traduce el texto entero (puede usar hasta 8 palabras), "phonetic" es la pronunciación del texto entero y "part_of_speech" es "phrase". Ej.: "mark dangerous coastlines" -> "señalar costas peligrosas".
- "spanish_meaning": el significado en español (1 a 4 palabras) que corresponde al USO en la frase dada, no el más común. Ej.: "book" en "I need to book a table" = "reservar".
- "definition": definición simple en inglés (una frase, nivel A2-B1) para ese mismo uso.
- "phonetic": pronunciación IPA SIN barras ni corchetes.
- "part_of_speech": noun, verb, adjective, adverb, phrase, etc.
- "examples": 1 o 2 frases de ejemplo cortas en inglés con ese uso.`;
  const user = input.sentence
    ? `Palabra o frase: "${input.word}"\nFrase donde aparece: "${input.sentence}"`
    : `Palabra o frase: "${input.word}"`;
  return withRetry(async () => {
    const raw = await llm.generateCompletion([{ role: 'system', content: system }, { role: 'user', content: user }]);
    return sanitizeDefinition(raw, input);
  });
}

// Define varias palabras sueltas (sin frase) en un solo pedido; lo usa la precarga (A3).
// Devuelve { done: [{ word, value }], skipped: [word], failed: [word] }. Una respuesta que no se puede leer lanza error;
// cada item invalido va a `failed` y nunca se devuelve como hecho.
async function defineBatch(words, llm = llmService, { reasoningEffort } = {}) {
  const system = `Eres un diccionario inglés-español para hispanohablantes que aprenden inglés. Recibes un LOTE DE PALABRAS inglesas sueltas (sin frase). Responde SOLO un JSON válido: {"items": [...]} con exactamente un item por palabra recibida, en el mismo orden. Cada item:
{"input": string, "skip": boolean, "word": string, "spanish_meaning": string, "definition": string, "phonetic": string, "part_of_speech": string, "examples": string[]}
Reglas:
- "input": la palabra recibida, idéntica.
- "skip": true si la palabra es un nombre propio, una no-palabra, un fragmento o un insulto/grosería; en ese caso deja los demás campos vacíos.
- "word": la misma palabra (en minúscula); "spanish_meaning": el significado más común en español (1 a 4 palabras); "definition": definición simple en inglés (una frase, nivel A2-B1); "phonetic": pronunciación IPA SIN barras ni corchetes; "part_of_speech": noun, verb, adjective, adverb, etc.; "examples": 1 o 2 frases cortas en inglés.`;
  const user = JSON.stringify({ words });
  const raw = await llm.generateCompletion([{ role: 'system', content: system }, { role: 'user', content: user }], { jsonMode: true, timeout: 30000, reasoningEffort });
  const items = raw && Array.isArray(raw.items) ? raw.items : null;
  if (!items) throw new Error('invalid batch output');
  const byWord = new Map();
  for (const item of items) {
    const input = item && typeof item.input === 'string' ? norm(item.input) : '';
    if (input && !byWord.has(input)) byWord.set(input, item);
  }
  const out = { done: [], skipped: [], failed: [] };
  for (const w of words) {
    const item = byWord.get(norm(w));
    if (!item) out.failed.push(w);
    else if (item.skip === true) out.skipped.push(w);
    else {
      const value = sanitizeDefinition(item, { word: w, sentence: '' });
      if (value) out.done.push({ word: w, value }); else out.failed.push(w);
    }
  }
  return out;
}

// ── translate ────────────────────────────────────────────────────────
async function translateLines(lines, llm = llmService) {
  const system = `Traduce cada línea del inglés al español neutro. Responde SOLO un JSON válido: {"es": string[]} con exactamente el mismo número de elementos que líneas recibidas y en el mismo orden. No fusiones ni dividas líneas.`;
  const user = JSON.stringify({ lines });
  return withRetry(async () => {
    const raw = await llm.generateCompletion([{ role: 'system', content: system }, { role: 'user', content: user }]);
    const es = raw && raw.es;
    if (!Array.isArray(es) || es.length !== lines.length || !es.every((x) => typeof x === 'string')) return null;
    return { es: es.map((x) => x.trim().slice(0, 600)) };
  });
}

// ── capture/photo ────────────────────────────────────────────────────
function findSentence(text, word) {
  const sentences = text.split(/(?<=[.!?])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
  const w = norm(word);
  return sentences.find((s) => norm(s).includes(w)) || null;
}

function sanitizeCandidates(raw, text, knownWords) {
  const list = Array.isArray(raw && raw.candidates) ? raw.candidates : [];
  const known = new Set((knownWords || []).map(norm));
  const seen = new Set();
  const out = [];
  const normText = norm(text);
  for (const c of list) {
    if (!c || typeof c !== 'object') continue;
    const word = str(c.word, 60);
    const spanish_meaning = str(c.spanish_meaning, 200);
    if (!word || !spanish_meaning) continue;
    const key = norm(word);
    if (known.has(key) || seen.has(key)) continue;
    let sentence = str(c.sentence, 400);
    if (!sentence || !normText.includes(norm(sentence))) sentence = findSentence(text, word) || '';
    if (!sentence) continue;
    seen.add(key);
    out.push({ word, spanish_meaning, sentence: sentence.slice(0, 400) });
    if (out.length >= 12) break;
  }
  return out;
}

// Modo "subtitle" (Ver tu serie): solo el bloque de subtitulo, sin lo demas de la pantalla.
const SUBTITLE_PROMPT = `Esta imagen es una foto de una pantalla (TV, computadora o cine) que muestra una escena con subtítulos. Transcribe SOLO el bloque de subtítulo: la línea o las dos líneas de diálogo en inglés, normalmente abajo y centradas. Deja fuera menús, barras de reproducción, logos, marcas de agua, títulos de canal, reloj y cualquier otro texto de la pantalla. Une las líneas del subtítulo en una sola con un espacio. No traduzcas ni agregues nada. Si no puedes distinguir un subtítulo, devuelve todo el texto en inglés legible. Si no hay texto legible en inglés, devuelve una cadena vacía. Responde SOLO un JSON válido: {"text": string}`;

async function capturePhoto({ buffer, mimeType, knownWords = [], mode = 'photo' }, llm = llmService) {
  const subtitle = mode === 'subtitle';
  // Paso 1: visión transcribe el texto en inglés.
  const text = await withRetry(async () => {
    const raw = await llm.generateVision({
      prompt: subtitle ? SUBTITLE_PROMPT : `Transcribe exactamente el texto en inglés que se lee en esta imagen. Une en una sola línea las líneas de un mismo párrafo y separa los párrafos con una línea en blanco. No traduzcas ni agregues nada. Si no hay texto legible en inglés, devuelve una cadena vacía. Responde SOLO un JSON válido: {"text": string}`,
      imageBuffer: buffer,
      mimeType,
      jsonMode: true,
    });
    if (!raw || typeof raw.text !== 'string') return null;
    // Un salto de línea suelto es solo el corte del renglón en la foto: se une; una línea en blanco separa párrafos.
    const t = raw.text.replace(/\r/g, '').replace(/[ \t]*\n[ \t]*\n\s*/g, '\u0000').replace(/\s*\n\s*/g, ' ').replace(/\u0000/g, '\n\n').trim().slice(0, subtitle ? 600 : 6000);
    return t === '' ? { empty: true } : { text: t };
  });
  if (text.empty || wordCount(text.text) < 2) throw new NoTextError();
  if (subtitle) return { text: text.text, mode: 'subtitle', candidates: [] };

  // Paso 2: elegir candidatos con un LLM de texto.
  const known = (knownWords || []).slice(0, 300);
  const system = `Eres un profesor de inglés para hispanohablantes de nivel intermedio (B1). Del texto dado elige hasta 12 palabras útiles para aprender. Casi todas deben ser UNA sola palabra (sustantivo, verbo, adjetivo o adverbio poco común). Solo usa más de una palabra para un phrasal verb, un modismo o un sustantivo compuesto fijo (p. ej. "give up", "boarding pass"); nunca combinaciones libres como adjetivo + sustantivo ("narrow staircase") ni verbo + objeto ("polish the lens"). No elijas palabras muy básicas (the, and, is, every, evening), ni nombres propios, ni números. Responde SOLO un JSON válido:
{"candidates": [{"word": string, "spanish_meaning": string, "sentence": string}]}
- "word": forma base en minúsculas (verbo en infinitivo sin "to", sustantivo en singular): "climbed" → "climb".
- "spanish_meaning": significado en español (1 a 4 palabras) según el contexto del texto.
- "sentence": la frase EXACTA copiada del texto donde aparece.
No repitas palabras.`;
  const user = `Texto:\n"""\n${text.text}\n"""${known.length ? `\n\nYa conocidas (no las incluyas): ${known.join(', ')}` : ''}`;
  const candidates = await withRetry(async () => {
    const raw = await llm.generateCompletion([{ role: 'system', content: system }, { role: 'user', content: user }], { jsonMode: true, timeout: 25000 });
    if (!raw || !Array.isArray(raw.candidates)) return null;
    // Lista vacía es una respuesta válida (todo el texto ya es conocido): la app lo explica.
    return { list: sanitizeCandidates(raw, text.text, knownWords) };
  });
  return { text: text.text, candidates: candidates.list };
}

// ── reading/generate ─────────────────────────────────────────────────
function wordUsed(text, w) {
  const t = norm(w);
  if (!t) return false;
  const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Admite flexiones (play -> played, plays): coincide el comienzo de la palabra.
  return new RegExp(`(^|[^a-z0-9'])${esc}`, 'i').test(text.toLowerCase());
}

function sanitizeReading(raw, words) {
  if (!raw || typeof raw !== 'object') return null;
  const title = str(raw.title, 120);
  const text = typeof raw.text === 'string' ? raw.text.trim() : '';
  const n = wordCount(text);
  if (!title || n < 120 || n > 220) return null;
  if (!Array.isArray(raw.questions) || raw.questions.length < 3) return null;
  const questions = [];
  for (const q of raw.questions.slice(0, 3)) {
    if (!q || typeof q !== 'object') return null;
    const question = str(q.question, 250);
    const options = Array.isArray(q.options) ? q.options.map((o) => str(o, 200)) : [];
    const idx = q.answer_index;
    if (!question || options.length !== 3 || options.some((o) => !o)) return null;
    if (!Number.isInteger(idx) || idx < 0 || idx > 2) return null;
    questions.push({ question, options, answer_index: idx });
  }
  const used_words = words.filter((w) => wordUsed(text, w));
  if (!used_words.length) return null;
  return { title, text, used_words, questions };
}

async function generateReading({ words, level, topic }, llm = llmService) {
  const system = `Eres un autor de lecturas graduadas de inglés para hispanohablantes. Escribe un texto natural y coherente, nivel CEFR ${level}, de entre 140 y 190 palabras, en 2 o 3 párrafos separados por una línea en blanco, que use TODAS las palabras dadas si es posible (puedes conjugarlas). Agrega un título corto y 3 preguntas de comprensión en inglés, cada una con exactamente 3 opciones y el índice (0, 1 o 2) de la correcta. Responde SOLO un JSON válido:
{"title": string, "text": string, "used_words": string[], "questions": [{"question": string, "options": [string, string, string], "answer_index": number}]}`;
  const user = `Nivel: ${level}\nPalabras: ${words.join(', ')}${topic ? `\nTema: ${topic}` : ''}`;
  return withRetry(async () => {
    const raw = await llm.generateCompletion([{ role: 'system', content: system }, { role: 'user', content: user }], { jsonMode: true, timeout: 30000 });
    return sanitizeReading(raw, words);
  });
}

module.exports = { define, defineBatch, translateLines, capturePhoto, generateReading, LlmFailedError, NoTextError, sanitizeDefinition, sanitizeCandidates, sanitizeReading };
