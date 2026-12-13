// Construye data/frequent-words-5000.txt y migrations/0009_ai_prefill.sql (A3-1).
// Uso: node scripts/build-word-list.mjs [ruta/a/en_50k.txt]
// Sin argumento descarga el archivo fijo por commit a una carpeta temporal (solo se lee como datos).
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const COMMIT = '525f9b560de45753a5ea01069454e72e9aa541c6';
const URL_SRC = `https://raw.githubusercontent.com/hermitdave/FrequencyWords/${COMMIT}/content/2018/en/en_50k.txt`;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGET = 5000;

let text;
if (process.argv[2]) text = readFileSync(process.argv[2], 'utf8');
else {
  const dir = mkdtempSync(join(tmpdir(), 'freqwords-'));
  const res = await fetch(URL_SRC);
  if (!res.ok) throw new Error(`descarga fallida: ${res.status}`);
  text = await res.text();
  writeFileSync(join(dir, 'en_50k.txt'), text);
}

// Fragmentos de contracciones que deja el corpus de subtitulos (don't -> "don", "t") y ruido.
const FRAGMENTS = new Set(['ll', 've', 're', 'em', 'ya', 'don', 'didn', 'doesn', 'isn', 'wasn', 'couldn', 'wouldn', 'shouldn', 'hasn', 'haven', 'aren', 'weren', 'ain', 'hadn', 'won', 'mustn', 'needn', 'ok', 'uh', 'um', 'hm', 'mm', 'hmm', 'huh', 'ah', 'eh', 'oh', 'ha', 'ooh', 'whoa', 'yeah', 'yep', 'nope', 'gonna', 'wanna', 'gotta', 'kinda', 'lemme', 'gimme', 'dunno']);
// Groserias e insultos: no entran en el material de estudio.
const PROFANE = new Set(['fuck', 'fucking', 'fucked', 'fucker', 'fucks', 'shit', 'shitty', 'bullshit', 'bitch', 'bitches', 'asshole', 'ass', 'asses', 'bastard', 'bastards', 'dick', 'dicks', 'cock', 'pussy', 'cunt', 'damn', 'damned', 'goddamn', 'goddamned', 'whore', 'slut', 'piss', 'pissed', 'crap', 'nigger', 'nigga', 'faggot', 'fag', 'retard', 'retarded', 'motherfucker', 'douche', 'tits', 'boobs', 'cum', 'jerk', 'screwed', 'dammit', 'hell']);

// Nombres propios: los de /usr/share/dict/propernames salvo que tambien existan en minuscula en web2 (will, mark, rose...).
const lines = (f) => (existsSync(f) ? readFileSync(f, 'utf8').split('\n').map((s) => s.trim()) : []);
const lower = new Set(lines('/usr/share/dict/web2').filter((w) => w && w === w.toLowerCase()));
const names = new Set(lines('/usr/share/dict/propernames').filter(Boolean).map((w) => w.toLowerCase()).filter((w) => !lower.has(w)));
// Y las que web2 solo trae con mayuscula (paises, dias, meses, apellidos), salvo plurales comunes.
const KEEP = new Set(['kids', 'acts']);
for (const w of lines('/usr/share/dict/web2')) {
  const l = w.toLowerCase();
  if (w && w !== l && !lower.has(l) && !KEEP.has(l)) names.add(l);
}

const words = [];
const seen = new Set();
for (const line of text.split('\n')) {
  const w = line.split(' ')[0];
  if (!/^[a-z]+$/.test(w)) continue;
  if (w.length < 2 && w !== 'a' && w !== 'i') continue;
  if (seen.has(w) || FRAGMENTS.has(w) || PROFANE.has(w) || names.has(w)) continue;
  seen.add(w);
  words.push(w);
  if (words.length === TARGET) break;
}
if (words.length !== TARGET) throw new Error(`solo ${words.length} palabras`);

writeFileSync(join(root, 'data/frequent-words-5000.txt'), `${words.join('\n')}\n`);

const sql = [
  '-- A3: palabras frecuentes por adelantado y su estado. Solo aditiva. Lista y licencia: data/frequent-words-5000.SOURCE.md',
  'CREATE TABLE ai_prefill_words (',
  '  rank INTEGER PRIMARY KEY,',
  '  word TEXT NOT NULL UNIQUE,',
  "  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'done', 'skipped', 'failed')),",
  '  attempts INTEGER NOT NULL DEFAULT 0,',
  '  updated_at TEXT',
  ');',
  'CREATE INDEX ai_prefill_status_idx ON ai_prefill_words (status, rank);',
];
for (let i = 0; i < words.length; i += 500) {
  const rows = words.slice(i, i + 500).map((w, j) => `(${i + j + 1},'${w}')`).join(',');
  sql.push(`INSERT INTO ai_prefill_words (rank, word) VALUES ${rows};`);
}
writeFileSync(join(root, 'migrations/0009_ai_prefill.sql'), `${sql.join('\n')}\n`);
console.log(`${words.length} palabras; ultima: ${words[words.length - 1]}`);
