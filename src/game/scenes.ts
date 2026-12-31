// Восемь коротких сцен. Каждую можно пропустить; end() всегда возвращает мир в порядок.
import * as THREE from 'three';
import { GUEST_LOOKS, makeNeighbor, Person } from '../actors/people';
import { resolveAsset } from './memes';
import type { Scene } from './director';
import type { Game } from './Game';

const lerp = THREE.MathUtils.lerp;
const ease = (k: number) => THREE.MathUtils.smoothstep(k, 0, 1);

function place(g: Game, x: number, z: number, rot: number) {
  g.cat.path = [];
  g.cat.state = 'scene';
  g.cat.act = null;
  g.cat.pos.set(x, 0, z);
  g.cat.node.rotation.set(0, rot, 0);
}
const releaseCat = (g: Game) => { g.cat.state = 'sit'; g.cat.act = null; g.cat.path = []; g.cat.pos.y = 0; };

export const catStare: Scene = {
  id: 'catStare', title: 'Кот всё видит', duration: 6.5,
  start(g) { place(g, 2.3, 1.7, 0); g.audio.play('sting', { channel: 'cutscene' }); },
  update(g, s, t, dt) {
    const k = ease(Math.min(1, t / 2.5));
    if (t < 4.2) s.cam(2.3, lerp(0.95, 0.66, k), lerp(3.6, 2.55, k), 2.3, 0.5, 1.7, lerp(60, 36, k));
    else s.cam(2.3, 0.66, 2.55, lerp(2.3, g.cat.pos.x, 0.5), 0.45, lerp(1.7, g.cat.pos.z, 0.5), 40);
    s.at(1.6, () => g.cat.perform('camera'));
    s.at(3.2, () => { g.cat.perform('blink'); g.audio.play('crickets', { channel: 'cutscene' }); });
    s.at(4.4, () => { g.cat.path = [{ x: 0.9, z: 1.2 }]; });
    g.cat.sceneUpdate(dt, 0.7);
  },
  end: (g) => releaseCat(g),
};

export const treeFall: Scene = {
  id: 'treeFall', title: 'Ёлка падает', duration: 9,
  start(g) {
    g.audio.holdMusic(true);
    place(g, 3.7, 1.45, 0.2);
    g.cat.node.visible = false;
    g.voice.say('m_tree', { force: true });
  },
  update(g, s, t, dt) {
    if (t < 4) {
      // Замедление: мир анимируется в четыре раза медленнее.
      g.updateAnimations(dt * 0.24);
      s.cam(2.1, 1.35, 3.1, 4.5, lerp(1.35, 0.4, ease(t / 4)), 1.0, lerp(62, 48, ease(t / 4)));
      s.at(2.6, () => g.audio.play('treeFall', { channel: 'cutscene', rate: 0.7 }));
    } else {
      g.updateAnimations(dt * 2);
      const k = ease((t - 4.4) / 2.5);
      s.at(4, () => { g.cat.node.visible = true; g.scatterBaubles(3.7, 1.45); g.audio.play('bauble', { channel: 'cutscene' }); });
      s.cam(lerp(2.1, 3.1, k), lerp(1.35, 0.8, k), lerp(3.1, 2.7, k), lerp(4.3, 3.7, k), lerp(0.4, 0.35, k), lerp(1.0, 1.45, k), lerp(48, 38, k));
      s.at(5.2, () => g.cat.perform('wash'));
      s.at(7.4, () => { g.cat.perform('camera'); g.audio.play('boom', { channel: 'cutscene' }); g.voice.say('m_catmischief', { force: true }); });
      g.cat.sceneUpdate(dt, 0);
    }
  },
  end(g) {
    g.cat.node.visible = true;
    g.updateAnimations(3);
    releaseCat(g);
    g.audio.holdMusic(false);
  },
};

export const gigachad: Scene = {
  id: 'gigachad', title: 'Отражение уровня сигма', duration: 7,
  start(g) {
    g.showChad(8);
    g.audio.play('gigachad', { channel: 'cutscene' });
    void resolveAsset('CUTSCENE_VIDEO_01', g.audio.registry.assets?.CUTSCENE_VIDEO_01).then((url) => {
      if (url && g.director.run?.scene === gigachad) { g.director.run.hold = true; g.publish({ video: { id: 'CUTSCENE_VIDEO_01', url } }); }
    });
  },
  update(g, s, t) {
    const k = ease(t / 6);
    s.cam(lerp(1.6, 2.4, k), lerp(1.45, 1.15, k), 8.6, 4.41, 1.02, 8.6, lerp(60, 54, k));
    g.updateMirrors(true);
    s.at(3.4, () => g.voice.say('a_chad', { force: true }));
  },
  end: (g) => g.showChad(3),
};

