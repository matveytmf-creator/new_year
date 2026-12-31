// Мультяшный человек на настоящем скелете: один SkinnedMesh (один вызов отрисовки),
// кости THREE.Bone, плавные переходы между ходьбой, бегом, спринтом и жестами.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'] as const;
export type BoneName = (typeof BONES)[number];
export type Pose = Partial<Record<BoneName, [number, number, number]>> & { y?: number; z?: number; roll?: number; pitch?: number; yaw?: number };

// Родитель и смещение относительно родителя. Персонаж смотрит в +Z, его левая сторона — +X.
const RIG: Record<BoneName, [BoneName | null, number, number, number]> = {
  hips: [null, 0, 0.86, 0], spine: ['hips', 0, 0.12, 0], chest: ['spine', 0, 0.2, 0], neck: ['chest', 0, 0.2, 0], head: ['neck', 0, 0.09, 0],
  armL: ['chest', 0.23, 0.13, 0], foreL: ['armL', 0, -0.27, 0], handL: ['foreL', 0, -0.25, 0],
  armR: ['chest', -0.23, 0.13, 0], foreR: ['armR', 0, -0.27, 0], handR: ['foreR', 0, -0.25, 0],
  thighL: ['hips', 0.11, -0.02, 0], shinL: ['thighL', 0, -0.4, 0], footL: ['shinL', 0, -0.39, 0],
  thighR: ['hips', -0.11, -0.02, 0], shinR: ['thighR', 0, -0.4, 0], footR: ['shinR', 0, -0.39, 0],
};

export interface Look {
  skin: number; hair: number; shirt: number; pants: number; shoes: number; accent: number;
  hairStyle?: 'tuft' | 'bun' | 'bald' | 'curlers' | 'long' | 'cap';
  width?: number; height?: number; belly?: number; chad?: boolean; glasses?: boolean; beard?: boolean; skirt?: boolean;
}

export const LOOKS: Record<string, Look> = {
  matvey: { skin: 0xf2b990, hair: 0x6b3f22, shirt: 0x2f7a4a, pants: 0x3a4a6b, shoes: 0xc2413b, accent: 0xf6ecd2, hairStyle: 'tuft' },
  chad: { skin: 0xe0a878, hair: 0x2a1c12, shirt: 0x23242a, pants: 0x23242a, shoes: 0x111111, accent: 0xf6ecd2, hairStyle: 'tuft', width: 1.45, chad: true, beard: true },
  lena: { skin: 0xf4c6a2, hair: 0xd9a03a, shirt: 0xc2413b, pants: 0x5a2f55, shoes: 0x23242a, accent: 0xffd23f, hairStyle: 'long', width: 0.9, skirt: true },
  gena: { skin: 0xe8ac85, hair: 0x8b8b94, shirt: 0x3f6c9e, pants: 0x4a3f35, shoes: 0x5a3825, accent: 0xffffff, hairStyle: 'bald', belly: 1.5, glasses: true, beard: true },
  dima: { skin: 0xc98d68, hair: 0x16161a, shirt: 0xe0b04a, pants: 0x2b2d33, shoes: 0xffffff, accent: 0xc2413b, hairStyle: 'cap', height: 1.06 },
  zina: { skin: 0xf0b592, hair: 0x7a5a9a, shirt: 0xb0508a, pants: 0xb0508a, shoes: 0x3f6c9e, accent: 0x66c7d9, hairStyle: 'curlers', belly: 1.25, width: 1.12, skirt: true },
};

const tmpColor = new THREE.Color();

/** Геометрия одной части тела, целиком привязанная к одной кости. */
function part(geo: THREE.BufferGeometry, color: number, bone: BoneName, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv');
  g.scale(sx, sy, sz);
  if (rx) g.rotateX(rx);
  if (rz) g.rotateZ(rz);
  g.translate(x, y, z);
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3), index = new Uint16Array(count * 4), weight = new Float32Array(count * 4);
  tmpColor.set(color);
  for (let i = 0; i < count; i++) {
    tmpColor.toArray(colors, i * 3);
    index[i * 4] = BONES.indexOf(bone);
    weight[i * 4] = 1;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(index, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4));
  return g;
}

const ball = (r: number) => new THREE.SphereGeometry(r, 10, 8);
const capsule = (r: number, len: number) => new THREE.CapsuleGeometry(r, len, 3, 8);
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

