// Режиссёр: короткие акценты камеры во время игры и пропускаемые кат-сцены.
// Пока идёт кат-сцена, игровые часы стоят (причина паузы 'cutscene'), ввод выключен.
import * as THREE from 'three';
import type { Game } from './Game';

export interface Scene {
  id: string;
  title: string;
  duration: number;
  start?(g: Game, s: SceneRun): void;
  update?(g: Game, s: SceneRun, t: number, dt: number): void;
  end?(g: Game, skipped: boolean): void;
}

export class SceneRun {
  t = 0;
  /** Пока true, время сцены стоит (например, играет видео). */
  hold = false;
  private done = new Set<number>();
  constructor(public scene: Scene, private camera: THREE.PerspectiveCamera) {}

  /** Выполнить один раз, когда время сцены дошло до sec. */
  at(sec: number, fn: () => void) {
    if (this.t >= sec && !this.done.has(sec)) { this.done.add(sec); fn(); }
  }

  cam(x: number, y: number, z: number, lx: number, ly: number, lz: number, fov = 60) {
    this.camera.position.set(x, y, z);
    this.camera.lookAt(lx, ly, lz);
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
  }
}

interface Accent { target: () => THREE.Vector3; t: number; length: number; zoom: number }

export class Director {
  run: SceneRun | null = null;
  private accentNow: Accent | null = null;
  private queued: Scene | null = null;
  private played = new Map<string, number>();
  private eye = new THREE.PerspectiveCamera();

  constructor(private game: Game) {}

  reset() {
    this.run = null;
    this.accentNow = null;
    this.queued = null;
    this.played.clear();
  }

  get active() { return !!this.run; }
  count(id: string) { return this.played.get(id) ?? 0; }

  /** Запустить сцену. force — репетиция и финал: играет, даже если кат-сцены отключены. */
  play(scene: Scene, force = false) {
    const g = this.game;
    if (!g.ui.running || (!force && g.config.values.cutscenesEnabled === false)) return false;
    if (this.run || g.ui.meme) { this.queued = scene; return true; }
    this.accentNow = null;
    this.played.set(scene.id, this.count(scene.id) + 1);
    g.clock.pause('cutscene');
    g.input.enabled = false;
    g.input.clear();
    document.exitPointerLock?.();
    g.publish({ overlay: null, cutscene: { id: scene.id, title: scene.title }, syncMeme: null, target: null, cam: null });
    this.run = new SceneRun(scene, g.camera);
    scene.start?.(g, this.run);
    scene.update?.(g, this.run, 0, 0);
    return true;
  }

  skip() { this.finish(true); }

  /** Видеоролик сцены доиграл (или его пропустили): сцена идёт дальше. */
  videoDone() {
    if (!this.run?.hold) return;
    this.run.hold = false;
    this.game.publish({ video: null });
  }

  private finish(skipped: boolean) {
    const run = this.run;
    if (!run) return;
    this.run = null;
    const g = this.game;
    g.publish({ cutscene: null, video: null, fade: 0, credits: false });
    g.clock.resume('cutscene');
    run.scene.end?.(g, skipped);
    if (g.ui.running && !g.ui.paused && !g.ui.result) { g.input.enabled = true; g.input.lock(); }
  }

  /** Короткий поворот внимания камеры на событие. Управление не отбирает. */
  accent(target: () => THREE.Vector3, seconds = 1.6, zoom = 14) {
    if (!this.game.prefs.effects || this.run) return;
    this.accentNow = { target, t: 0, length: seconds, zoom };
  }

  update(real: number) {
    if (this.run) {
      const run = this.run;
      if (!run.hold) run.t += real;
      run.scene.update?.(this.game, run, run.t, real);
      if (this.run === run && run.t >= run.scene.duration) this.finish(false);
    } else if (this.queued && !this.game.ui.meme && !this.game.ui.overlay) {
      const next = this.queued;
      this.queued = null;
      this.play(next, true);
    }
  }

  /** Накладывается поверх обычной камеры игрока. */
  applyAccent(camera: THREE.PerspectiveCamera, dt: number) {
    const a = this.accentNow;
    if (!a) return;
    a.t += dt;
    if (a.t >= a.length) { this.accentNow = null; return; }
    const k = Math.max(0, Math.min(1, a.t / 0.3, (a.length - a.t) / 0.45));
    const w = k * k * (3 - 2 * k) * 0.85;
    this.eye.position.copy(camera.position);
    this.eye.lookAt(a.target());
    camera.quaternion.slerp(this.eye.quaternion, w);
    camera.fov -= a.zoom * w;
    camera.updateProjectionMatrix();
  }
}
