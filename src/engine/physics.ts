export interface Collider { minX: number; maxX: number; minZ: number; maxZ: number; tag: 'wall' | 'furniture' | 'door'; id?: string; off?: boolean }

export interface Hit { collider: Collider; speed: number }

/** Двигает круг радиуса r и выталкивает из прямоугольников. Мелкие подшаги не дают пролетать сквозь стены. */
export function moveCircle(pos: { x: number; z: number }, dx: number, dz: number, r: number, colliders: Collider[], dt: number): Hit | null {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / (r * 0.4)));
  let hit: Hit | null = null;
  for (let i = 0; i < steps; i++) {
    pos.x += dx / steps;
    pos.z += dz / steps;
    for (const c of colliders) {
      if (c.off) continue;
      const nx = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const nz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      let ox = pos.x - nx, oz = pos.z - nz;
      let dist = Math.hypot(ox, oz);
      if (dist >= r) continue;
      let push = r - dist;
      if (dist < 1e-6) {
        // Центр внутри прямоугольника: выходим через ближайшую грань.
        const exits = [[pos.x - c.minX, -1, 0], [c.maxX - pos.x, 1, 0], [pos.z - c.minZ, 0, -1], [c.maxZ - pos.z, 0, 1]].sort((a, b) => a[0] - b[0])[0];
        [ox, oz, dist, push] = [exits[1], exits[2], 1, exits[0] + r];
      }
      const ux = ox / dist, uz = oz / dist;
      pos.x += ux * push;
      pos.z += uz * push;
      // Скорость удара — составляющая движения, направленная в препятствие.
      const into = dt > 0 ? Math.max(0, -(dx * ux + dz * uz)) / dt : 0;
      if (!hit || into > hit.speed) hit = { collider: c, speed: into };
    }
  }
  return hit;
}
