// Кот: суставчатая модель (голова, уши, веки, лапы из двух частей, хвост из трёх)
// и набор действий поверх состояний «гуляет / сидит / спит / орёт».
import * as THREE from 'three';
import { Build } from '../world/build';
import { randomSpot, Walker, type P } from './walker';

const ginger = 0xe08a3a, stripe = 0xb5642a, cream = 0xf6e4c8, pink = 0xd9607a;

function named(group: THREE.Object3D, name: string, x = 0, y = 0, z = 0) {
  group.name = name;
  group.position.set(x, y, z);
  return group;
}

function catModel() {
  const root = new THREE.Group();
  const rig = named(new THREE.Group(), 'rig') as THREE.Group;
  root.add(rig);
  const body = new Build().ball(0.16, ginger, 0, 0, 0, [1, 0.96, 1.5]).ball(0.12, cream, 0, -0.05, 0.12, [0.9, 0.9, 1]);
  for (const z of [-0.14, -0.04, 0.06]) body.box(0.22, 0.025, 0.04, stripe, 0, 0.133, z);
  const torso = named(body.group(), 'torso', 0, 0.27, 0);

  const skull = new Build().ball(0.135, ginger, 0, 0, 0, [1.08, 0.96, 0.96]).ball(0.068, cream, 0, -0.048, 0.092, [1.35, 0.8, 1]).ball(0.018, pink, 0, -0.022, 0.158);
  for (const s of [-1, 1]) {
    skull.ball(0.042, 0xc8e04a, s * 0.056, 0.028, 0.106).ball(0.019, 0x16161a, s * 0.056, 0.028, 0.143, [0.6, 1.25, 1]).ball(0.006, 0xffffff, s * 0.05, 0.04, 0.16);
    for (const y of [-0.045, -0.072]) skull.box(0.13, 0.004, 0.004, 0xffffff, s * 0.135, y, 0.11, { rz: s * (y + 0.058) * 14 });
  }
  const head = named(skull.group(), 'head', 0, 0.42, 0.27) as THREE.Group;
  for (const s of [-1, 1]) {
    const ear = new Build().add(new THREE.ConeGeometry(0.055, 0.115, 4), stripe, 0, 0.05).add(new THREE.ConeGeometry(0.03, 0.07, 4), pink, 0, 0.04, 0.022).group();
    head.add(named(ear, s < 0 ? 'earR' : 'earL', s * 0.078, 0.09, 0));
    const lid = new Build().ball(0.046, ginger, 0, -0.022, 0, [1, 0.62, 0.55]).group(false);
    head.add(named(lid, s < 0 ? 'lidR' : 'lidL', s * 0.056, 0.075, 0.125));
  }
  const mouth = new Build().ball(0.026, 0x7a1f30, 0, 0, 0, [1, 1, 0.5]).group(false);
  head.add(named(mouth, 'mouth', 0, -0.085, 0.135));

  // Хвост — цепочка из трёх звеньев, каждое гнётся отдельно.
  let parent: THREE.Object3D = rig;
  for (let i = 0; i < 3; i++) {
    const seg = new Build().cyl(0.03 - i * 0.003, 0.14, i === 2 ? stripe : ginger, 0, 0, 0).ball(0.03 - i * 0.003, i === 2 ? cream : ginger, 0, 0.14).group();
    parent.add(named(seg, 'tail' + i, 0, i ? 0.14 : 0.3, i ? 0 : -0.22));
    parent = seg;
  }
  for (let i = 0; i < 4; i++) {
    const front = i < 2;
    const upper = new Build().cyl(0.042, 0.11, front ? ginger : stripe, 0, -0.11).ball(front ? 0.045 : 0.065, ginger, 0, front ? -0.01 : 0, 0, [1, 1, 1.2]).group();
    const lower = new Build().cyl(0.033, 0.09, ginger, 0, -0.09).ball(0.043, cream, 0, -0.085, 0.015, [1, 0.62, 1.25]).group();
    upper.add(named(lower, 'paw' + i, 0, -0.1, 0));
    rig.add(named(upper, 'leg' + i, i % 2 ? 0.085 : -0.085, 0.2, front ? 0.15 : -0.15));
  }
  rig.add(torso, head);
  root.scale.setScalar(1.15);
  return root;
}

