// Llaves del guardado compartido (ai_cache). La frase de contexto forma parte de la llave de definir (A1-4).
const EDGE = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

export const norm = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim().replace(EDGE, '');

export function defineKey(word, sentence = '') {
  const w = norm(word);
  const s = norm(sentence);
  return s ? `${w}\u001f${s}` : w;
}

// Respeta mayusculas: el texto traducido las copia.
export const lineKey = (line) => String(line ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
