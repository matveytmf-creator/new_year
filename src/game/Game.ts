import * as THREE from 'three';
import { defaultConfig } from '../../shared/settings.js';
import { computeScore } from '../../shared/scoring.js';
import { modeById } from '../../shared/modes.js';
import { REHEARSAL } from '../../shared/memes.js';
import { AudioEngine } from '../audio/audio';
import { VoiceManager } from '../audio/voice';
import type { Command } from '../audio/speech';
import { Input } from '../engine/input';
import { AutoQuality, guessLevel, LEVELS, type Level, type Prefs } from '../engine/prefs';
import { Cat, type CatAct } from '../actors/cat';
import { Mouse } from '../actors/mouse';
import type { Person } from '../actors/people';
import type { ClipName } from '../actors/animator';
import { Apartment } from '../world/apartment';
import { ROOMS, roomAt, SPOTS } from '../world/catalog';
import { picture, canvasTexture, paint } from '../world/build';
import { Decor } from '../world/decor';
import { Outside } from '../world/outside';
import { moveCircle } from '../engine/physics';
import { drawFace, type Expr } from '../ui/art';
import { Bus, GameClock } from './core';
import { Condition } from './condition';
import { EventSystem, type Action, type Rule } from './events';
import { NoiseModel, TaskManager } from './logic';
import { Player, RADIUS, type Gait } from './player';
import { findTarget, type Target } from './interactions';
import { createProp, type Prop, type PropKind } from './props';
import { Matvey } from './matvey';
import { Director } from './director';
import { SCENES } from './scenes';
import { MemeManager, resolveAsset, type ShownMeme } from './memes';
import { AliceDialog, type AliceWorld } from './alisa-dialog';
import { Album, Phone, photos, thumbnail } from './memory';
import { runScenario, spawnOddities } from './secrets';
import { wireReactions } from './reactions';

export type Config = ReturnType<typeof defaultConfig> & { values: Record<string, any>; events: Record<string, any>; tasks: Record<string, any>; memes: Record<string, any> };
export type Outcome = 'win' | 'timeout' | 'neighbor' | 'deaf' | 'quit';
export type Overlay = { type: 'minigame'; task: string; key: number } | { type: 'alisa' } | { type: 'phone' } | { type: 'computer' } | { type: 'photo' } | null;

export interface RunResult {
  mode: string; outcome: Outcome; gameTime: number; score: number; tasks: { id: string; t: number }[]; bonus: Record<string, number>;
  total: number; done: number; stats: Record<string, number>;
}

export interface UiState {
  running: boolean; paused: boolean; overlay: Overlay; meme: ShownMeme | null; syncMeme: ShownMeme | null; result: RunResult | null;
  toasts: { id: number; text: string }[]; subtitle: string; face: { expr: Expr; id: number } | null;
  timeLeft: number; tasks: { id: string; icon: string; title: string; hint: string; kind: string; done: boolean; progress: number; count: number }[];
  stamina: number; noise: number; neighbor: number | null; target: Target | null; room: string; gait: Gait;
  effects: string[]; strokes: { n: number; need: number; left: number } | null; carrying: string; meowing: boolean;
  night: boolean; canFinish: boolean; fps: number;
  cutscene: { id: string; title: string } | null; video: { id: string; url: string | null } | null; fade: number; credits: boolean;
  cam: { x: number; y: number; w: number; h: number } | null; unread: number; clockText: string;
}

export class Game {
  bus = new Bus();
  clock = new GameClock();
  audio = new AudioEngine();
  voice = new VoiceManager(this.audio);
  camera = new THREE.PerspectiveCamera(72, 1, 0.05, 60);
  scene = new THREE.Scene();
  renderer: THREE.WebGLRenderer;
  input: Input;
  player: Player;
  apartment!: Apartment;
  decor!: Decor;
  outside: Outside;
  matvey = new Matvey();
  director: Director;
  memes: MemeManager;
  alice = new AliceDialog();
  album = new Album();
  phone = new Phone();
  cat: Cat;
  mouse: Mouse;
  guests: Person[] = [];
  neighbor: Person | null = null;
  events: EventSystem;
  tasks: TaskManager;
  noise: NoiseModel;
  config: Config = defaultConfig() as Config;
  mode = 'classic';
  private base: Config = this.config;
  liveValues: Record<string, any> = {};
  props: Prop[] = [];
  carrying = { trash: 0, clutter: 0 };
  treeDown = false;
  treeBalls = 0;
  treeLights = false;
  bonus: Record<string, number> = {};
  slowmo = 0;
  private stats: Record<string, number> = {};
  private effects = new Set<string>();
  private litOnce = new Set<number>();
  private slipLock = 0;
  state = new Condition();
  candle = new THREE.PointLight(0xff9a3c, 0, 4, 1.6);
  private fridgeOpens = 0;
  private strokes = 0;
  private strokeAt = 0;
  private lastStroke = -9;
  private stare = { id: '', time: 0 };
  private mirrors: { canvas: CanvasRenderingContext2D; tex: THREE.CanvasTexture; kind: 'hall' | 'bed'; until: number; chad: number }[] = [];
  private mirrorTimer = 0;
  private flashlight = new THREE.SpotLight(0xfff4d8, 0, 9, 0.55, 0.5, 1);
  private ending: { t: number; outcome: Outcome } | null = null;
  private quality: AutoQuality;
  level: Level = 'medium';
  private raf = 0;
  private last = 0;
  private uiTimer = 0;
  private realTime = 0;
  private ids = 0;
  private flags = { half: false, minute: false, sixseven: false };
  private delayed: { at: number; fn: () => void }[] = [];
  private alone = 50;
  private aliceAsk = 110;
  photoFilter = '';
  private photoRequest: string | null = null;
  private sceneLoop: (() => void) | null = null;
  private sceneMusic: AudioBufferSourceNode | null = null;
  private listeners = new Set<() => void>();
  ui: UiState = {
    running: false, paused: false, overlay: null, meme: null, syncMeme: null, result: null, toasts: [], subtitle: '', face: null,
    timeLeft: 600, tasks: [], stamina: 1, noise: 0, neighbor: null, target: null, room: '', gait: 'walk',
    effects: [], strokes: null, carrying: '', meowing: false, night: false, canFinish: false, fps: 60,
    cutscene: null, video: null, fade: 0, credits: false, cam: null, unread: 0, clockText: '23:50',
  };

