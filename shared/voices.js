// Все реплики игры одним словарём: id → варианты текста.
// Файлы: public/assets/voices/<id>_<номер>.mp3 — генерируются tools/gen_voices.py, любой можно заменить.
import { ALISA, NEIGHBOR } from './alisa.js';
import { GUESTS, MATVEY } from './matvey.js';

/** Полные описания (с интонацией, приоритетом и паузами). */
export const LINES = { ...ALISA, ...NEIGHBOR, ...MATVEY, ...GUESTS };
export const VOICES = Object.fromEntries(Object.entries(LINES).map(([id, l]) => [id, l.texts]));

// n_0…n_12 — числительные Алисы, остальные n_* — соседка.
export const speakerOf = (id) => (id.startsWith('m_') ? 'matvey' : id.startsWith('g_') ? 'guest' : id.startsWith('n_') && !/^n_\d+$/.test(id) ? 'neighbor' : 'alisa');
export const SPEAKER_NAMES = { matvey: 'Матвей', guest: 'Гость', neighbor: 'Соседка', alisa: 'Алиса' };
