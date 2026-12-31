// Единый звуковой движок. Все эффекты — настоящие записи из public/sounds (см. SOUND_CREDITS.md).
// Нет файла — тишина и пометка в missing: синтезированных подмен нет.

export interface TrackDef { id: string; title: string; file?: string }
export interface Registry {
  music: TrackDef[];
  sounds: Record<string, string | string[]>;
  memes: Record<string, { image?: string; sound?: string }>;
  assets?: Record<string, string>;
}
export const CHANNELS = ['music', 'alisa', 'matvey', 'animals', 'ambience', 'foley', 'memes', 'cutscene'] as const;
export type Channel = (typeof CHANNELS)[number];
export const CHANNEL_TITLES: Record<Channel, string> = {
  music: 'Музыка', alisa: 'Алиса', matvey: 'Матвей и гости', animals: 'Животные', ambience: 'Окружение', foley: 'Бытовые звуки', memes: 'Мемы', cutscene: 'Кат-сцены',
};
const FOLDER_CHANNEL: Record<string, Channel> = { cats: 'animals', mouse: 'animals', characters: 'matvey', ambience: 'ambience', memes: 'memes', scenes: 'cutscene', foley: 'foley' };

export const ASSETS = `${import.meta.env.BASE_URL}assets/`;
const ROOT = import.meta.env.BASE_URL;
const MAX_ACTIVE = 10;
/** Предел расшифрованного звука в памяти (моно 44,1 кГц ≈ 0,35 МБ за секунду стерео float). */
const MAX_CACHED_SECONDS = 150;
const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
// Чем выше приоритет, тем меньше шанс быть вытесненным при перегрузке.
const PRIORITY: Record<string, number> = { step_wood: 0, step_tile: 0, step_carpet: 0, stomp: 1, meowLoud: 3, radiator: 4, gigachad: 4, memeSad: 5, memeBonk: 5, memeHorn: 5, win: 5, lose: 5 };
const GAP: Record<string, number> = { bump: 0.35, meowLoud: 1.2, meow: 0.6, scrub: 0.09, stir: 0.4, clink: 0.25, squeak: 0.4, scurry: 0.8, purr: 2, hum: 4, chop: 0.08 };

export interface PlayOptions { at?: { x: number; z: number }; volume?: number; rate?: number; channel?: Channel }
interface Voice { gain: GainNode; end: number; priority: number; src?: AudioBufferSourceNode }

export class AudioEngine {
  ctx: AudioContext | null = null;
  registry: Registry = { music: [], sounds: {}, memes: {} };
  manifest: Record<string, { folder: string; files: string[] }> = {};
  volumes: Record<Channel, number> = { music: 0.5, alisa: 0.9, matvey: 0.9, animals: 0.85, ambience: 0.6, foley: 0.8, memes: 0.8, cutscene: 0.9 };
  muted = false;
  /** Имена звуков, для которых не нашлось файла (видно в админке). */
  missing = new Set<string>();
  private master!: GainNode;
  private muffle!: BiquadFilterNode;
  private buses!: Record<Channel, GainNode>;
  private active: Voice[] = [];
  private lastPlayed = new Map<string, number>();
  private lastFile = new Map<string, number>();
  private buffers = new Map<string, { data: Promise<AudioBuffer | null>; used: number; seconds: number }>();
  private listener = { x: 0, z: 0, yaw: 0 };
  private duck = 0;

  // ── музыка ──
  trackIndex = 0;
  playing = false;
  private element = new Audio();
  trackStatus = '';
  private held = false;
  onMusicChange: () => void = () => {};

  async loadRegistry() {
    const json = (file: string) => fetch(ASSETS + file, { cache: 'no-cache' }).then((r) => r.json());
    try { this.registry = await json('registry.json'); } catch { console.warn('registry.json не загрузился'); }
    try { this.manifest = await json('sounds.json'); } catch { console.warn('sounds.json не загрузился: эффектов не будет'); }
  }

