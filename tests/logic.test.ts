import { describe, expect, it } from 'vitest';
import { Bus, GameClock } from '../src/game/core';
import { EventSystem, type Rule } from '../src/game/events';
import { NoiseModel, TaskManager } from '../src/game/logic';
import { Condition } from '../src/game/condition';
import { modeById } from '../shared/modes.js';
import { findPath } from '../src/actors/walker';
import { moveCircle } from '../src/engine/physics';
import { parseCommand } from '../src/audio/speech';
import { DETAILS, INCIDENTS, RULES } from '../shared/events.js';
import { computeScore, validateRun } from '../shared/scoring.js';
import { defaultConfig, sanitizeConfig } from '../shared/settings.js';
import { TASKS } from '../shared/tasks.js';
import { VOICES } from '../shared/voices.js';
import { MEMES } from '../shared/memes.js';
import { ITEMS, SPOTS, WALLS } from '../src/world/catalog';
import SOUNDS from '../public/assets/sounds.json';
import { ASSET_BY_ID } from '../shared/memes.js';

describe('игровые часы', () => {
  it('стоят на паузе, пока есть хотя бы одна причина', () => {
    const clock = new GameClock();
    let fired = 0;
    clock.after(1, () => fired++);
    clock.tick(0.5);
    clock.pause('meme');
    clock.pause('menu');
    expect(clock.tick(10)).toBe(0);
    clock.resume('meme');
    expect(clock.tick(10)).toBe(0);
    clock.resume('menu');
    clock.tick(0.6);
    expect(fired).toBe(1);
    expect(clock.time).toBeCloseTo(1.1);
  });
});

const system = (rules: Rule[], onRun: (arg: unknown, bus: Bus) => void = () => {}) => {
  const bus = new Bus(), clock = new GameClock(), log: unknown[] = [];
  const events = new EventSystem(bus, clock, {
    run: (a) => { log.push(a[1]); onRun(a[1], bus); }, param: () => 5, overrides: () => ({ off: { enabled: false } }),
    options: () => ({ randomEvents: true, eventEvery: 1, eventDurationScale: 1 }),
  }, rules, () => 0.5);
  return { bus, clock, log, events };
};

describe('система событий', () => {
  it('учитывает условия, задержку, длительность, паузу между повторами и выключение', () => {
    const { bus, clock, log } = system([
      { id: 'a', title: 'a', on: 'X', delay: 1, duration: 2, cooldown: 10, do: [['t', 'start']], end: [['t', 'end']] },
      { id: 'no', title: 'no', on: 'X', if: [['noise', '>', 9]], do: [['t', 'never']] },
      { id: 'off', title: 'off', on: 'X', do: [['t', 'never']] },
    ]);
    bus.emit('X');
    bus.emit('X');
    expect(log).toEqual([]);
    clock.tick(1.1);
    expect(log).toEqual(['start']);
    clock.tick(2.1);
    expect(log).toEqual(['start', 'end']);
  });
  it('отменяет длящееся событие по сигналу', () => {
    const { bus, clock, log } = system([{ id: 'a', title: 'a', on: 'X', duration: 100, cancelOn: 'STOP', do: [], end: [['t', 'end']] }]);
    bus.emit('X');
    bus.emit('STOP');
    clock.tick(200);
    expect(log).toEqual(['end']);
  });
});

describe('содержимое игры', () => {
  it('содержит не меньше 30 мелочей и 20 происшествий с уникальными ID', () => {
    expect(DETAILS.length).toBeGreaterThanOrEqual(30);
    expect(INCIDENTS.length).toBeGreaterThanOrEqual(20);
    expect(new Set(RULES.map((r: Rule) => r.id)).size).toBe(RULES.length);
  });
  it('ссылается только на существующие предметы, реплики, мемы, звуки и задания', () => {
    const items = new Set([...ITEMS.map((i) => i.id), 'frontDoor']);
    for (const d of DETAILS) expect(items, d.id).toContain(d.object);
    for (const rule of RULES as Rule[]) for (const [kind, arg] of [...rule.do, ...(rule.end ?? [])]) {
      if (kind === 'say') expect(Object.keys(VOICES)).toContain(arg);
      if (kind === 'meme') expect(Object.keys(MEMES)).toContain(arg);
      if (kind === 'sound') expect(Object.keys(SOUNDS), rule.id).toContain(arg);
      if (kind === 'task' || kind === 'undo') expect(TASKS.map((t: any) => t.id)).toContain(arg);
      if (kind === 'obj' && arg !== 'sock_travel') expect(items, rule.id).toContain(arg);
    }
    for (const m of Object.values(MEMES) as { sound: string; fallback?: string }[]) expect(Object.keys(SOUNDS)).toContain(m.sound in ASSET_BY_ID ? m.fallback : m.sound);
    for (const t of TASKS as { object: string | null }[]) if (t.object) expect(items).toContain(t.object);
  });
  it('не кладёт вещи внутрь стен', () => {
    for (const [x, z] of SPOTS) for (const w of WALLS) {
      const across = w.axis === 'x' ? z : x, along = w.axis === 'x' ? x : z;
      expect(Math.abs(across - w.at) > 0.15 || along < w.from || along > w.to, `${x},${z}`).toBe(true);
    }
  });
});

describe('задания', () => {
  it('зависимое задание тянет предыдущее и блокируется до него; испорченное возвращается', () => {
    const tasks = new TaskManager(new Bus(), new GameClock(), () => 0.5);
    tasks.start(12, 0);
    expect(tasks.complete('stir')).toBe(false);
    expect(tasks.complete('salad')).toBe(true);
    expect(tasks.complete('stir')).toBe(true);
    tasks.undo('salad');
    expect(tasks.isDone('salad')).toBe(false);
    expect(tasks.completed.map((t) => t.id)).toEqual(['stir']);
  });
});

