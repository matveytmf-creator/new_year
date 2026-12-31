// Игровые режимы: поверх настроек из админки накладываются значения режима.
// ranked: false — результат не идёт в общую таблицу. Новый режим — новая строка.
export const MODES = [
  { id: 'classic', title: 'Обычный', ranked: true, apply: () => ({}) },
  { id: 'training', title: 'Тренировка: без соседки, времени больше', ranked: false, apply: (v) => ({ neighborEnabled: false, roundSeconds: Math.min(1800, v.roundSeconds * 1.5), fallChance: 0, toeChance: 0 }) },
];
export const modeById = (id) => MODES.find((m) => m.id === id) ?? MODES[0];
