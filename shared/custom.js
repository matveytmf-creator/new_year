// Свои события из админки: только известные виды последствий и условий, никакого кода.
import { MEMES, REHEARSAL } from './memes.js';
import { VOICES } from './voices.js';
import { TASK_BY_ID } from './tasks.js';

export const PARAMS = ['noise', 'stamina', 'satiety', 'fatigue', 'mood', 'chaos', 'cleanliness', 'room', 'timeLeft'];
const OPS = ['>', '<', '>=', '<=', '==', '!='];
const EFFECTS = ['rocket', 'toe', 'sleep', 'distracted', 'stun', 'deaf'];
const word = (v) => typeof v === 'string' && /^[\w:]{1,48}$/.test(v);
const num = (v, min, max) => Number.isFinite(v) && v >= min && v <= max;

/** Вид последствия → проверка аргументов. */
export const ACTIONS = {
  toast: (a) => typeof a === 'string' && a.length > 0 && a.length <= 160,
  sound: word,
  say: (a) => Object.hasOwn(VOICES, a),
  matvey: (a) => Object.hasOwn(VOICES, a) && String(a).startsWith('m_'),
  alisa: (a) => Object.hasOwn(VOICES, a),
  anim: (a) => REHEARSAL.player.includes(a),
  scene: (a) => ['catStare', 'gigachad', 'alisaSong', 'catWaltz'].includes(a),
  album: (a) => typeof a === 'string' && a.length > 0 && a.length <= 80,
  meme: (a) => Object.hasOwn(MEMES, a),
  face: (a) => ['surprise', 'annoyed', 'tired', 'panic', 'joy', 'confused', 'hurt'].includes(a),
  effect: (a, b) => EFFECTS.includes(a) && num(b, 1, 60),
  noise: (a) => num(a, 0, 100),
  shake: (a) => num(a, 0, 1),
  param: (a, b) => ['stamina', 'satiety', 'fatigue', 'mood', 'chaos', 'cleanliness'].includes(a) && num(b, -100, 100),
  cat: (a) => ['meow', 'look', 'table', 'block', 'stare', 'flee', 'mischief', 'roam'].includes(a),
  mouse: (a) => ['steal', 'table', 'chaseCat', 'roam'].includes(a),
  tv: (a) => ['on', 'off', 'static'].includes(a),
  lights: (a) => ['flicker', 'normal', 'toggle'].includes(a),
  task: (a) => ['floor'].includes(a),
  undo: (a) => Object.hasOwn(TASK_BY_ID, a),
  emit: (a) => word(a) && !a.startsWith('LOSE') && !a.startsWith('NEIGHBOR'),
};

/** Возвращает { rule } или { error }. */
export function checkCustomRule(input) {
  const bad = (error) => ({ error });
  if (!input || typeof input !== 'object') return bad('событие должно быть объектом');
  const { id, title, random, on, chance, weight, cooldown, delay, duration, max } = input;
  if (typeof id !== 'string' || !/^c_[\w-]{1,40}$/.test(id)) return bad('id должен начинаться с c_ (латиница, цифры)');
  if (typeof title !== 'string' || !title.trim() || title.length > 80) return bad(`${id}: нужно название до 80 символов`);
  if (!random && !word(on)) return bad(`${id}: укажите "random": true или "on": "ИМЯ_СОБЫТИЯ"`);
  const rule = { id, title };
  if (random) rule.random = true; else rule.on = on;
  for (const [k, v, lo, hi] of [['chance', chance, 0, 1], ['weight', weight, 0, 10], ['cooldown', cooldown, 0, 3600], ['delay', delay, 0, 60], ['duration', duration, 0, 600], ['max', max, 1, 100]]) {
    if (v === undefined) continue;
    if (!num(v, lo, hi)) return bad(`${id}: ${k} должно быть от ${lo} до ${hi}`);
    rule[k] = v;
  }
  // Без паузы событие, вызывающее само себя, зациклило бы игру.
  if (!rule.random) rule.cooldown = Math.max(rule.cooldown ?? 0, 1);
  if (input.if !== undefined) {
    const ok = Array.isArray(input.if) && input.if.length <= 6 && input.if.every((c) => Array.isArray(c) && c.length === 3
      && (PARAMS.includes(c[0]) || /^done:\w+$/.test(c[0])) && OPS.includes(c[1]) && ['number', 'string', 'boolean'].includes(typeof c[2]));
    if (!ok) return bad(`${id}: условия вида [["noise", ">", 20]]; параметры: ${PARAMS.join(', ')}, done:задание`);
    rule.if = input.if;
  }
  for (const key of ['do', 'end']) {
    const list = input[key];
    if (list === undefined && key === 'end') continue;
    if (!Array.isArray(list) || !list.length || list.length > 12) return bad(`${id}: "${key}" — список из 1–12 последствий`);
    const wrong = list.find((a) => !Array.isArray(a) || !Object.hasOwn(ACTIONS, a[0]) || !ACTIONS[a[0]](a[1], a[2]));
    if (wrong) return bad(`${id}: неверное последствие ${JSON.stringify(wrong)}; виды: ${Object.keys(ACTIONS).join(', ')}`);
    rule[key] = list;
  }
  return { rule };
}