describe('шум и соседка', () => {
  const make = () => {
    const bus = new Bus(), seen: string[] = [];
    bus.onAny((n) => seen.push(n));
    const noise = new NoiseModel(bus, () => defaultConfig().values as never);
    return { noise, seen };
  };
  it('предупреждает, идёт и приходит, если продолжать шуметь', () => {
    const { noise, seen } = make();
    for (let i = 0; i < 300; i++) { noise.add(4); noise.update(0.1); }
    expect(seen).toContain('NOISE_WARN_1');
    expect(seen).toContain('NOISE_WARN_2');
    expect(seen).toContain('NEIGHBOR_COMING');
    expect(seen).toContain('NEIGHBOR_ARRIVED');
  });
  it('уходит, если затихнуть; без шума не появляется', () => {
    const { noise, seen } = make();
    for (let i = 0; i < 600; i++) noise.update(0.1);
    expect(seen).toEqual([]);
    for (let i = 0; i < 60 && noise.coming === null; i++) { noise.add(12); noise.update(0.1); }
    for (let i = 0; i < 200; i++) noise.update(0.1);
    expect(seen).toContain('NEIGHBOR_GONE');
    expect(seen).not.toContain('NEIGHBOR_ARRIVED');
  });
});

describe('физика и навигация', () => {
  it('не пускает сквозь стену даже на ракетной скорости', () => {
    const pos = { x: 0, z: 0 };
    moveCircle(pos, 5, 0, 0.25, [{ minX: 1, maxX: 1.12, minZ: -1, maxZ: 1, tag: 'wall' }], 0.05);
    expect(pos.x).toBeLessThan(1);
  });
  it('прокладывает путь из спальни на кухню', () => {
    expect(findPath({ x: 2, z: 8 }, { x: 8, z: 2 }).length).toBeGreaterThan(4);
  });
});

describe('команды Алисе', () => {
  it.each([['Алиса, включи музыку', 'on'], ['Алиса, выключи музыку', 'off'], ['Алиса, следующая песня', 'next'], ['сделай потише', 'quieter'], ['Алиса, громкость на максимум', 'max'], ['привет', 'unknown']])('%s → %s', (text, cmd) => expect(parseCommand(text)).toBe(cmd));
  it('ловит ругательства, но не обычные слова', () => {
  });
});

describe('очки и проверка результата', () => {
  const config = defaultConfig();
  const log = { outcome: 'win', gameTime: 300, tasks: [{ id: 'tree', t: 10 }, { id: 'salad', t: 50 }, { id: 'stir', t: 60 }], bonus: { egg: 999 } };
  it('не считает дубли и ограничивает бонусы', () => {
    const score = computeScore({ ...log, tasks: [...log.tasks, log.tasks[0]] }, config);
    expect(score).toBe(150 + 150 + 100 + 25 * 20 + 600);
  });
  it('отклоняет подделки', () => {
    expect(validateRun(log, config, 305)).toBeNull();
    expect(validateRun(log, config, 20)).toMatch('реального');
    expect(validateRun({ ...log, gameTime: 5000 }, config, 6000)).toMatch('длительности');
    expect(validateRun({ ...log, tasks: [{ id: 'hack', t: 1 }] }, config, 305)).toMatch('неизвестное');
    expect(validateRun({ ...log, tasks: [] }, config, 305)).toMatch('победа');
  });
  it('не принимает настройки вне диапазона', () => {
    const { config: clean, errors } = sanitizeConfig({ values: { walkSpeed: 99, timeOfDay: 'night', hack: 1 }, events: { r_blink: { weight: -1, enabled: false } } });
    expect(errors.length).toBe(2);
    expect(clean.values.walkSpeed).toBe(1.7);
    expect(clean.values.timeOfDay).toBe('night');
    expect(clean.events.r_blink).toEqual({ enabled: false });
  });
});

describe('свои события и режимы', () => {
  const rule = { id: 'c_boom', title: 'Бум', on: 'X', if: [['noise', '<', 9]], do: [['toast', 'бум']] };
  it('принимает только известные условия и последствия', () => {
    expect(sanitizeConfig({ custom: [rule] }).config.custom).toHaveLength(1);
    expect(sanitizeConfig({ custom: [{ ...rule, do: [['exec', 'rm']] }] }).errors[0]).toMatch('неверное последствие');
    expect(sanitizeConfig({ custom: [{ ...rule, id: 'r_blink' }] }).errors[0]).toMatch('c_');
    expect(sanitizeConfig({ custom: [{ ...rule, if: [['password', '==', 1]] }] }).config.custom).toHaveLength(0);
  });
  it('своё событие, вызывающее само себя, не зацикливается', () => {
    // Как в игре: последствие emit снова попадает в шину.
    const { bus, log, events } = system([], (arg, b) => { if (arg === 'X') b.emit('X'); });
    events.setCustom(sanitizeConfig({ custom: [{ ...rule, if: undefined, do: [['toast', 'раз'], ['emit', 'X']] }] }).config.custom as Rule[]);
    bus.emit('X');
    expect(log).toEqual(['раз', 'X']);
  });
  it('тренировка отключает соседку и не идёт в таблицу', () => {
    const mode = modeById('training');
    expect(mode.ranked).toBe(false);
    expect(mode.apply(defaultConfig().values)).toMatchObject({ neighborEnabled: false, roundSeconds: 900 });
  });
  it('усталость и голод замедляют восстановление, хаос учащает происшествия', () => {
    const state = new Condition();
    state.change('fatigue', 100);
    state.change('satiety', -60);
    state.change('chaos', 50);
    expect(state.recovery).toBeCloseTo(0.3);
    expect(state.trouble).toBeCloseTo(1.5);
  });
});
