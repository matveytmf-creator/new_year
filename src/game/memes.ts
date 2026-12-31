// Мемные моменты: что случилось → какая анимация, картинка и звук. Без файла — нарисованная заглушка.
import { ASSET_BY_ID, ASSET_EXTS, MEME_EVENTS } from '../../shared/memes.js';
import { ASSETS } from '../audio/audio';
import type { Game } from './Game';

export interface MemeDef {
  id: string; type: 'sync' | 'card'; trigger: string; title: string; sub: string; face: string; bg: string;
  sound: string; fallback?: string; image?: string; actor?: 'cat' | 'player'; anim?: string;
  chance: number; priority: number; seconds: number; cooldown: number; required?: boolean;
}
export interface MemeOverride { enabled?: boolean; seconds?: number; chance?: number; volume?: number }
export interface ShownMeme { key: number; def: MemeDef; image: string | null; seconds: number }

const BASE = import.meta.env.BASE_URL;
const cache = new Map<string, Promise<string | null>>();

/** Адрес файла ресурса по ID или null, если его ещё нет. */
export function resolveAsset(id: string, override?: string): Promise<string | null> {
  const key = `${id}|${override ?? ''}`;
  let found = cache.get(key);
  if (!found) {
    const asset = (ASSET_BY_ID as Record<string, { kind: 'image' | 'sound' | 'video'; folder: string }>)[id];
    const urls = override ? [ASSETS + override] : asset ? ASSET_EXTS[asset.kind].map((ext: string) => `${BASE}${asset.folder}/${id}.${ext}`) : [];
    found = (async () => {
      for (const url of urls) {
        const res = await fetch(url, { method: 'HEAD' }).catch(() => null);
        // Сервер на неизвестный путь может отдать index.html — это не наш файл.
        if (res?.status === 200 && !res.headers.get('content-type')?.startsWith('text/')) return url;
      }
      return null;
    })();
    cache.set(key, found);
  }
  return found;
}
export const forgetAssets = () => cache.clear();

export class MemeManager {
  events = MEME_EVENTS as MemeDef[];
  queue: ShownMeme[] = [];
  timer = 0;
  private last = new Map<string, number>();
  private off: () => void;
  private ids = 0;

  constructor(private game: Game, private random: () => number = Math.random) {
    this.off = game.bus.onAny((name) => this.trigger(name));
  }
  dispose() { this.off(); }

  reset() {
    this.queue = [];
    this.timer = 0;
    this.last.clear();
  }

  override(id: string): MemeOverride { return (this.game.config.memes as Record<string, MemeOverride>)[id] ?? {}; }

  private trigger(name: string) {
    if (!this.game.ui.running) return;
    const matches = this.events.filter((m) => m.trigger === name).sort((a, b) => b.priority - a.priority);
    for (const def of matches) if (this.fire(def)) return;
  }

  /** Возвращает true, если вставка принята. force — репетиция из админки. */
  fire(def: MemeDef, force = false) {
    const v = this.game.config.values;
    const o = this.override(def.id);
    if (!force) {
      if (!def.required) {
        if (!v.memesEnabled || o.enabled === false) return false;
        const t = this.game.clock.time;
        // Чем меньше «частота», тем реже вставки и длиннее паузы между ними.
        const often = v.memeChance as number;
        if (often <= 0 || t - (this.last.get(def.id) ?? -999) < def.cooldown) return false;
        if (t - (this.last.get(def.type) ?? -999) < (def.type === 'card' ? 25 : 8) / often && def.priority < 3) return false;
        if (this.random() > (o.chance ?? def.chance) * often) return false;
        this.last.set(def.id, t);
        this.last.set(def.type, t);
      }
    }
    void this.present(def, o, force);
    return true;
  }

  private async present(def: MemeDef, o: MemeOverride, force: boolean) {
    const registry = this.game.audio.registry;
    const legacy = registry.memes[def.id];
    const image = legacy?.image ? ASSETS + legacy.image : def.image ? await resolveAsset(def.image, registry.assets?.[def.image]) : null;
    const seconds = o.seconds ?? (def.type === 'card' ? (this.game.config.values.memeSeconds as number) : def.seconds);
    const shown: ShownMeme = { key: ++this.ids, def, image, seconds };
    if (def.type === 'sync') {
      void this.sound(def, o);
      this.game.showSync(shown);
      if (force && def.anim) this.game.perform(def.actor!, def.anim);
    } else {
      this.queue.push(shown);
      this.queue.sort((a, b) => b.def.priority - a.def.priority);
      this.queue.length = Math.min(this.queue.length, 2);
    }
  }

  async sound(def: MemeDef, o: MemeOverride = this.override(def.id)) {
    const audio = this.game.audio;
    const volume = (o.volume ?? 1) * (this.game.config.values.memeVolume as number);
    const own = audio.registry.memes[def.id]?.sound;
    const asset = (ASSET_BY_ID as Record<string, unknown>)[own ?? def.sound];
    if (asset) {
      const url = await resolveAsset(own ?? def.sound, audio.registry.assets?.[own ?? def.sound]);
      if (url) {
        const src = await audio.voice(url, 'memes');
        src?.start();
        return;
      }
      if (def.fallback) audio.play(def.fallback, { volume, channel: 'memes' });
    } else audio.play(own ?? def.sound, { volume, channel: 'memes' });
  }

  /** Вызывать каждый кадр реального времени; карточки стоят, пока открыто меню. */
  update(real: number) {
    const { game } = this;
    if (game.clock.has('menu') || game.clock.has('hidden') || game.clock.has('cutscene')) return;
    if (this.timer > 0) {
      this.timer -= real;
      if (this.timer <= 0) {
        game.clock.resume('meme');
        game.publish({ meme: null });
      }
    } else if (this.queue.length && !game.ui.overlay) {
      const next = this.queue.shift()!;
      game.clock.pause('meme');
      game.input.clear();
      this.timer = next.seconds;
      void this.sound(next.def);
      game.publish({ meme: next });
    }
  }

  /** ID ресурсов, для которых нет файла (для админки). */
  static async missing(override: Record<string, string> = {}) {
    const ids = Object.keys(ASSET_BY_ID);
    const found = await Promise.all(ids.map((id) => resolveAsset(id, override[id])));
    return ids.filter((_, i) => !found[i]);
  }
}
