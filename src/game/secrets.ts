// Скрытые сценарии (цепочки по игровым часам) и коллекция странностей по углам квартиры.
import * as THREE from 'three';
import { Build } from '../world/build';
import { found } from './memory';
import type { Game } from './Game';

type Step = [number, (g: Game) => void];
const toast = (text: string) => (g: Game) => g.toast(text);
const sound = (name: string, x: number, z: number) => (g: Game) => g.audio.play(name, { at: { x, z } });
const move = (id: string, x: number, z: number) => (g: Game) => {
  const o = g.apartment.objects.get(id)!;
  o.node.position.x = x;
  o.node.position.z = z;
  g.apartment.refreshBox(id);
  g.decor.wobble(id);
};
const restore = (id: string) => (g: Game) => { const o = g.apartment.objects.get(id)!; move(id, o.home.x, o.home.z)(g); };

export const SCENARIOS: Record<string, Step[]> = {
  conspiracy: [
    [0, (g) => { g.cat.command('scene', g.context()); g.cat.pos.set(8.2, 0, 3.6); g.mouse.command('scene', g.cat.pos); g.mouse.pos.set(8.35, 0, 3.15); }],
    [0.5, (g) => { g.cat.face(g.player.pos, 1); g.mouse.face(g.player.pos, 1); g.audio.play('sting'); }],
    [1.5, (g) => { g.voice.say('a_plot', { force: true }); g.director.accent(() => g.cat.pos.clone().setY(0.4), 3, 18); }],
    [5, (g) => { g.decor.flap('counter'); g.audio.play('fridge', { at: g.cat.pos }); g.toast('Холодильник открылся сам. Внутри — записка: «Мы всё съели. С уважением, ваши».'); g.matvey.react('facepalm', 'annoyed'); g.album.add('conspiracy', 'Кошачий заговор раскрыт'); }],
    [8, (g) => { g.cat.state = 'sit'; g.mouse.command('flee', g.cat.pos); g.audio.play('fridgeClose', { at: { x: 9, z: 3.9 } }); }],
  ],
  slipper: [
    [0, (g) => { move('slippers', 2.6, 5.4)(g); g.toast('Тапок переехал в коридор. Сам.'); }],
    [25, (g) => { move('slippers', 6.4, 3.4)(g); g.audio.play('scurry', { at: { x: 6.4, z: 3.4 } }); g.toast('Тапок уже на кухне. Он проголодался?'); }],
    [55, (g) => { move('slippers', 8.6, 3.9)(g); g.toast('Тапок лежит у холодильника с видом «а что такого».'); g.voice.say('m_weird'); g.album.add('slipper', 'Путешествие тапка'); }],
  ],
  clocks: [
    [0, (g) => { g.animate('clockWall', 'spin'); g.audio.play('clockStrike'); g.toast('Настенные часы: без пяти вчера.'); }],
    [6, (g) => g.voice.say('a_timeq')],
    [10, (g) => { g.tv('weird'); g.toast('Телевизор уверен, что уже 2 января. Выключите его.'); }],
    [18, (g) => g.tv('off')],
  ],
  offtopic: [[0, (g) => g.voice.say('a_offtopic', { force: true })], [9, (g) => g.voice.say('a_offtopic')], [19, (g) => { g.voice.say('a_offtopic'); g.matvey.react('shrug', 'confused'); }]],
  doorbell: [
    [0, sound('doorbell', 8.4, 6)], [4, sound('doorbell', 8.4, 6)], [7, sound('doorbell', 8.4, 6)],
    [8.5, toast('За дверью никого. Только мандарин с бантиком и подпись: «от тебя из будущего».')],
  ],
  dance: [[0, (g) => g.playScene('catWaltz')]],
  chair: [[0, move('chair', 2.6, 7.2)], [1, sound('creak', 2.6, 7.2)], [30, (g) => { move('chair', 1.8, 7.6)(g); g.toast('Стул отодвинут. Кто-то явно собирался сесть.'); }], [75, restore('chair')]],
  shoes: [
    [0, move('shoes', 8.2, 5.6)], [0.2, sound('step_wood', 8.2, 5.6)], [1.2, move('shoes', 7.6, 5.4)], [1.4, sound('step_wood', 7.6, 5.4)],
    [2.4, move('shoes', 7.0, 5.3)], [2.6, sound('step_wood', 7.0, 5.3)], [3.5, toast('Ботинки сделали несколько шагов без вас. Они тоже хотят на праздник.')], [60, restore('shoes')],
  ],
  remote: [[0, (g) => { g.tv('on'); g.audio.play('static'); }], [1.2, (g) => g.tv('weird')], [2.4, (g) => g.tv('static')], [3.4, (g) => g.tv('weird')], [4, toast('Кто-то сидит на пульте. Кота на диване нет. Интересно.')], [9, (g) => g.tv('off')]],
  spoon: [
    [0, (g) => { g.decor.flap('counter'); g.audio.play('cabinet', { at: { x: 9, z: 0.6 } }); }],
    [0.5, (g) => { g.decor.drop(8.7, 0.8, 0.55, 0xc9ced4, 0.04); g.audio.play('clink', { at: { x: 8.7, z: 0.6 } }); g.toast('Ложка выпрыгнула из ящика. К гостю. Торопливому.'); }],
    [6, (g) => { g.decor.drop(8.6, 0.8, 0.7, 0xc9ced4, 0.04); g.audio.play('clink', { at: { x: 8.6, z: 0.7 } }); g.voice.say('m_miss'); }],
  ],
  guard: [[0, (g) => { g.cat.command('scene', g.context()); g.cat.pos.set(5.75, 0, 6.45); g.cat.face({ x: 6.2, z: 6.55 }, 1); g.toast('Кот дежурит у лотка и проверяет качество уборки.'); }], [4, (g) => g.cat.perform('watch')], [12, (g) => { g.cat.state = 'sit'; }]],
  microwave: [[0, sound('beep', 9.1, 0.5)], [3, sound('beep', 9.1, 0.5)], [6, sound('beep', 9.1, 0.5)], [9, (g) => { g.audio.play('microwave', { at: { x: 9.1, z: 0.5 } }); g.toast('ДЗЫНЬ! Готово. Что именно — науке неизвестно.'); }]],
  disco: [
    [0, (g) => { g.apartment.setFlicker(true); g.audio.play('hum', { at: { x: 9, z: 3.9 } }); g.decor.wobble('fridge'); }],
    [1, (g) => { g.audio.play('partyHorn'); g.toast('Холодильник устроил дискотеку. Вход по мандаринам.'); g.matvey.react('dance', 'joy'); g.album.add('disco', 'Дискотека у холодильника'); }],
    [6, (g) => g.apartment.setFlicker(false)],
  ],
  dash: [[0, (g) => { g.dashMouse(); g.voice.say('m_mouse', { force: true }); g.album.add('dash', 'Мышь в кадре крупным планом'); }]],
  unknown: [[0, (g) => { const x = 1 + Math.random() * 7, z = 1 + Math.random() * 3; g.audio.play('clatter', { at: { x, z } }); g.decor.shockwave(x, z); g.toast('Где-то упал неизвестный предмет. Искать бесполезно.'); g.voice.say('m_scare'); }]],
};