export const neighborArrival: Scene = {
  id: 'neighbor', title: 'Комичное появление соседки', duration: 8.5,
  start(g) {
    const door = g.apartment.doors.get('frontDoor')!;
    door.target = 0;
    door.open = 0;
    g.apartment.applyDoor(door);
    g.apartment.lampsOn = true;
    g.neighbor = makeNeighbor();
    g.neighbor.pos.set(8.4, 0, 6.55);
    g.neighbor.node.rotation.y = Math.PI;
    g.scene.add(g.neighbor.node);
    g.audio.play('knock', { channel: 'cutscene' });
  },
  update(g, s, t, dt) {
    const n = g.neighbor!;
    const door = g.apartment.doors.get('frontDoor')!;
    s.cam(6.3 + Math.min(1.1, t * 0.12), 1.5, 5.0, 8.4, 1.15, 5.9, t > 3 ? 52 : 62);
    s.at(0.7, () => g.audio.play('knock', { channel: 'cutscene' }));
    s.at(1.6, () => { door.open = 1; door.target = 1; g.apartment.applyDoor(door); g.audio.play('boom', { channel: 'cutscene' }); g.audio.play('door', { channel: 'cutscene' }); g.player.shake = 1; });
    s.at(2.0, () => { n.path = [{ x: 8.4, z: 5.45 }]; });
    s.at(3.0, () => { g.voice.say('n_arrive', { force: true }); n.do('scold', 6); g.matvey.react('surrender', 'panic', 6, 3); });
    s.at(5.6, () => { g.audio.play('rollingPin', { channel: 'cutscene' }); g.memes.fire(g.memes.events.find((m) => m.id === 'neighbor')!, true); });
    n.update(dt);
  },
  end(g) {
    if (g.neighbor) { g.scene.remove(g.neighbor.node); g.neighbor.human.dispose(); g.neighbor = null; }
    g.neighborFinished();
  },
};

export const alisaSong: Scene = {
  id: 'alisaSong', title: 'Алиса выбрала трек', duration: 7.5,
  start(g) {
    place(g, 1.5, 3.3, -1.3);
    g.voice.say('a_bad_song', { force: true });
    g.matveyOnStage(2.3, 2.2, 0.25);
    g.matvey.react('lookAround', 'confused', 0);
  },
  update(g, s, t, dt) {
    if (t < 2.6) s.cam(1.7, 1.25, 2.9, 0.35, 0.85, 3.8, 45);
    else s.cam(2.5 + Math.sin(t * 2) * 0.15, 1.3, 4.3, 2.3, 0.95, 2.2, 56);
    s.at(2.4, () => { g.audio.select('party'); void g.audio.playMusic(); g.audio.play('scratch', { channel: 'cutscene' }); g.cat.perform('jump'); });
    s.at(3.6, () => g.matvey.react('griddy', 'joy', 0, 3.2));
    s.at(6.3, () => { g.audio.play('scratch', { channel: 'cutscene' }); g.matvey.react('sigma', 'idle', 0, 1.2); });
    g.cat.sceneUpdate(dt, 0);
  },
  end(g) { g.matveyOffStage(); releaseCat(g); g.tasks.complete('music'); },
};

const STAGE = { x: 2.1, z: 1.55 };