  /** Вызывать из обработчика клика/касания — иначе браузер не даст играть звук. */
  unlock() {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as any).webkitAudioContext;
      if (!Ctor) return;
      const ctx: AudioContext = new Ctor();
      this.ctx = ctx;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 12;
      this.master = ctx.createGain();
      this.muffle = ctx.createBiquadFilter();
      this.muffle.type = 'lowpass';
      this.muffle.frequency.value = 20000;
      this.master.connect(this.muffle).connect(limiter).connect(ctx.destination);
      this.buses = Object.fromEntries(CHANNELS.map((c) => { const g = ctx.createGain(); g.connect(this.master); return [c, g]; })) as Record<Channel, GainNode>;
      ctx.createMediaElementSource(this.element).connect(this.buses.music);
      this.element.loop = false;
      this.element.addEventListener('ended', () => { if (this.element.src !== SILENCE) this.next(); });
      this.applyVolumes();
      // Safari разрешает музыку позже, только если элемент уже запускали из касания.
      this.element.src = SILENCE;
      void this.element.play().catch(() => {});
    }
    // На iOS после звонка контекст остаётся «interrupted» — будим его любым касанием.
    if (this.ctx.state !== 'running') void this.ctx.resume();
  }

  applyVolumes() {
    if (!this.ctx) return;
    for (const c of CHANNELS) {
      const k = c === 'music' && this.duck > 0 ? 0.35 : 1;
      const level = this.volumes[c] * k;
      this.buses[c].gain.setTargetAtTime(Number.isFinite(level) ? level : 0.8, this.ctx.currentTime, 0.12);
    }
    this.master.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.05);
  }

  /** Приглушить музыку, пока кто-то говорит. */
  setDucked(on: boolean) {
    this.duck = on ? 1 : 0;
    this.applyVolumes();
  }

  setMuffled(on: boolean) {
    if (this.ctx) this.muffle.frequency.setTargetAtTime(on ? 350 : 20000, this.ctx.currentTime, 0.2);
  }

  setListener(x: number, z: number, yaw: number) { this.listener = { x, z, yaw }; }

  load(url: string): Promise<AudioBuffer | null> {
    const now = performance.now();
    let entry = this.buffers.get(url);
    if (!entry) {
      entry = {
        used: now, seconds: 0,
        data: fetch(url)
          .then((r) => (r.ok && !r.headers.get('content-type')?.startsWith('text/') ? r.arrayBuffer() : Promise.reject()))
          .then((b) => this.ctx!.decodeAudioData(b))
          .then((buf) => { const e = this.buffers.get(url); if (e) e.seconds = buf.duration * buf.numberOfChannels; this.evict(); return buf; })
          .catch(() => null),
      };
      this.buffers.set(url, entry);
    }
    entry.used = now;
    return entry.data;
  }

  /** Освобождает давно не игравшие записи, чтобы не копить память на телефоне. */
  private evict() {
    let total = [...this.buffers.values()].reduce((s, e) => s + e.seconds, 0);
    const old = [...this.buffers.entries()].sort((a, b) => a[1].used - b[1].used);
    for (const [url, e] of old) {
      if (total <= MAX_CACHED_SECONDS) break;
      this.buffers.delete(url);
      total -= e.seconds;
    }
  }

  get cachedSeconds() { return Math.round([...this.buffers.values()].reduce((s, e) => s + e.seconds, 0)); }
  get activeCount() { return this.active.length; }

  /** Список файлов звука: свои из registry.json важнее встроенных. */
  files(name: string): string[] {
    const own = this.registry.sounds[name];
    if (own) return ([] as string[]).concat(own).map((f) => ASSETS + f);
    return (this.manifest[name]?.files ?? []).map((f) => ROOT + f);
  }

  private pick(name: string, list: string[]) {
    let i = Math.floor(Math.random() * list.length);
    if (list.length > 1 && i === this.lastFile.get(name)) i = (i + 1) % list.length;
    this.lastFile.set(name, i);
    return list[i];
  }

  private connect(opts: PlayOptions, channel: Channel) {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    let volume = opts.volume ?? 1;
    let node: AudioNode = gain;
    if (opts.at) {
      const dx = opts.at.x - this.listener.x, dz = opts.at.z - this.listener.z;
      const dist = Math.hypot(dx, dz);
      volume *= 1 / (1 + dist * 0.28);
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = dist < 0.3 ? 0 : Math.max(-0.85, Math.min(0.85, (dx * Math.cos(this.listener.yaw) - dz * Math.sin(this.listener.yaw)) / dist));
        gain.connect(pan);
        node = pan;
      }
    }
    gain.gain.value = volume;
    node.connect(this.buses[channel]);
    return gain;
  }

  play(name: string, opts: PlayOptions = {}) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const list = this.files(name);
    if (!list.length) { this.missing.add(name); return; }
    const now = ctx.currentTime;
    if (now - (this.lastPlayed.get(name) ?? -9) < (GAP[name] ?? 0.05)) return;
    this.lastPlayed.set(name, now);
    this.active = this.active.filter((v) => v.end > now);
    const priority = PRIORITY[name] ?? 2;
    if (this.active.length >= MAX_ACTIVE) {
      const weakest = this.active.reduce((a, b) => (b.priority < a.priority ? b : a));
      if (weakest.priority > priority) return;
      weakest.src?.stop();
      weakest.gain.disconnect();
      this.active.splice(this.active.indexOf(weakest), 1);
    }
    const channel = opts.channel ?? FOLDER_CHANNEL[this.manifest[name]?.folder ?? 'foley'] ?? 'foley';
    const gain = this.connect(opts, channel);
    const voice: Voice = { gain, end: now + 3, priority };
    this.active.push(voice);
    const url = this.pick(name, list);
    const asked = now;
    void this.load(url).then((buf) => {
      if (!buf) return void this.missing.add(name);
      // Поздно загрузившийся короткий звук уже не к месту.
      if (ctx.currentTime - asked > 1.2) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = opts.rate ?? 0.94 + Math.random() * 0.12;
      src.connect(gain);
      src.start();
      voice.src = src;
      voice.end = ctx.currentTime + buf.duration / src.playbackRate.value;
    });
  }

  /** Зацикленный звук (мурлыканье, атмосфера). Возвращает функцию плавной остановки. */
  loop(name: string, opts: PlayOptions = {}): () => void {
    const ctx = this.ctx;
    const list = this.files(name);
    if (!ctx || !list.length) return () => {};
    const channel = opts.channel ?? FOLDER_CHANNEL[this.manifest[name]?.folder ?? 'foley'] ?? 'foley';
    const gain = this.connect(opts, channel);
    let src: AudioBufferSourceNode | null = null;
    let stopped = false;
    void this.load(this.pick(name, list)).then((buf) => {
      if (!buf || stopped) return;
      src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(gain);
      src.start();
    });
    return () => {
      stopped = true;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
      setTimeout(() => { src?.stop(); gain.disconnect(); }, 600);
    };
  }

  /** Один голосовой клип в заданном канале; возвращает источник, чтобы его можно было перебить. */
  async voice(url: string, channel: Channel, rate = 1): Promise<AudioBufferSourceNode | null> {
    const ctx = this.ctx;
    if (!ctx) return null;
    const buf = await this.load(url);
    if (!buf) return null;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    src.connect(this.buses[channel]);
    return src;
  }

  stopEffects() {
    for (const v of this.active) { v.src?.stop(); v.gain.disconnect(); }
    this.active = [];
  }

  // ── плеер ──
  get track(): TrackDef | undefined { return this.registry.music[this.trackIndex]; }

  select(id: string) {
    const i = this.registry.music.findIndex((t) => t.id === id);
    if (i >= 0) this.trackIndex = i;
  }

  /** Любое касание: будит звук и запускает музыку, которую браузер не дал включить сам. */
  gesture() {
    this.unlock();
    if (this.playing && !this.held && this.element.paused) void this.element.play().then(() => { this.trackStatus = ''; this.onMusicChange(); }).catch(() => {});
  }

  /** Музыка меню. Если своей песни ещё нет, играет встроенная. */
  async playMenu(preferred: string) {
    this.unlock();
    this.select(preferred);
    if ((await this.playMusic()) === false) { this.select('track_02'); await this.playMusic(); }
  }

  /** false — у трека нет файла. */
  async playMusic(): Promise<boolean | void> {
    const track = this.track;
    if (!this.ctx || !track) return;
    this.held = false;
    this.element.pause();
    this.playing = true;
    this.trackStatus = '';
    const own = await userTracks.get(track.id);
    let url = own ? URL.createObjectURL(own) : null;
    if (!url && track.file) {
      const head = await fetch(ASSETS + track.file, { method: 'HEAD' }).catch(() => null);
      if (head?.ok && head.headers.get('content-type')?.startsWith('audio')) url = ASSETS + track.file;
    }
    if (this.track !== track || !this.playing) return;
    if (url) {
      this.element.src = url;
      this.element.loop = false;
      await this.element.play().catch(() => (this.trackStatus = 'Браузер не дал включить музыку'));
    } else {
      // Первый трек намеренно ничем не подменяется.
      this.trackStatus = 'Файл песни ещё не добавлен — загрузите его в плеере';
    }
    this.onMusicChange();
    return !!url;
  }

  pauseMusic() {
    this.playing = false;
    this.element.pause();
    this.onMusicChange();
  }

  /** Пауза и продолжение с того же места (для меню и свёрнутой вкладки). */
  holdMusic(on: boolean) {
    this.held = on;
    if (on) this.element.pause();
    else if (this.playing) void this.element.play().catch(() => {});
  }

  next(dir = 1) {
    const n = this.registry.music.length || 1;
    this.trackIndex = (this.trackIndex + dir + n) % n;
    if (this.playing) void this.playMusic();
    this.onMusicChange();
  }
}

/** Файлы, загруженные игроком с устройства (IndexedDB, никуда не отправляются). */
export const userTracks = {
  db(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('matvey31', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('tracks');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  },
  async get(id: string): Promise<Blob | null> {
    try {
      const db = await this.db();
      return await new Promise((resolve) => {
        const req = db.transaction('tracks').objectStore('tracks').get(id);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      });
    } catch { return null; }
  },
  async put(id: string, blob: Blob) {
    const db = await this.db();
    db.transaction('tracks', 'readwrite').objectStore('tracks').put(blob, id);
  },
};
