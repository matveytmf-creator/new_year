// Живые люди в квартире: гости, соседка. Ходят по узлам, жестикулируют, садятся, засыпают.
import * as THREE from 'three';
import { Animator, type ClipName } from './animator';
import { Humanoid, LOOKS, type Look } from './humanoid';
import { Walker, type P } from './walker';

export class Person extends Walker {
  human: Humanoid;
  anim = new Animator();
  /** Куда повернуться, когда стоит. */
  lookAt: P | null = null;
  seatY = 0;
  private thinkT = 1;
  /** Набор занятий, из которых человек сам выбирает, когда стоит. */
  habits: ClipName[] = [];

  constructor(public look: Look, at: P = { x: 0, z: 0 }) {
    const human = new Humanoid(look);
    super(human.group, at.x, at.z);
    this.human = human;
    this.speed = 1.2;
  }

  do(name: ClipName, hold = 0) { this.anim.play(name, hold); }

  sit(at: P, height: number, asleep = false) {
    this.path = [];
    this.pos.set(at.x, height, at.z);
    this.seatY = height;
    this.anim.play(asleep ? 'sleepSit' : 'sit', 999);
  }

  stand() {
    this.seatY = 0;
    this.pos.y = 0;
    this.anim.stop();
  }

  update(dt: number) {
    const walking = !this.seatY && this.walk(dt);
    if (!walking && this.lookAt) this.face(this.lookAt, dt * 0.5);
    this.thinkT -= dt;
    if (this.thinkT <= 0) {
      this.thinkT = 2.5 + Math.random() * 4;
      if (!walking && !this.anim.current && this.habits.length) this.do(this.habits[Math.floor(Math.random() * this.habits.length)]);
    }
    this.human.apply(this.anim.update(dt, walking ? this.speed : 0));
    const talking = this.anim.current === 'talk' || this.anim.current === 'laugh' || this.anim.current === 'scold';
    this.human.face(this.anim.current === 'sleepSit' ? 'tired' : this.anim.current === 'scold' ? 'angry' : 'joy', talking ? Math.abs(Math.sin(performance.now() / 90)) * 0.7 : 0);
  }
}

/** Соседка снизу: халат, бигуди и скалка в руке. */
export function makeNeighbor() {
  const person = new Person(LOOKS.zina);
  const pin = new THREE.Group();
  const wood = new THREE.MeshLambertMaterial({ color: 0xd9a860 }), handle = new THREE.MeshLambertMaterial({ color: 0x8a5a3b });
  pin.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.34, 12), wood));
  for (const s of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 8), handle);
    h.position.y = s * 0.22;
    pin.add(h);
  }
  pin.position.set(0, -0.06, 0.04);
  pin.rotation.x = Math.PI / 2;
  person.human.bones.handR.add(pin);
  return person;
}

export const GUEST_LOOKS = [LOOKS.lena, LOOKS.gena, LOOKS.dima];