function buildGeometry(look: Look, bind: Record<BoneName, THREE.Vector3>) {
  const parts: THREE.BufferGeometry[] = [];
  const w = look.width ?? 1, belly = look.belly ?? 1;
  const add = (geo: THREE.BufferGeometry, color: number, bone: BoneName, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => {
    const b = bind[bone];
    parts.push(part(geo, color, bone, b.x + x, b.y + y, b.z + z, sx, sy, sz, rx, rz));
  };
  // торс
  add(ball(0.16), look.pants, 'hips', 0, 0.02, 0, w * 1.05, 0.8, 0.85);
  add(capsule(0.15, 0.12), look.shirt, 'spine', 0, 0.08, (belly - 1) * 0.05, w, 1, 0.8 * belly);
  add(capsule(0.17, 0.1), look.shirt, 'chest', 0, 0.06, 0, w * 1.08, 1, 0.78);
  if (look.chad) for (const s of [-1, 1]) add(ball(0.09), look.skin, 'chest', s * 0.085, 0.09, 0.09, 1.25, 0.8, 0.7);
  else add(box(0.08, 0.2, 0.02), look.accent, 'chest', 0, 0.06, 0.135);
  if (look.skirt) add(new THREE.CylinderGeometry(0.17, 0.27, 0.34, 12, 1, true), look.pants, 'hips', 0, -0.14, 0, w, 1, 0.85);
  // шея и голова
  add(capsule(0.052, 0.05), look.skin, 'neck', 0, 0.04, 0, look.chad ? 1.6 : 1, 1, look.chad ? 1.4 : 1);
  add(ball(0.17), look.skin, 'head', 0, 0.13, 0, 1, 1.05, 0.96);
  if (look.chad) add(box(0.22, 0.09, 0.18), look.skin, 'head', 0, 0.02, 0.05);
  for (const s of [-1, 1]) {
    add(ball(0.04), look.skin, 'head', s * 0.17, 0.12, 0, 0.55, 1, 0.8);
    add(ball(0.042), 0xfbfbf0, 'head', s * 0.062, 0.16, 0.135, 1, look.chad ? 0.55 : 1, 0.6);
    add(ball(0.019), 0x1d1b22, 'head', s * 0.062, 0.158, 0.163);
    if (look.glasses) add(new THREE.TorusGeometry(0.047, 0.007, 5, 14), 0x23242a, 'head', s * 0.064, 0.16, 0.166);
  }
  add(ball(0.032), look.skin === 0xc98d68 ? 0xb87d58 : 0xe59a78, 'head', 0, 0.11, 0.165, 1, 1.15, 1);
  if (look.beard) add(ball(0.11), look.hair, 'head', 0, 0.025, 0.075, 1.15, 0.6, 0.85);
  const hair = look.hairStyle ?? 'tuft';
  if (hair !== 'bald') add(new THREE.SphereGeometry(0.178, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), look.hair, 'head', 0, 0.14, -0.008, 1.03, 1.08, 1.03, -0.28);
  if (hair === 'tuft') { add(new THREE.ConeGeometry(0.07, 0.14, 6), look.hair, 'head', 0.03, 0.34, 0.04, 1, 1, 0.8, 0.5, -0.45); add(ball(0.1), look.hair, 'head', 0, 0.2, -0.09, 1.4, 1, 0.9); }
  if (hair === 'long') { add(capsule(0.13, 0.18), look.hair, 'head', 0, 0.04, -0.1, 1.3, 1, 0.55); add(ball(0.08), look.hair, 'head', 0, 0.3, -0.02, 1.4, 0.6, 1); }
  if (hair === 'bun') add(ball(0.09), look.hair, 'head', 0, 0.33, -0.05);
  if (hair === 'cap') { add(new THREE.CylinderGeometry(0.155, 0.175, 0.1, 12), look.accent, 'head', 0, 0.27, 0); add(box(0.2, 0.025, 0.14), look.accent, 'head', 0, 0.24, 0.19); }
  if (hair === 'bald') for (const s of [-1, 1]) add(ball(0.055), look.hair, 'head', s * 0.155, 0.17, -0.05, 0.6, 1, 1.2);
  if (hair === 'curlers') for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(0.035, 0.035, 0.11, 8), i % 2 ? 0x66c7d9 : 0xf2a0c0, 'head', Math.cos((i / 6) * Math.PI) * 0.15, 0.24 + Math.sin((i / 6) * Math.PI) * 0.09, -0.02, 1, 1, 1, Math.PI / 2);
  // руки
  for (const [side, s] of [['L', 1], ['R', -1]] as const) {
    const thick = look.chad ? 1.75 : 1;
    add(ball(0.07), look.shirt, `arm${side}`, 0, 0, 0, thick, 1, thick);
    add(capsule(0.055, 0.19), look.chad ? look.skin : look.shirt, `arm${side}`, 0, -0.13, 0, thick, 1, thick);
    add(capsule(0.045, 0.18), look.skin, `fore${side}`, 0, -0.12, 0, look.chad ? 1.5 : 1, 1, look.chad ? 1.5 : 1);
    add(ball(0.055), look.shirt, `fore${side}`, 0, 0, 0, thick * 0.95, 1, thick * 0.95);
    add(ball(0.055), look.skin, `hand${side}`, 0, -0.035, 0, 0.9, 1.2, 0.65);
    add(capsule(0.017, 0.04), look.skin, `hand${side}`, s * -0.038, -0.03, 0.025, 1, 1, 1, -0.5, s * -0.5);
    // ноги и ступни
    add(capsule(0.078, 0.27), look.pants, `thigh${side}`, 0, -0.19, 0, w, 1, 1);
    add(capsule(0.063, 0.27), look.skirt ? look.skin : look.pants, `shin${side}`, 0, -0.19, 0);
    add(ball(0.072), look.pants, `shin${side}`, 0, 0, 0);
    add(box(0.14, 0.085, 0.25), look.shoes, `foot${side}`, 0, -0.012, 0.055);
    add(ball(0.072), look.shoes, `foot${side}`, 0, -0.012, 0.165, 1, 0.65, 1);
  }
  return mergeGeometries(parts);
}

