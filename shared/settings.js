import { checkCustomRule } from './custom.js';

// Все настраиваемые параметры. Админ-панель строится по этой схеме автоматически,
// сервер по ней же проверяет значения.
// apply: instant — сразу, round — со следующего раунда, reload — после перезагрузки страницы.

const num = (key, label, def, min, max, step = 1, apply = 'instant') => ({ key, label, def, min, max, step, apply, type: 'number' });
const bool = (key, label, def, apply = 'instant') => ({ key, label, def, apply, type: 'boolean' });
const pick = (key, label, def, options, apply = 'instant') => ({ key, label, def, options, apply, type: 'select' });

export const SETTING_GROUPS = [
  { title: 'Время суток и атмосфера', items: [
    pick('timeOfDay', 'Время суток', 'evening', [['day', 'День'], ['evening', 'Вечер'], ['night', 'Ночь']]),
    bool('nightBlackout', 'Ночью выбивает пробки (нужен фонарик)', true, 'round'),
    num('decorDensity', 'Количество мелкого декора, %', 100, 0, 100, 10, 'reload'),
    bool('shadowsAllowed', 'Разрешить тени', true, 'reload'),
  ] },
  { title: 'Раунд', items: [
    num('roundSeconds', 'Длительность раунда, сек', 600, 60, 1800, 30, 'round'),
    num('mainTaskCount', 'Основных заданий в раунде', 9, 3, 12, 1, 'round'),
    num('extraTaskCount', 'Дополнительных заданий в раунде', 4, 0, 8, 1, 'round'),
    num('taskDifficulty', 'Сложность мини-игр (множитель)', 1, 0.5, 2, 0.1, 'round'),
  ] },
  { title: 'Персонаж', items: [
    num('walkSpeed', 'Скорость ходьбы, м/с', 1.7, 0.5, 4, 0.1),
    num('runSpeed', 'Скорость бега, м/с', 2.9, 1, 6, 0.1),
    num('sprintSpeed', 'Скорость спринта, м/с', 4.2, 2, 8, 0.1),
    num('rocketMultiplier', 'Множитель ракетной тяги', 5, 1, 6, 0.5),
    num('rocketSeconds', 'Длительность ракетной тяги, сек', 10, 8, 12),
    num('staminaMax', 'Выносливость, сек спринта', 7, 2, 30),
    num('staminaRecover', 'Восстановление выносливости в секунду', 0.9, 0.2, 5, 0.1),
    num('fallChance', 'Вероятность падения (на опасное движение)', 0.22, 0, 1, 0.01),
    num('toeChance', 'Вероятность удара мизинцем (на удар о мебель)', 0.12, 0, 1, 0.01),
    num('stunSeconds', 'Восстановление после падения, сек', 2, 0.5, 6, 0.5),
  ] },
  { title: 'Кот', items: [
    num('catMeowEvery', 'Кот требует внимания каждые, сек', 110, 20, 400, 5),
    num('catSpeed', 'Скорость кота, м/с', 1.3, 0.3, 4, 0.1),
    num('catIrritation', 'Раздражительность (множитель)', 1, 0, 3, 0.1),
    num('catStrokes', 'Сколько раз гладить', 10, 3, 20),
    num('catStrokeWindow', 'За сколько секунд', 20, 8, 60),
    num('catCalmSeconds', 'Сколько кот потом спокоен, сек', 70, 10, 300, 10),
  ] },
  { title: 'Шум и соседка', items: [
    bool('neighborEnabled', 'Соседка включена', true),
    num('stepVolume', 'Громкость шагов', 1, 0, 2, 0.1),
    num('noiseGain', 'Скорость накопления шума (множитель)', 1, 0, 3, 0.1),
    num('noiseDecay', 'Затухание шума в секунду', 5, 1, 30),
    num('noiseWarn', 'Порог предупреждения', 45, 10, 90, 5),
    num('noiseArrive', 'Порог прихода соседки', 90, 30, 100, 5),
    num('neighborPatience', 'Терпение соседки, сек', 9, 2, 30),
  ] },
  { title: 'Случайные события', items: [
    bool('randomEvents', 'Случайные происшествия включены', true),
    num('eventEvery', 'Средний интервал происшествий, сек', 28, 5, 120),
    num('eventDurationScale', 'Длительность эффектов (множитель)', 1, 0.3, 3, 0.1),
  ] },
  { title: 'Звук и музыка', items: [
    num('sfxVolume', 'Громкость эффектов', 0.8, 0, 1, 0.05),
    num('musicVolume', 'Громкость музыки', 0.5, 0, 1, 0.05),
    num('voiceVolume', 'Громкость голоса Алисы и соседки', 0.9, 0, 1, 0.05),
    pick('defaultTrack', 'Первый трек', 'track_01', [['track_01', 'track_01 «Злая»'], ['track_02', 'track_02'], ['track_03', 'track_03']], 'round'),
    num('alisaMishear', 'Как часто Алиса понимает неправильно', 0.12, 0, 1, 0.01),
    num('alisaChatter', 'Как часто Алиса заговаривает сама (множитель, 0 — молчит)', 1, 0, 3, 0.1),
    bool('matveyVoice', 'Реплики Матвея включены', true),
    num('matveyChatter', 'Разговорчивость Матвея (множитель)', 1, 0, 2, 0.1),
  ] },
  { title: 'Мемы', items: [
    bool('memesEnabled', 'Мемные вставки включены', true),
    num('memeChance', 'Вероятность вставки при происшествии', 0.8, 0, 1, 0.05),
    num('memeSeconds', 'Длительность вставки, сек', 2.2, 0.8, 6, 0.2),
    num('memeVolume', 'Громкость мемных звуков', 0.8, 0, 1, 0.05),
  ] },
  { title: 'Сцены и жизнь квартиры', items: [
    bool('cutscenesEnabled', 'Кат-сцены включены (финал играет всегда)', true),
    bool('animationsEnabled', 'Анимации Матвея и предметов', true),
    bool('mouseEnabled', 'Мышь живёт в квартире', true),
    bool('scenariosEnabled', 'Скрытые сценарии', true),
    num('incidentIntensity', 'Интенсивность происшествий (0 — только по действиям)', 1, 0, 2, 0.1),
    bool('outsideEnabled', 'Жизнь за окнами', true),
    bool('odditiesEnabled', 'Коллекционные странности по углам', true, 'round'),
  ] },
];

