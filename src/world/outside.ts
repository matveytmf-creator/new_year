// Небольшая сцена за окнами: дома напротив с мини-сценками, машины, прохожие, снег и салюты.
// Всё статичное склеено в несколько мешей, подвижного мало, частицы — из фиксированных пулов.
import * as THREE from 'three';
import { Build } from '../world/build';

interface Window3 { mesh: THREE.Mesh; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; act: Act; t: number }
type Act = 'dance' | 'wave' | 'light' | 'tree' | 'cat' | 'argue' | 'santa' | 'run';
const ACTS: Act[] = ['dance', 'wave', 'light', 'tree', 'cat', 'argue', 'santa', 'run'];

export interface OutsideHost { sound(name: string, at: { x: number; z: number }, volume?: number): void; random(): number }

/** Одна короткая сценка в окне соседнего дома: силуэты рисуются на маленьком холсте. */
function drawAct(c: CanvasRenderingContext2D, act: Act, t: number) {
  const lit = act !== 'light' || Math.floor(t / 1.7) % 2 === 0;
  c.fillStyle = lit ? '#ffd98a' : '#1a2036';
  c.fillRect(0, 0, 64, 64);
  c.fillStyle = '#5a3825';
  c.strokeStyle = '#3b2a20';
  c.lineWidth = 5;
  c.lineCap = 'round';
  const man = (x: number, y: number, arm: number, leg = 0) => {
    c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x, y + 28);
    c.moveTo(x, y + 14); c.lineTo(x - 11, y + 14 - arm); c.moveTo(x, y + 14); c.lineTo(x + 11, y + 14 + Math.min(0, arm) - Math.max(0, -arm));
    c.moveTo(x, y + 28); c.lineTo(x - 7 - leg, y + 42); c.moveTo(x, y + 28); c.lineTo(x + 7 + leg, y + 42);
    c.stroke();
  };
  if (act === 'dance') man(32 + Math.sin(t * 5) * 8, 22 - Math.abs(Math.sin(t * 10)) * 4, Math.sin(t * 10) * 10, Math.sin(t * 5) * 4);
  if (act === 'wave') man(32, 22, Math.floor(t / 4) % 2 ? 0 : 10 + Math.sin(t * 9) * 5);
  if (act === 'light' && lit) man(32, 22, -6);
  if (act === 'tree') {
    c.fillStyle = '#2c7048'; c.beginPath(); c.moveTo(44, 8); c.lineTo(30, 52); c.lineTo(58, 52); c.fill();
    const balls = Math.floor(t / 2) % 7;
    for (let i = 0; i < balls; i++) { c.fillStyle = ['#e63946', '#4dabf7', '#ffd23f'][i % 3]; c.beginPath(); c.arc(38 + (i * 7) % 16, 24 + (i * 11) % 24, 3, 0, 7); c.fill(); }
    c.fillStyle = '#5a3825'; man(16, 22, 6 + Math.sin(t * 4) * 6);
  }
  if (act === 'cat') { const x = 32 + Math.sin(t * 0.7) * 20; c.beginPath(); c.ellipse(x, 48, 13, 8, 0, 0, 7); c.arc(x + 11, 40, 7, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 12, 46); c.quadraticCurveTo(x - 24, 30 + Math.sin(t * 4) * 6, x - 14, 26); c.stroke(); }
  if (act === 'argue') { man(18, 24, Math.sin(t * 12) * 9); man(46, 24, Math.sin(t * 12 + 3) * 9); c.fillStyle = '#c2382f'; c.font = 'bold 14px sans-serif'; if (Math.sin(t * 3) > 0) c.fillText('!?', 26, 14); }
  if (act === 'santa') { const y = Math.floor(t / 6) % 2 ? 22 : 60 - (t % 6) * 12; man(32, Math.max(22, y), 8); c.fillStyle = '#c2382f'; c.beginPath(); c.moveTo(24, Math.max(22, y) - 5); c.lineTo(40, Math.max(22, y) - 5); c.lineTo(34 + Math.sin(t * 6) * 3, Math.max(22, y) - 20); c.fill(); }
  if (act === 'run') man(-10 + ((t * 30) % 84), 22, Math.sin(t * 16) * 9, Math.sin(t * 16) * 7);
  c.strokeStyle = '#f4f1e8'; c.lineWidth = 3; c.strokeRect(0, 0, 64, 64); c.beginPath(); c.moveTo(32, 0); c.lineTo(32, 64); c.stroke();
}

