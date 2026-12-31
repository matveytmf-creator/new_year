// Матвей: в квартире от первого лица его не видно, зато он есть в «камере Матвея»,
// в зеркалах, на фотографиях и в кат-сценах. Здесь его поза, лицо и реакции.
import * as THREE from 'three';
import { Animator, FIDGETS, type ClipName } from '../actors/animator';
import { Humanoid, LOOKS } from '../actors/humanoid';

const SRGB = Uint8Array.from({ length: 256 }, (_, i) => Math.round(255 * (i / 255) ** (1 / 2.2)));

export class Matvey {
  human = new Humanoid(LOOKS.matvey);
  anim = new Animator();
  /** Копия для «камеры Матвея» в отдельной маленькой сцене. */
  private double = new Humanoid(LOOKS.matvey);
  private chad = new Humanoid(LOOKS.chad);
  private chadAnim = new Animator();
  private stage = new THREE.Scene();
  private stageCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 10);
  private expr = 'idle';
  private exprT = 0;
  private fidgetIn = 6;
  talking = false;
  /** Сколько секунд ещё показывать «камеру Матвея». */
  show = 0;
  enabled = true;
  private time = 0;

  constructor() {
    this.stage.add(new THREE.HemisphereLight(0xfff3df, 0x5a4a60, 2.2), this.double.group);
    const key = new THREE.DirectionalLight(0xffe2b0, 1.4);
    key.position.set(1.5, 2, 2);
    this.stage.add(key);
    this.human.group.visible = false;
  }

  reset() {
    this.anim = new Animator();
    this.expr = 'idle';
    this.show = 0;
    this.fidgetIn = 6;
    this.human.group.visible = false;
  }

  /** Жест плюс выражение лица; show — сколько держать «камеру» на экране. */
  react(clip: ClipName | null, expr = 'idle', show = 2.6, hold = 0) {
    if (clip) this.anim.play(clip, hold);
    this.expr = expr;
    this.exprT = Math.max(show, 1.5);
    this.show = Math.max(this.show, show);
  }

  update(dt: number, speed: number, idle: boolean) {
    this.time += dt;
    this.exprT -= dt;
    if (this.exprT <= 0) this.expr = 'idle';
    this.show = Math.max(0, this.show - dt);
    // Стоит без дела — переминается, чешет голову, потягивается.
    if (idle && speed < 0.1 && !this.anim.current) {
      this.fidgetIn -= dt;
      if (this.fidgetIn <= 0) {
        this.fidgetIn = 7 + Math.random() * 7;
        const clip = this.anim.tired > 0.5 ? (Math.random() < 0.5 ? 'tiredSlump' : 'rubFace') : FIDGETS[Math.floor(Math.random() * FIDGETS.length)];
        this.react(clip, this.anim.tired > 0.5 ? 'tired' : 'idle', 3.4);
      }
    } else if (speed > 0.1) this.fidgetIn = 6;
    const pose = this.anim.update(dt, speed);
    const open = this.talking ? Math.abs(Math.sin(this.time * 14)) * 0.8 : 0;
    for (const h of [this.human, this.double]) { h.apply(pose); h.face(this.expr, open); }
  }

  /** Маленькое окно в углу: Матвей целиком, как на веб-камере стримера. */
  renderCam(renderer: THREE.WebGLRenderer, rect: { x: number; y: number; w: number; h: number }) {
    this.stageCamera.aspect = rect.w / rect.h;
    this.stageCamera.position.set(0.55, 1.25, 3.55);
    this.stageCamera.lookAt(0, 0.82, 0);
    this.stageCamera.updateProjectionMatrix();
    const size = renderer.getSize(new THREE.Vector2());
    const y = size.y - rect.y - rect.h;
    renderer.setScissorTest(true);
    renderer.setViewport(rect.x, y, rect.w, rect.h);
    renderer.setScissor(rect.x, y, rect.w, rect.h);
    const clear = renderer.getClearColor(new THREE.Color()).getHex(), auto = renderer.shadowMap.enabled;
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x2a3550);
    renderer.clear();
    renderer.render(this.stage, this.stageCamera);
    renderer.shadowMap.enabled = auto;
    renderer.setClearColor(clear);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, size.x, size.y);
  }

  private mirrorTarget: THREE.WebGLRenderTarget | null = null;
  private pixels = new Uint8Array(0);

  /** Отражение в зеркале: настоящий Матвей (или Гигачад) рисуется в холст зеркала. */
  drawMirror(renderer: THREE.WebGLRenderer, canvas: CanvasRenderingContext2D, chad: boolean, t: number) {
    const w = 96, h = Math.round((96 * canvas.canvas.height) / canvas.canvas.width);
    this.mirrorTarget ??= new THREE.WebGLRenderTarget(w, h);
    this.mirrorTarget.setSize(w, h);
    if (this.pixels.length !== w * h * 4) this.pixels = new Uint8Array(w * h * 4);
    let model = this.double;
    if (chad) {
      model = this.chad;
      const poses: ClipName[] = ['flex', 'sigma', 'dab', 'flex', 'thinker'];
      const next = poses[Math.floor(t / 1.2) % poses.length];
      if (this.chadAnim.current !== next) this.chadAnim.play(next, 1.3);
      this.chad.apply(this.chadAnim.update(1 / 15, 0));
      this.chad.face('joy');
    }
    this.double.group.visible = false;
    this.stage.add(this.chad.group);
    model.group.visible = true;
    this.chad.group.visible = chad;
    this.stageCamera.aspect = w / h;
    this.stageCamera.position.set(0, 1.15, 3.1);
    this.stageCamera.lookAt(0, 0.95, 0);
    this.stageCamera.updateProjectionMatrix();
    const clear = renderer.getClearColor(new THREE.Color()).getHex();
    renderer.setRenderTarget(this.mirrorTarget);
    renderer.setClearColor(chad ? 0x3a1c4a : 0x93aeb8);
    renderer.clear();
    renderer.render(this.stage, this.stageCamera);
    renderer.readRenderTargetPixels(this.mirrorTarget, 0, 0, w, h, this.pixels);
    renderer.setRenderTarget(null);
    renderer.setClearColor(clear);
    this.double.group.visible = true;
    this.stage.remove(this.chad.group);
    // Пиксели из буфера линейные: без гамма-коррекции отражение выходит почти чёрным.
    for (let i = 0; i < this.pixels.length; i += 4) for (let k = 0; k < 3; k++) this.pixels[i + k] = SRGB[this.pixels[i + k]];
    // Переносим пиксели на холст зеркала: снизу вверх и зеркально.
    const image = new ImageData(w, h);
    for (let row = 0; row < h; row++) image.data.set(this.pixels.subarray((h - 1 - row) * w * 4, (h - row) * w * 4), row * w * 4);
    const buffer = document.createElement('canvas');
    buffer.width = w;
    buffer.height = h;
    buffer.getContext('2d')!.putImageData(image, 0, 0);
    const c = canvas, cw = c.canvas.width, ch = c.canvas.height;
    c.save();
    c.translate(cw, 0);
    c.scale(-1, 1);
    c.filter = 'brightness(1.08)';
    c.drawImage(buffer, 0, 0, cw, ch);
    c.restore();
    c.fillStyle = 'rgba(255,255,255,.16)';
    c.beginPath(); c.moveTo(cw * 0.1, 0); c.lineTo(cw * 0.34, 0); c.lineTo(0, ch * 0.42); c.lineTo(0, ch * 0.2); c.fill();
    if (chad) {
      c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.font = `bold ${Math.round(cw * 0.12)}px sans-serif`;
      c.fillText('GIGACHAD', cw / 2, ch * 0.08);
      c.font = `${Math.round(cw * 0.08)}px sans-serif`;
      c.fillText('✨ sigma reflection ✨', cw / 2, ch * 0.96);
    }
  }
}
