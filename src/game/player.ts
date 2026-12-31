import * as THREE from 'three';
import { moveCircle, type Collider } from '../engine/physics';
import type { Input } from '../engine/input';
import { roomAt, ROOMS } from '../world/catalog';
import type { Bus } from './core';

export const RADIUS = 0.24;
const EYE = 1.62;
const NOISE_PER_STEP = { walk: 0.7, run: 2.4, sprint: 4.5 };
const STRIDE = { walk: 0.68, run: 0.92, sprint: 1.1 };
export type Gait = keyof typeof STRIDE;

export interface PlayerHost {
  bus: Bus;
  values: Record<string, any>;
  effect(id: string): boolean;
  recovery(): number;
  step(surface: string, gait: Gait): void;
  noise(amount: number): void;
  sound(name: string): void;
}

export class Player {
  pos = { x: 2.4, z: 7.6 };
  yaw = 0;
  pitch = 0;
  stamina = 7;
  gait: Gait = 'walk';
  speed = 0;
  private exhausted = false;
  private travelled = 0;
  private running = 0;
  private turnRate = 0;
  private turnSigned = 0;
  private lean = 0;
  private fallLock = 0;
  private fallAnim = 0;
  private bob = 0;
  shake = 0;
  /** Личная настройка «эффекты камеры»: тряска, крен, хромота. */
  effects = true;

  constructor(private input: Input, private host: PlayerHost) {}

  reset() {
    Object.assign(this.pos, { x: 2.4, z: 7.9 });
    this.yaw = 0.1; // смотрим на север, в коридор
    this.pitch = -0.05;
    this.stamina = this.host.values.staminaMax;
    this.exhausted = false;
    this.running = this.fallLock = this.fallAnim = this.shake = 0;
  }

  look(sensitivity: number, dt: number) {
    const l = this.input.takeLook();
    const turn = -l.x * 0.0022 * sensitivity;
    this.yaw += turn;
    this.pitch = Math.max(-1.35, Math.min(1.35, this.pitch - l.y * 0.0022 * sensitivity));
    if (dt > 0) {
      this.turnRate = this.turnRate * 0.7 + (Math.abs(turn) / dt) * 0.3;
      this.turnSigned = this.turnSigned * 0.7 + (turn / dt) * 0.3;
    }
  }

  update(dt: number, colliders: Collider[]) {
    const v = this.host.values;
    const stunned = this.host.effect('stun') || this.host.effect('sleep');
    const rocket = this.host.effect('rocket');
    const hurt = this.host.effect('toe');
    const move = stunned ? { x: 0, y: 0 } : this.input.move();
    const moving = Math.hypot(move.x, move.y) > 0.12;

    let gait: Gait = this.input.runToggle || Math.hypot(this.input.joy.x, this.input.joy.y) > 0.96 ? 'run' : 'walk';
    if (this.input.sprint && !this.exhausted) gait = 'sprint';
    if (hurt) gait = 'walk';
    if (rocket && this.input.sprint) gait = 'sprint';
    this.gait = gait;

    let speed = v[`${gait}Speed`] as number;
    if (rocket && gait === 'sprint') speed *= v.rocketMultiplier;
    if (hurt) speed *= 0.6;
    if (this.host.effect('distracted')) speed *= 0.55;

    if (moving && gait === 'sprint' && !rocket) {
      this.stamina -= dt;
      if (this.stamina <= 0) {
        this.stamina = 0;
        this.exhausted = true;
        this.host.bus.emit('EXHAUSTED');
      }
    } else {
      this.stamina = Math.min(v.staminaMax, this.stamina + v.staminaRecover * this.host.recovery() * dt * (moving ? 0.6 : 1));
      if (this.exhausted && this.stamina > v.staminaMax * 0.35) this.exhausted = false;
    }

    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
    const dx = (fx * move.y - fz * move.x) * speed * dt;
    const dz = (fz * move.y + fx * move.x) * speed * dt;
    const before = { ...this.pos };
    const hit = moveCircle(this.pos, dx, dz, RADIUS, colliders, dt);
    const travelled = Math.hypot(this.pos.x - before.x, this.pos.z - before.z);
    this.speed = dt > 0 ? travelled / dt : 0;

    this.fallLock = Math.max(0, this.fallLock - dt);
    this.running = moving && gait !== 'walk' ? this.running + dt : Math.max(0, this.running - dt * 3);

    if (hit && hit.speed > v.walkSpeed * 1.25) this.onHit(hit, rocket);
    // Резкий поворот на спринте после долгого бега.
    if (gait === 'sprint' && this.running > 2.5 && this.turnRate > 3.2 && this.fallLock === 0) {
      this.fallLock = 3;
      if (Math.random() < v.fallChance * (rocket ? 1.5 : 1)) this.fall();
    }

    this.travelled += travelled;
    if (this.travelled > STRIDE[gait] * (rocket ? 2.5 : 1)) {
      this.travelled = 0;
      this.host.step(this.surface(), gait);
      this.host.noise(NOISE_PER_STEP[gait] * v.stepVolume);
    }
    if (rocket && moving) this.host.noise(9 * dt);
    this.bob += travelled * (gait === 'walk' ? 5 : 3.6);
    this.fallAnim = Math.max(0, this.fallAnim - dt);
    this.shake = Math.max(0, this.shake - dt * 1.8);
  }

