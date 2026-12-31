// Мышь: выглядывает из-за мебели, замирает под взглядом, удирает под шкаф,
// таскает еду и пытается унести добычу больше себя.
import * as THREE from 'three';
import { Build } from '../world/build';
import { randomSpot, Walker, type P } from './walker';

function mouseModel() {
  const grey = 0x8b8b94, rose = 0xe39aa8;
  const root = new THREE.Group();
  const rig = new THREE.Group();
  rig.name = 'rig';
  const body = new Build().ball(0.07, grey, 0, 0.065, 0, [0.95, 0.88, 1.4]);
  for (const s of [-1, 1]) for (const z of [-0.05, 0.05]) body.ball(0.016, rose, s * 0.045, 0.012, z, [1, 0.6, 1.4]);
  const headB = new Build().ball(0.048, grey).add(new THREE.ConeGeometry(0.034, 0.06, 8), grey, 0, -0.006, 0.048, { rx: Math.PI / 2 }).ball(0.012, rose, 0, -0.008, 0.08);
  for (const s of [-1, 1]) headB.ball(0.031, rose, s * 0.042, 0.048, -0.008, [1, 1, 0.3]).ball(0.01, 0x111111, s * 0.024, 0.016, 0.037).ball(0.003, 0xffffff, s * 0.021, 0.021, 0.046).box(0.06, 0.002, 0.002, 0xffffff, s * 0.045, -0.012, 0.055, { rz: s * 0.2 });
  const head = headB.group();
  head.name = 'head';
  head.position.set(0, 0.085, 0.095);
  const tail = new Build().cyl(0.008, 0.11, rose, 0, 0, 0).group();
  tail.name = 'tail';
  tail.position.set(0, 0.045, -0.085);
  tail.rotation.x = -1.62;
  const tip = new Build().cyl(0.005, 0.1, rose, 0, 0, 0).group();
  tip.name = 'tip';
  tip.position.y = 0.11;
  tail.add(tip);
  rig.add(body.group(), head, tail);
  root.add(rig);
  const loot = (name: string, mesh: THREE.Object3D, y: number) => { mesh.name = name; mesh.position.set(0, y, 0.04); mesh.visible = false; rig.add(mesh); };
  loot('bauble', new Build().ball(0.055, 0xd9313a).box(0.03, 0.025, 0.03, 0xe0b04a, 0, 0.055).group(), 0.17);
  loot('cheese', new Build().add(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 3), 0xf2c94c).ball(0.018, 0xd9a829, 0.02, 0.03, 0.01).group(), 0.17);
  // «Слишком большое»: колбаса и мандарин крупнее самой мыши.
  loot('sausage', new Build().cyl(0.055, 0.42, 0xc96a55, 0.21, 0, 0, { rz: Math.PI / 2 }).ball(0.055, 0xc96a55, 0.21, 0).ball(0.055, 0xc96a55, -0.21, 0).group(), 0.18);
  loot('mandarin', new Build().ball(0.15, 0xf08a24).ball(0.025, 0x3f9155, 0, 0.14).group(), 0.27);
  return root;
}

export type MouseState = 'hidden' | 'peek' | 'roam' | 'freeze' | 'flee' | 'steal' | 'table' | 'chaseCat' | 'scene';
export type Loot = 'bauble' | 'cheese' | 'sausage' | 'mandarin';
const LOOT: Loot[] = ['bauble', 'cheese', 'sausage', 'mandarin'];
/** Норы под мебелью: туда мышь убегает. */
const HIDEOUTS: P[] = [{ x: 0.6, z: 1.0 }, { x: 4.6, z: 0.7 }, { x: 9.0, z: 3.4 }, { x: 0.8, z: 5.0 }, { x: 0.8, z: 9.2 }, { x: 6.1, z: 7.8 }];

export class Mouse extends Walker {
  state: MouseState = 'hidden';
  carrying: Loot | null = null;
  private timer = 8;
  private freezeT = 0;
  private spotted = false;
  private t = 0;
  dance = false;
  onSpotted: () => void = () => {};

  constructor(private sound: (name: string, at: P) => void) { super(mouseModel(), 8.2, 1); this.node.visible = false; }

