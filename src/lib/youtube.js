// Subtitulos de YouTube leidos desde el Worker (el navegador no puede: CORS y token del reproductor).
// Se pide la lista de pistas al cliente Android de YouTube y se baja la pista en json3. Sin IA, sin guardar nada.
const PLAYER_URL = 'https://www.youtube.com/youtubei/v1/player?prettyPrint=false';
const CLIENT = { clientName: 'ANDROID', clientVersion: '20.10.38', androidSdkVersion: 34, hl: 'en' };
const UA = 'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip';

export const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;

const isAsr = (t) => t?.kind === 'asr';
const lang = (t) => String(t?.languageCode || '').toLowerCase();

/** Ingles: manual "en" > otra manual "en*" > automatica "en*". null si no hay. */
export function pickEnglish(tracks) {
  const en = (t) => lang(t) === 'en' || lang(t).startsWith('en-') || lang(t) === 'en-orig';
  const manual = tracks.filter((t) => !isAsr(t) && en(t));
  const asr = tracks.filter((t) => isAsr(t) && en(t));
  return manual.find((t) => lang(t) === 'en') || manual[0] || asr.find((t) => lang(t) === 'en') || asr[0] || null;
}

/** json3 -> [{ start, end, text }] en segundos; descarta eventos sin letras. */
export function parseJson3(json) {
  const events = Array.isArray(json?.events) ? json.events : [];
  const cues = [];
  for (const ev of events) {
    if (!Array.isArray(ev?.segs)) continue;
    const text = ev.segs.map((s) => s?.utf8 || '').join('').replace(/\s+/g, ' ').trim();
    if (!/\p{L}/u.test(text)) continue;
    const start = (Number(ev.tStartMs) || 0) / 1000;
    cues.push({ start, end: start + (Number(ev.dDurationMs) || 0) / 1000, text });
  }
  cues.sort((a, b) => a.start - b.start);
  return cues;
}

/** Devuelve { title, tracks: [{lang, kind}], track, cues } o { error }. error: unavailable | no_captions | no_english | fetch_failed. */
export async function fetchCaptions(videoId, fetchImpl = fetch) {
  let player;
  try {
    const r = await fetchImpl(PLAYER_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'user-agent': UA },
      body: JSON.stringify({ context: { client: CLIENT }, videoId }),
    });
    if (!r.ok) return { error: 'fetch_failed' };
    player = await r.json();
  } catch { return { error: 'fetch_failed' }; }
  if (player?.playabilityStatus?.status && player.playabilityStatus.status !== 'OK') return { error: 'unavailable' };
  const title = typeof player?.videoDetails?.title === 'string' ? player.videoDetails.title.slice(0, 200) : '';
  const tracks = player?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
  const list = tracks.map((t) => ({ lang: t.languageCode, kind: isAsr(t) ? 'asr' : 'manual' }));
  if (!tracks.length) return { error: 'no_captions', title };
  const pick = pickEnglish(tracks);
  if (!pick) return { error: 'no_english', title, tracks: list };
  try {
    const u = new URL(pick.baseUrl);
    if (!/(^|\.)youtube\.com$/.test(u.hostname)) return { error: 'fetch_failed' };
    u.searchParams.set('fmt', 'json3');
    const r = await fetchImpl(u.toString(), { headers: { 'user-agent': UA } });
    if (!r.ok) return { error: 'fetch_failed' };
    const text = await r.text();
    if (!text) return { error: 'fetch_failed' };
    const cues = parseJson3(JSON.parse(text));
    if (!cues.length) return { error: 'no_english', title, tracks: list };
    return { title, tracks: list, track: { lang: pick.languageCode, kind: isAsr(pick) ? 'asr' : 'manual' }, cues };
  } catch { return { error: 'fetch_failed' }; }
}