export type CatState = 'roam' | 'sit' | 'sleep' | 'meow' | 'block' | 'table' | 'stare' | 'flee' | 'chaseMouse' | 'mischief' | 'sofa' | 'box' | 'scene';
export type CatAct =
  | 'wash' | 'scratch' | 'stretch' | 'yawn' | 'blink' | 'headTurn' | 'knock' | 'jump' | 'slip' | 'skid' | 'mouseWatch' | 'beg'
  | 'roll' | 'watch' | 'camera' | 'dreamPaws' | 'sofaTry' | 'offerPaw' | 'waltz' | 'bow' | 'loaf' | 'splat';

const LENGTH: Record<CatAct, number> = {
  wash: 3.6, scratch: 2.4, stretch: 2.6, yawn: 1.8, blink: 2, headTurn: 2.6, knock: 2.2, jump: 0.8, slip: 2.4, skid: 0.9,
  mouseWatch: 2.5, beg: 3, roll: 4, watch: 3, camera: 3.5, dreamPaws: 3, sofaTry: 2.6, offerPaw: 2.5, waltz: 40, bow: 1.6, loaf: 4, splat: 2,
};
/** Действия, которые случаются сами, когда кот сидит. */
const IDLE: CatAct[] = ['wash', 'scratch', 'stretch', 'yawn', 'blink', 'headTurn', 'watch', 'camera', 'roll', 'loaf'];

export interface CatContext { player: P; mouse: P }

export class Cat extends Walker {
  state: CatState = 'sit';
  act: CatAct | null = null;
  actT = 0;
  private timer = 3;
  private fidget = 4;
  private height = 0;
  private wantHeight = 0;
  pet = 0; // анимация поглаживания
  private meowTimer = 0;
  private blinkTimer = 2;
  private wasMoving = false;
  calm = 0;
  onAct: (act: CatAct) => void = () => {};

  constructor(private sound: (name: string, at: P) => void) { super(catModel(), 3, 2); }

  reset() {
    this.state = 'sit';
    this.act = null;
    this.path = [];
    this.height = this.wantHeight = this.pet = 0;
    this.calm = 25;
    this.pos.set(2.6, 0, 6.6);
  }

  command(state: CatState, ctx: CatContext) {
    if (this.state === 'meow' && state !== 'meow' && state !== 'roam' && state !== 'scene') return;
    this.state = state;
    this.act = null;
    this.wantHeight = 0;
    this.path = [];
    this.timer = 6;
    if (state === 'table') { this.goTo({ x: 3.5, z: 2.95 }); this.timer = 12; }
    else if (state === 'block') this.goTo(ctx.player.z < 4.5 ? { x: 2.75, z: 4.5 } : { x: 5.45, z: 5.25 });
    else if (state === 'flee' || state === 'mischief') this.goTo(state === 'mischief' ? { x: 3.5, z: 2.9 } : randomSpot());
    else if (state === 'chaseMouse') this.goTo(ctx.mouse);
    else if (state === 'meow') this.meowTimer = 0;
    else if (state === 'sofa') { this.goTo({ x: 1.6, z: 1.55 }); this.timer = 14; }
    else if (state === 'box') { this.goTo({ x: 0.95, z: 9.45 }); this.timer = 16; }
  }

  perform(act: CatAct) {
    this.act = act;
    this.actT = 0;
    this.onAct(act);
    if (act === 'yawn') this.sound('catYawn', this.pos);
    if (act === 'knock') this.sound('catPlay', this.pos);
    if (act === 'jump' || act === 'sofaTry') this.sound('catJump', this.pos);
    if (act === 'slip') { this.sound('catScare', this.pos); this.sound('slide', this.pos); }
    if (act === 'roll' || act === 'beg') this.sound('catPlay', this.pos);
  }

