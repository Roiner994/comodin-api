# Lista de 5.000 palabras frecuentes del inglés

- Fuente: FrequencyWords de hermitdave, archivo `content/2018/en/en_50k.txt` (frecuencias de subtítulos de OpenSubtitles 2018).
  https://github.com/hermitdave/FrequencyWords/blob/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/en/en_50k.txt
- Commit fijo: `525f9b560de45753a5ea01069454e72e9aa541c6`
- Licencia del contenido: Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0), https://creativecommons.org/licenses/by-sa/4.0/ (el código del repositorio original es MIT).
- Atribución: «FrequencyWords» de Hermit Dave (https://github.com/hermitdave/FrequencyWords), con datos de OpenSubtitles (https://www.opensubtitles.org/). Se filtró y se tomaron las primeras 5.000; esta lista derivada conserva la licencia CC BY-SA 4.0. Las definiciones generadas por la IA no son parte de la lista.
- Filtro (`scripts/build-word-list.mjs`): solo la primera columna, `^[a-z]+$` (sin números, apóstrofos ni mayúsculas), largo 2 o más salvo `a` e `i`, sin repetidas, sin fragmentos de contracciones (`don`, `ll`...), sin groserías, y sin nombres propios evidentes (los de `/usr/share/dict/propernames` y las palabras que `/usr/share/dict/web2` solo trae con mayúscula). Quedan algunos nombres que el filtro no detecta: la tarea de precarga los marca `skipped` cuando el modelo los reconoce.
- Una palabra por línea, en orden de frecuencia: `data/frequent-words-5000.txt`. La migración `migrations/0009_ai_prefill.sql` se genera con el mismo script.

## Cuenta de pedidos y tokens por día (solo gratis, tope = 1/4 de la cuota gratis)

La tarea corre cada 15 minutos (`*/15 * * * *`, 96 corridas/día, 1 de los 5 crons del plan gratis) y hace como máximo UN pedido de 10 palabras por corrida. Antes de cada pedido se lee de `ai_provider_daily` (`kind='prefill'`, día UTC) lo realmente gastado y solo se usa un proveedor al que le sobre el doble del costo estimado de un lote. Orden: Groq, Workers AI, OpenRouter gratis. Nunca Gemini ni Together.

| Proveedor | Cuota gratis/día | Tope de la precarga (1/4) | Costo de un lote de 10 | Lotes/día máx. | Variable |
|---|---|---|---|---|---|
| Groq gpt-oss-120b | 1.000 pedidos, 200.000 tokens | 250 pedidos, 50.000 tokens | medido: ~1.000 tokens (390 entrada + 630 salida); estimado de reserva 1.850 | ~25 a 45 | `PREFILL_GROQ_TOKENS`, `PREFILL_GROQ_REQUESTS` |
| Workers AI llama-3.3-70b | 10.000 neuronas | 2.500 neuronas | ~237 neuronas | ~10 | `PREFILL_WAI_NEURONS` |
| OpenRouter gemma `:free` | 50 pedidos (1.000 con USD 10 cargados) | 12 pedidos | 1 pedido | 12 | `PREFILL_OPENROUTER_REQUESTS` |

Total: unas 400 a 500 palabras/día, así que las 5.000 quedan en unos 10 a 12 días. Si Groq gratis tiene menos cuota de la indicada (ver console.groq.com/settings/limits), bajar `PREFILL_GROQ_TOKENS`. Interruptor: `PRESEED_ENABLED=0` (variable del Worker) apaga la tarea sin publicar código. Avance: `GET /api/ai/prefill` o `node scripts/ai-report.mjs`.