export class Humanoid {
  group = new THREE.Group();
  bones = {} as Record<BoneName, THREE.Bone>;
  private body = new THREE.Group();
  private mouth: THREE.Mesh;
  private brows: THREE.Mesh[] = [];
  private shoeMeshes: THREE.Mesh[] = [];
  mesh: THREE.SkinnedMesh;

  constructor(public look: Look) {
    const bind = {} as Record<BoneName, THREE.Vector3>;
    for (const name of BONES) {
      const [parent, x, y, z] = RIG[name];
      const bone = new THREE.Bone();
      bone.name = name;
      bone.position.set(x, y, z);
      this.bones[name] = bone;
      if (parent) this.bones[parent].add(bone);
      bind[name] = new THREE.Vector3(x, y, z).add(parent ? bind[parent] : new THREE.Vector3());
    }
    this.mesh = new THREE.SkinnedMesh(buildGeometry(look, bind), new THREE.MeshLambertMaterial({ vertexColors: true }));
    this.mesh.add(this.bones.hips);
    this.mesh.bind(new THREE.Skeleton(BONES.map((n) => this.bones[n])));
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    const dark = new THREE.MeshBasicMaterial({ color: 0x3a1418 });
    this.mouth = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 6), dark);
    this.mouth.position.set(0, 0.062, 0.155);
    this.mouth.scale.set(1.2, 0.25, 0.4);
    this.bones.head.add(this.mouth);
    for (const s of [-1, 1]) {
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: look.hair }));
      brow.position.set(s * 0.065, 0.213, 0.158);
      brow.userData.side = s;
      this.brows.push(brow);
      this.bones.head.add(brow);
    }
    this.body.add(this.mesh);
    this.group.add(this.body);
    const scale = look.height ?? 1;
    this.group.scale.setScalar(scale);
  }

  /** Выражение лица: брови и рот. open 0..1 — насколько открыт рот (речь, крик). */
  face(expr: string, open = 0) {
    const brow = ({ angry: 0.45, annoyed: 0.35, surprise: -0.05, panic: -0.35, hurt: -0.4, tired: -0.2, joy: -0.1, confused: 0.1 } as Record<string, number>)[expr] ?? 0;
    for (const b of this.brows) {
      const s = b.userData.side as number;
      b.rotation.z = s * brow + (expr === 'confused' && s > 0 ? -0.3 : 0);
      b.position.y = 0.213 + (expr === 'surprise' || expr === 'panic' ? 0.025 : 0);
    }
    const base = ({ surprise: 0.8, panic: 1, hurt: 0.7, joy: 0.35 } as Record<string, number>)[expr] ?? 0;
    const o = Math.max(open, base);
    this.mouth.scale.set(expr === 'joy' ? 1.7 : 1.2, 0.2 + o * 0.9, 0.4);
  }

  /** Показывает или убирает обувь (гости разуваются в прихожей). */
  takeShoes(mat: THREE.Object3D) {
    if (this.shoeMeshes.length) return;
    for (const s of [-1, 1]) {
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.27), new THREE.MeshLambertMaterial({ color: this.look.shoes }));
      shoe.position.set(this.group.position.x + s * 0.12, 0.045, this.group.position.z + 0.3);
      mat.add(shoe);
      this.shoeMeshes.push(shoe);
    }
  }

  /** Накладывает позу на кости (позиция и крен всего тела — на внутреннюю группу). */
  apply(pose: Pose) {
    for (const name of BONES) {
      const r = pose[name];
      if (r) this.bones[name].rotation.set(r[0], r[1], r[2]);
      else this.bones[name].rotation.set(0, 0, 0);
    }
    this.body.position.set(0, pose.y ?? 0, pose.z ?? 0);
    this.body.rotation.set(pose.pitch ?? 0, pose.yaw ?? 0, pose.roll ?? 0);
  }

  dispose() {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    });
    this.mesh.skeleton?.dispose();
  }
}
