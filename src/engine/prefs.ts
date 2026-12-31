/** Личные настройки устройства (не путать с настройками игры из админки). */
export type Quality = 'auto' | 'low' | 'medium' | 'high';
export interface Prefs {
  quality: Quality; uiScale: number; safeX: number; safeY: number; sensitivity: number;
  music: number; sfx: number; voice: number; setupDone: boolean;
  matvey: number; matveyOn: boolean; animals: number; ambience: number; memes: number; cutscene: number;
  /** Окошко «камера Матвея», субтитры и эффекты камеры (тряска, замедление, наезды). */
  pip: boolean; subtitles: boolean; effects: boolean;
  /** Показанные обучающие подсказки. */
  seen: string[];
}

export const DEFAULT_PREFS: Prefs = { quality: 'auto', uiScale: 1, safeX: 0, safeY: 0, sensitivity: 1, music: 1, sfx: 1, voice: 1, setupDone: false,
  matvey: 1, matveyOn: true, animals: 1, ambience: 1, memes: 1, cutscene: 1, pip: true, subtitles: true, effects: true, seen: [] };

export const loadPrefs = (): Prefs => {
  try { return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem('m31.prefs') ?? '{}') }; } catch { return { ...DEFAULT_PREFS }; }
};
export const savePrefs = (p: Prefs) => localStorage.setItem('m31.prefs', JSON.stringify(p));

export const LEVELS = {
  low: { pixelRatio: 0.85, shadows: false, lamps: 2, mirrorHz: 0, outside: 0 },
  medium: { pixelRatio: 1.25, shadows: false, lamps: 5, mirrorHz: 8, outside: 1 },
  high: { pixelRatio: 2, shadows: true, lamps: 5, mirrorHz: 20, outside: 2 },
};
export const QUALITY_NAMES: Record<Quality, string> = { auto: 'Авто', low: 'Экономный', medium: 'Обычный', high: 'Красивый' };
export type Level = keyof typeof LEVELS;

export const guessLevel = (): Level => {
  const mobile = matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (cores <= 4) return 'low';
  return mobile ? 'medium' : 'high';
};

/** Снижает уровень, если кадров долго меньше 45 в секунду; поднимает только после долгой стабильности. */
export class AutoQuality {
  private frames = 0;
  private time = 0;
  private good = 0;
  fps = 60;
  constructor(public level: Level) {}
  sample(dt: number): Level | null {
    this.frames++;
    this.time += dt;
    if (this.time < 3) return null;
    this.fps = this.frames / this.time;
    this.frames = this.time = 0;
    const order: Level[] = ['low', 'medium', 'high'];
    const i = order.indexOf(this.level);
    this.good = this.fps > 57 ? this.good + 1 : 0;
    if (this.fps < 45 && i > 0) return (this.level = order[i - 1]);
    if (this.good >= 10 && i < order.indexOf(guessLevel())) { this.good = 0; return (this.level = order[i + 1]); }
    return null;
  }
}
