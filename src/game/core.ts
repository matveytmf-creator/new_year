/** Шина событий: все механики общаются только через неё. */
export class Bus {
  private map = new Map<string, Set<(data?: unknown) => void>>();
  private any = new Set<(name: string, data?: unknown) => void>();

  on(name: string, fn: (data?: any) => void) {
    if (!this.map.has(name)) this.map.set(name, new Set());
    this.map.get(name)!.add(fn);
    return () => this.map.get(name)!.delete(fn);
  }
  onAny(fn: (name: string, data?: unknown) => void) {
    this.any.add(fn);
    return () => this.any.delete(fn);
  }
  emit(name: string, data?: unknown) {
    this.map.get(name)?.forEach((fn) => fn(data));
    this.any.forEach((fn) => fn(name, data));
  }
}

interface Timer { at: number; fn: () => void; id: number; tag?: string }

/**
 * Игровые часы. Время идёт только пока нет ни одной причины паузы
 * (меню, мем, пауза, скрытая вкладка). Все игровые таймеры живут здесь.
 */
export class GameClock {
  time = 0;
  private reasons = new Set<string>();
  private timers: Timer[] = [];
  private nextId = 1;

  get paused() { return this.reasons.size > 0; }
  pause(reason: string) { this.reasons.add(reason); }
  resume(reason: string) { this.reasons.delete(reason); }
  has(reason: string) { return this.reasons.has(reason); }

  reset() {
    this.time = 0;
    this.timers = [];
    this.reasons.clear();
  }

  after(seconds: number, fn: () => void, tag?: string) {
    const id = this.nextId++;
    this.timers.push({ at: this.time + seconds, fn, id, tag });
    return id;
  }
  cancel(idOrTag: number | string) {
    this.timers = this.timers.filter((t) => t.id !== idOrTag && t.tag !== idOrTag);
  }

  /** Возвращает, сколько игрового времени прошло (0 на паузе). */
  tick(realDt: number) {
    if (this.paused) return 0;
    this.time += realDt;
    const due = this.timers.filter((t) => t.at <= this.time).sort((a, b) => a.at - b.at);
    if (due.length) {
      this.timers = this.timers.filter((t) => t.at > this.time);
      due.forEach((t) => t.fn());
    }
    return realDt;
  }
}
