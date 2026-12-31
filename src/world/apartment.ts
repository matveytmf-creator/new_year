import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Build, canvasTexture, glow, paint, picture } from './build';
import { MODELS } from './models';
import { ITEMS, ROOMS, WALLS, type Item, type Wall } from './catalog';
import type { Collider } from '../engine/physics';

export const HEIGHT = 2.7;
const T = 0.12;

export interface WorldObject { def: Item; node: THREE.Group; home: THREE.Vector3; homeRot: THREE.Euler; box: THREE.Box3; collider?: Collider }
export interface Door { id: string; pivot: THREE.Group; open: number; target: number; collider: Collider; box: THREE.Box3; name: string }

const DOOR_NAMES: Record<string, string> = {
  doorLiving: 'Дверь в гостиную', doorKitchen: 'Дверь на кухню', doorBedroom: 'Дверь в спальню',
  doorToilet: 'Дверь в туалет', balconyDoor: 'Балконная дверь', frontDoor: 'Входная дверь',
};

function floorTexture(kind: string, w: number, d: number) {
  return canvasTexture(256, 256, (c) => {
    const base = { wood: '#a8774a', tile: '#d8d4c6', lino: '#9a7a58', concrete: '#8d8a84' }[kind]!;
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    if (kind === 'wood') {
      for (let i = 0; i < 8; i++) {
        c.fillStyle = `rgba(60,30,10,${0.04 + ((i * 7) % 5) * 0.035})`; c.fillRect(i * 32, 0, 32, 256);
        c.fillStyle = 'rgba(40,20,5,.5)'; c.fillRect(i * 32, 0, 1.5, 256); c.fillRect(i * 32, (i * 97) % 256, 32, 1.5);
      }
    } else if (kind === 'tile') {
      c.fillStyle = '#8fae9f'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) c.fillRect(i * 64, j * 64, 64, 64);
      c.strokeStyle = '#f4f1e8'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.strokeRect(i * 64, -2, 0.1, 260); c.strokeRect(-2, i * 64, 260, 0.1); }
    } else {
      for (let i = 0; i < 1400; i++) { c.fillStyle = `rgba(${i % 2 ? '255,240,210' : '40,25,10'},.12)`; c.fillRect((i * 73) % 256, (i * 151) % 251, 3, 3); }
    }
  }, [w / 1.4, d / 1.4]);
}

/** Квартира: пол, стены, окна, двери, предметы, свет. */
export class Apartment {
  root = new THREE.Group();
  colliders: Collider[] = [];
  walls3d: THREE.Box3[] = [];
  objects = new Map<string, WorldObject>();
  doors = new Map<string, Door>();
  private lamps: { light: THREE.PointLight; room: string }[] = [];
  private hemi = new THREE.HemisphereLight(0xffffff, 0x6b5a48, 1);
  sun = new THREE.DirectionalLight(0xfff2dd, 1);
  private sky = new THREE.MeshBasicMaterial({ color: 0x223 });
  private garlands: THREE.Mesh[] = [];
  garlandOn = [false, false, false];
  private mode = 'evening';
  private flicker = false;
  lampsOn = true;
  private wallParts: THREE.BufferGeometry[] = [];

  constructor(decorDensity = 100) {
    this.buildShell();
    const staticDecor = new Set(['painting', 'poster', 'box', 'balconyStool', 'carpet']);
    let decor = 0;
    for (const def of ITEMS) {
      // Ползунок декора убирает только чисто декоративные вещи.
      if (staticDecor.has(def.id) && def.id !== 'carpet' && (decor++ % 4) * 25 >= decorDensity) continue;
      this.addItem(def);
    }
    this.buildLights();
    this.buildGarlands();
  }