  update(dt: number, speed: number, ctx: CatContext) {
    this.timer -= dt;
    this.calm = Math.max(0, this.calm - dt);
    this.speed = speed * (['flee', 'chaseMouse', 'mischief'].includes(this.state) ? 2.4 : 1);

    if (this.state === 'meow') {
      if (this.dist(ctx.player) > 1.3 && this.pet <= 0) {
        if (!this.moving) this.goTo({ x: ctx.player.x, z: ctx.player.z });
      } else this.path = [];
      this.meowTimer -= dt;
      if (this.meowTimer <= 0 && this.pet <= 0) { this.sound('meowLoud', this.pos); this.meowTimer = 2.4; if (!this.moving && Math.random() < 0.4) this.perform('beg'); }
    } else if (this.state === 'chaseMouse') {
      if (!this.moving) this.goTo(ctx.mouse);
      if (this.timer <= 0) this.state = 'sit';
    } else if (['roam', 'sit', 'sleep', 'sofa', 'box'].includes(this.state)) {
      if (this.timer <= 0 && !this.moving && !this.act) {
        const r = Math.random();
        if (r < 0.45) { this.state = 'roam'; this.goTo(randomSpot()); if (Math.random() < 0.3) this.sound('meow', this.pos); }
        else if (r < 0.7) this.state = 'sit';
        else if (r < 0.82) this.state = 'sleep';
        else if (r < 0.91) this.command('sofa', ctx);
        else this.command('box', ctx);
        this.wantHeight = 0;
        if (this.state !== 'sofa' && this.state !== 'box') this.timer = 6 + Math.random() * 8;
      }
    }

    // Редкие самостоятельные действия.
    this.fidget -= dt;
    if (this.fidget <= 0) {
      this.fidget = 4 + Math.random() * 6;
      if (!this.moving && !this.act && this.pet <= 0) {
        if (this.state === 'sleep') this.perform('dreamPaws');
        else if (this.state === 'sit') {
          const near = Math.hypot(ctx.mouse.x - this.pos.x, ctx.mouse.z - this.pos.z) < 2.2;
          this.perform(near ? 'mouseWatch' : IDLE[Math.floor(Math.random() * IDLE.length)]);
        }
      }
      if (this.state === 'sleep' && Math.random() < 0.4) this.sound('catSleep', this.pos);
    }

    const walking = this.walk(dt);
    if (walking && this.state === 'chaseMouse' && Math.random() < dt) this.sound('catRun', this.pos);
    if (this.wasMoving && !walking) this.arrive();
    this.wasMoving = walking;
    if (!walking) {
      if (this.state === 'table') this.wantHeight = 0.8;
      if (['stare', 'block', 'sit', 'meow', 'table'].includes(this.state) && this.act !== 'waltz') this.face(ctx.player, dt);
    }
    this.height += (this.wantHeight - this.height) * Math.min(1, dt * 7);
    if (this.act) {
      this.actT += dt;
      if (this.actT >= LENGTH[this.act]) this.endAct();
    }
    this.animate(dt, walking);
  }

  /** Посадить на высоту (диван, стол, коробка). */
  lift(h: number) { this.height = this.wantHeight = h; }

  /** Кадр кат-сцены: идти по пути и доигрывать действие, без собственных решений. */
  sceneUpdate(dt: number, speed: number) {
    this.speed = speed || 1;
    const walking = this.walk(dt);
    if (this.act) {
      this.actT += dt;
      if (this.actT >= LENGTH[this.act]) this.act = null;
    }
    this.animate(dt, walking);
  }

  private arrive() {
    if (this.speed > 2.5) this.perform('skid');
    else if (this.state === 'sofa') this.perform('sofaTry');
    else if (this.state === 'box') { this.wantHeight = 0.5; this.perform('jump'); }
    else if (this.state === 'table') this.perform('jump');
    else if (this.state === 'mischief') this.perform('knock');
  }

  private endAct() {
    const done = this.act;
    this.act = null;
    if (done === 'sofaTry') {
      // Залезть на диван удаётся не всегда.
      if (Math.random() < 0.5) this.perform('slip');
      else this.wantHeight = 0.48;
    } else if (done === 'slip') { this.wantHeight = 0; this.state = 'sit'; this.timer = 5; }
  }

