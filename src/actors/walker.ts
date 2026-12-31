// Общая ходьба по узлам квартиры для кота, мыши, соседки и гостей.
import type * as THREE from 'three';
import { NAV_EDGES, NAV_NODES, SPOTS } from '../world/catalog';

export type P = { x: number; z: number };

/** Кратчайший путь по узлам квартиры (обход в ширину). */
export function findPath(from: P, to: P): P[] {
  const nearest = (p: P) => Object.keys(NAV_NODES).reduce((a, b) =>
    Math.hypot(NAV_NODES[b][0] - p.x, NAV_NODES[b][1] - p.z) < Math.hypot(NAV_NODES[a][0] - p.x, NAV_NODES[a][1] - p.z) ? b : a);
  const start = nearest(from), goal = nearest(to);
  const prev = new Map<string, string>([[start, '']]);
  const queue = [start];
  while (queue.length) {
    const n = queue.shift()!;
    for (const [a, b] of NAV_EDGES) {
      const next = a === n ? b : b === n ? a : null;
      if (next && !prev.has(next)) { prev.set(next, n); queue.push(next); }
    }
  }
  const path: P[] = [to];
  for (let n = goal; n; n = prev.get(n)!) path.unshift({ x: NAV_NODES[n][0], z: NAV_NODES[n][1] });
  return path;
}

export const randomSpot = (): P => {
  const [x, z] = SPOTS[Math.floor(Math.random() * SPOTS.length)];
  return { x, z };
};

export class Walker {
  node: THREE.Group;
  path: P[] = [];
  speed = 1;
  phase = 0;
  constructor(node: THREE.Group, x: number, z: number) {
    this.node = node;
    node.position.set(x, 0, z);
  }
  get pos() { return this.node.position; }
  goTo(p: P) { this.path = findPath(this.pos, p); }
  get moving() { return this.path.length > 0; }
  dist(p: P) { return Math.hypot(this.pos.x - p.x, this.pos.z - p.z); }
  face(p: P, dt: number) {
    const want = Math.atan2(p.x - this.pos.x, p.z - this.pos.z);
    const diff = Math.atan2(Math.sin(want - this.node.rotation.y), Math.cos(want - this.node.rotation.y));
    this.node.rotation.y += diff * Math.min(1, dt * 10);
  }
  walk(dt: number) {
    const target = this.path[0];
    if (!target) return false;
    const d = this.dist(target);
    const step = this.speed * dt;
    if (d <= step) { this.pos.x = target.x; this.pos.z = target.z; this.path.shift(); return true; }
    this.face(target, dt);
    this.pos.x += ((target.x - this.pos.x) / d) * step;
    this.pos.z += ((target.z - this.pos.z) / d) * step;
    this.phase += step * 14;
    return true;
  }
}
