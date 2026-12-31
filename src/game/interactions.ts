import * as THREE from 'three';
import { TASKS } from '../../shared/tasks.js';
import type { Game } from './Game';
import type { Task } from './logic';

export interface Act { id: string; label: string; run: () => void }
export interface Target { id: string; name: string; acts: Act[] }

const REACH = 2.3;
const ray = new THREE.Ray();
const hit = new THREE.Vector3();

const TASK_VERB: Record<string, string> = {
  tree: 'Нарядить ёлку', garland: 'Распутать гирлянду', salad: 'Крошить', stir: 'Размешать', cook: 'Готовить курицу', litter: 'Почистить лоток',
  dust: 'Протереть пыль', table: 'Накрыть на стол', dishes: 'Мыть посуду', eat: 'Выбрать еду', toilet: 'Воспользоваться', tiktok: 'Листать ленту',
  phone: 'Разгрести уведомления', mirrorwipe: 'Протереть зеркало',
};

/** Что находится под прицелом и что с этим можно сделать. */
export function findTarget(game: Game): Target | null {
  const { camera, apartment } = game;
  camera.getWorldDirection(ray.direction);
  ray.origin.copy(camera.position);
  let best: { dist: number; make: () => Target } | null = null;
  const consider = (box: THREE.Box3, make: () => Target, reach = REACH) => {
    if (!ray.intersectBox(box, hit)) return;
    const dist = hit.distanceTo(ray.origin);
    if (dist <= reach && (!best || dist < best.dist)) best = { dist, make };
  };

  for (const o of apartment.objects.values()) {
    if (o.node.visible) consider(o.box, () => ({ id: o.def.id, name: o.def.name, acts: objectActs(game, o.def.id) }), o.def.id === 'chandelier' || o.def.id === 'underpants' ? 3 : REACH);
  }
  for (const d of apartment.doors.values()) {
    const box = new THREE.Box3().setFromObject(d.pivot);
    consider(box, () => ({ id: d.id, name: d.name, acts: doorActs(game, d.id) }));
  }
  for (const p of game.props) consider(p.box, () => ({ id: p.id, name: p.name, acts: [{ id: p.id, label: p.verb, run: p.use }] }));
  const cat = game.cat.pos;
  consider(new THREE.Box3(new THREE.Vector3(cat.x - 0.35, cat.y, cat.z - 0.35), new THREE.Vector3(cat.x + 0.35, cat.y + 0.7, cat.z + 0.35)),
    () => ({ id: 'cat', name: game.cat.state === 'meow' ? 'Кот (орёт)' : 'Кот', acts: [{ id: 'stroke', label: 'Погладить', run: () => game.stroke() }] }), 2.6);

  if (!best) return null;
  const found = best as { dist: number; make: () => Target };
  // Сквозь стены не взаимодействуем.
  for (const wall of apartment.walls3d) {
    if (ray.intersectBox(wall, hit) && hit.distanceTo(ray.origin) < found.dist - 0.12) return null;
  }
  const target = found.make();
  return target.acts.length ? target : null;
}

function doorActs(game: Game, id: string): Act[] {
  const door = game.apartment.doors.get(id)!;
  if (id === 'frontDoor') return detailActs(game, 'frontDoor');
  return [{ id, label: door.target ? 'Закрыть' : 'Открыть', run: () => game.toggleDoor(id) }];
}

const detailActs = (game: Game, object: string): Act[] =>
  game.events.rules.filter((r) => r.detail && r.object === object && game.events.eligible(r))
    .map((r) => ({ id: r.id, label: r.label!, run: () => game.bus.emit(`DETAIL:${r.id}`) }));

export function objectActs(game: Game, id: string): Act[] {
  const acts: Act[] = [];
  const { tasks, apartment } = game;
  for (const task of TASKS as Task[]) {
    if (task.object !== id || !TASK_VERB[task.id]) continue;
    // Перекусить и сходить по делам можно всегда, даже если это не входит в список раунда.
    const free = ['eat', 'tiktok', 'toilet'].includes(task.id);
    if (!tasks.open(task.id) && !free) continue;
    acts.push(tasks.blocked(task.id)
      ? { id: task.id, label: 'Сначала покрошите салат', run: () => game.toast('Пока в миске нечего мешать: нужна нарезка.') }
      : { id: task.id, label: TASK_VERB[task.id], run: () => game.openMinigame(task.id) });
  }
  const add = (label: string, run: () => void, key = label) => acts.push({ id: `${id}:${key}`, label, run });
  const switchIndex = ['window_living', 'window_kitchen', 'balconyWindow'].indexOf(id);
  if (switchIndex >= 0) add(apartment.garlandOn[switchIndex] ? 'Выключить гирлянду' : 'Включить гирлянду', () => game.toggleGarland(switchIndex), 'garland');
  if ((id === 'window_living' || id === 'window_kitchen' || id === 'window_bedroom') && game.carrying.trash > 0) add('Выкинуть мусор в окно', () => game.throwOut(), 'throw');
  if (id === 'bin' && game.carrying.trash > 0) add(`Выбросить мусор (${game.carrying.trash})`, () => game.binTrash(), 'trash');
  if (id === 'basket' && game.carrying.clutter > 0) add(`Сложить вещи (${game.carrying.clutter})`, () => game.stash(), 'stash');
  if (id === 'tree' && game.treeDown) add('Поднять ёлку', () => game.raiseTree(), 'raise');
  if (id === 'tree' && !game.treeDown) add(game.treeLights ? 'Погасить огоньки' : 'Зажечь огоньки', () => game.toggleTreeLights(), 'lights');
  if (id === 'candle') add(game.candle.intensity ? 'Задуть свечу' : 'Зажечь свечу', () => game.toggleCandle(), 'candle');
  if (id === 'speaker') add('Поговорить с Алисой', () => game.openAlisa(), 'talk');
  if (id === 'phone') add('Взять телефон', () => game.openPhone(), 'open');
  if (id === 'computer') add('Сесть за компьютер', () => game.openComputer(), 'open');
  return [...acts, ...detailActs(game, id)].slice(0, 3);
}
