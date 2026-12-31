import * as THREE from 'three';
import { Build } from '../world/build';

export type PropKind = 'trash' | 'clutter' | 'puddle' | 'parcel' | 'oddity';
export interface Prop { id: string; kind: PropKind; name: string; verb: string; node: THREE.Group; box: THREE.Box3; hits: number; use: () => void }

const CLUTTER: [string, () => THREE.Group][] = [
  ['Носок', () => new Build().box(0.1, 0.04, 0.22, 0xd94f4f).box(0.16, 0.045, 0.09, 0xd94f4f, 0.04, 0, 0.1).box(0.102, 0.046, 0.04, 0xffffff, 0, 0, -0.09).group()],
  ['Кружка с чайным камнем', () => new Build().cyl(0.06, 0.13, 0xf1ede3).ring(0.04, 0.012, 0xf1ede3, 0.07, 0.07).cyl(0.052, 0.005, 0x6b4a2a, 0, 0.128).group()],
  ['Книга «Как всё успеть»', () => new Build().box(0.22, 0.05, 0.3, 0x3f6c9e).box(0.2, 0.035, 0.29, 0xf1e3c6, 0.012, 0.008).group()],
  ['Пульт', () => new Build().box(0.07, 0.03, 0.22, 0x23242a).ball(0.012, 0xd94f4f, 0, 0.035, -0.07).box(0.04, 0.006, 0.08, 0x9aa0a6, 0, 0.03, 0.02).group()],
  ['Носок (другой)', () => new Build().box(0.1, 0.04, 0.2, 0x3f9155).box(0.14, 0.045, 0.09, 0x3f9155, -0.04, 0, 0.09).group()],
  ['Шарф', () => new Build().box(0.14, 0.03, 0.5, 0xe0b04a, 0, 0, 0, { ry: 0.4 }).box(0.45, 0.032, 0.13, 0xe0b04a, 0.12, 0, 0.2).group()],
];
const TRASH: [string, () => THREE.Group][] = [
  ['Мандариновые корки', () => new Build().ball(0.07, 0xf08a24, 0, 0.02, 0, [1, 0.3, 0.6]).ball(0.05, 0xf08a24, 0.08, 0.015, 0.05, [1, 0.3, 1]).ball(0.04, 0xfbbf6a, -0.06, 0.015, 0.06, [1, 0.3, 1]).group()],
  ['Мятая мишура', () => new Build().ring(0.08, 0.025, 0xc0c8d0, 0, 0.03, 0, { rx: 1.4 }).ring(0.06, 0.022, 0xd8b04a, 0.05, 0.05, 0.03, { rx: 1.9 }).group()],
  ['Пустая банка горошка', () => new Build().cyl(0.055, 0.12, 0x6aa84f, 0, 0.05, 0, { rz: 1.57 }).cyl(0.056, 0.02, 0x9aa0a6, 0.06, 0.05, 0, { rz: 1.57 }).group()],
  ['Комок бумаги', () => new Build().ball(0.07, 0xeeeade, 0, 0.06).ball(0.05, 0xdedacd, 0.03, 0.09, 0.02).group()],
];

export function createProp(kind: PropKind, i: number, x: number, z: number, use: (p: Prop) => void): Prop {
  let name = 'Лужа';
  let node: THREE.Group;
  if (kind === 'puddle') {
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.38, 18), new THREE.MeshLambertMaterial({ color: 0x6fb7e8, transparent: true, opacity: 0.75 }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.02;
    mesh.scale.set(1.2, 0.8, 1);
    node = new THREE.Group().add(mesh);
  } else if (kind === 'parcel') {
    name = 'Вернувшийся пакет';
    node = new Build().ball(0.16, 0x2b2d33, 0, 0.13, 0, [1, 0.85, 1]).ball(0.05, 0x2b2d33, 0, 0.28, 0, [1.3, 0.8, 0.6]).group();
  } else {
    const set = kind === 'trash' ? TRASH : CLUTTER;
    const [title, make] = set[i % set.length];
    name = title;
    node = make();
  }
  node.position.set(x, 0, z);
  node.rotation.y = i * 1.7;
  const prop: Prop = {
    id: `${kind}:${i}:${x}:${z}`, kind, name, node, hits: 0,
    verb: kind === 'puddle' ? 'Вытереть' : 'Подобрать',
    // Зона захвата чуть больше самой вещи, чтобы не выцеливать носок пикселем.
    box: new THREE.Box3(new THREE.Vector3(x - 0.26, 0, z - 0.26), new THREE.Vector3(x + 0.26, 0.35, z + 0.26)),
    use: () => use(prop),
  };
  return prop;
}
