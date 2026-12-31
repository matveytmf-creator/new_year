import { TASKS, TASK_BY_ID } from '../../shared/tasks.js';
import type { Bus, GameClock } from './core';

export interface Task {
  id: string; kind: 'main' | 'extra' | 'random' | 'hidden'; icon: string; title: string; hint: string;
  mechanic: string; object: string | null; points: number; minTime: number; count?: number; after?: string; art?: string;
}
export interface TaskState { def: Task; done: boolean; progress: number }

export class TaskManager {
  list: TaskState[] = [];
  completed: { id: string; t: number }[] = [];

  constructor(private bus: Bus, private clock: GameClock, private random: () => number = Math.random) {}

  /** Набор на раунд: случайные основные и дополнительные из включённых. */
  start(mainCount: number, extraCount: number, overrides: Record<string, { enabled?: boolean }> = {}) {
    const enabled = (TASKS as Task[]).filter((t) => overrides[t.id]?.enabled !== false);
    const shuffle = <T>(a: T[]) => a.map((v) => [this.random(), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const mains = shuffle(enabled.filter((t) => t.kind === 'main')).slice(0, mainCount);
    // Зависимые задания тянут за собой предыдущие.
    for (const t of [...mains]) {
      const before = enabled.find((x) => x.id === t.after);
      if (before && !mains.includes(before)) mains.push(before);
    }
    const extras = shuffle(enabled.filter((t) => t.kind === 'extra')).slice(0, extraCount);
    const order = (TASKS as Task[]).map((t) => t.id);
    mains.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    this.list = [...mains, ...extras].map((def) => ({ def, done: false, progress: 0 }));
    this.completed = [];
  }

  get(id: string) { return this.list.find((t) => t.def.id === id); }
  open(id: string) { const t = this.get(id); return !!t && !t.done; }
  isDone(id: string) { return !!this.get(id)?.done; }
  blocked(id: string) {
    const after = this.get(id)?.def.after;
    return !!after && this.open(after);
  }

  add(id: string) {
    const def = TASK_BY_ID[id] as Task | undefined;
    if (!def) return;
    const t = this.get(id);
    if (t) { if (t.done) return; t.progress = 0; return; }
    this.list.push({ def, done: false, progress: 0 });
    this.bus.emit('TASK_ADDED', def);
  }

  advance(id: string, step = 1) {
    const t = this.get(id);
    if (!t || t.done || this.blocked(id)) return false;
    t.progress += step;
    if (t.progress >= (t.def.count ?? 1)) return this.complete(id);
    this.bus.emit('TASK_PROGRESS', t);
    return true;
  }

  complete(id: string) {
    let t = this.get(id);
    if (!t) {
      const def = TASK_BY_ID[id] as Task | undefined;
      if (def?.kind !== 'hidden') return false;
      t = { def, done: false, progress: 0 };
      this.list.push(t);
    }
    if (t.done || this.blocked(id)) return false;
    t.done = true;
    t.progress = t.def.count ?? 1;
    this.completed.push({ id, t: Math.round(this.clock.time * 10) / 10 });
    this.bus.emit('TASK_DONE', t);
    if (this.mainsLeft() === 0) this.bus.emit('ALL_MAIN_DONE');
    return true;
  }

  /** Происшествие испортило сделанное — задание возвращается в список. */
  undo(id: string) {
    const t = this.get(id);
    if (!t || (!t.done && t.progress === 0)) return false;
    const wasDone = t.done;
    t.done = false;
    t.progress = 0;
    this.completed = this.completed.filter((c) => c.id !== id);
    if (wasDone) this.bus.emit('TASK_UNDONE', t);
    return wasDone;
  }

  mainsLeft() { return this.list.filter((t) => t.def.kind === 'main' && !t.done).length; }
}

export interface NoiseOptions {
  noiseGain: number; noiseDecay: number; noiseWarn: number; noiseArrive: number; neighborPatience: number; neighborEnabled: boolean;
}

/**
 * Шум и терпение соседки. Уровень 0–100: порог warn — стук, между порогами — голос,
 * порог arrive — соседка идёт. Пока идёт, можно успеть затихнуть.
 */
export class NoiseModel {
  level = 0;
  strikes = 0;
  coming: number | null = null; // секунд до двери
  private calm = 0;
  private recent = 0; // сколько шума игрок создал за последнюю секунду

  constructor(private bus: Bus, private opts: () => NoiseOptions) {}

  reset() { this.level = 0; this.strikes = 0; this.coming = null; this.calm = 0; this.recent = 0; }

  add(amount: number) {
    const gained = amount * this.opts().noiseGain;
    this.level = Math.min(100, this.level + gained);
    this.recent += gained;
  }

  update(dt: number) {
    const o = this.opts();
    this.level = Math.max(0, this.level - o.noiseDecay * dt);
    if (!o.neighborEnabled) { this.coming = null; return; }

    this.recent *= Math.exp(-dt);
    if (this.coming !== null) {
      // Уровень спадает долго, поэтому соседка смотрит на то, шумят ли прямо сейчас: шаг тихий, бег слышно.
      this.coming -= dt;
      const quiet = this.recent < 4;
      this.calm = quiet ? this.calm + dt : 0;
      if (this.calm > 3 || (this.coming <= 0 && quiet)) {
        this.coming = null;
        this.strikes = 1;
        this.level = Math.min(this.level, o.noiseWarn * 0.7);
        this.bus.emit('NEIGHBOR_GONE');
      } else if (this.coming <= 0) {
        this.coming = null;
        this.bus.emit('NEIGHBOR_ARRIVED');
      }
      return;
    }

    const second = (o.noiseWarn + o.noiseArrive) / 2;
    if (this.strikes === 0 && this.level >= o.noiseWarn) this.strike(1);
    else if (this.strikes === 1 && this.level >= second) this.strike(2);
    else if (this.strikes >= 2 && this.level >= o.noiseArrive) {
      this.coming = o.neighborPatience;
      this.calm = 0;
      this.bus.emit('NEIGHBOR_COMING');
    }
    if (this.level < 5 && this.strikes > 0) this.strikes--;
  }

  private strike(n: number) {
    this.strikes = n;
    this.bus.emit('NOISE_THRESHOLD_EXCEEDED', n);
    this.bus.emit(`NOISE_WARN_${n}`);
  }
}
