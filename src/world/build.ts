import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** Один общий материал с цветами в вершинах: каждый предмет — один вызов отрисовки. */
export const paint = new THREE.MeshLambertMaterial({ vertexColors: true });

type Opt = { rx?: number; ry?: number; rz?: number };

export class Build {
  parts: THREE.BufferGeometry[] = [];
  extra: THREE.Object3D[] = [];

  add(geometry: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0, o: Opt = {}) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0)),
      new THREE.Vector3(1, 1, 1),
    ));
    const c = new THREE.Color(color);
    const n = g.getAttribute('position').count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    this.parts.push(g);
    return this;
  }

  /** y — нижняя грань. */
  box(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, o: Opt = {}) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, o);
  }
  cyl(r: number, h: number, color: number, x = 0, y = 0, z = 0, o: Opt & { top?: number; seg?: number } = {}) {
    return this.add(new THREE.CylinderGeometry(o.top ?? r, r, h, o.seg ?? 12), color, x, y + h / 2, z, o);
  }
  ball(r: number, color: number, x = 0, y = 0, z = 0, scale: [number, number, number] = [1, 1, 1]) {
    const g = new THREE.SphereGeometry(r, 12, 9);
    g.scale(...scale);
    return this.add(g, color, x, y, z);
  }
  ring(r: number, tube: number, color: number, x = 0, y = 0, z = 0, o: Opt = {}) {
    return this.add(new THREE.TorusGeometry(r, tube, 6, 16), color, x, y, z, o);
  }
  legs(w: number, d: number, h: number, color: number, t = 0.06) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.box(t, h, t, color, sx * (w / 2 - t), 0, sz * (d / 2 - t));
    return this;
  }
  /** Отдельный дочерний объект (анимируется или светится). */
  child(obj: THREE.Object3D, name: string) {
    obj.name = name;
    this.extra.push(obj);
    return this;
  }

  group(shadow = true) {
    const group = new THREE.Group();
    if (this.parts.length) {
      const mesh = new THREE.Mesh(mergeGeometries(this.parts), paint);
      mesh.castShadow = shadow;
      mesh.receiveShadow = true;
      group.add(mesh);
      this.parts.forEach((p) => p.dispose());
    }
    for (const e of this.extra) group.add(e);
    return group;
  }
}

export function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(...repeat);
  }
  return tex;
}

/** Плоскость с нарисованной картинкой (экраны, зеркала, плакаты). */
export function picture(w: number, h: number, tex: THREE.Texture, lit = false) {
  const material = lit ? new THREE.MeshLambertMaterial({ map: tex, transparent: true }) : new THREE.MeshBasicMaterial({ map: tex, transparent: true });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
}

export function glow(color: number, radius: number) {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 8, 6), new THREE.MeshBasicMaterial({ color }));
}
