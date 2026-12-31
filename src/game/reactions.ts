// Одно место, где события игры превращаются в реакции: голос и жесты Матвея,
// акценты камеры, альбом, телефон и физика предметов.
import * as THREE from 'three';
import { SCENES } from './scenes';
import { PHONE_EVENTS } from './memory';
import type { Game } from './Game';

export function wireReactions(g: Game) {
  const b = g.bus;
  const say = (id: string) => g.voice.say(id);
  const catHead = () => g.cat.pos.clone().setY(g.cat.pos.y + 0.45);

  b.on('TOE_HIT', () => {
    g.effect('stun', 0.7); // небольшая задержка управления
    g.matvey.react('toeHop', 'hurt', 3.4);
    say('m_toe');
    g.slowmo = 0.9;
    const front = () => new THREE.Vector3(g.player.pos.x - Math.sin(g.player.yaw) * 0.55, 0.05, g.player.pos.z - Math.cos(g.player.yaw) * 0.55);
    g.director.accent(front, 1.4, 20);
    g.album.add('toe', 'Мизинец против мебели. 0:1');
    g.decor.shockwave(g.player.pos.x, g.player.pos.z, 0.6);
  });
  b.on('PLAYER_FELL', () => {
    const stun = g.liveValues.stunSeconds as number;
    g.matvey.react('fall', 'hurt', stun + 2);
    say('m_fall');
    // Встаёт не сразу: сначала полежит.
    g.clock.after(Math.min(0.9, stun * 0.4), () => g.matvey.react('lie', 'confused', stun, stun * 0.6), 'getup');
    g.clock.after(stun, () => { g.matvey.react('getUp', 'tired', 2); g.effect('winded', 5); say('m_getup'); }, 'getup');
    g.album.add('fall', 'Встреча с полом');
    g.decor.shockwave(g.player.pos.x, g.player.pos.z, 1);
  });
  b.on('BUMP', ({ id, speed }) => {
    if (id) { g.decor.wobble(id, Math.min(1.4, speed / 3)); if (id === 'table' || id === 'kitchenTable' || id === 'shelf') g.audio.play('plate'); }
    g.decor.shockwave(g.player.pos.x, g.player.pos.z, Math.min(1, speed / 4));
    if (speed > 2.6) { g.matvey.react('flinch', 'surprise', 1.2); say('m_bump'); }
  });
  b.on('TASK_DONE', (t) => {
    const hard = t.def.minTime >= 3;
    g.matvey.react(hard ? 'relief' : Math.random() < 0.25 ? 'dab' : 'interact', 'joy', 2.8);
    say(hard && Math.random() < 0.5 ? 'm_hard' : 'm_done');
    b.emit(`TASK_DONE:${t.def.id}`);
    if (t.def.id === 'tree') g.album.add('tree-done', 'Ёлка наряжена');
  });
  b.on('CAT_CALMED', () => { g.matvey.react('heart', 'joy', 2.6); say('m_catcalm'); g.album.add('purr', 'Начальник доволен'); });
  b.on('CAT_FAILED', () => { g.matvey.react('shrug', 'annoyed', 2.4); say('m_catfail'); });
  b.on('EXHAUSTED', () => { g.matvey.react('tiredSlump', 'tired', 3); g.audio.play('pant'); say('m_tired'); });
  b.on('HUNGRY', () => say('m_hungry'));
  b.on('SPICY_FOOD_EATEN', () => { g.matvey.react('surrender', 'panic', 3); say('m_rocket'); g.audio.play('memeHorn', { channel: 'memes' }); g.album.add('rocket', 'Ракета на перце'); });
  b.on('EFFECT_END:rocket', () => { g.matvey.react('tiredSlump', 'tired', 3); say('m_rocketEnd'); });
  b.on('NOISE_WARN_1', () => { g.matvey.react('flinch', 'surprise', 1.5); say('m_neighbor'); g.decor.shockwave(g.player.pos.x, g.player.pos.z, 0.5); });
  b.on('NEIGHBOR_COMING', () => { g.matvey.react('flinch', 'panic', 2); say('m_neighbor'); });
  b.on('DETAIL:d_underpants', () => g.album.add('pants', 'Трусы сняты с люстры'));
  b.on('TREE_FELL', () => {
    g.album.add('treefall', 'Ёлка легла');
    if (!g.director.play(SCENES.treeFall)) { g.matvey.react('flinch', 'panic', 2); say('m_tree'); g.director.accent(catHead, 2); b.emit('TREE_FELL_CARD'); }
  });
  b.on('GIGACHAD', () => {
    g.showChad(6);
    say('m_chad');
    g.album.add('chad', 'Гигачад в зеркале');
    g.director.play(SCENES.gigachad);
  });
  b.on('MIRROR_STARE', () => { g.matvey.react('sigma', 'joy', 3); say('m_mirror'); });
  b.on('SALAD_CHASE', () => g.clock.after(2.6, () => { b.emit('SALAD_HIT'); say('m_salad'); g.album.add('salad', 'Оливье пал смертью храбрых'); }, 'salad'));
  b.on('MOUSE_SPOTTED', () => { g.matvey.react('point', 'surprise', 2.2); say('m_mouse'); });
  b.on('MOUSE_LOOT', () => { g.director.accent(() => g.mouse.pos.clone().setY(0.12), 1.8, 16); g.album.add('loot', 'Мышь с добычей больше себя'); });
  b.on('CAT_ACT:slip', () => { g.director.accent(catHead, 1.8, 18); say('m_weird'); g.album.add('slip', 'Кот и гравитация'); });
  b.on('CAT_ACT:knock', () => { g.decor.drop(g.cat.pos.x, 0.8, g.cat.pos.z, 0xc9ced4); g.audio.play('clink', { at: g.cat.pos }); say('m_catmischief'); });
  b.on('CAT_MEOW', () => { g.matvey.react('lookAround', 'annoyed', 2.6); say('m_catmeow'); });
  b.on('TIKTOK_LONG', () => { say('m_catmischief'); b.emit('LONG_SCROLL'); });
  b.on('FRIDGE_OPENED', () => { g.decor.flap('counter'); });
  b.on('STREET_ANSWER', () => { g.audio.play('cheer', { at: { x: 2, z: 0 }, channel: 'ambience', volume: 0.8 }); g.audio.play('voices', { at: { x: 2, z: 0 } }); g.outside.burst(true); });
  b.on('PHOTO_TAKEN', () => say('m_photo'));
  // Неожиданные происшествия заставляют вздрогнуть.
  b.on('INCIDENT', () => { if (Math.random() < 0.45) { g.matvey.react(Math.random() < 0.5 ? 'flinch' : 'lookAround', 'surprise', 2); say('m_weird'); } });

  for (const [event, chat, text, picture] of PHONE_EVENTS) {
    b.on(event, () => {
      if (g.phone.message(event, chat, text, g.clockText(), picture)) { g.audio.play('notify', { volume: 0.7 }); g.publish({ unread: g.phone.unread }); }
    });
  }
}