  private onHit(hit: { collider: Collider; speed: number }, rocket: boolean) {
    const v = this.host.values;
    const { collider } = hit;
    if (this.fallLock > 0) return;
    this.fallLock = rocket ? 0.6 : 1.5;
    this.host.sound('bump');
    this.host.noise(hit.speed * (rocket ? 0.8 : 2));
    this.shake = Math.min(1, this.shake + hit.speed * 0.08);
    this.host.bus.emit('BUMP', { id: collider.id, speed: hit.speed, rocket });
    if (collider.tag !== 'furniture') return;
    const r = Math.random();
    if (r < v.toeChance * (rocket ? 1.6 : 1)) this.host.bus.emit('TOE_HIT');
    else if (this.gait === 'sprint' && hit.speed > v.runSpeed && r < v.toeChance + v.fallChance) this.fall();
  }

  fall() {
    this.fallAnim = this.host.values.stunSeconds;
    this.running = 0;
    this.host.bus.emit('PLAYER_FELL');
  }

  private surface() {
    const { x, z } = this.pos;
    if (x > 1.3 && x < 3.9 && z > 1.45 && z < 3.35) return 'step_carpet';
    const floor = ROOMS.find((r) => r.id === roomAt(x, z))!.floor;
    return floor === 'tile' || floor === 'concrete' ? 'step_tile' : 'step_wood';
  }

  apply(camera: THREE.PerspectiveCamera, time: number) {
    let y = EYE + Math.sin(this.bob) * (this.speed > 0.3 ? 0.025 : 0);
    let roll = 0;
    if (this.fallAnim > 0) {
      const t = Math.min(1, this.fallAnim * 1.6);
      y -= t * 1.15;
      roll = t * 0.55;
    }
    if (this.host.effect('sleep')) y = 0.85;
    if (this.host.effect('distracted')) roll = Math.sin(time * 2) * 0.05;
    const rocket = this.host.effect('rocket');
    const jitter = (this.shake * 0.05 + (rocket ? 0.012 : 0)) * (this.effects ? 1 : 0.25);
    const k = this.effects ? 1 : 0;
    // Хромота: на ушибленную ногу камера проседает, после падения — тяжёлое дыхание.
    if (this.host.effect('toe') && this.speed > 0.3) {
      const step = Math.sin(this.bob * 0.5);
      y -= Math.max(0, step) * 0.11 * k;
      roll += step * 0.035 * k;
    }
    if (this.host.effect('winded')) y += Math.sin(time * 5.5) * 0.012 * k;
    // Лёгкая инерция: голова кренится в повороте.
    this.lean += (Math.max(-0.035, Math.min(0.035, this.turnSigned * 0.012)) - this.lean) * 0.08;
    roll += this.lean * k;
    camera.position.set(this.pos.x + (Math.random() - 0.5) * jitter, y + (Math.random() - 0.5) * jitter, this.pos.z + (Math.random() - 0.5) * jitter);
    camera.rotation.set(this.pitch, this.yaw, roll, 'YXZ');
    const fov = rocket && this.speed > 4 ? 98 : this.gait === 'sprint' && this.speed > 2 ? 80 : 72;
    camera.fov += (fov - camera.fov) * 0.12;
    camera.updateProjectionMatrix();
  }
}