export function runScenario(g: Game, id: string) {
  for (const [at, step] of SCENARIOS[id] ?? []) {
    if (at === 0) step(g);
    else g.clock.after(at, () => g.ui.running && step(g), `sc:${id}`);
  }
}

// ── коллекция странностей ──
interface Oddity { id: string; name: string; at: [number, number, number]; comment: string; make: () => THREE.Group }
const b = () => new Build();
export const ODDITIES: Oddity[] = [
  { id: 'goldMandarin', name: 'Золотой мандарин', at: [0.25, 0.06, 0.95], comment: 'Легендарный мандарин. Есть нельзя, хвастаться можно.', make: () => b().ball(0.07, 0xffd23f, 0, 0.06).ball(0.02, 0x3f9155, 0, 0.13).group() },
  { id: 'sock2019', name: 'Носок 2019 года', at: [1.55, 0.03, 4.3], comment: 'Второй так и не нашёлся. Этот всё ещё ждёт.', make: () => b().box(0.07, 0.04, 0.2, 0x7a4fa3).box(0.07, 0.04, 0.09, 0x7a4fa3, 0.05, 0, 0.1).group() },
  { id: 'floppy', name: 'Дискета «ДИПЛОМ_ФИНАЛ_ТОЧНО_2»', at: [4.3, 0.79, 7.45], comment: 'Диплом внутри. Его никто уже не прочтёт. И слава богу.', make: () => b().box(0.1, 0.012, 0.1, 0x23242a).box(0.05, 0.014, 0.03, 0x9aa0a6, 0, 0, -0.03).group() },
  { id: 'chicken', name: 'Резиновая курица', at: [9.15, 0.93, 1.0], comment: 'Она всё видела. Она молчит. Пока не нажмёшь.', make: () => b().ball(0.07, 0xffd23f, 0, 0.07, 0, [1, 0.9, 1.5]).ball(0.04, 0xffd23f, 0, 0.14, 0.09).ball(0.015, 0xc2413b, 0, 0.19, 0.09).group() },
  { id: 'santa', name: 'Карманный Дед Мороз', at: [6.3, 0.05, 0.35], comment: 'Следит за порядком на кухне. Недоволен.', make: () => b().cyl(0.05, 0.1, 0xc2413b, 0, 0, 0, { top: 0.03 }).ball(0.035, 0xf2b990, 0, 0.13).ball(0.03, 0xffffff, 0, 0.11, 0.025).add(new THREE.ConeGeometry(0.035, 0.08, 8), 0xc2413b, 0, 0.2).group() },
  { id: 'pickle', name: 'Огурец в шапке', at: [0.35, 0.05, 11.0], comment: 'Начальник балкона. Зимует с комфортом.', make: () => b().ball(0.045, 0x4d7a2a, 0, 0.1, 0, [1, 2.1, 1]).add(new THREE.ConeGeometry(0.035, 0.07, 8), 0xc2413b, 0, 0.23).ball(0.008, 0x111111, -0.015, 0.14, 0.042).ball(0.008, 0x111111, 0.015, 0.14, 0.042).group() },
  { id: 'letter', name: 'Письмо Деду Морозу (7 лет)', at: [4.25, 0.02, 9.2], comment: '«Хочу вырасти и никогда не убираться». Половина сбылась.', make: () => b().box(0.18, 0.008, 0.12, 0xf6ecd2).box(0.03, 0.01, 0.03, 0xc2413b, 0.05, 0, -0.02).group() },
  { id: 'oldRemote', name: 'Пульт от прошлого телевизора', at: [0.3, 0.05, 3.35], comment: 'Работает! Но неизвестно на чём.', make: () => b().box(0.06, 0.03, 0.19, 0x2b2d33).ball(0.012, 0xc2413b, 0, 0.035, -0.06).group() },
  { id: 'cassette', name: 'Кассета «Дискотека 2007»', at: [8.9, 0.04, 5.75], comment: 'Внутри — вся ваша юность и зажёванная плёнка.', make: () => b().box(0.14, 0.03, 0.09, 0x3f6c9e).box(0.09, 0.032, 0.03, 0xf6ecd2).group() },
  { id: 'gnome', name: 'Гном без объяснений', at: [6.3, 0.03, 8.2], comment: 'Откуда в туалете гном? Гном спрашивает то же про вас.', make: () => b().cyl(0.05, 0.09, 0x3f9155).ball(0.04, 0xf2b990, 0, 0.12).add(new THREE.ConeGeometry(0.045, 0.11, 8), 0xc2413b, 0, 0.2).ball(0.03, 0xffffff, 0, 0.09, 0.03).group() },
  { id: 'cookie', name: 'Печенье с предсказанием', at: [3.4, 0.8, 2.75], comment: 'Предсказание: «Вы успеете». Мелким шрифтом: «не всё».', make: () => b().ball(0.045, 0xd9a860, 0, 0.03, 0, [1.4, 0.6, 1]).box(0.02, 0.005, 0.09, 0xffffff, 0.04, 0.03).group() },
  { id: 'catPassport', name: 'Паспорт кота', at: [0.3, 0.02, 7.6], comment: 'Имя: Начальник. Прописка: везде. Семейное положение: хозяин.', make: () => b().box(0.12, 0.012, 0.16, 0x7a1f30).box(0.05, 0.014, 0.05, 0xe0b04a).group() },
];