export const catWaltz: Scene = {
  id: 'catWaltz', title: 'Кошачий вальс', duration: 27,
  start(g) {
    g.audio.holdMusic(true);
    g.voice.say('a_waltz', { force: true });
    place(g, STAGE.x - 0.75, STAGE.z, Math.PI / 2);
    g.mouse.command('scene', g.cat.pos);
    g.mouse.pos.set(STAGE.x + 0.75, 0, STAGE.z);
    g.mouse.node.rotation.y = -Math.PI / 2;
    g.mouse.node.scale.setScalar(1);
    g.setMouseScale(1.9);
    g.apartment.objects.get('carpet')!.node.visible = true;
  },
  update(g, s, t, dt) {
    const orbit = Math.max(0, t - 9) * 0.075;
    const far = ease((t - 7) / 12);
    const radius = lerp(1.7, 2.6, far), height = lerp(0.75, 1.75, far);
    s.cam(STAGE.x + Math.sin(orbit) * radius * 0.8, height, STAGE.z + Math.cos(orbit) * radius, STAGE.x, 0.32, STAGE.z, lerp(46, 56, far));
    s.at(1.8, () => {
      g.playSceneMusic('WALTZ_SCENE_SOUND', 'waltz_cat');
    });
    s.at(3, () => { g.cat.perform('watch'); });
    s.at(5, () => { g.cat.pos.x = STAGE.x - 0.45; g.cat.perform('offerPaw'); });
    s.at(7, () => { g.mouse.pos.x = STAGE.x + 0.14; g.audio.play('squeak2', { channel: 'cutscene' }); });
    if (t >= 8.2 && t < 23) {
      // Пара кружится вокруг общей точки на «раз-два-три».
      s.at(8.2, () => { g.cat.perform('waltz'); g.mouse.dance = true; });
      const a = (t - 8.2) * 1.25, r = 0.3;
      g.cat.pos.set(STAGE.x + Math.cos(a) * r, 0, STAGE.z + Math.sin(a) * r);
      g.cat.node.rotation.y = -a - Math.PI / 2;
      g.mouse.pos.set(STAGE.x - Math.cos(a) * r, 0.16 + Math.abs(Math.sin(t * 4.8)) * 0.05, STAGE.z - Math.sin(a) * r);
      g.mouse.node.rotation.y = -a + Math.PI / 2;
    }
    s.at(23, () => { g.stopSceneMusic(); g.mouse.dance = false; g.mouse.pos.y = 0; g.cat.act = null; g.cat.perform('bow'); g.audio.play('applause', { channel: 'cutscene' }); });
    s.at(25, () => { g.cat.path = [{ x: 0.9, z: 1.2 }]; g.mouse.path = [{ x: 4.6, z: 0.7 }]; g.audio.play('crickets', { channel: 'cutscene' }); g.voice.say('m_weird', { force: true }); });
    g.cat.sceneUpdate(dt, 0.8);
    g.mouse.update(dt, { player: { x: -9, z: -9 }, cat: { x: -9, z: -9 } });
  },
  end(g, skipped) {
    g.stopSceneMusic();
    g.setMouseScale(1);
    g.mouse.command('flee', g.cat.pos);
    releaseCat(g);
    g.audio.holdMusic(false);
    g.album.add('waltz', 'Кот и мышь станцевали вальс', skipped ? null : undefined);
  },
};

// ── финал ──
const SPOTS_GUESTS = [{ x: 1.5, z: 1.25 }, { x: 3.0, z: 1.05 }, { x: 4.2, z: 2.0 }];
const MATVEY_AT = { x: 2.45, z: 3.45 };

function makeGuests(g: Game) {
  g.clearGuests();
  GUEST_LOOKS.forEach((look, i) => {
    const p = new Person(look);
    p.pos.set(8.4, 0, 6.3 + i * 0.5);
    p.node.rotation.y = Math.PI;
    p.node.visible = false;
    g.guests.push(p);
    g.scene.add(p.node);
  });
}