  private animate(dt: number, walking: boolean) {
    const n = this.node;
    const get = (name: string) => n.getObjectByName(name)!;
    const rig = get('rig'), torso = get('torso'), head = get('head');
    const legs = [0, 1, 2, 3].map((i) => get('leg' + i)), paws = [0, 1, 2, 3].map((i) => get('paw' + i)), tails = [0, 1, 2].map((i) => get('tail' + i));
    this.pet = Math.max(0, this.pet - dt);
    this.phase += dt * (walking ? 0 : 2);
    const t = this.actT, act = walking ? null : this.act;
    const lying = !walking && (this.state === 'sleep' || this.state === 'block' || act === 'loaf');
    const sitting = !walking && !lying;

    // ── основа ──
    let y = this.height - (lying ? 0.13 : 0);
    rig.rotation.set(0, 0, 0);
    rig.position.set(0, 0, 0);
    torso.rotation.set(sitting && this.state !== 'meow' && act !== 'waltz' ? -0.45 : 0, 0, 0);
    torso.scale.set(1, 1 - (this.pet > 0 ? Math.sin(this.pet * 12) * 0.18 : 0) + (walking ? 0 : Math.sin(this.phase * 0.9) * 0.02), 1);
    head.position.set(0, lying ? 0.33 : 0.42 + (this.state === 'meow' ? Math.abs(Math.sin(this.phase * 3)) * 0.04 : 0), 0.27);
    head.rotation.set(this.state === 'meow' && this.pet <= 0 ? -0.35 : this.pet > 0 ? 0.3 : 0, 0, this.pet > 0 ? Math.sin(this.pet * 9) * 0.25 : 0);
    legs.forEach((leg, i) => {
      leg.rotation.set(walking ? Math.sin(this.phase + (i % 3 ? Math.PI : 0)) * 0.6 : lying ? -1.4 : 0, 0, 0);
      paws[i].rotation.set(walking ? Math.max(0, Math.cos(this.phase + (i % 3 ? Math.PI : 0))) * 0.7 : lying ? 0.5 : 0, 0, 0);
    });
    tails.forEach((s, i) => s.rotation.set(i === 0 ? (lying ? -1.5 : -0.75) : 0.22, 0, Math.sin(this.phase * (this.state === 'meow' ? 3 : 0.8) - i * 0.8) * 0.3));
    let lids = this.state === 'sleep' ? 1 : this.pet > 0 ? 0.85 : 0, mouth = this.state === 'meow' && this.pet <= 0 ? 0.6 + Math.sin(this.phase * 6) * 0.4 : 0, ears = 0;
    this.blinkTimer -= dt;
    if (this.blinkTimer < 0.15) lids = Math.max(lids, 1);
    if (this.blinkTimer < 0) this.blinkTimer = 2 + Math.random() * 3;

    // ── действия ──
    const s = Math.sin, k = (x: number) => Math.max(0, Math.min(1, x));
    switch (act) {
      case 'wash': legs[1].rotation.set(-2.1 + s(t * 7) * 0.2, 0, -0.35); paws[1].rotation.x = -1.2; head.rotation.set(0.45 + s(t * 7) * 0.14, -0.25, 0.1); lids = 0.7; break;
      case 'scratch': legs[3].rotation.set(-2.35 + s(t * 26) * 0.3, 0, 0.5); paws[3].rotation.x = -0.6; head.rotation.set(0.1, 0.2, -0.5 + s(t * 26) * 0.07); ears = 0.5; lids = 0.6; break;
      case 'stretch': { const a = k(t / 0.6) * k((LENGTH.stretch - t) / 0.5); torso.rotation.x = 0.45 * a; legs[0].rotation.x = legs[1].rotation.x = -1.2 * a; head.position.y -= 0.12 * a; head.rotation.x = -0.35 * a; tails[0].rotation.x = -0.1; lids = a; mouth = a * 0.5; break; }
      case 'yawn': { const a = s(k(t / LENGTH.yawn) * Math.PI); mouth = a * 1.8; head.rotation.x = -0.5 * a; lids = a; ears = -0.3 * a; break; }
      case 'blink': lids = s(k(t / LENGTH.blink) * Math.PI) ** 2 * 1.1; head.rotation.z = 0.15 * s(t * 1.6); break;
      case 'headTurn': head.rotation.y = s(t * 2.4) * 0.9; head.rotation.z = s(t * 1.2) * 0.2; break;
      case 'watch': head.rotation.z = 0.35 * k(t / 0.4); tails[2].rotation.z = s(t * 5) * 0.5; break;
      case 'camera': { const a = k(t / 0.25); head.rotation.set(-0.3 * a, 0, 0); head.position.z += 0.05 * a; lids = t > 2.2 && t < 2.6 ? 1 : 0; ears = 0.2; break; }
      case 'mouseWatch': torso.rotation.x = 0.12; y -= 0.06; head.position.y -= 0.08; rig.position.x = s(t * 22) * 0.012 * k(t - 1); ears = -0.15; tails[1].rotation.z = s(t * 9) * 0.6; break;
      case 'knock': { const a = k(t / 0.5); legs[0].rotation.set(-1.7 * a + (t > 0.9 ? s((t - 0.9) * 8) * 0.8 : 0), 0, 0.25 * a); head.rotation.set(0.2, t > 1.5 ? 0.7 : -0.2, 0); break; }
      case 'jump': { const a = s(k(t / LENGTH.jump) * Math.PI); y += a * 0.45; torso.rotation.x = -0.4 * a; legs.forEach((l, i) => (l.rotation.x = (i < 2 ? -1.1 : 0.9) * a)); break; }
      case 'sofaTry': { const a = k(t / 0.8); torso.rotation.x = -0.9 * a; rig.position.y = 0.16 * a + Math.abs(s(t * 9)) * 0.05; legs[0].rotation.x = -2.3 + s(t * 14) * 0.5; legs[1].rotation.x = -2.3 - s(t * 14) * 0.5; legs[2].rotation.x = s(t * 14) * 0.5; legs[3].rotation.x = -s(t * 14) * 0.5; head.rotation.x = -0.3; break; }
      case 'slip': { const a = k(t / 0.35); rig.rotation.z = a * 1.45; rig.position.y = 0.1 * s(k(t / 0.5) * Math.PI); y = this.height * (1 - a); legs.forEach((l, i) => (l.rotation.x = s(t * 20 + i * 2) * 0.8 * (1 - k(t - 1)))); mouth = 1 - k(t - 0.6); lids = t > 1.4 ? 0.5 : 0; break; }
      case 'splat': { const a = k(t / 0.2); torso.scale.y = 1 - 0.5 * a; y -= 0.12 * a; legs.forEach((l, i) => (l.rotation.z = (i % 2 ? 1 : -1) * 1.3 * a)); ears = -0.5; break; }
      case 'skid': { const a = 1 - k(t / LENGTH.skid); torso.rotation.x = -0.5 * a; legs[0].rotation.x = legs[1].rotation.x = -1.0 * a; tails[0].rotation.x = -0.1; ears = -0.6 * a; break; }
      case 'beg': legs[0].rotation.x = -1.7 + s(t * 6) * 0.35; legs[1].rotation.x = -1.7 - s(t * 6) * 0.35; torso.rotation.x = -0.9; head.position.y = 0.52; head.rotation.x = -0.4; rig.position.y = 0.06; break;
      case 'roll': { const a = k(t / 0.7) * k((LENGTH.roll - t) / 0.6); rig.rotation.z = 2.6 * a; rig.position.y = 0.36 * a; legs.forEach((l, i) => (l.rotation.x = -0.7 * a + s(t * 5 + i) * 0.35 * a)); lids = 0.6 * a; break; }
      case 'dreamPaws': legs.forEach((l, i) => (l.rotation.x = -1.4 + s(t * 15 + i * 1.7) * 0.25 * Math.max(0, s(t * 2)))); ears = s(t * 11) * 0.2; lids = 1; break;
      case 'loaf': legs.forEach((l) => l.scale.setScalar(0.55)); lids = 0.55 + s(t) * 0.2; break;
      case 'offerPaw': torso.rotation.x = -1.0; rig.position.y = 0.05; legs[1].rotation.set(-1.55 * k(t / 0.6), 0, 0); head.position.y = 0.52; head.rotation.set(0.1, 0, 0.18); break;
      case 'bow': { const a = s(k(t / LENGTH.bow) * Math.PI); torso.rotation.x = 0.5 * a; head.rotation.x = 0.5 * a; head.position.y -= 0.12 * a; break; }
      case 'waltz': {
        // Стоит на задних лапах и качается на «раз-два-три».
        torso.rotation.x = -1.45; rig.position.y = 0.1 + Math.abs(s(t * 4.8)) * 0.07; head.position.set(0, 0.62, 0.06); head.rotation.set(0, s(t * 1.6) * 0.3, s(t * 1.6) * 0.25);
        legs[0].rotation.set(-1.9, 0, -0.9); legs[1].rotation.set(-2.1, 0, 0.9); legs[0].position.y = legs[1].position.y = 0.46; legs[0].position.z = legs[1].position.z = 0;
        legs[2].rotation.x = s(t * 4.8) * 0.5; legs[3].rotation.x = -s(t * 4.8) * 0.5; tails[0].rotation.set(-1.3, 0, s(t * 1.6) * 0.7); lids = 0.7;
        break;
      }
    }
    if (act !== 'waltz') { legs[0].position.set(-0.085, 0.2, 0.15); legs[1].position.set(0.085, 0.2, 0.15); }
    if (act !== 'loaf') legs.forEach((l) => l.scale.setScalar(1));
    n.position.y = y;
    for (const [name, side] of [['earL', 1], ['earR', -1]] as const) get(name).rotation.z = -side * (0.22 + ears);
    for (const name of ['lidL', 'lidR']) { const lid = get(name); lid.visible = lids > 0.05; lid.position.y = 0.092 - Math.min(1, lids) * 0.045; }
    const m = get('mouth');
    m.visible = mouth > 0.05;
    m.scale.set(1, mouth, 1);
  }
}