  private nearest(p: P) { return HIDEOUTS.reduce((a, b) => (Math.hypot(b.x - p.x, b.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? b : a)); }

  take(loot: Loot | null) {
    this.carrying = loot;
    for (const name of LOOT) this.node.getObjectByName(name)!.visible = name === loot;
  }

  command(state: MouseState, cat: P) {
    this.state = state;
    this.node.visible = state !== 'hidden';
    this.timer = 8;
    this.spotted = false;
    this.dance = false;
    if (state !== 'flee' && state !== 'freeze') this.take(state === 'steal' ? LOOT[Math.floor(Math.random() * LOOT.length)] : null);
    if (state === 'table') { this.pos.set(6.8, 0.8, 1.45); this.path = [{ x: 7.6, z: 1.45 }, { x: 7.6, z: 1.95 }, { x: 6.8, z: 1.95 }]; return void this.sound('squeak2', this.pos); }
    this.pos.y = 0;
    if (state === 'steal') { this.pos.set(4.3, 0, 1.3); this.goTo({ x: 8.2, z: 4 }); }
    else if (state === 'chaseCat') { const c = { x: cat.x, z: cat.z }; this.pos.set(c.x - 0.6, 0, c.z); this.goTo(c); }
    else if (state === 'flee') this.goTo(this.nearest(this.pos));
    else if (state === 'roam') this.goTo(randomSpot());
    else if (state === 'peek') { const h = HIDEOUTS[Math.floor(Math.random() * HIDEOUTS.length)]; this.pos.set(h.x, 0, h.z); this.path = []; this.timer = 4; }
    if (state !== 'hidden' && state !== 'freeze') this.sound(state === 'peek' ? 'mouseRustle' : 'squeak', this.pos);
  }

  /** looking — игрок смотрит прямо на мышь. */
  update(dt: number, ctx: { player: P; cat: P; looking?: boolean }) {
    this.timer -= dt;
    this.t += dt;
    if (this.state === 'hidden') {
      if (this.timer <= 0) {
        if (Math.random() < 0.45) this.command('peek', ctx.cat);
        else { const s = this.nearest(randomSpot()); this.pos.set(s.x, 0, s.z); this.command('roam', ctx.cat); if (Math.random() < 0.3) this.take(LOOT[Math.floor(Math.random() * LOOT.length)]); }
        this.timer = 10 + Math.random() * 10;
      }
      return;
    }
    const dPlayer = this.dist(ctx.player), dCat = this.dist(ctx.cat);
    if (this.state !== 'scene') {
      if (ctx.looking && !this.spotted && (this.state === 'roam' || this.state === 'peek') && dPlayer < 3.5) {
        this.spotted = true;
        this.state = 'freeze';
        this.freezeT = 0.9;
        this.path = [];
        this.sound('squeak2', this.pos);
        this.onSpotted();
      }
      if (this.state === 'freeze') { this.freezeT -= dt; if (this.freezeT <= 0) { this.command('flee', ctx.cat); this.sound('scurry', this.pos); } }
      if (this.state !== 'flee' && this.state !== 'table' && this.state !== 'freeze' && (dPlayer < 1.1 || (dCat < 0.8 && this.state !== 'chaseCat'))) {
        this.command('flee', ctx.cat);
        this.sound('scurry', this.pos);
      }
    }
    // Крупная добыча тормозит.
    const heavy = this.carrying === 'sausage' || this.carrying === 'mandarin' ? 0.45 : 1;
    this.speed = (this.state === 'table' ? 0.5 : this.state === 'flee' ? 3.2 : this.state === 'chaseCat' ? 2.9 : 1.6) * heavy;
    const stop = this.state === 'roam' && Math.sin(this.t * 1.7) > 0.72; // резкие остановки с осмотром
    const walking = !stop && this.walk(dt);
    if (!walking && !stop) {
      if (this.state === 'chaseCat') this.goTo({ x: ctx.cat.x, z: ctx.cat.z });
      else if (this.state === 'roam' && Math.random() < dt) this.goTo(randomSpot());
      else if (this.state === 'flee') this.timer = Math.min(this.timer, 0.3);
    }
    if (this.timer <= 0 && this.state !== 'scene') {
      this.state = 'hidden';
      this.node.visible = false;
      this.take(null);
      this.timer = 12 + Math.random() * 18;
    }
    this.animate(walking, stop || this.state === 'freeze' || this.state === 'peek');
  }

  private animate(walking: boolean, looking: boolean) {
    const rig = this.node.getObjectByName('rig')!, head = this.node.getObjectByName('head')!;
    const up = looking && this.state !== 'freeze' && Math.sin(this.t * 2.2) > 0.2;
    rig.rotation.x = up ? -0.75 : 0;
    rig.position.y = walking ? Math.abs(Math.sin(this.phase)) * 0.015 : up ? 0.045 : 0;
    rig.rotation.z = walking ? Math.sin(this.phase * 2) * (this.carrying === 'sausage' || this.carrying === 'mandarin' ? 0.2 : 0.06) : 0;
    head.rotation.y = looking && this.state !== 'freeze' ? Math.sin(this.t * 4) * 0.8 : 0;
    head.rotation.x = up ? 0.6 : 0;
    this.node.scale.set(1, this.state === 'freeze' ? 0.92 : 1, 1);
    this.node.getObjectByName('tail')!.rotation.z = Math.sin(this.t * (walking ? 14 : 3)) * 0.35;
    this.node.getObjectByName('tip')!.rotation.z = Math.sin(this.t * (walking ? 14 : 3) - 1) * 0.6;
    if (this.dance) { rig.rotation.x = -1.1; rig.position.y = 0.09 + Math.abs(Math.sin(this.t * 4.8)) * 0.06; rig.rotation.y = Math.sin(this.t * 1.6) * 0.5; } else rig.rotation.y = 0;
  }
}
