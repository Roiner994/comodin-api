const CHUNK = 50;

export async function getMany(db, kind, keys) {
  const found = new Map();
  const unique = [...new Set(keys)];
  for (let i = 0; i < unique.length; i += CHUNK) {
    const part = unique.slice(i, i + CHUNK);
    const marks = part.map(() => '?').join(',');
    const { results } = await db.prepare(`SELECT cache_key, value FROM ai_cache WHERE kind = ? AND cache_key IN (${marks})`)
      .bind(kind, ...part).all();
    for (const row of results || []) {
      try { found.set(row.cache_key, JSON.parse(row.value)); } catch { /* fila danada: se ignora y se vuelve a pedir */ }
    }
  }
  return found;
}

// entries: [[key, value]]. INSERT OR IGNORE: lo primero guardado manda y no se reescribe.
// meta: { provider, model } de quien genero la entrada (para regenerar despues las de respaldos de menor calidad).
export async function putMany(db, kind, entries, source = 'user', meta = {}) {
  if (!entries.length) return;
  const provider = meta.provider ?? null, model = meta.model ?? null;
  const stmt = db.prepare('INSERT OR IGNORE INTO ai_cache (kind, cache_key, value, source, provider, model) VALUES (?, ?, ?, ?, ?, ?)');
  for (let i = 0; i < entries.length; i += 50) {
    await db.batch(entries.slice(i, i + 50).map(([key, value]) => stmt.bind(kind, key, JSON.stringify(value), source, provider, model)));
  }
}