export class Outside {
  group = new THREE.Group();
  private windows: Window3[] = [];
  private cars: { mesh: THREE.Group; speed: number }[] = [];
  private walkers: { mesh: THREE.Group; speed: number }[] = [];
  private snow: THREE.Points;
  private sparks: THREE.Points;
  private sparkV = new Float32Array(150 * 3);
  private sparkT = 9;
  private nextBurst = 4;
  private redraw = 0;
  private time = 0;
  private nextSound = 8;

  constructor(private host: OutsideHost) {
    const ground = new Build();
    // Земля и дорога вокруг дома (квартира стоит выше улицы).
    ground.box(46, 0.1, 9, 0x9fb0c4, 4.7, -3.6, -7.5).box(46, 0.12, 3, 0x2b2f3d, 4.7, -3.58, -8).box(9, 0.1, 30, 0x9fb0c4, -7.5, -3.6, 5).box(30, 0.1, 9, 0x9fb0c4, 3, -3.6, 17.5);
    for (let i = 0; i < 12; i++) ground.box(1, 0.02, 0.1, 0xe0d9a0, -15 + i * 3.6, -3.45, -8);
    this.group.add(ground.group(false));
    this.facade(4.7, -11, 0, 22);
    this.facade(-11, 7, Math.PI / 2, 14);
    this.facade(2.2, 20, Math.PI, 14);

    // Балкон напротив с необычным персонажем и гирлянды на домах.
    const balcony = new Build().box(2, 0.1, 0.9, 0x6b7288, 0, 0, 0).box(2, 0.06, 0.06, 0x23242a, 0, 0.9, 0.42);
    for (let i = 0; i < 9; i++) balcony.box(0.04, 0.9, 0.04, 0x23242a, -0.95 + i * 0.237, 0, 0.42);
    const b = balcony.group(false);
    b.position.set(5.6, 0.1, -10.35);
    const person = new Build().ball(0.2, 0xf2b990, 0, 1.45, 0).cyl(0.28, 0.6, 0xc2413b, 0, 0.6).cyl(0.1, 0.6, 0xf2b990, -0.13, 0).cyl(0.1, 0.6, 0xf2b990, 0.13, 0)
      .box(0.6, 0.12, 0.1, 0xf2b990, 0, 1.0).add(new THREE.ConeGeometry(0.2, 0.4, 8), 0xc2413b, 0, 1.78).ball(0.06, 0xffffff, 0, 2.0).ball(0.14, 0xffffff, 0, 1.34, 0.1, [1.2, 0.8, 0.7]).group(false);
    person.name = 'weirdo';
    b.add(person);
    this.group.add(b);

    for (let i = 0; i < 3; i++) {
      const car = new Build().box(1.5, 0.35, 0.7, [0xc2413b, 0x3f6c9e, 0xe0b04a][i], 0, 0.15).box(0.8, 0.32, 0.66, 0xbcd9dd, -0.05, 0.5)
        .ball(0.08, 0xfff4b0, 0.76, 0.32, 0.24).ball(0.08, 0xfff4b0, 0.76, 0.32, -0.24).cyl(0.17, 0.74, 0x16161a, -0.45, 0.15, -0.37, { rx: Math.PI / 2 }).cyl(0.17, 0.74, 0x16161a, 0.45, 0.15, -0.37, { rx: Math.PI / 2 }).group(false);
      car.position.set(-10 + i * 9, -3.55, i % 2 ? -7.4 : -8.6);
      if (i % 2) car.rotation.y = Math.PI;
      this.cars.push({ mesh: car, speed: (i % 2 ? -1 : 1) * (2.6 + i) });
      this.group.add(car);
    }
    for (let i = 0; i < 4; i++) {
      const w = new Build().cyl(0.17, 0.7, [0x2f7a4a, 0x7a4fa3, 0x23242a, 0xc2413b][i], 0, 0.35).ball(0.15, 0xf2b990, 0, 1.2).box(0.3, 0.3, 0.2, 0xe0b04a, 0.24, 0.45).cyl(0.06, 0.35, 0x23242a, -0.08, 0).cyl(0.06, 0.35, 0x23242a, 0.08, 0).group(false);
      w.position.set(-8 + i * 6, -3.55, -5.6 - (i % 2) * 0.5);
      this.walkers.push({ mesh: w, speed: (i % 2 ? -1 : 1) * (0.5 + i * 0.12) });
      this.group.add(w);
    }

    const flakes = new Float32Array(700 * 3);
    for (let i = 0; i < 700; i++) flakes.set(this.flakeSpot(i), i * 3);
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(flakes, 3));
    this.snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05 }));
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(150 * 3), 3));
    this.sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.16, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.sparks.visible = false;
    this.sparks.frustumCulled = false;
    this.group.add(this.snow, this.sparks);
  }

  private flakeSpot(i: number): [number, number, number] {
    const r = Math.random, side = i % 7;
    const y = r() * 8 - 3;
    if (side < 4) return [r() * 13 - 1.7, y, -0.3 - r() * 4];
    if (side < 6) return [-0.3 - r() * 4, y, 4 + r() * 8];
    return [r() * 6 - 0.8, y, 11.7 + r() * 4];
  }

  private facade(x: number, z: number, rot: number, width: number) {
    const tex = document.createElement('canvas');
    tex.width = 512;
    tex.height = 256;
    const c = tex.getContext('2d')!;
    c.fillStyle = '#343c5a'; c.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 24; i++) for (let j = 0; j < 8; j++) {
      const v = (i * 7 + j * 13) % 11;
      c.fillStyle = v < 3 ? '#ffd98a' : v === 3 ? '#8fd0ff' : '#1b2138';
      c.fillRect(10 + i * 21, 14 + j * 30, 11, 17);
    }
    for (let i = 0; i < 90; i++) { c.fillStyle = ['#ff4d4d', '#ffd23f', '#3ddc84', '#4aa8ff'][i % 4]; c.beginPath(); c.arc(i * 5.8, 70 + Math.abs(Math.sin(i * 0.35)) * 9, 2.5, 0, 7); c.fill(); }
    c.fillStyle = '#eef4fb'; c.fillRect(0, 0, 512, 7);
    const t = new THREE.CanvasTexture(tex);
    t.colorSpace = THREE.SRGBColorSpace;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(width, 10), new THREE.MeshBasicMaterial({ map: t }));
    wall.position.set(x, 1.4, z);
    wall.rotation.y = rot;
    this.group.add(wall);
    // Окна с живыми сценками — на уровне глаз.
    const count = width > 16 ? 6 : 3;
    for (let i = 0; i < count; i++) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 64;
      const tx = new THREE.CanvasTexture(canvas);
      tx.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: tx }));
      const offset = (i - (count - 1) / 2) * 2.3;
      mesh.position.set(x + Math.cos(rot) * offset + Math.sin(rot) * 0.03, 0.7 + (i % 2) * 1.6, z - Math.sin(rot) * offset + Math.cos(rot) * 0.03);
      mesh.rotation.y = rot;
      this.group.add(mesh);
      const w = { mesh, ctx: canvas.getContext('2d')!, tex: tx, act: ACTS[(this.windows.length) % ACTS.length], t: i * 1.3 };
      drawAct(w.ctx, w.act, w.t);
      this.windows.push(w);
    }
  }

  /** detail: 0 — только дома, 1 — машины и снег, 2 — всё, включая салюты. */
  update(dt: number, detail: number, sounds = true) {
    if (!this.group.visible) return;
    this.time += dt;
    this.redraw -= dt;
    if (this.redraw <= 0) {
      this.redraw = detail > 1 ? 0.12 : 0.3;
      for (const w of this.windows) { w.t += this.redraw; drawAct(w.ctx, w.act, w.t); w.tex.needsUpdate = true; }
    }
    this.snow.visible = detail > 0;
    for (const car of this.cars) {
      car.mesh.position.x += car.speed * dt;
      if (car.mesh.position.x > 22) car.mesh.position.x = -14;
      if (car.mesh.position.x < -14) car.mesh.position.x = 22;
    }
    for (const [i, w] of this.walkers.entries()) {
      w.mesh.position.x += w.speed * dt;
      w.mesh.position.y = -3.55 + Math.abs(Math.sin(this.time * 7 + i)) * 0.07;
      if (w.mesh.position.x > 18) w.mesh.position.x = -10;
      if (w.mesh.position.x < -10) w.mesh.position.x = 18;
    }
    const weirdo = this.group.getObjectByName('weirdo');
    if (weirdo) { weirdo.visible = Math.sin(this.time * 0.11) > -0.4; weirdo.rotation.z = Math.sin(this.time * 2.4) * 0.14; }
    if (detail > 0) {
      const p = this.snow.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - dt * (0.35 + (i % 5) * 0.06);
        if (y < -3.4) y = 5;
        p.setY(i, y);
        p.setX(i, p.getX(i) + Math.sin(this.time + i) * dt * 0.05);
      }
      p.needsUpdate = true;
    }
    this.nextBurst -= dt;
    if (this.nextBurst <= 0 && detail > 0) { this.nextBurst = 7 + this.host.random() * 12; this.burst(); }
    this.updateSparks(dt);
    this.nextSound -= dt;
    if (this.nextSound <= 0 && sounds) {
      this.nextSound = 7 + this.host.random() * 9;
      const list = ['car', 'voices', 'carHorn', 'dog', 'neighborMusic', 'wind', 'street'];
      const name = list[Math.floor(this.host.random() * list.length)];
      this.host.sound(name, { x: name === 'neighborMusic' ? 9.5 : 2.2, z: name === 'neighborMusic' ? 2 : -0.5 }, 0.8);
    }
  }

  /** Залп салюта перед северными или южными окнами. */
  burst(quiet = false) {
    const p = this.sparks.geometry.attributes.position as THREE.BufferAttribute;
    const r = () => this.host.random();
    const south = r() < 0.3;
    const x = south ? r() * 5 : r() * 9, y = 2.2 + r() * 1.6, z = south ? 17 : -8.5;
    for (let i = 0; i < p.count; i++) {
      const a = r() * 6.283, b = Math.acos(2 * r() - 1), v = 1.6 + r() * 0.6;
      p.setXYZ(i, x, y, z);
      this.sparkV.set([Math.sin(b) * Math.cos(a) * v, Math.cos(b) * v, Math.sin(b) * Math.sin(a) * v], i * 3);
    }
    (this.sparks.material as THREE.PointsMaterial).color.setHSL(r(), 0.9, 0.62);
    this.sparkT = 0;
    this.sparks.visible = true;
    if (!quiet) this.host.sound('fireworks', { x: 2.2, z: south ? 11 : -1 }, 0.9);
  }

  private updateSparks(dt: number) {
    if (!this.sparks.visible) return;
    this.sparkT += dt;
    const p = this.sparks.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      this.sparkV[i * 3 + 1] -= dt * 1.1;
      p.setXYZ(i, p.getX(i) + this.sparkV[i * 3] * dt, p.getY(i) + this.sparkV[i * 3 + 1] * dt, p.getZ(i) + this.sparkV[i * 3 + 2] * dt);
    }
    p.needsUpdate = true;
    (this.sparks.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - this.sparkT / 1.8);
    if (this.sparkT > 1.8) this.sparks.visible = false;
  }
}