/** Раскладывает ещё не найденные странности (и пару найденных, чтобы квартира не пустела). */
export function spawnOddities(g: Game) {
  const known = new Set(found.all());
  const pool = [...ODDITIES].sort((a, b2) => Number(known.has(a.id)) - Number(known.has(b2.id)) || Math.random() - 0.5);
  for (const o of pool.slice(0, 7)) {
    const node = o.make();
    node.position.set(...o.at);
    g.apartment.root.add(node);
    const [x, y, z] = o.at;
    const prop = {
      id: `odd:${o.id}`, kind: 'oddity' as const, name: o.name, verb: 'Забрать странность', node, hits: 0,
      box: new THREE.Box3(new THREE.Vector3(x - 0.16, y - 0.05, z - 0.16), new THREE.Vector3(x + 0.16, y + 0.3, z + 0.16)),
      use: () => {
        g.removeProp(prop);
        found.add(o.id);
        g.bonus.egg = (g.bonus.egg ?? 0) + 1;
        g.audio.play(o.id === 'chicken' ? 'squeakToy' : 'dazzle');
        g.toast(`${o.name}. ${o.comment} (${found.all().length}/${ODDITIES.length})`);
        g.matvey.react('inspect', 'joy', 3);
        g.voice.say('m_gift');
        g.album.add(`odd:${o.id}`, o.name);
      },
    };
    g.props.push(prop);
  }
}
