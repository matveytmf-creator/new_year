// Подсчёт и проверка результата. Один и тот же код работает в браузере и на сервере;
// в таблицу лидеров попадает только то, что пересчитал сервер.
import { TASK_BY_ID } from './tasks.js';

export const BONUS = {
  catCalmed: { points: 40, max: 8 },
  egg: { points: 25, max: 20 },
  quiet: { points: 100, max: 1 }, // ни одного стука по батарее
};
export const OUTCOMES = ['win', 'timeout', 'neighbor', 'deaf', 'quit'];
export const TIME_BONUS_PER_SEC = 2;

export function computeScore(log, config) {
  let score = 0;
  for (const id of new Set(log.tasks.map((x) => x.id))) {
    score += config.tasks?.[id]?.points ?? TASK_BY_ID[id]?.points ?? 0;
  }
  for (const [key, b] of Object.entries(BONUS)) {
    score += b.points * Math.min(b.max, Math.max(0, Math.floor(log.bonus?.[key] ?? 0)));
  }
  const round = config.values.roundSeconds;
  if (log.outcome === 'win') score += Math.max(0, Math.round(round - log.gameTime)) * TIME_BONUS_PER_SEC;
  if (log.outcome === 'neighbor' || log.outcome === 'deaf') score = Math.round(score / 2);
  return score;
}

/** Возвращает причину отказа или null. realSeconds — сколько прошло по часам сервера. */
export function validateRun(log, config, realSeconds) {
  if (!log || !OUTCOMES.includes(log.outcome)) return 'неизвестный исход';
  if (!Number.isFinite(log.gameTime) || log.gameTime < 0) return 'нет игрового времени';
  if (log.gameTime > config.values.roundSeconds + 2) return 'время больше длительности раунда';
  if (log.gameTime > realSeconds + 3) return 'игровое время больше реального';
  if (!Array.isArray(log.tasks) || log.tasks.length > 60) return 'неверный список заданий';
  let minTotal = 0;
  const seen = new Set();
  for (const item of log.tasks) {
    const task = TASK_BY_ID[item?.id];
    if (!task) return 'неизвестное задание';
    if (!Number.isFinite(item.t) || item.t < 0 || item.t > log.gameTime + 1) return 'неверное время задания';
    if (!seen.has(item.id)) minTotal += task.minTime;
    seen.add(item.id);
  }
  if (log.gameTime < minTotal) return 'задания выполнены неправдоподобно быстро';
  if (log.outcome === 'win') {
    const required = config.values.mainTaskCount;
    const done = [...seen].filter((id) => TASK_BY_ID[id].kind === 'main').length;
    if (done < Math.min(required, 3)) return 'победа без выполненных заданий';
  }
  return null;
}
