import { RULES } from '../../shared/events.js';
import type { Bus, GameClock } from './core';

export type Action = [string, ...any[]];
export interface Rule {
  id: string; title: string;
  on?: string; random?: boolean; detail?: boolean; object?: string; label?: string;
  if?: [string, '>' | '<' | '>=' | '<=' | '==' | '!=', unknown][];
  chance?: number; weight?: number; cooldown?: number; delay?: number; max?: number; priority?: number;
  duration?: number; cancelOn?: string; do: Action[]; end?: Action[];
}
export interface RuleOverride { enabled?: boolean; weight?: number; cooldown?: number; duration?: number }

export interface EventHost {
  run(action: Action, rule: Rule): void;
  param(name: string): unknown;
  overrides(): Record<string, RuleOverride>;
  options(): { randomEvents: boolean; eventEvery: number; eventDurationScale: number };
}

const compare = (a: any, op: string, b: any) =>
  op === '>' ? a > b : op === '<' ? a < b : op === '>=' ? a >= b : op === '<=' ? a <= b : op === '==' ? a === b : a !== b;

/** Единственный исполнитель правил: условия, вероятность, частота, задержка, длительность, отмена. */
export class EventSystem {
  private last = new Map<string, number>();
  private count = new Map<string, number>();
  private nextRandom = 0;
  private active = new Map<string, () => void>();
  private off: () => void;
  private builtin: Rule[];

  constructor(
    private bus: Bus,
    private clock: GameClock,
    private host: EventHost,
    public rules: Rule[] = RULES as Rule[],
    private random: () => number = Math.random,
  ) {
    this.builtin = rules;
    this.off = bus.onAny((name) => {
      for (const rule of this.matching(name)) this.fire(rule);
    });
  }

  /** Свои события из админки добавляются к встроенным. */
  setCustom(custom: Rule[]) { this.rules = [...this.builtin, ...custom]; }

  private matching(name: string) {
    return this.rules.filter((r) => r.on === name).sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
  }

  reset() {
    this.last.clear();
    this.count.clear();
    this.active.clear();
    this.nextRandom = 20;
  }
  dispose() { this.off(); }

  eligible(rule: Rule) {
    const o = this.host.overrides()[rule.id];
    if (o?.enabled === false) return false;
    const n = this.count.get(rule.id) ?? 0;
    if (rule.max !== undefined && n >= rule.max) return false;
    const cooldown = o?.cooldown ?? rule.cooldown ?? 0;
    if (n > 0 && this.clock.time - this.last.get(rule.id)! < cooldown) return false;
    return (rule.if ?? []).every(([p, op, v]) => compare(this.host.param(p), op, v));
  }

  fire(rule: Rule) {
    if (!this.eligible(rule)) return false;
    if (rule.chance !== undefined && this.random() > rule.chance) return false;
    this.last.set(rule.id, this.clock.time);
    this.count.set(rule.id, (this.count.get(rule.id) ?? 0) + 1);
    const start = () => {
      rule.do.forEach((a) => this.host.run(a, rule));
      const o = this.host.overrides()[rule.id];
      const duration = (o?.duration ?? rule.duration ?? 0) * this.host.options().eventDurationScale;
      if (duration > 0 && rule.end) this.schedule(rule, duration);
    };
    if (rule.delay) this.clock.after(rule.delay, start, rule.id);
    else start();
    return true;
  }

  private schedule(rule: Rule, duration: number) {
    let offCancel: (() => void) | undefined;
    const finish = () => {
      this.clock.cancel(timer);
      offCancel?.();
      this.active.delete(rule.id);
      rule.end!.forEach((a) => this.host.run(a, rule));
    };
    const timer = this.clock.after(duration, finish, rule.id);
    if (rule.cancelOn) offCancel = this.bus.on(rule.cancelOn, finish);
    this.active.set(rule.id, finish);
  }

  /** Досрочно отменить отложенное или длящееся событие. */
  cancel(id: string) {
    this.clock.cancel(id);
    this.active.get(id)?.();
  }

  /** Планировщик случайных происшествий; вызывать каждый кадр. */
  update() {
    const { randomEvents, eventEvery } = this.host.options();
    if (!randomEvents || this.clock.time < this.nextRandom) return;
    this.nextRandom = this.clock.time + eventEvery * (0.6 + this.random() * 0.8);
    this.fireRandom();
  }

  fireRandom() {
    const weight = (r: Rule) => this.host.overrides()[r.id]?.weight ?? r.weight ?? 1;
    const pool = this.rules.filter((r) => r.random && this.eligible(r));
    // Ещё не случавшиеся происшествия выбираются охотнее — меньше повторов.
    const scored = pool.map((r) => [r, weight(r) / (1 + 3 * (this.count.get(r.id) ?? 0))] as const);
    let x = this.random() * scored.reduce((s, [, w]) => s + w, 0);
    for (const [rule, w] of scored) {
      x -= w;
      if (x < 0) return this.fire(rule) ? rule : null;
    }
    return null;
  }
}
