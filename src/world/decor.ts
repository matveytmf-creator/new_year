// Квартира не стоит на месте: шторы, подвесные игрушки, дверцы шкафов, качающиеся ёлочные шары,
// покачивание предметов от толчков и мелкие вещи, которые падают.
import * as THREE from 'three';
import { Build, glow } from './build';
import type { Apartment } from './apartment';

interface Spring { node: THREE.Object3D; base: THREE.Euler; t: number; power: number }
interface Falling { mesh: THREE.Mesh; v: THREE.Vector3; t: number }
interface Flap { pivot: THREE.Group; open: number; side: number }

export class Decor {
  group = new THREE.Group();
  private curtains: { mesh: THREE.Mesh; base: Float32Array; phase: number }[] = [];
  private hanging: { node: THREE.Group; phase: number; kick: number }[] = [];
  private springs: Spring[] = [];
  private falling: Falling[] = [];
  private flaps = new Map<string, Flap>();
  private time = 0;
  wind = 1;

  constructor(private apartment: Apartment) {
    this.group.name = 'decor';
    // Шторы: волнистое полотно по бокам каждого окна (кроме балконного остекления).
    const windows: [number, number, number, number, number][] = [[1.2, 0.13, 0, 0x9c3540, 2.0], [3.2, 0.13, 0, 0x9c3540, 2.0], [6.6, 0.13, 0, 0x2f7a5a, 1.6], [8.2, 0.13, 0, 0x2f7a5a, 1.6], [0.13, 6.5, Math.PI / 2, 0x4a5f9e, 1.7], [0.13, 7.6, Math.PI / 2, 0x4a5f9e, 1.7]];
    windows.forEach(([x, z, rot, color, h], i) => {
      const geo = new THREE.PlaneGeometry(0.34, h, 8, 6);
      const p = geo.attributes.position as THREE.BufferAttribute;
      for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 40) * 0.025);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }));
      mesh.position.set(x, 2.3 - h / 2, z);
      mesh.rotation.y = rot;
      this.group.add(mesh);
      this.curtains.push({ mesh, base: Float32Array.from(p.array as Float32Array), phase: i * 1.7 });
      const rail = new Build().ball(0.03, 0xe0b04a, x, 2.3, z).group(false);
      this.group.add(rail);
    });
    // Подвесные украшения под потолком.
    const spots: [number, number, number][] = [[1.4, 0.9, 0xe63946], [4.1, 3.4, 0xffd166], [6.3, 0.8, 0x4dabf7], [8.3, 3.3, 0xf783ac], [1.2, 5.25, 0x3ddc84], [6.2, 5.25, 0xe63946], [3.6, 9.2, 0x4dabf7], [1.0, 6.7, 0xffd166]];
    spots.forEach(([x, z, color], i) => {
      const len = 0.22 + (i % 3) * 0.09;
      const node = new Build().box(0.004, len, 0.004, 0xf4f1e8, 0, -len).ball(0.055, color, 0, -len - 0.05).box(0.025, 0.02, 0.025, 0xe0b04a, 0, -len - 0.005).group(false);
      node.position.set(x, 2.69, z);
      this.group.add(node);
      this.hanging.push({ node, phase: i * 0.9, kick: 0 });
    });
    // Дверцы кухонных тумб и шкафа: настоящие створки на петлях.
    const door = (id: string, x: number, y: number, z: number, rot: number, w: number, h: number, color: number) => {
      const pivot = new THREE.Group();
      const leaf = new Build().box(w, h, 0.02, color, w / 2, 0).ball(0.02, 0x9aa0a6, w - 0.05, h * 0.6, 0.02).group(false);
      pivot.add(leaf);
      pivot.position.set(x, y, z);
      pivot.rotation.y = rot;
      pivot.userData.base = rot;
      this.group.add(pivot);
      this.flaps.set(id, { pivot, open: 0, side: 1 });
    };
    door('counter', 8.775, 0.09, 0.3, Math.PI / 2 * -1 + Math.PI, 0.42, 0.66, 0x7ea394);
    door('kitchenSink', 8.775, 0.09, 1.1, Math.PI / 2, 0.42, 0.66, 0x7ea394);
    door('wardrobe', 3.42, 0.1, 9.3, Math.PI, 0.01, 0.01, 0x8a5a3b);
    // Огоньки-гирлянда вдоль коридора и тёплые «пятна» света.
    for (let i = 0; i < 26; i++) {
      const bulb = glow([0xff6b6b, 0xffd23f, 0x6fe3a0, 0x74c0ff][i % 4], 0.022);
      bulb.position.set(0.4 + i * 0.34, 2.55 - Math.abs(Math.sin(i * 0.8)) * 0.09, 5.92);
      bulb.name = 'fairy';
      this.group.add(bulb);
    }
    apartment.root.add(this.group);
  }

  /** Приоткрыть дверцу (после взаимодействия или толчка). */
  flap(id: string) {
    const f = this.flaps.get(id);
    if (f) f.open = 1;
  }

  /** Пружинное покачивание предмета квартиры. */
  wobble(id: string, power = 1) {
    const node = this.apartment.objects.get(id)?.node;
    if (!node) return;
    const old = this.springs.find((s) => s.node === node);
    if (old) { old.t = 0; old.power = Math.max(old.power, power); return; }
    this.springs.push({ node, base: node.rotation.clone(), t: 0, power });
  }

  /** Толчок: соседние подвески и предметы вздрагивают. */
  shockwave(x: number, z: number, power = 1) {
    for (const h of this.hanging) if (Math.hypot(h.node.position.x - x, h.node.position.z - z) < 3) h.kick = power;
    for (const [id, o] of this.apartment.objects) {
      if (o.def.solid && o.def.type !== 'item') continue;
      if (Math.hypot(o.node.position.x - x, o.node.position.z - z) < 1.3) this.wobble(id, power);
    }
  }

  /** Что-то маленькое падает со своего места. */
  drop(x: number, y: number, z: number, color: number, size = 0.05) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size, size * 2), new THREE.MeshLambertMaterial({ color }));
    mesh.position.set(x, y, z);
    this.group.add(mesh);
    this.falling.push({ mesh, v: new THREE.Vector3((Math.random() - 0.5) * 0.8, 0.6, (Math.random() - 0.5) * 0.8), t: 0 });
    if (this.falling.length > 6) { const old = this.falling.shift()!; this.group.remove(old.mesh); old.mesh.geometry.dispose(); }
  }

  update(dt: number) {
    this.time += dt;
    const t = this.time;
    for (const c of this.curtains) {
      const p = c.mesh.geometry.attributes.position as THREE.BufferAttribute;
      const h = (c.mesh.geometry as THREE.PlaneGeometry).parameters.height;
      for (let k = 0; k < p.count; k++) {
        const low = 0.5 - c.base[k * 3 + 1] / h; // низ полотна качается сильнее
        p.setZ(k, c.base[k * 3 + 2] + Math.sin(t * 1.6 + c.phase + c.base[k * 3 + 1] * 2.4) * 0.022 * low * this.wind);
      }
      p.needsUpdate = true;
    }
    for (const h of this.hanging) {
      h.kick = Math.max(0, h.kick - dt * 0.45);
      h.node.rotation.z = Math.sin(t * 1.9 + h.phase) * (0.05 + h.kick * 0.55);
      h.node.rotation.x = Math.cos(t * 1.3 + h.phase) * (0.03 + h.kick * 0.3);
    }
    this.springs = this.springs.filter((s) => {
      s.t += dt;
      const k = Math.max(0, 1 - s.t / 1.2);
      s.node.rotation.z = s.base.z + Math.sin(s.t * 24) * 0.09 * s.power * k * k;
      return k > 0;
    });
    for (const f of this.falling) {
      if (f.mesh.position.y <= 0.03) continue;
      f.v.y -= 6 * dt;
      f.mesh.position.addScaledVector(f.v, dt);
      f.mesh.rotation.x += dt * 9;
      if (f.mesh.position.y <= 0.03) f.mesh.position.y = 0.03;
    }
    for (const f of this.flaps.values()) {
      f.open = Math.max(0, f.open - dt * 0.35);
      const swing = f.open > 0 ? Math.min(1, (1 - f.open) * 6, f.open * 2) * 1.5 + Math.sin(t * 9) * 0.07 * f.open : 0;
      f.pivot.rotation.y = f.pivot.userData.base - swing * f.side;
    }
    let i = 0;
    for (const o of this.group.children) if (o.name === 'fairy') o.scale.setScalar(0.8 + Math.abs(Math.sin(t * 2.2 + i++ * 0.9)) * 0.45);
    // Ёлочные игрушки покачиваются, дверные ручки вздрагивают при движении двери.
    const balls = this.apartment.objects.get('tree')?.node.getObjectByName('balls');
    balls?.children.forEach((ball, k) => { ball.position.y = (ball.userData.y ??= ball.position.y) + Math.sin(t * 2.3 + k) * 0.008; });
    for (const d of this.apartment.doors.values()) d.pivot.scale.x = d.open !== d.target ? 1 + Math.sin(t * 30) * 0.006 : 1;
  }
}
