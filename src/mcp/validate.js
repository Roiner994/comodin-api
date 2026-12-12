import { z } from 'zod';

// Reglas copiadas a propósito de src/routes/data.js (no se importa: otra línea edita src/routes/).
export const LIMITS = { cardsPerCall: 50, cardsPerDeck: 1000, decksPerUser: 500 };

const text = (max) => z.string().trim().min(1).max(max);
const examples = z.array(z.string().trim().min(1).max(300)).max(5);
const tags = z.array(z.string().trim().min(1).max(30)).max(10);
const page = (def, max) => ({
  limit: z.number().int().min(1).max(max).default(def),
  offset: z.number().int().min(0).default(0),
});

export const cardInput = z.object({
  front_word: text(100),
  definition: z.string().trim().max(500).default(''),
  spanish_meaning: z.string().trim().max(200).default(''),
  phonetic: z.string().trim().max(100).nullable().default(null),
  examples: examples.default([]),
  mnemonic: z.string().trim().max(300).nullable().default(null),
});

export const schemas = {
  list_decks: z.object(page(50, 100)),
  get_deck_cards: z.object({ deck_id: z.string().uuid(), ...page(100, 200) }),
  create_deck: z.object({ title: text(100), tags: tags.default([]), cards: z.array(cardInput).max(LIMITS.cardsPerCall).optional() }),
  add_cards: z.object({ deck_id: z.string().uuid(), cards: z.array(cardInput).min(1).max(LIMITS.cardsPerCall) }),
  update_card_study_aids: z.object({
    card_id: z.string().uuid(),
    examples: examples.optional(),
    mnemonic: z.string().trim().max(300).nullable().optional(),
  }).refine((v) => v.examples !== undefined || v.mnemonic !== undefined, { message: 'send examples, mnemonic or both' }),
  get_struggling_words: z.object({ limit: z.number().int().min(1).max(50).default(20), deck_id: z.string().uuid().optional() }),
  get_progress: z.object({}),
};