export const finale: Scene = {
  id: 'finale', title: 'Гости пришли', duration: 52,
  start(g, s) {
    g.audio.pauseMusic();
    g.apartment.lampsOn = true;
    g.treeLights = true;
    g.apartment.garlandOn = [true, true, true];
    g.tv('on');
    makeGuests(g);
    g.audio.play('doorbell', { channel: 'cutscene' });
    void resolveAsset('FINAL_GREETING_VIDEO', g.audio.registry.assets?.FINAL_GREETING_VIDEO).then((url) => ((s as never as { video: string | null }).video = url));
  },
  update(g, s, t, dt) {
    const [lena, gena, dima] = g.guests;
    const video = (s as never as { video?: string | null }).video ?? null;
    g.apartment.update(dt, s.t + g.clock.time);
    if (t < 13) {
      s.cam(5.6 + t * 0.06, 1.55, 5.05, 8.5, 1.0, 5.6, 64);
      s.at(1.2, () => { const d = g.apartment.doors.get('frontDoor')!; d.target = 1; g.audio.play('door', { channel: 'cutscene' }); g.voice.say('m_guests', { force: true }); });
      g.guests.forEach((p, i) => {
        s.at(2 + i * 1.6, () => { p.node.visible = true; p.path = [{ x: 8.4, z: 5.4 }, { x: 7.9 - i * 0.65, z: 5.15 }]; });
        s.at(5 + i * 1.7, () => { p.do('takeShoes'); p.human.takeShoes(g.apartment.root); g.audio.play('rustle', { channel: 'cutscene' }); });
      });
      s.at(4.4, () => { lena.do('wave'); g.voice.say('g_hello', { force: true }); });
      s.at(10.6, () => { gena.do('lookAround'); dima.do('wave'); g.voice.say('g_look', { force: true }); });
    } else if (t < 25) {
      s.at(13, () => {
        g.guests.forEach((p, i) => { p.node.visible = true; p.path = []; p.pos.set(SPOTS_GUESTS[i].x, 0, SPOTS_GUESTS[i].z); p.lookAt = MATVEY_AT; p.node.rotation.y = Math.atan2(MATVEY_AT.x - p.pos.x, MATVEY_AT.z - p.pos.z); });
        g.matveyOnStage(MATVEY_AT.x, MATVEY_AT.z, Math.PI);
        place(g, 0.6, 2.3, Math.PI / 2);
        g.cat.pos.y = 0.5;
        g.cat.perform('loaf');
        g.audio.select('party');
        void g.audio.playMusic();
      });
      s.cam(lerp(4.9, 3.9, ease((t - 13) / 12)), 1.9, 4.25, 2.3, 0.8, 1.6, 66);
      s.at(13.4, () => { lena.do('dance', 7); dima.do('clap'); gena.sit({ x: 0.75, z: 1.75 }, 0.06, true); gena.node.rotation.y = Math.PI / 2; gena.lookAt = null; });
      s.at(15, () => { g.audio.play('snore', { channel: 'cutscene' }); g.voice.say('g_party', { force: true }); g.matvey.react('clap', 'joy', 0, 2.4); });
      s.at(17, () => { dima.do('dance', 5); g.matvey.react('dance', 'joy', 0, 4); });
      s.at(20, () => { lena.do('heart'); g.audio.play('partyHorn', { channel: 'cutscene' }); });
      s.at(22, () => { gena.stand(); gena.pos.set(SPOTS_GUESTS[1].x, 0, SPOTS_GUESTS[1].z); gena.lookAt = MATVEY_AT; lena.do('clap'); dima.do('point'); g.voice.say('g_speech', { force: true }); });
    } else if (t < 33) {
      s.at(25, () => { g.audio.pauseMusic(); g.voice.stop(); g.guests.forEach((p) => { p.anim.stop(); p.habits = []; p.node.rotation.y = Math.atan2(MATVEY_AT.x - p.pos.x, MATVEY_AT.z - p.pos.z); }); g.matvey.anim.stop(); });
      const k = ease((t - 25) / 4);
      // Камера плавно переводится на Матвея: смотрим из комнаты, из-за спин гостей.
      s.cam(lerp(3.9, 2.45, k), lerp(1.9, 1.45, k), lerp(4.25, 1.55, k), lerp(2.3, MATVEY_AT.x, k), lerp(0.8, 1.15, k), lerp(1.6, MATVEY_AT.z, k), lerp(66, 46, k));
      s.at(28, () => { g.matvey.react('stepForward', 'idle', 0); g.stageStep(0, -0.3); });
      s.at(29.6, () => g.matvey.react('clearThroat', 'idle', 0));
      s.at(31, () => g.voice.say('m_step', { force: true }));
      s.at(32.9, () => { g.audio.play('scratch', { channel: 'cutscene' }); g.publish({ video: { id: 'FINAL_GREETING_VIDEO', url: video } }); s.hold = true; });
    } else if (t < 41) {
      // Видео кончилось. Тишина.
      s.cam(3.9, 1.6, 4.2, 2.2, 0.9, 1.7, 60);
      s.at(33.2, () => { g.matvey.react('shrug', 'confused', 0, 2.2); g.guests.forEach((p, i) => (p.node.rotation.y = Math.atan2(3.9 - p.pos.x, 4.2 - p.pos.z) + (i - 1) * 0.15)); });
      s.at(34.5, () => g.audio.play('crickets', { channel: 'cutscene' }));
      s.at(37.6, () => { dima.do('talk', 2); g.voice.say('g_end', { force: true }); });
      s.at(40, () => { g.audio.play('gong', { channel: 'cutscene' }); g.audio.play('fireworks', { channel: 'cutscene' }); });
    } else {
      s.at(41, () => g.publish({ fade: 1 }));
      s.at(42.6, () => { g.publish({ credits: true }); g.audio.select('track_03'); void g.audio.playMusic(); });
    }
    g.guests.forEach((p) => p.update(dt));
    g.cat.sceneUpdate(dt, 0);
  },
  end(g) {
    g.audio.pauseMusic();
    g.voice.stop();
    g.finish('win');
  },
};

export const SCENES: Record<string, Scene> = { catStare, treeFall, gigachad, neighbor: neighborArrival, alisaSong, catWaltz, finale };