export const SETTINGS = SETTING_GROUPS.flatMap((g) => g.items);

export const defaultConfig = () => ({
  values: Object.fromEntries(SETTINGS.map((s) => [s.key, s.def])),
  events: {}, // id -> { enabled, weight, cooldown, duration }
  tasks: {}, // id -> { enabled, points }
  memes: {}, // id -> { enabled, seconds }
  custom: [], // свои события, см. custom.js
});

/** Оставляет только известные и допустимые значения. Возвращает список отклонённых. */
export function sanitizeConfig(input) {
  const out = defaultConfig();
  const errors = [];
  for (const s of SETTINGS) {
    const v = input?.values?.[s.key];
    if (v === undefined) continue;
    const ok = s.type === 'number' ? Number.isFinite(v) && v >= s.min && v <= s.max
      : s.type === 'boolean' ? typeof v === 'boolean'
      : s.options.some(([o]) => o === v);
    if (ok) out.values[s.key] = v;
    else errors.push(`${s.label}: недопустимое значение ${JSON.stringify(v)}`);
  }
  const num01 = (v, min, max) => Number.isFinite(v) && v >= min && v <= max;
  const limits = { weight: [0, 10], cooldown: [0, 3600], duration: [0, 600], points: [0, 1000], difficulty: [0.5, 2], seconds: [0.8, 6], chance: [0, 1], volume: [0, 1] };
  for (const section of ['events', 'tasks', 'memes']) {
    for (const [id, patch] of Object.entries(input?.[section] ?? {})) {
      if (!/^[\w-]{1,64}$/.test(id) || typeof patch !== 'object' || !patch) continue;
      const clean = {};
      if (typeof patch.enabled === 'boolean') clean.enabled = patch.enabled;
      for (const [k, [min, max]] of Object.entries(limits)) {
        if (patch[k] === undefined) continue;
        if (num01(patch[k], min, max)) clean[k] = patch[k];
        else errors.push(`${section}.${id}.${k}: вне диапазона ${min}–${max}`);
      }
      out[section][id] = clean;
    }
  }
  const ids = new Set();
  for (const item of Array.isArray(input?.custom) ? input.custom.slice(0, 50) : []) {
    const { rule, error } = checkCustomRule(item);
    if (error) errors.push(error);
    else if (ids.has(rule.id)) errors.push(`${rule.id}: такой id уже есть`);
    else { ids.add(rule.id); out.custom.push(rule); }
  }
  return { config: out, errors };
}