  private wallPiece(axis: 'x' | 'z', at: number, from: number, to: number, y0: number, y1: number, collide: boolean) {
    const len = to - from;
    if (len <= 0.01 || y1 <= y0) return;
    const mid = (from + to) / 2;
    const [w, d] = axis === 'x' ? [len, T] : [T, len];
    const [x, z] = axis === 'x' ? [mid, at] : [at, mid];
    // Каждая сторона стены красится в цвет своей комнаты.
    for (const side of [-1, 1]) {
      for (let s = from; s < to - 0.001; ) {
        const probe = (p: number) => ROOMS.find((r) => {
          const px = axis === 'x' ? p : at + side * 0.2, pz = axis === 'x' ? at + side * 0.2 : p;
          return px >= r.x0 && px < r.x1 && pz >= r.z0 && pz < r.z1;
        });
        const room = probe(s + 0.01);
        let e = to;
        for (const r of ROOMS) for (const cut of axis === 'x' ? [r.x0, r.x1] : [r.z0, r.z1]) if (cut > s + 0.001 && cut < e) e = cut;
        const g = new Build().box(axis === 'x' ? e - s : T / 2, y1 - y0, axis === 'x' ? T / 2 : e - s, room?.wall ?? 0xb9b2a5,
          axis === 'x' ? (s + e) / 2 : at + side * T / 4, y0, axis === 'x' ? at + side * T / 4 : (s + e) / 2);
        if (y0 === 0 && room) g.box(axis === 'x' ? e - s : 0.02, 0.09, axis === 'x' ? 0.02 : e - s, 0x6d4a33,
          axis === 'x' ? (s + e) / 2 : at + side * (T / 2 + 0.01), 0, axis === 'x' ? at + side * (T / 2 + 0.01) : (s + e) / 2);
        this.wallParts.push(...g.parts);
        s = e;
      }
    }
    this.walls3d.push(new THREE.Box3(new THREE.Vector3(x - w / 2, y0, z - d / 2), new THREE.Vector3(x + w / 2, y1, z + d / 2)));
    if (collide) this.colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, tag: 'wall' });
  }

  private buildShell() {
    for (const r of ROOMS) {
      const w = r.x1 - r.x0, d = r.z1 - r.z0;
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map: floorTexture(r.floor, w, d) }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(r.x0 + w / 2, 0, r.z0 + d / 2);
      floor.receiveShadow = true;
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: 0xf1ede3, emissive: 0x333029 }));
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(floor.position.x, HEIGHT, floor.position.z);
      this.root.add(floor, ceil);
    }
    for (const wall of WALLS) this.buildWall(wall);
    const walls = new THREE.Mesh(mergeGeometries(this.wallParts), paint);
    walls.receiveShadow = true;
    this.root.add(walls);
  }

  private buildWall({ axis, at, from, to, openings = [] }: Wall) {
    let cursor = from;
    for (const [a, b, type, id] of openings) {
      this.wallPiece(axis, at, cursor, a, 0, HEIGHT, true);
      const sill = at === 11.4 ? 1.0 : 0.85;
      if (type === 'window') {
        this.wallPiece(axis, at, a, b, 0, sill, true);
        this.wallPiece(axis, at, a, b, 2.25, HEIGHT, false);
        this.colliders.push(axis === 'x'
          ? { minX: a, maxX: b, minZ: at - T / 2, maxZ: at + T / 2, tag: 'wall' }
          : { minX: at - T / 2, maxX: at + T / 2, minZ: a, maxZ: b, tag: 'wall' });
        this.buildWindow(axis, at, a, b, sill);
      } else {
        this.wallPiece(axis, at, a, b, 2.1, HEIGHT, false);
        if (type === 'door') this.buildDoor(id!, axis, at, a, b);
      }
      cursor = b;
    }
    this.wallPiece(axis, at, cursor, to, 0, HEIGHT, true);
  }

  private buildWindow(axis: 'x' | 'z', at: number, a: number, b: number, sill: number) {
    const w = b - a, h = 2.25 - sill;
    const g = new Build();
    g.box(w, 0.06, 0.2, 0xf4f1e8, 0, sill - 0.03).box(w, 0.06, 0.14, 0xf4f1e8, 0, 2.21);
    for (const x of [-w / 2 + 0.03, 0, w / 2 - 0.03]) g.box(0.05, h, 0.08, 0xf4f1e8, x, sill);
    if (at !== 11.4) g.box(0.22, h + 0.2, 0.06, 0xb14a4a, -w / 2 + 0.02, sill - 0.1, 0.1).box(0.22, h + 0.2, 0.06, 0xb14a4a, w / 2 - 0.02, sill - 0.1, 0.1);
    const frame = g.group(false);
    const outer = axis === 'x' ? (at < 1 ? -1 : 1) : -1;
    const view = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.sky);
    view.position.set(0, sill + h / 2, 0);
    if (outer > 0) view.rotation.y = Math.PI;
    frame.add(view);
    // Дом напротив с горящими окнами.
    const city = picture(w, h * 0.55, canvasTexture(256, 96, (c) => {
      c.fillStyle = '#39415a'; c.fillRect(0, 24, 256, 72);
      for (let i = 0; i < 70; i++) { c.fillStyle = i % 3 ? '#ffd97a' : '#1f2436'; c.fillRect(8 + (i % 14) * 18, 32 + Math.floor(i / 14) * 13, 7, 8); }
      c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect((i * 53) % 256, (i * 31) % 90, 2, 2);
    }));
    city.position.set(0, sill + h * 0.3, -outer * 0.005);
    if (outer > 0) city.rotation.y = Math.PI;
    frame.add(city);
    if (axis === 'x') frame.position.set((a + b) / 2, 0, at);
    else { frame.position.set(at, 0, (a + b) / 2); frame.rotation.y = Math.PI / 2; }
    this.root.add(frame);
  }

  private buildDoor(id: string, axis: 'x' | 'z', at: number, a: number, b: number) {
    const w = b - a;
    const front = id === 'frontDoor', glass = id === 'balconyDoor';
    const g = new Build().box(w - 0.02, 2.08, 0.05, front ? 0x5a3825 : glass ? 0xf1ede3 : 0xd8b88a, w / 2, 0.01);
    for (const side of [-0.031, 0.031]) {
      g.ball(0.035, 0xe0b04a, w - 0.12, 1.0, side * 1.6);
      if (glass) g.box(w * 0.7, 1.1, 0.008, 0x9fd0e6, w / 2, 0.8, side);
      else g.box(w * 0.65, 0.7, 0.008, front ? 0x6e4630 : 0xc8a472, w / 2, 1.15, side).box(w * 0.65, 0.75, 0.008, front ? 0x6e4630 : 0xc8a472, w / 2, 0.2, side);
    }
    if (front) g.cyl(0.025, 0.02, 0x111111, w / 2, 1.5, -0.035, { rx: Math.PI / 2 });
    const pivot = g.group();
    pivot.position.set(axis === 'x' ? a : at, 0, axis === 'x' ? at : a);
    if (axis === 'z') pivot.rotation.y = -Math.PI / 2;
    this.root.add(pivot);
    const collider: Collider = { minX: a, maxX: b, minZ: at - 0.04, maxZ: at + 0.04, tag: 'door', off: false };
    this.colliders.push(collider);
    const box = new THREE.Box3(new THREE.Vector3(a, 0, at - 0.1), new THREE.Vector3(b, 2.1, at + 0.1));
    const door: Door = { id, pivot, open: front ? 0 : 1, target: front ? 0 : 1, collider, box, name: DOOR_NAMES[id] };
    this.doors.set(id, door);
    this.applyDoor(door);
  }

  applyDoor(d: Door) {
    // Открытая дверь прижимается к стене, чтобы не мешать проходу и обзору.
    const dir = d.id === 'doorBedroom' || d.id === 'balconyDoor' || d.id === 'frontDoor' ? -1 : 1;
    d.pivot.rotation.y = dir * d.open * (d.id === 'frontDoor' ? 1.5 : 3.06);
    d.collider.off = d.open > 0.6;
  }

  private addItem(def: Item) {
    const node = MODELS[def.model]?.() ?? new THREE.Group();
    node.position.set(def.x, def.y ?? 0, def.z);
    node.rotation.y = def.rot ?? 0;
    this.root.add(node);
    node.updateMatrixWorld(true);
    const box = def.model === 'none'
      ? new THREE.Box3().setFromCenterAndSize(node.position.clone(), def.id === 'window_bedroom' ? new THREE.Vector3(0.2, 1.2, 1.1) : new THREE.Vector3(1.6, 1.2, 0.2))
      : new THREE.Box3().setFromObject(node);
    const obj: WorldObject = { def, node, home: node.position.clone(), homeRot: node.rotation.clone(), box };
    if (def.solid) {
      obj.collider = { minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z, tag: 'furniture', id: def.id };
      this.colliders.push(obj.collider);
    }
    this.objects.set(def.id, obj);
  }

  refreshBox(id: string) {
    const o = this.objects.get(id);
    if (o && o.def.model !== 'none') { o.node.updateMatrixWorld(true); o.box.setFromObject(o.node); }
  }

  private buildLights() {
    this.root.add(this.hemi);
    this.sun.position.set(6.5, 7, 3);
    this.sun.target.position.set(4.7, 0, 5.5);
    const s = this.sun.shadow;
    s.mapSize.set(1024, 1024);
    Object.assign(s.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 18 });
    s.bias = -0.002;
    this.root.add(this.sun, this.sun.target);
    for (const [room, x, z, power] of [['living', 2.6, 2.3, 7], ['kitchen', 7.4, 2.2, 6], ['corridor', 4.6, 5.25, 4], ['bedroom', 2.2, 8, 5], ['toilet', 5.5, 7.1, 2]] as const) {
      const light = new THREE.PointLight(0xffd9a0, power, 7, 1.4);
      light.position.set(x, 2.15, z);
      light.userData.power = power;
      this.lamps.push({ light, room });
      this.root.add(light);
      if (room !== 'living') {
        const plafond = glow(0xfff0cc, 0.11);
        plafond.position.set(x, HEIGHT - 0.04, z);
        plafond.scale.y = 0.4;
        this.root.add(plafond);
      }
    }
  }

  /** Три праздничные гирлянды: гостиная, окно кухни, балкон. */
  private buildGarlands() {
    const colors = [0xff4d4d, 0xffd23f, 0x3ddc84, 0x4aa8ff, 0xff7ad9];
    const spans: [number, number, number, number][] = [[0.3, 0.12, 5.3, 0.12], [5.7, 0.12, 9.3, 0.12], [0.2, 11.28, 4.3, 11.28]];
    spans.forEach(([x0, z0, x1, z1]) => {
      const parts: THREE.BufferGeometry[] = [];
      const n = 24;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const g = new Build().ball(0.035, colors[i % 5], x0 + (x1 - x0) * t, 2.52 - Math.abs(Math.sin(t * Math.PI * 4)) * 0.14, z0 + (z1 - z0) * t);
        parts.push(...g.parts);
      }
      const mesh = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshBasicMaterial({ vertexColors: true }));
      mesh.visible = false;
      this.garlands.push(mesh);
      this.root.add(mesh);
    });
  }

  get skyColor() { return this.sky.color; }

  setTime(mode: string) {
    this.mode = mode;
    const t = {
      day: { hemi: 1.9, sun: 1.8, sunColor: 0xfff6e8, sky: 0x9fd0f5, lamp: 0.35 },
      evening: { hemi: 1.15, sun: 0.7, sunColor: 0xffc48a, sky: 0x3b3566, lamp: 1 },
      night: { hemi: 0.34, sun: 0.22, sunColor: 0x8fa8ff, sky: 0x0b1024, lamp: 0.55 },
    }[mode as 'day'] ?? { hemi: 1.15, sun: 0.7, sunColor: 0xffc48a, sky: 0x3b3566, lamp: 1 };
    this.hemi.intensity = t.hemi;
    this.sun.intensity = t.sun;
    this.sun.color.set(t.sunColor);
    this.sky.color.set(t.sky);
    this.lamps.forEach((l) => (l.light.userData.scale = t.lamp));
    this.updateLamps(0);
  }

  setQuality(maxLamps: number) {
    this.lamps.forEach((l, i) => (l.light.visible = i < maxLamps));
  }

  setFlicker(on: boolean) { this.flicker = on; }

  updateLamps(time: number) {
    const on = this.lampsOn ? 1 : 0.03;
    for (const { light } of this.lamps) {
      const f = this.flicker ? (Math.sin(time * 37 + light.position.x) > 0.1 ? 1 : 0.05) : 1;
      light.intensity = light.userData.power * (light.userData.scale ?? 1) * on * f;
    }
  }

  update(dt: number, time: number) {
    for (const d of this.doors.values()) {
      if (d.open !== d.target) {
        d.open += Math.sign(d.target - d.open) * Math.min(Math.abs(d.target - d.open), dt * 2.5);
        this.applyDoor(d);
      }
    }
    this.updateLamps(time);
    this.garlands.forEach((g, i) => {
      g.visible = this.garlandOn[i];
      if (g.visible) (g.material as THREE.MeshBasicMaterial).color.setScalar(0.72 + Math.sin(time * 4 + i) * 0.28);
    });
  }

  get timeOfDay() { return this.mode; }
}