  constructor(private canvas: HTMLCanvasElement, public prefs: Prefs) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2, powerPreference: 'high-performance' });
    this.input = new Input(canvas);
    this.quality = new AutoQuality(guessLevel());
    this.player = new Player(this.input, {
      bus: this.bus,
      values: this.liveValues,
      effect: (id) => this.effects.has(id),
      recovery: () => this.state.recovery,
      step: (surface, gait) => this.audio.play(gait === 'sprint' ? 'stomp' : surface, { volume: { walk: 0.35, run: 0.6, sprint: 0.9 }[gait] }),
      noise: (n) => this.noise.add(n),
      sound: (name) => this.audio.play(name),
    });
    const at = (name: string, p: { x: number; z: number }) => this.audio.play(name, { at: p });
    this.cat = new Cat(at);
    this.mouse = new Mouse(at);
    this.cat.onAct = (act) => this.catActed(act);
    this.mouse.onSpotted = () => this.bus.emit('MOUSE_SPOTTED');
    this.outside = new Outside({ sound: (name, p, volume) => this.ui.running && this.audio.play(name, { at: p, volume }), random: Math.random });
    this.director = new Director(this);
    this.tasks = new TaskManager(this.bus, this.clock);
    this.noise = new NoiseModel(this.bus, () => this.config.values as any);
    this.events = new EventSystem(this.bus, this.clock, {
      run: (a, r) => this.run(a, r),
      param: (n) => this.param(n),
      overrides: () => this.overrides(),
      options: () => {
        const v = this.config.values as any;
        return { ...v, randomEvents: v.randomEvents && v.incidentIntensity > 0, eventEvery: v.eventEvery / this.state.trouble / Math.max(0.1, v.incidentIntensity) };
      },
    });
    this.memes = new MemeManager(this);
    this.voice.onStart = (u) => {
      this.publish({ subtitle: this.prefs.subtitles ? this.voice.subtitle : '' });
      if (u.speaker === 'matvey') { this.matvey.talking = true; this.matvey.show = Math.max(this.matvey.show, u.until - performance.now() / 1000); }
    };
    this.voice.onEnd = () => { this.matvey.talking = false; this.publish({ subtitle: '' }); };
    this.wire();
    wireReactions(this);
    this.setConfig(this.config);
    this.buildWorld();
    this.applyPrefs(prefs);
    this.input.onKey = (code) => this.key(code);
    this.input.onClick = () => this.interact(0);
    window.addEventListener('resize', this.resize);
    document.addEventListener('visibilitychange', this.visibility);
    document.addEventListener('pointerlockchange', this.lockChange);
    this.resize();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.input.dispose();
    this.events.dispose();
    this.memes.dispose();
    this.voice.stop();
    this.audio.pauseMusic();
    window.removeEventListener('resize', this.resize);
    document.removeEventListener('visibilitychange', this.visibility);
    document.removeEventListener('pointerlockchange', this.lockChange);
    this.renderer.dispose();
  }

  // ── связь с интерфейсом ─────────────────────────────────────────────
  subscribe = (fn: () => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; };
  snapshot = () => this.ui;
  publish(patch: Partial<UiState> = {}) {
    this.ui = { ...this.ui, ...patch };
    this.listeners.forEach((f) => f());
  }

  /** Таймер интерфейса: в отличие от setTimeout стоит, пока игра на паузе. */
  private later(seconds: number, fn: () => void) { this.delayed.push({ at: seconds, fn }); }

  toast(text: string) {
    const id = ++this.ids;
    this.publish({ toasts: [...this.ui.toasts.slice(-2), { id, text }] });
    this.later(4.5, () => this.publish({ toasts: this.ui.toasts.filter((t) => t.id !== id) }));
  }

  private face(expr: Expr) {
    this.matvey.react(null, expr, 2.2);
    if (this.prefs.pip) return;
    const id = ++this.ids;
    this.publish({ face: { expr, id } });
    this.later(2.2, () => this.ui.face?.id === id && this.publish({ face: null }));
  }

  showSync(meme: ShownMeme) {
    this.publish({ syncMeme: meme });
    this.later(meme.seconds, () => this.ui.syncMeme?.key === meme.key && this.publish({ syncMeme: null }));
  }

  clockText() {
    const elapsed = Math.floor((this.clock.time / Math.max(1, this.liveValues.roundSeconds)) * 600);
    return `23:${50 + Math.min(9, Math.floor(elapsed / 60))}`;
  }

  // ── настройки ───────────────────────────────────────────────────────
  setConfig(base: Config) {
    this.base = base;
    const config = { ...base, values: { ...base.values, ...modeById(this.mode).apply(base.values) } } as Config;
    this.config = config;
    this.events.setCustom((config as any).custom ?? []);
    const v = config.values;
    // Длительность, задания и сложность фиксируются на раунд, остальное действует сразу.
    const frozen = this.ui.running ? { roundSeconds: this.liveValues.roundSeconds, taskDifficulty: this.liveValues.taskDifficulty } : {};
    Object.assign(this.liveValues, v, frozen);
    this.apartment?.setTime(v.timeOfDay);
    if (this.apartment) this.scene.background = new THREE.Color(this.apartment.skyColor);
    this.applyVolumes();
    this.publish({ night: v.timeOfDay === 'night' });
  }

  private overrides() {
    const v = this.config.values;
    const out = { ...this.config.events };
    const off = (id: string) => (out[id] = { ...out[id], enabled: false });
    for (const r of this.events?.rules ?? []) {
      if (!v.scenariosEnabled && r.id.startsWith('sc_')) off(r.id);
      if (v.alisaChatter <= 0 && (r.id === 'r_alisaRandom' || r.id === 'r_alisaSong')) off(r.id);
      if (!v.mouseEnabled && r.id.startsWith('r_mouse')) off(r.id);
    }
    return out;
  }

  applyVolumes() {
    const v = this.config.values, p = this.prefs;
    this.audio.volumes = {
      music: v.musicVolume * p.music, alisa: v.voiceVolume * p.voice, matvey: v.voiceVolume * p.matvey,
      animals: v.sfxVolume * p.animals, ambience: v.sfxVolume * p.ambience * 0.8, foley: v.sfxVolume * p.sfx,
      memes: v.memeVolume * p.memes, cutscene: v.sfxVolume * p.cutscene,
    };
    this.audio.applyVolumes();
    this.voice.matveyEnabled = p.matveyOn && v.matveyVoice !== false;
    this.voice.chatter = v.matveyChatter || 0.01;
  }

  applyPrefs(prefs: Prefs) {
    this.prefs = prefs;
    this.applyQuality(prefs.quality === 'auto' ? this.quality.level : prefs.quality);
    this.applyVolumes();
    this.player.effects = prefs.effects;
  }

  private applyQuality(level: Level) {
    this.level = level;
    const q = LEVELS[level];
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, q.pixelRatio));
    this.renderer.shadowMap.enabled = q.shadows && this.config.values.shadowsAllowed;
    this.apartment.sun.castShadow = this.renderer.shadowMap.enabled;
    this.apartment.setQuality(q.lamps);
    this.scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true; });
    this.resize();
  }

  private resize = () => {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };
  private visibility = () => {
    if (document.hidden) {
      this.clock.pause('hidden');
      // После звонка или сворачивания игрок возвращается в меню паузы и продолжает касанием.
      if (this.ui.running && !this.ui.paused && !this.director.active && !this.ui.credits) this.pause(true);
      void this.audio.ctx?.suspend();
    } else {
      this.clock.resume('hidden');
      void this.audio.ctx?.resume();
      this.last = performance.now();
    }
  };
  private lockChange = () => {
    // Esc снимает захват мыши — это пауза (если не открыто что-то поверх игры).
    if (!document.pointerLockElement && this.ui.running && !this.ui.overlay && !this.ui.meme && !this.ending && !this.director.active) this.pause(true);
  };

  // ── раунд ───────────────────────────────────────────────────────────
  private buildWorld() {
    this.disposeWorld();
    this.clearGuests();
    this.apartment = new Apartment(this.config.values.decorDensity);
    this.decor = new Decor(this.apartment);
    this.scene.clear();
    this.scene.add(this.apartment.root, this.cat.node, this.mouse.node, this.camera, this.outside.group);
    this.matvey.human.group.visible = false;
    this.scene.add(this.matvey.human.group);
    this.scene.background = new THREE.Color(this.apartment.skyColor);
    this.candle.position.set(3.02, 1.15, 3.2);
    this.scene.add(this.candle);
    this.flashlight.position.set(0.15, -0.1, 0);
    this.flashlight.target.position.set(0, -0.1, -1);
    this.camera.add(this.flashlight, this.flashlight.target);
    this.mirrors = (['hall', 'bed'] as const).map((kind) => {
      const [w, h] = kind === 'hall' ? [0.54, 0.82] : [0.56, 1.4];
      const tex = canvasTexture(192, Math.round((192 * h) / w), (c) => { c.fillStyle = '#a9c3cc'; c.fillRect(0, 0, 192, 512); });
      const mesh = picture(w, h, tex);
      mesh.position.set(0, kind === 'hall' ? 1.4 : 1.0, 0.025);
      this.apartment.objects.get(kind === 'hall' ? 'hallMirror' : 'mirror')!.node.add(mesh);
      return { canvas: (tex.image as HTMLCanvasElement).getContext('2d')!, tex, kind, until: 0, chad: 0 };
    });
    this.apartment.setTime(this.config.values.timeOfDay);
  }

  /** Освобождает видеопамять прошлого раунда (общий материал предметов остаётся). */
  private disposeWorld() {
    this.apartment?.root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      for (const m of ([] as THREE.Material[]).concat(mesh.material)) {
        if (m === paint) continue;
        (m as THREE.MeshBasicMaterial).map?.dispose();
        m.dispose();
      }
    });
  }

  clearGuests() {
    for (const p of this.guests) { this.scene.remove(p.node); p.human.dispose(); }
    this.guests = [];
    if (this.neighbor) { this.scene.remove(this.neighbor.node); this.neighbor.human.dispose(); this.neighbor = null; }
  }

  /** Фон квартиры: гудит холодильник, тикают часы. */
  private ambient() {
    this.clock.after(6 + Math.random() * 8, () => {
      const r = Math.random();
      if (r < 0.5) this.audio.play('hum', { at: { x: 9, z: 3.9 }, volume: 0.45, channel: 'ambience' });
      else if (r < 0.7) this.audio.play('tick', { at: { x: 0.6, z: 4.4 }, volume: 0.6 });
      else if (r < 0.85) this.audio.play('creak', { at: { x: Math.random() * 9, z: Math.random() * 10 }, volume: 0.35 });
      this.ambient();
    }, 'ambient');
  }

  /** То, что происходит само, когда игрок проходит мимо. */
  private underfoot(dt: number) {
    const p = this.player.pos;
    // Кот, легший поперёк прохода, действительно мешает.
    if (this.cat.state === 'block' && !this.cat.moving) {
      const dx = p.x - this.cat.pos.x, dz = p.z - this.cat.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.45 && d > 0.001) moveCircle(p, (dx / d) * (0.45 - d), (dz / d) * (0.45 - d), RADIUS, this.apartment.colliders, dt);
    }
    this.slipLock -= dt;
    if (this.slipLock > 0 || this.player.speed < 0.5) return;
    const near = (x: number, z: number) => Math.hypot(p.x - x, p.z - z) < 0.36;
    const slippers = this.apartment.objects.get('slippers')!.node.position;
    if (near(slippers.x, slippers.z)) { this.slipLock = 8; this.bus.emit('DETAIL:d_slipper'); }
    if (this.props.some((x) => x.kind === 'puddle' && near(x.node.position.x, x.node.position.z))) {
      this.slipLock = 4;
      this.audio.play('slide');
      if (this.player.gait !== 'walk') this.player.fall();
    }
  }

  start(mode = this.mode) {
    this.mode = mode;
    this.audio.unlock();
    this.ui = { ...this.ui, running: false };
    this.setConfig(this.base);
    this.clock.reset();
    Object.assign(this.liveValues, this.config.values);
    const v = this.config.values;
    this.buildWorld();
    this.applyQuality(this.prefs.quality === 'auto' ? this.quality.level : this.prefs.quality);
    this.effects.clear();
    this.litOnce.clear();
    this.delayed = [];
    this.slipLock = this.slowmo = 0;
    this.audio.stopEffects();
    this.stopSceneMusic();
    this.audio.setMuffled(false);
    this.voice.reset();
    this.events.reset();
    this.noise.reset();
    this.player.reset();
    this.input.clear();
    this.input.enabled = true;
    this.director.reset();
    this.memes.reset();
    this.matvey.reset();
    this.alice.reset();
    this.album.reset();
    this.phone.reset();
    this.tasks.start(v.mainTaskCount, v.extraTaskCount, this.config.tasks);
    this.props = [];
    this.carrying = { trash: 0, clutter: 0 };
    this.treeDown = false;
    this.treeBalls = 0;
    this.treeLights = false;
    this.flying = [];
    this.animations = [];
    this.bonus = {};
    this.stats = { bumps: 0, falls: 0, toes: 0, fridge: 0, knocks: 0, meows: 0 };
    this.state.reset();
    this.fridgeOpens = this.strokes = 0;
    this.lastStroke = -9;
    this.candle.intensity = 0;
    this.candle.visible = false;
    this.ending = null;
    this.alone = 45;
    this.aliceAsk = 100;
    this.flags = { half: false, minute: false, sixseven: false };
    if (this.tasks.get('clutter')) this.spawnProps('clutter', 6);
    if (this.tasks.get('trash')) this.spawnProps('trash', 4);
    if (v.odditiesEnabled) spawnOddities(this);
    if (v.timeOfDay === 'night' && v.nightBlackout) {
      this.apartment.lampsOn = false;
      this.flashlight.intensity = 9;
    } else this.flashlight.intensity = 0;
    this.cat.reset();
    this.mouse.command('hidden', this.cat.pos);
    this.mouse.node.scale.setScalar(1);
    this.scheduleMeow(40);
    this.ambient();
    this.publish({
      running: true, paused: false, overlay: null, meme: null, syncMeme: null, result: null, toasts: [], subtitle: '', face: null,
      cutscene: null, video: null, fade: 0, credits: false, unread: 0, clockText: '23:50',
    });
    this.input.lock();
    this.audio.select(v.defaultTrack);
    void this.audio.playMusic();
    this.clock.after(1.2, () => { this.matvey.react('stretch', 'joy', 3.5); this.voice.say('m_greet', { force: true }); });
    this.clock.after(5.5, () => this.voice.say('a_hello'));
    this.toast(this.apartment.lampsOn ? '31 декабря. Список дел слева. Поехали!' : 'Выбило пробки! Фонарик включён, щиток — выключатель в коридоре.');
    if (!this.apartment.lampsOn) this.clock.after(4, () => this.voice.say('m_dark'));
  }

  pause(on: boolean) {
    if (!this.ui.running || this.ui.paused === on) return;
    if (on) { this.clock.pause('menu'); this.input.clear(); this.voice.stop(); this.audio.holdMusic(true); document.exitPointerLock?.(); }
    else {
      this.clock.resume('menu');
      this.audio.unlock();
      this.audio.holdMusic(false);
      if (!this.director.active) this.input.lock();
      this.last = performance.now();
    }
    this.input.enabled = !on && !this.director.active;
    this.publish({ paused: on });
  }

  quit() { this.finish('quit'); }

  finish(outcome: Outcome) {
    if (!this.ui.running) return;
    this.input.enabled = false;
    this.input.clear();
    document.exitPointerLock?.();
    const gameTime = Math.round(Math.min(this.clock.time, this.liveValues.roundSeconds) * 10) / 10;
    if (this.stats.knocks === 0 && gameTime > 120) this.bonus.quiet = 1;
    const log = { outcome, gameTime, tasks: [...this.tasks.completed], bonus: { ...this.bonus } };
    const result: RunResult = {
      ...log, mode: this.mode, score: computeScore(log, { ...this.config, values: this.liveValues } as any),
      total: this.tasks.list.filter((t) => t.def.kind !== 'hidden').length, done: this.tasks.list.filter((t) => t.done && t.def.kind !== 'hidden').length,
      stats: { ...this.stats, cleanliness: Math.round(this.state.cleanliness), mood: Math.round(this.state.mood) },
    };
    this.director.reset();
    this.voice.stop();
    this.stopSceneMusic();
    this.audio.setMuffled(false);
    this.clearGuests();
    this.matveyOffStage();
    this.effects.clear();
    this.audio.play(outcome === 'win' ? 'win' : 'lose');
    this.audio.pauseMusic();
    this.publish({ running: false, result, overlay: null, meme: null, syncMeme: null, paused: false, cutscene: null, video: null, fade: 0, credits: false, cam: null, subtitle: '' });
  }

  // ── события ─────────────────────────────────────────────────────────
  private wire() {
    const b = this.bus;
    b.on('TASK_DONE', (t) => { this.audio.play('task'); this.toast(`✔ ${t.def.title}`); if (t.def.kind === 'hidden') this.toast('Секретное задание выполнено!'); });
    b.on('TASK_ADDED', (d) => { this.audio.play('notify'); this.toast(`Новое поручение: ${d.title}`); });
    b.on('ALL_MAIN_DONE', () => this.toast('Всё главное готово! Нажмите «Встретить Новый год» (Enter).'));
    b.on('NEIGHBOR_ARRIVED', () => { this.bus.emit('NEIGHBOR_HIT_PREPARE'); this.director.play(SCENES.neighbor, true); });
    b.on('NOISE_THRESHOLD_EXCEEDED', () => this.stats.knocks++);
    b.on('LOSE_DEAF', () => { this.clock.pause('scene'); this.ending = { t: 0, outcome: 'deaf' }; this.input.enabled = false; });
    b.on('EGG', () => (this.bonus.egg = (this.bonus.egg ?? 0) + 1));
    b.on('TIKTOK_DONE', () => this.tasks.complete('tiktok'));
    b.on('MUSIC_NEXT', () => this.audio.next());
    b.on('FRIDGE_OPENED', () => {
      this.stats.fridge = ++this.fridgeOpens;
      if (this.fridgeOpens === 3 || this.fridgeOpens === 6) b.emit(`FRIDGE_OPENED_${this.fridgeOpens}`);
    });
    b.on('SPICY_FOOD_EATEN', () => this.state.change('satiety', 20));
    b.on('TOE_HIT', () => { this.state.change('mood', -15); this.stats.toes++; });
    b.on('PLAYER_FELL', () => {
      this.state.change('mood', -12);
      this.stats.falls++;
      this.effect('stun', this.liveValues.stunSeconds);
      this.clock.after(this.liveValues.stunSeconds, () => this.audio.play('recover'), 'recover');
    });
    b.on('CAT_CALMED', () => this.state.change('mood', 20));
    b.on('CAT_FAILED', () => this.state.change('mood', -10));
    b.on('TREE_FELL', () => { this.state.change('chaos', 30); this.state.change('mood', -10); });
    b.on('TASK_DONE', () => { this.state.change('mood', 6); this.state.change('cleanliness', 8); });
    b.on('TASK_UNDONE', () => { this.state.change('chaos', 15); this.state.change('cleanliness', -8); });
    b.on('DETAIL:d_sofaSit', () => this.state.change('fatigue', -60));
    b.on('DETAIL:d_bed', () => this.state.change('fatigue', -100));
    b.on('BUMP', ({ id, speed, rocket }) => {
      this.stats.bumps++;
      if (id === 'tree' && !this.treeDown && (rocket || (speed > this.liveValues.runSpeed && Math.random() < 0.5))) this.fellTree();
      if (id === 'table' && rocket) this.tasks.undo('table');
    });
    b.on('TASK_UNDONE', (t) => this.resetVisual(t.def.id));
  }

  private param(name: string): unknown {
    if (name.startsWith('done:')) return this.tasks.isDone(name.slice(5));
    const map: Record<string, unknown> = {
      noise: this.noise.level, stamina: this.player.stamina, satiety: this.state.satiety, fatigue: this.state.fatigue,
      mood: this.state.mood, chaos: this.state.chaos, cleanliness: this.state.cleanliness,
      room: roomAt(this.player.pos.x, this.player.pos.z), timeLeft: this.liveValues.roundSeconds - this.clock.time,
    };
    return map[name];
  }

  context() { return { player: this.player.pos, mouse: this.mouse.pos }; }

  /** Выполняет одно последствие из описания события. */
  private run([kind, a, b]: Action, rule: Rule) {
    if (rule.random && kind !== 'sound') this.incident(rule);
    switch (kind) {
      case 'sound': return this.audio.play(a);
      case 'say': case 'alisa': case 'matvey': return void this.voice.say(a, a.startsWith('n_') || kind === 'alisa' ? { force: true } : {});
      case 'toast': return this.toast(a);
      case 'face': return this.face(a);
      case 'meme': { const def = this.memes.events.find((m) => m.id === a); if (def) this.memes.fire(def); return; }
      case 'emit': return this.bus.emit(a);
      case 'effect': return this.effect(a, typeof b === 'string' ? this.liveValues[b] : b * this.liveValues.eventDurationScale);
      case 'noise': return this.noise.add(a);
      case 'shake': return void (this.player.shake = this.prefs.effects ? a : a * 0.25);
      case 'param':
        if (a === 'stamina') this.player.stamina = Math.min(this.liveValues.staminaMax, this.player.stamina + b);
        else if (a === 'catIrritation') this.cat.calm = 0;
        else this.state.change(a, b);
        return;
      case 'cat':
        if (a === 'meow') return this.audio.play('meow', { at: this.cat.pos });
        if (a === 'stare' && rule.random && this.director.count('catStare') === 0 && this.director.play(SCENES.catStare)) return;
        return this.cat.command(a === 'look' ? 'stare' : a, this.context());
      case 'mouse':
        if (!this.config.values.mouseEnabled) return;
        if (a === 'steal' && this.treeBalls > 0) this.setTreeBalls(this.treeBalls - 1);
        this.mouse.command(a, this.cat.pos);
        if (a === 'steal') this.bus.emit('MOUSE_LOOT');
        return;
      case 'task': this.tasks.add(a); if (a === 'floor') this.spawnProps('puddle', 1); if (a === 'neighborSorry') this.spawnProps('parcel', 2); return;
      case 'undo': return void this.tasks.undo(a);
      case 'obj': return this.animate(a, b);
      case 'anim': return this.gesture(a);
      case 'wobble': return this.decor.wobble(a, b ?? 1);
      case 'flap': return this.decor.flap(a);
      case 'drop': { const o = this.apartment.objects.get(a); if (o) { const c = o.box.getCenter(new THREE.Vector3()); this.decor.drop(c.x, Math.max(0.5, o.box.max.y), c.z, 0xc9ced4); } return; }
      case 'album': return this.album.add(rule.id, a);
      case 'scenario': return runScenario(this, a);
      case 'scene': return void this.playScene(a);
      case 'tv': return this.tv(a);
      case 'lights':
        if (a === 'flicker') return this.apartment.setFlicker(true);
        if (a === 'normal') return this.apartment.setFlicker(false);
        this.apartment.lampsOn = !this.apartment.lampsOn;
        if (this.apartment.lampsOn) this.flashlight.intensity = 0;
        return;
    }
  }

  private lastIncident = -9;
  private incident(rule: Rule) {
    if (this.clock.time - this.lastIncident < 1) return;
    this.lastIncident = this.clock.time;
    this.bus.emit('INCIDENT', rule.id);
  }

  /** Жест Матвея по действию игрока. */
  gesture(name: ClipName) {
    if (!this.config.values.animationsEnabled) return;
    this.matvey.react(name, this.state.face as Expr, name === 'interact' || name === 'pickUp' ? 1.3 : 3);
  }

  playScene(id: string) {
    const scene = SCENES[id];
    if (!scene) return false;
    if (this.director.play(scene)) return true;
    if (id === 'catWaltz') this.toast('Кат-сцены выключены: кот и мышь танцуют в вашем воображении.');
    return false;
  }

  effect(id: string, seconds: number) {
    this.clock.cancel(`fx:${id}`);
    this.effects.add(id);
    if (id === 'deaf') this.audio.setMuffled(true);
    if (id === 'rocket') {
      const loop = () => { if (this.effects.has('rocket')) { this.audio.play('rocketLoop'); this.clock.after(0.9, loop, 'fx:rocket'); } };
      loop();
    }
    this.clock.after(seconds, () => {
      this.effects.delete(id);
      this.clock.cancel(`fx:${id}`);
      this.bus.emit(`EFFECT_END:${id}`);
    }, `fx:${id}`);
  }

  // ── кот ─────────────────────────────────────────────────────────────
  private scheduleMeow(delay?: number) {
    const v = this.liveValues;
    if (v.catIrritation <= 0) return;
    const wait = delay ?? (v.catMeowEvery / v.catIrritation) * (0.75 + Math.random() * 0.5);
    this.clock.after(wait, () => {
      if (this.cat.calm > 0 || this.cat.state === 'meow') return this.scheduleMeow(this.cat.calm + 5);
      this.cat.command('meow', this.context());
      this.stats.meows++;
      this.strokes = 0;
      this.toast(`Кот орёт! Погладьте его ${v.catStrokes} раз за ${v.catStrokeWindow} секунд.`);
      this.bus.emit('CAT_MEOW');
    }, 'meow');
  }

  stroke() {
    const t = this.clock.time;
    if (t - this.lastStroke < 0.45 || this.clock.paused) return;
    this.lastStroke = t;
    this.cat.pet = 0.45;
    this.gesture('pickUp');
    this.audio.play('purr', { at: this.cat.pos, volume: 0.7 });
    if (this.cat.state !== 'meow') return;
    const need = this.liveValues.catStrokes, window_ = this.liveValues.catStrokeWindow;
    if (this.strokes === 0) {
      this.strokeAt = t;
      this.clock.after(window_, () => { this.strokes = 0; this.bus.emit('CAT_FAILED'); }, 'strokes');
    }
    this.strokes++;
    if (this.strokes < need) return;
    this.clock.cancel('strokes');
    this.strokes = 0;
    this.cat.state = 'sit';
    this.cat.calm = this.liveValues.catCalmSeconds;
    this.bonus.catCalmed = (this.bonus.catCalmed ?? 0) + 1;
    this.bus.emit('CAT_CALMED');
    this.tasks.complete('catHug');
    this.clock.cancel('meow');
    this.scheduleMeow();
  }

  private inView(p: THREE.Vector3, max = 5) {
    if (p.distanceTo(this.camera.position) > max) return false;
    const v = p.clone().setY(p.y + 0.25).project(this.camera);
    return v.z < 1 && Math.abs(v.x) < 0.85 && Math.abs(v.y) < 0.9;
  }

  private catActed(act: CatAct) {
    if (!this.ui.running || this.director.active) return;
    // Мем появляется только когда игрок действительно видит эту позу.
    if (this.inView(this.cat.pos)) this.bus.emit(`CAT_ACT:${act}`);
  }

  /** Репетиция: выполнить анимацию персонажа перед камерой. */
  perform(actor: 'cat' | 'player', anim: string) {
    if (!this.ui.running) return;
    if (actor === 'cat' && REHEARSAL.cat.includes(anim)) {
      const f = this.camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize();
      this.cat.command('scene', this.context());
      this.cat.pos.set(this.player.pos.x + f.x * 1.4, 0, this.player.pos.z + f.z * 1.4);
      this.cat.face(this.player.pos, 1);
      this.cat.perform(anim as CatAct);
      this.director.accent(() => this.cat.pos.clone().setY(0.35), 3, 14);
      this.later(4.5, () => { if (this.cat.state === 'scene') this.cat.state = 'sit'; });
    }
    if (actor === 'player' && REHEARSAL.player.includes(anim)) this.matvey.react(anim as ClipName, 'joy', 4, 3.5);
  }

  // ── предметы и задания ──────────────────────────────────────────────
  private spawnProps(kind: PropKind, count: number, spots?: [number, number][]) {
    const free = (spots ?? [...SPOTS].sort(() => Math.random() - 0.5)).slice(0, count);
    free.forEach(([x, z], i) => {
      const prop = createProp(kind, i, x, z, (p) => this.useProp(p));
      this.props.push(prop);
      this.apartment.root.add(prop.node);
    });
  }

  removeProp(p: Prop) {
    this.apartment.root.remove(p.node);
    this.props = this.props.filter((x) => x !== p);
  }

  private useProp(p: Prop) {
    if (p.kind === 'puddle') {
      this.audio.play('scrub');
      this.gesture('pickUp');
      p.hits++;
      p.node.scale.multiplyScalar(0.7);
      if (p.hits >= 3) { this.removeProp(p); this.tasks.advance('floor'); }
      return;
    }
    this.audio.play('rustle');
    this.gesture('pickUp');
    this.removeProp(p);
    if (p.kind === 'parcel') { this.carrying.trash++; this.stats.parcels = (this.stats.parcels ?? 0) + 1; }
    else if (p.kind === 'trash' || p.kind === 'clutter') this.carrying[p.kind]++;
    this.voice.say('m_found');
  }

  binTrash() {
    this.audio.play('bin');
    this.gesture('interact');
    for (; this.carrying.trash > 0; this.carrying.trash--) {
      // Сначала закрываем поручение прохожего, остальное идёт в обычный мусор.
      if (this.tasks.open('neighborSorry')) this.tasks.advance('neighborSorry');
      else this.tasks.advance('trash');
    }
  }

  stash() {
    this.audio.play('thud');
    this.gesture('pickUp');
    for (; this.carrying.clutter > 0; this.carrying.clutter--) this.tasks.advance('clutter');
  }

  throwOut() {
    const n = this.carrying.trash;
    this.carrying.trash = 0;
    this.gesture('wave');
    this.tossBag();
    this.stats.thrown = (this.stats.thrown ?? 0) + 1;
    // Выброшенное «возвращают» к входной двери.
    this.spawnProps('trash', n, [[8.6, 5.1], [8.0, 5.0], [9.0, 5.1], [7.6, 5.3], [8.4, 4.8], [8.9, 4.8]]);
    this.bus.emit('TRASH_OUT_WINDOW');
  }

  private flying: { mesh: THREE.Mesh; v: THREE.Vector3; t: number }[] = [];

  /** Пакет кувыркается от игрока в сторону окна и падает за ним. */
  private tossBag() {
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17), new THREE.MeshLambertMaterial({ color: 0x2b2d33 }));
    mesh.position.copy(this.camera.position).y -= 0.25;
    const v = this.camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(2.6).setY(1.8);
    this.scene.add(mesh);
    this.flying.push({ mesh, v, t: 0 });
  }

  private updateFlying(dt: number) {
    for (const f of this.flying) {
      f.t += dt;
      f.v.y -= 4 * dt;
      f.mesh.position.addScaledVector(f.v, dt);
      f.mesh.rotation.x += dt * 8;
      f.mesh.rotation.z += dt * 5;
      if (f.t > 1.6) this.scene.remove(f.mesh);
    }
    this.flying = this.flying.filter((f) => f.t <= 1.6);
  }

  toggleCandle() {
    this.candle.intensity = this.candle.intensity ? 0 : 3.5;
    this.candle.visible = this.candle.intensity > 0; // погашенная свеча не нагружает отрисовку
    this.gesture('interact');
    this.audio.play('click');
  }

  toggleTreeLights() {
    this.treeLights = !this.treeLights;
    this.gesture('interact');
    this.audio.play('click');
  }

  toggleDoor(id: string) {
    const d = this.apartment.doors.get(id)!;
    // Не закрываем дверь по игроку.
    const c = d.collider, p = this.player.pos;
    if (d.target && p.x > c.minX - 0.3 && p.x < c.maxX + 0.3 && Math.abs(p.z - (c.minZ + c.maxZ) / 2) < 0.4) return this.toast('Отойдите из проёма.');
    d.target = d.target ? 0 : 1;
    this.gesture('interact');
    this.audio.play(d.target ? 'door' : 'doorClose', { at: { x: c.minX, z: c.minZ } });
  }

  toggleGarland(i: number) {
    const on = !this.apartment.garlandOn[i];
    this.apartment.garlandOn[i] = on;
    this.audio.play('click');
    this.gesture('reachHigh');
    // Щёлкать одну и ту же гирлянду ради зачёта бесполезно.
    if (on && !this.litOnce.has(i)) { this.litOnce.add(i); this.tasks.advance('lights'); }
  }

  tv(mode: 'on' | 'off' | 'toggle' | 'static' | 'weird') {
    const screen = this.apartment.objects.get('tv')!.node.getObjectByName('screen') as THREE.Mesh;
    const material = screen.material as THREE.MeshBasicMaterial;
    const on = mode === 'toggle' ? !screen.userData.on : mode !== 'off';
    screen.userData.on = on;
    material.map?.dispose();
    material.map = !on ? null : canvasTexture(256, 144, (c) => {
      if (mode === 'static') {
        for (let i = 0; i < 2500; i++) { c.fillStyle = Math.random() < 0.5 ? '#eee' : '#222'; c.fillRect(Math.random() * 256, Math.random() * 144, 4, 3); }
        return;
      }
      c.textAlign = 'center';
      if (mode === 'weird') {
        const shows: [string, string, string][] = [['#2f6b45', '🥒', 'КАНАЛ «ОГУРЕЦ»'], ['#7a1f30', '🐈', 'ПРЯМОЙ ЭФИР: КОТ СПИТ'], ['#3b2b6b', '🥗', 'ОЛИВЬЕ. СЕЗОН 14'], ['#1f4a5c', '🧦', 'ГДЕ ВТОРОЙ НОСОК?']];
        const [bg, icon, title] = shows[Math.floor(Math.random() * shows.length)];
        c.fillStyle = bg; c.fillRect(0, 0, 256, 144);
        c.font = '58px sans-serif'; c.fillText(icon, 128, 78);
        c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.fillText(title, 128, 122);
        return;
      }
      c.fillStyle = '#1c2a6b'; c.fillRect(0, 0, 256, 144);
      c.fillStyle = '#ffd23f'; c.font = 'bold 30px sans-serif'; c.fillText('С НОВЫМ', 128, 60); c.fillText('ГОДОМ?', 128, 96);
      c.fillStyle = '#fff'; c.font = '13px sans-serif'; c.fillText('…ещё не сейчас', 128, 126);
    });
    material.color.set(on ? 0xffffff : 0x0c0d10);
    material.needsUpdate = true;
  }

  private animations: { id: string; kind: string; t: number }[] = [];

  animate(id: string, kind: string) {
    if (id === 'sock_travel') {
      const sock = createProp('clutter', 0, 2.3, 8.2, (p) => { this.removeProp(p); this.audio.play('rustle'); this.bus.emit('EGG'); });
      sock.node.position.y = 1.9;
      sock.box.translate(new THREE.Vector3(0, 1.9, 0));
      this.props.push(sock);
      return void this.apartment.root.add(sock.node);
    }
    const o = this.apartment.objects.get(id);
    if (!o) return;
    if (kind === 'ornamentFall') {
      if (this.treeBalls > 0) this.setTreeBalls(this.treeBalls - 1);
      this.decor.drop(o.home.x - 0.4, 1.1, o.home.z + 0.3, 0xe63946);
      return;
    }
    if (kind === 'topple') { this.treeDown = true; if (o.collider) o.collider.off = true; }
    this.animations = this.animations.filter((a) => a.id !== id);
    this.animations.push({ id, kind, t: 0 });
  }

  updateAnimations(dt: number) {
    for (const a of this.animations) {
      const o = this.apartment.objects.get(a.id)!;
      const n = o.node, t = (a.t += dt);
      const k = Math.min(1, t / 0.8);
      if (a.kind === 'fall') {
        const floor = a.id === 'skis' ? 0.05 : 0.02;
        n.position.y = Math.max(floor, o.home.y - t * t * 4);
        if (a.id === 'skis') n.rotation.x = k * 1.4;
        else n.rotation.z = k * (a.id === 'bowl' ? 2.6 : 1.1);
        if (a.id === 'bowl') n.position.z = o.home.z + k * 0.6;
      } else if (a.kind === 'fly') {
        n.position.set(o.home.x - k * 2.6, Math.sin(k * Math.PI) * 0.8, o.home.z - k * 0.1);
        n.rotation.y = k * 9;
      } else if (a.kind === 'shake') n.rotation.z = t < 0.9 ? Math.sin(t * 40) * 0.05 * (1 - t) : 0;
      else if (a.kind === 'bounce') n.position.y = o.home.y + Math.abs(Math.sin(t * 9)) * 0.12 * Math.max(0, 1 - t);
      else if (a.kind === 'spin') {
        const part = n.getObjectByName('ball') ?? n.getObjectByName('hands') ?? n;
        if (part.name === 'hands') part.rotation.z = t * 8; else part.rotation.y += dt * 12 * Math.max(0, 1 - t / 2);
      } else if (a.kind === 'topple') { n.rotation.x = k * k * 1.45; }
      else if (a.kind === 'rise') n.rotation.x = 1.45 * (1 - k);
      this.apartment.refreshBox(a.id);
    }
    this.animations = this.animations.filter((a) => a.t < 2);
  }

  private fellTree() { this.bus.emit('TREE_FELL'); }

  /** Игрушки вокруг упавшей ёлки (кат-сцена). */
  scatterBaubles(x: number, z: number) {
    for (let i = 0; i < 6; i++) this.decor.drop(x + Math.cos(i) * 0.45, 0.35, z + Math.sin(i * 1.7) * 0.4, [0xe63946, 0xffd166, 0x4dabf7][i % 3], 0.09);
  }

  raiseTree() {
    this.treeDown = false;
    const o = this.apartment.objects.get('tree')!;
    this.animate('tree', 'rise');
    this.gesture('pickUp');
    this.audio.play('creak');
    this.clock.after(0.9, () => { if (o.collider) o.collider.off = false; });
    this.setTreeBalls(0);
    this.tasks.undo('tree');
  }

  setTreeBalls(n: number) {
    this.treeBalls = n;
    const group = this.apartment.objects.get('tree')!.node.getObjectByName('balls')!;
    for (const child of group.children) { (child as THREE.Mesh).geometry.dispose(); ((child as THREE.Mesh).material as THREE.Material).dispose(); }
    group.clear();
    const colors = [0xe63946, 0xffd166, 0x4dabf7, 0xf783ac, 0xc0c0c0];
    for (let i = 0; i < n; i++) {
      const y = 0.55 + (i / Math.max(n, 1)) * 1.1, a = i * 2.4, r = 0.55 - (y - 0.55) * 0.33;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), new THREE.MeshPhongMaterial({ color: colors[i % 5], shininess: 90 }));
      ball.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      group.add(ball);
    }
  }

  private resetVisual(taskId: string) {
    if (taskId === 'tree') this.setTreeBalls(0);
    if (taskId === 'table') this.apartment.objects.get('table')!.node.getObjectByName('spread')!.clear();
    if (taskId === 'garland') this.apartment.garlandOn[0] = false;
    if (taskId === 'salad' || taskId === 'stir') {
      this.clock.after(4, () => {
        const bowl = this.apartment.objects.get('bowl')!;
        bowl.node.position.copy(bowl.home);
        bowl.node.rotation.copy(bowl.homeRot);
        this.apartment.refreshBox('bowl');
      });
    }
  }

  openMinigame(task: string) {
    this.gesture(task === 'tree' || task === 'lights' ? 'reachHigh' : task === 'litter' ? 'crouch' : 'use');
    if (task === 'garland') this.voice.say('m_garland');
    if (task === 'tiktok' || task === 'phone') this.voice.say(task === 'phone' ? 'm_pc' : 'm_phone');
    this.openOverlay({ type: 'minigame', task, key: ++this.ids });
  }
  openAlisa() { this.openOverlay({ type: 'alisa' }); }
  openPhone() { if (this.ui.running && !this.clock.paused) { this.phone.unread = 0; this.publish({ unread: 0 }); this.openOverlay({ type: 'phone' }); this.voice.say('m_phone'); } }
  openComputer() { this.gesture('use'); this.openOverlay({ type: 'computer' }); this.voice.say('m_pc'); }
  openPhoto() {
    if (!this.ui.running || this.clock.paused) return;
    this.photoFilter = '';
    // Матвей встаёт там, где стоял игрок, лицом к объективу.
    this.matveyOnStage(this.player.pos.x, this.player.pos.z, this.player.yaw + Math.PI);
    this.matvey.react('wave', 'joy', 3, 2);
    this.openOverlay({ type: 'photo' });
  }

  /** Снимок делается сразу после отрисовки кадра: позже холст уже очищен. */
  snapPhoto(caption: string) { this.photoRequest = caption; this.audio.play('shutter'); }

  private takePhoto(caption: string) {
    const c = document.createElement('canvas');
    c.width = this.canvas.width;
    c.height = this.canvas.height;
    const ctx = c.getContext('2d')!;
    ctx.filter = this.photoFilter || 'none'; // где фильтры холста не поддерживаются, кадр сохранится как есть
    ctx.drawImage(this.canvas, 0, 0);
    photos.add(caption || 'Матвей', thumbnail(c, 420, caption));
    this.toast('Снимок в телефоне, вкладка «Фото».');
    this.bus.emit('PHOTO_TAKEN');
  }

  private openOverlay(overlay: Overlay) {
    this.input.clear();
    this.publish({ overlay });
    document.exitPointerLock?.();
  }

  closeOverlay() {
    if (this.ui.overlay?.type === 'photo') { this.matveyOffStage(); this.photoFilter = ''; }
    this.publish({ overlay: null });
    if (this.ui.running && !this.ui.paused && !this.director.active) this.input.lock();
  }

  /** Мини-игра пройдена. */
  minigameDone(task: string, choice?: string) {
    this.closeOverlay();
    if (task === 'eat') {
      if (choice === 'pepper') this.bus.emit('SPICY_FOOD_EATEN');
      else { this.state.change('satiety', 30); this.state.change('mood', 5); this.audio.play('crunch'); this.voice.say('m_food'); }
    }
    if (task === 'dust') this.apartment.objects.get('shelf')!.node.getObjectByName('dust')!.visible = false;
    if (task === 'tree') this.setTreeBalls(12);
    if (task === 'garland') this.apartment.garlandOn[0] = true;
    if (task === 'litter') this.apartment.objects.get('litterbox')!.node.getObjectByName('poop')!.visible = false;
    if (task === 'table') this.spread();
    if (task === 'toilet') this.audio.play('toilet');
    this.tasks.complete(task);
  }

  private spread() {
    const group = this.apartment.objects.get('table')!.node.getObjectByName('spread')!;
    group.clear();
    const items: [number, number, number, number][] = [[-0.35, -0.15, 0x3f9155, 0.11], [0.3, 0.12, 0xf08a24, 0.07], [0.05, -0.18, 0xd9a860, 0.13], [-0.2, 0.2, 0xe9e6dd, 0.09], [0.38, -0.18, 0x245c3a, 0.05]];
    for (const [x, z, color, r] of items) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, r > 0.06 ? 0.07 : 0.3, 12), new THREE.MeshLambertMaterial({ color }));
      m.position.set(x, r > 0.06 ? 0.82 : 0.93, z);
      group.add(m);
    }
  }

  // ── Алиса ───────────────────────────────────────────────────────────
  private aliceWorld(): AliceWorld {
    return {
      cat: this.cat, mouse: this.mouse, player: this.player.pos,
      openMains: this.tasks.list.filter((t) => t.def.kind === 'main' && !t.done).map((t) => t.def.id),
      noise: this.noise.level / 100, chaos: this.state.chaos, guests: this.guests.length,
      timeLeft: this.liveValues.roundSeconds - this.clock.time, round: this.liveValues.roundSeconds,
      track: this.audio.playing ? this.audio.track?.id ?? null : null,
    };
  }

  /** Вопрос Алисе текстом или голосом. */
  ask(text: string) {
    if (!text.trim()) return;
    const reply = this.alice.answer(text, this.aliceWorld());
    if (reply.scene) { this.closeOverlay(); this.playScene(reply.scene); return; }
    if (reply.command) return this.command(reply.command);
    this.voice.say(reply.say, { force: true });
  }

  /** Команды Алисе (кнопки, текст или голос). */
  command(cmd: Command) {
    const reply = (id: string) => this.voice.say(id, { force: true });
    if (cmd !== 'max' && cmd !== 'unknown' && Math.random() < this.config.values.alisaMishear) return void reply('a_mishear');
    const prefs = this.prefs;
    switch (cmd) {
      case 'on': void this.audio.playMusic(); reply('a_play'); this.tasks.complete('music'); this.bus.emit('ALISA_MUSIC'); break;
      case 'off': this.audio.pauseMusic(); reply('a_stop'); break;
      case 'next': this.audio.next(); reply('a_next'); if (this.audio.playing) this.tasks.complete('music'); break;
      case 'quieter': prefs.music = Math.max(0, prefs.music - 0.25); this.applyVolumes(); reply('a_quieter'); break;
      case 'louder': prefs.music = Math.min(1.6, prefs.music + 0.25); this.applyVolumes(); reply('a_louder'); break;
      case 'max':
        this.closeOverlay();
        // Только игровая громкость: системную не трогаем, на выходе стоит лимитер.
        this.audio.volumes.music = 1;
        this.audio.applyVolumes();
        if (!this.audio.playing) void this.audio.playMusic();
        reply('a_max');
        this.bus.emit('VOLUME_MAX');
        break;
      default: reply('a_nonsense');
    }
  }

  // ── помощь сценам ───────────────────────────────────────────────────
  matveyOnStage(x: number, z: number, yaw: number) {
    const g = this.matvey.human.group;
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    g.visible = true;
  }
  matveyOffStage() { this.matvey.human.group.visible = false; }
  stageStep(dx: number, dz: number) { this.matvey.human.group.position.x += dx; this.matvey.human.group.position.z += dz; }
  setMouseScale(s: number) { this.mouse.node.scale.setScalar(s); }

  dashMouse() {
    const f = this.camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize();
    const c = { x: this.player.pos.x + f.x * 0.9, z: this.player.pos.z + f.z * 0.9 };
    this.mouse.command('scene', this.cat.pos);
    this.mouse.pos.set(c.x + f.z * 1.2, 0, c.z - f.x * 1.2);
    this.mouse.path = [{ x: c.x - f.z * 1.2, z: c.z + f.x * 1.2 }];
    this.director.accent(() => this.mouse.pos.clone().setY(0.05), 1.6, 10);
    this.clock.after(2.2, () => this.mouse.command('flee', this.cat.pos));
  }

  /** Музыка кат-сцены: свой файл по ID ресурса или встроенный трек. */
  playSceneMusic(assetId: string, fallback: string) {
    this.stopSceneMusic();
    let cancelled = false;
    this.sceneLoop = () => (cancelled = true);
    void (async () => {
      const own = await resolveAsset(assetId, this.audio.registry.assets?.[assetId]);
      const src = await this.audio.voice(own ?? `${import.meta.env.BASE_URL}assets/music/${fallback}.mp3`, 'music');
      if (!src || cancelled) return;
      src.start();
      this.sceneMusic = src;
    })();
  }
  stopSceneMusic() {
    this.sceneLoop?.();
    this.sceneLoop = null;
    try { this.sceneMusic?.stop(); } catch { /* уже остановлен */ }
    this.sceneMusic = null;
  }

  neighborFinished() {
    this.effects.clear();
    this.audio.setMuffled(false);
    this.finish('neighbor');
  }

  showChad(seconds: number) {
    const m = this.mirrors.find((x) => x.kind === 'bed')!;
    m.chad = this.clock.time + seconds;
    this.mirrorTimer = 0;
  }

  celebrate() {
    if (!this.ui.running || this.tasks.mainsLeft() !== 0 || this.director.run?.scene === SCENES.finale) return;
    if (!this.director.play(SCENES.finale, true)) this.finish('win');
  }

  // ── ввод ────────────────────────────────────────────────────────────
  private key(code: string) {
    if (!this.ui.running || this.ui.meme) return;
    if (this.director.active) {
      if (code === 'Escape' || code === 'Enter' || code === 'Space') { if (this.ui.video) this.director.videoDone(); else this.director.skip(); }
      return;
    }
    if (code === 'Escape') return this.ui.overlay ? this.closeOverlay() : this.pause(!this.ui.paused);
    if (this.ui.paused || this.ui.overlay) return;
    if (code === 'KeyE') this.interact(0);
    if (code === 'KeyQ') this.interact(1);
    if (code === 'KeyF') this.interact(2);
    if (code === 'KeyR') this.toggleRun();
    if (code === 'KeyL') this.toggleFlashlight();
    if (code === 'KeyT') this.openAlisa();
    if (code === 'KeyP') this.openPhone();
    if (code === 'KeyC') this.openPhoto();
    if (code === 'Enter') this.celebrate();
  }

  interact(i: number) {
    if (this.clock.paused || this.ui.overlay || this.effects.has('sleep')) return;
    const act = findTarget(this)?.acts[i];
    if (!act) { if (i === 0 && Math.random() < 0.15) { this.gesture('miss'); this.voice.say('m_miss'); } return; }
    // Взаимодействие по умолчанию — короткий жест; конкретное действие может заменить его своим.
    this.gesture('interact');
    act.run();
  }
  toggleRun() { this.input.runToggle = !this.input.runToggle; }
  toggleFlashlight() { this.flashlight.intensity = this.flashlight.intensity ? 0 : 9; this.audio.play('click'); }

  // ── кадр ────────────────────────────────────────────────────────────
  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const real = Math.max(0, (now - this.last) / 1000);
    this.last = now;
    this.step(Math.min(real, 1));
    // Смена качества очищает холст, поэтому делается до отрисовки, иначе мигнёт чёрный кадр.
    if (this.ui.running && !this.ui.paused && this.prefs.quality === 'auto' && real < 0.5) {
      const level = this.quality.sample(real);
      if (level) this.applyQuality(level);
    }
    this.renderer.render(this.scene, this.camera);
    if (this.ui.running && !this.ui.paused) this.album.capture(this.canvas);
    this.canvas.style.filter = this.photoFilter;
    if (this.photoRequest !== null) { this.takePhoto(this.photoRequest); this.photoRequest = null; }
    if (this.ui.cam && !this.director.active) this.matvey.renderCam(this.renderer, this.ui.cam);
  };

  private world(dt: number) {
    const v = this.config.values;
    const q = LEVELS[this.level];
    this.outside.group.visible = v.outsideEnabled && !(roomAt(this.player.pos.x, this.player.pos.z) === 'toilet' && !this.apartment.doors.get('doorToilet')!.target);
    this.outside.update(dt, q.outside, this.ui.running && !this.director.active);
    this.decor.wind = q.outside ? 1 : 0;
    if (v.animationsEnabled) this.decor.update(dt);
  }

  private camRect() {
    if (!this.prefs.pip || this.matvey.show <= 0 || this.ui.overlay || this.director.active || this.ui.paused || this.ui.meme) return null;
    const vw = this.canvas.clientWidth, vh = this.canvas.clientHeight;
    const w = Math.round(Math.min(170, vw * 0.19) * this.prefs.uiScale), h = Math.round(Math.min(w * 1.3, vh * 0.42));
    return { x: vw - w - 12 - this.prefs.safeX, y: 62 + this.prefs.safeY, w, h };
  }

  /** Один шаг симуляции. real — секунды реального времени. */
  step(real: number) {
    this.realTime += real;
    this.voice.update();
    if (!this.ui.running) {
      // Меню: камера медленно осматривает гостиную.
      this.camera.position.set(3.6, 1.7, 4.1);
      this.camera.rotation.set(-0.16, 0.25 + Math.sin(this.realTime * 0.12) * 0.45, 0, 'YXZ');
      this.apartment.update(real, this.realTime);
      this.cat.sceneUpdate(real, 0);
      this.world(real);
      return;
    }
    const frozen = this.clock.has('menu') || this.clock.has('hidden');
    if (!frozen) {
      for (const d of this.delayed) d.at -= real;
      const due = this.delayed.filter((d) => d.at <= 0);
      this.delayed = this.delayed.filter((d) => d.at > 0);
      due.forEach((d) => d.fn());
    }
    this.memes.update(real);

    if (this.director.active) {
      if (!frozen) {
        this.director.update(real);
        if (this.ui.running) { this.matvey.update(real, 0, false); this.world(real); this.apartment.update(real, this.realTime); }
      }
      return;
    }
    if (this.ending) {
      if (!this.ui.meme && !frozen) {
        this.ending.t += real;
        this.player.apply(this.camera, this.realTime);
        if (this.ending.t > 4) { const { outcome } = this.ending; this.ending = null; this.clock.resume('scene'); this.finish(outcome); }
      }
      return;
    }
    if (!frozen) this.director.update(real);

    // Игровое время идёт по реальным часам, физика — мелкими шагами.
    this.slowmo = Math.max(0, this.slowmo - (this.clock.paused ? 0 : real));
    let left = this.clock.paused ? 0 : real * (this.slowmo > 0 && this.prefs.effects ? 0.45 : 1);
    while (left > 1e-6 && !this.clock.paused && this.ui.running && !this.director.active) {
      const dt = this.clock.tick(Math.min(left, 0.05));
      left -= Math.min(left, 0.05);
      this.simulate(dt);
    }
    if (!this.ui.running || this.director.active) return;
    this.player.apply(this.camera, this.realTime);
    this.director.applyAccent(this.camera, frozen ? 0 : real);
    if (this.ui.overlay?.type === 'photo') this.photoCamera();
    if (!frozen) {
      this.mirrorTimer -= real;
      this.updateMirrors();
      this.idleTalk(real);
      this.matvey.anim.limp = this.effects.has('toe');
      this.matvey.anim.tired = Math.max(0, (this.state.fatigue - 55) / 45);
      const cat = this.cat.pos, d = Math.hypot(cat.x - this.player.pos.x, cat.z - this.player.pos.z);
      const rel = Math.atan2(cat.x - this.player.pos.x, cat.z - this.player.pos.z) - (this.player.yaw + Math.PI);
      this.matvey.anim.lookYaw = d < 2.5 ? Math.atan2(Math.sin(rel), Math.cos(rel)) : 0;
      this.matvey.update(real, this.ui.overlay ? 0 : this.player.speed, this.config.values.animationsEnabled && this.ui.overlay?.type !== 'photo');
    }
    this.uiTimer -= real;
    if (this.uiTimer <= 0) {
      this.uiTimer = 0.1;
      this.refreshHud();
    }
  }

  /** Камера фотосессии: смотрит на Матвея спереди. */
  private photoCamera() {
    const g = this.matvey.human.group;
    const f = new THREE.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y));
    let dist = 2.3;
    const ray = new THREE.Ray(new THREE.Vector3(g.position.x, 1.1, g.position.z), f);
    const hit = new THREE.Vector3();
    for (const wall of this.apartment.walls3d) if (ray.intersectBox(wall, hit)) dist = Math.min(dist, Math.max(0.9, hit.distanceTo(ray.origin) - 0.15));
    this.camera.position.set(g.position.x + f.x * dist, 1.25, g.position.z + f.z * dist);
    this.camera.lookAt(g.position.x, 0.95, g.position.z);
    const fov = dist < 1.7 ? 78 : 60;
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
  }

  private idleTalk(dt: number) {
    if (this.ui.overlay) return;
    this.alone -= dt;
    if (this.alone <= 0) {
      this.alone = 45 + Math.random() * 40;
      const far = Math.hypot(this.cat.pos.x - this.player.pos.x, this.cat.pos.z - this.player.pos.z) > 2.5;
      if (far) this.voice.say('m_alone');
    }
    const chatter = this.config.values.alisaChatter;
    this.aliceAsk -= dt * chatter;
    if (chatter > 0 && this.aliceAsk <= 0) {
      this.aliceAsk = 110 + Math.random() * 90;
      if (this.voice.say(this.alice.ask())) {
        this.toast('Алиса что-то спросила. Ответьте у колонки или клавишей T: «да» или «нет».');
        this.clock.after(25, () => { if (this.alice.pending) { this.alice.pending = null; this.voice.say('a_noanswer'); } }, 'alice');
      } else this.alice.pending = null;
    }
  }

  private simulate(dt: number) {
    const v = this.liveValues;
    this.player.look(this.prefs.sensitivity, dt);
    if (!this.ui.overlay) this.player.update(dt, this.apartment.colliders);
    this.underfoot(dt);
    this.events.update();
    this.noise.update(dt);
    this.state.update(dt, this.player.gait, this.player.speed > 0.3);
    if (this.state.satiety < 25) this.bus.emit('HUNGRY');
    const ctx = { player: this.player.pos, mouse: this.mouse.pos, cat: this.cat.pos };
    if (this.cat.state === 'scene') this.cat.sceneUpdate(dt, v.catSpeed);
    else this.cat.update(dt, v.catSpeed, ctx);
    if (v.mouseEnabled) this.mouse.update(dt, { ...ctx, looking: this.mouse.node.visible && this.inView(this.mouse.pos, 3.5) });
    else this.mouse.node.visible = false;
    if (this.mouse.carrying && this.mouse.state === 'roam' && this.inView(this.mouse.pos, 3)) this.bus.emit('MOUSE_LOOT_SEEN');
    this.apartment.update(dt, this.clock.time);
    this.world(dt);
    this.updateAnimations(dt);
    this.updateFlying(dt);
    this.apartment.objects.get('tree')!.node.getObjectByName('lights')!.visible = this.treeLights && Math.sin(this.clock.time * 5) > -0.6;
    if (this.candle.intensity) this.candle.intensity = 3.2 + Math.sin(this.clock.time * 17) * 0.35;
    this.audio.setListener(this.player.pos.x, this.player.pos.z, this.player.yaw);
    const left = v.roundSeconds - this.clock.time;
    if (!this.flags.half && left <= v.roundSeconds / 2) { this.flags.half = true; this.bus.emit('TIME_HALF'); }
    if (!this.flags.sixseven && left <= 367 && left > 360) { this.flags.sixseven = true; this.bus.emit('TIME_SIX_SEVEN'); }
    if (!this.flags.minute && left <= 60) { this.flags.minute = true; this.bus.emit('TIME_MINUTE'); this.voice.say('m_time'); }
    if (left <= 10 && Math.ceil(left) !== Math.ceil(left + dt)) this.audio.play('tick', { volume: 1 });
    if (left <= 0) {
      if (this.tasks.mainsLeft() === 0) this.celebrate();
      else this.finish('timeout');
    }
  }

  updateMirrors(force = false) {
    const target = this.ui.target?.id;
    const hz = LEVELS[this.level].mirrorHz;
    if (this.mirrorTimer <= 0 || force) {
      this.mirrorTimer = 1 / Math.max(2, hz);
      for (const m of this.mirrors) {
        const object = m.kind === 'hall' ? 'hallMirror' : 'mirror';
        const home = this.apartment.objects.get(object)!.home;
        if (Math.hypot(home.x - this.camera.position.x, home.z - this.camera.position.z) > 3) continue;
        const { canvas: c } = m, w = c.canvas.width, h = c.canvas.height;
        const chad = m.kind === 'bed' && m.chad > this.clock.time;
        if (hz > 0 || chad) this.matvey.drawMirror(this.renderer, c, chad, this.realTime);
        else {
          // Экономный режим: нарисованное лицо вместо настоящего отражения.
          c.fillStyle = '#a9c3cc'; c.fillRect(0, 0, w, h);
          drawFace(c, this.state.face as Expr, w / 2, m.kind === 'bed' ? h * 0.36 : h * 0.52, w * 0.82, this.clock.time);
        }
        if (m.kind === 'hall' && m.until > this.clock.time) {
          c.fillStyle = '#d6336c'; c.font = `bold ${Math.round(w * 0.1)}px sans-serif`; c.textAlign = 'center';
          const faces: Expr[] = ['surprise', 'panic', 'joy', 'annoyed', 'hurt', 'confused'];
          drawFace(c, faces[Math.floor(this.clock.time * 2.5) % faces.length], w / 2, h * 0.3, w * 0.5, this.clock.time);
        }
        m.tex.needsUpdate = true;
      }
    }
    // Долгий взгляд в зеркало.
    if (target !== this.stare.id) this.stare = { id: target ?? '', time: this.clock.time };
    const stared = this.clock.time - this.stare.time;
    if (target === 'hallMirror' && stared > 3) this.lookAtMirror('hall', 'MIRROR_STARE', 5);
    if (target === 'mirror' && stared > 1.6) this.lookAtMirror('bed', 'GIGACHAD', 6);
  }

  private lookAtMirror(kind: 'hall' | 'bed', event: string, seconds: number) {
    const m = this.mirrors.find((x) => x.kind === kind)!;
    if (m.until > this.clock.time - 20) return;
    m.until = this.clock.time + seconds;
    this.bus.emit(event);
  }

  private refreshHud() {
    const v = this.liveValues;
    // У зеркала может не быть действий, но взгляд на него всё равно отслеживается.
    let target = this.ui.overlay ? null : findTarget(this);
    if (!target) {
      const dir = this.camera.getWorldDirection(new THREE.Vector3());
      const ray = new THREE.Ray(this.camera.position, dir);
      for (const id of ['mirror', 'hallMirror']) {
        const box = this.apartment.objects.get(id)!.box;
        const hit = ray.intersectBox(box, new THREE.Vector3());
        if (hit && hit.distanceTo(this.camera.position) < 2.3) target = { id, name: 'Зеркало', acts: [] };
      }
    }
    const carrying = [this.carrying.trash && `🗑 мусор: ${this.carrying.trash}`, this.carrying.clutter && `🧦 вещи: ${this.carrying.clutter}`].filter(Boolean).join('  ');
    this.publish({
      timeLeft: Math.max(0, v.roundSeconds - this.clock.time),
      tasks: this.tasks.list.map((t) => ({ id: t.def.id, icon: t.def.icon, title: t.def.title, hint: t.def.hint, kind: t.def.kind, done: t.done, progress: t.progress, count: t.def.count ?? 1 })),
      stamina: this.player.stamina / v.staminaMax,
      noise: this.noise.level / 100,
      neighbor: this.noise.coming,
      target,
      room: ROOMS.find((r) => r.id === roomAt(this.player.pos.x, this.player.pos.z))!.name,
      gait: this.input.runToggle ? 'run' : this.player.gait,
      effects: [...this.effects],
      strokes: this.cat.state === 'meow' ? { n: this.strokes, need: v.catStrokes, left: this.strokes ? Math.max(0, v.catStrokeWindow - (this.clock.time - this.strokeAt)) : v.catStrokeWindow } : null,
      meowing: this.cat.state === 'meow',
      carrying,
      canFinish: this.tasks.mainsLeft() === 0,
      fps: Math.round(this.quality.fps),
      cam: this.camRect(),
      clockText: this.clockText(),
    });
  }
}
