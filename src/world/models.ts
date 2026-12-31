// Модели предметов. Начало координат — на полу в центре, «лицо» смотрит в +Z.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Build, canvasTexture, glow, picture } from './build';

const wood = 0x8a5a3b, darkWood = 0x5a3825, white = 0xe9e6dd, metal = 0x9aa0a6, black = 0x23242a,
  red = 0xc2413b, green = 0x2f7a4a, blue = 0x3f6c9e, gold = 0xe0b04a, pink = 0xd98ca0, cream = 0xf1e3c6, orange = 0xf08a24;

type Model = () => THREE.Group;
const b = () => new Build();

const cabinet = (w: number, color = 0x6f9486) =>
  b().box(0.62, 0.86, w, color).box(0.66, 0.05, w, 0xd8cbb0, 0, 0.86)
    .box(0.02, 0.7, w - 0.08, 0x7ea394, -0.31, 0.08).box(0.03, 0.16, 0.03, metal, -0.33, 0.55);

const plantPot = (b: Build, x: number, y: number, z: number, s = 1) => {
  b.cyl(0.11 * s, 0.18 * s, 0xb5623d, x, y, z, { top: 0.14 * s });
  for (let i = 0; i < 7; i++) b.ball(0.09 * s, i % 2 ? green : 0x3f9155, x + Math.cos(i) * 0.09 * s, y + (0.26 + (i % 3) * 0.08) * s, z + Math.sin(i) * 0.09 * s, [1, 1.6, 0.5]);
  return b;
};

function screen(w: number, h: number, name: string) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x0c0d10 }));
  mesh.name = name;
  return mesh;
}

export const MODELS: Record<string, Model> = {
  sofa: () => {
    const s = b().box(2.1, 0.32, 0.9, 0x9c4a3c, 0, 0.1).box(2.1, 0.55, 0.24, 0x87392e, 0, 0.4, -0.33)
      .box(0.22, 0.35, 0.9, 0x87392e, -1.05, 0.35).box(0.22, 0.35, 0.9, 0x87392e, 1.05, 0.35).legs(2.1, 0.9, 0.1, black);
    for (const x of [-0.62, 0, 0.62]) s.box(0.6, 0.16, 0.62, 0xaf5747, x, 0.42, 0.1);
    s.box(0.45, 0.35, 0.12, gold, -0.7, 0.56, -0.14, { rz: 0.2 }).box(0.4, 0.32, 0.12, blue, 0.72, 0.56, -0.14, { rz: -0.25 });
    return s.group();
  },
  tv: () => {
    const s = screen(1.12, 0.62, 'screen');
    s.position.set(0, 0.95, 0.04);
    return b().box(1.6, 0.45, 0.42, darkWood).box(0.45, 0.3, 0.02, wood, -0.5, 0.07, 0.22).box(0.45, 0.3, 0.02, wood, 0.5, 0.07, 0.22)
      .box(1.2, 0.7, 0.06, black, 0, 0.6).box(0.12, 0.16, 0.08, black, 0, 0.45).child(s, 'screen').group();
  },
  radio: () => b().box(0.34, 0.2, 0.14, 0x7a4b2a).cyl(0.055, 0.02, cream, -0.08, 0.1, 0.07, { rx: Math.PI / 2 })
    .box(0.12, 0.05, 0.01, gold, 0.08, 0.1, 0.075).cyl(0.006, 0.25, metal, 0.13, 0.2, 0, { rz: -0.4 }).group(),
  speaker: () => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 6, 20), new THREE.MeshBasicMaterial({ color: 0x3ad6ff }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.87;
    return b().box(0.34, 0.05, 0.34, wood, 0, 0.66).legs(0.34, 0.34, 0.66, darkWood, 0.04)
      .cyl(0.1, 0.15, 0x3b3f4a, 0, 0.71).child(ring, 'ring').group();
  },
  table: () => {
    const t = b().legs(1.2, 0.8, 0.72, darkWood).box(1.2, 0.05, 0.8, wood, 0, 0.72).box(1.0, 0.012, 0.6, white, 0, 0.77);
    return t.child(new THREE.Group(), 'spread').group();
  },
  candle: () => b().cyl(0.05, 0.015, gold).cyl(0.022, 0.16, cream, 0, 0.015).cyl(0.004, 0.02, black, 0, 0.175).ball(0.016, orange, 0, 0.21, 0, [1, 1.7, 1]).group(),
  carpet: () => {
    const tex = canvasTexture(256, 192, (c) => {
      c.fillStyle = '#8d2f36'; c.fillRect(0, 0, 256, 192);
      c.strokeStyle = '#e3b65c'; c.lineWidth = 6; c.strokeRect(12, 12, 232, 168); c.strokeRect(26, 26, 204, 140);
      c.fillStyle = '#e8d3a2';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { c.save(); c.translate(56 + i * 36, 56 + j * 40); c.rotate(Math.PI / 4); c.fillRect(-7, -7, 14, 14); c.restore(); }
    });
    const m = picture(2.6, 1.9, tex, true);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.012;
    return new THREE.Group().add(m);
  },
  shelf: () => {
    const s = b().box(1.1, 1.9, 0.04, darkWood, 0, 0, -0.14);
    for (const y of [0.05, 0.55, 1.05, 1.55]) s.box(1.1, 0.04, 0.32, wood, 0, y);
    for (const x of [-0.55, 0.55]) s.box(0.04, 1.9, 0.32, wood, x, 0);
    const colors = [red, blue, green, gold, cream, pink];
    for (let i = 0; i < 16; i++) s.box(0.05, 0.22 + (i % 3) * 0.04, 0.2, colors[i % 6], -0.45 + (i % 8) * 0.065, i < 8 ? 0.59 : 1.09, 0);
    s.ball(0.11, cream, 0.3, 1.21).box(0.22, 0.28, 0.03, gold, 0.3, 0.59).box(0.16, 0.21, 0.035, blue, 0.3, 0.63);
    const dust = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.012, 0.28), new THREE.MeshBasicMaterial({ color: 0xa9a49a, transparent: true, opacity: 0.85 }));
    dust.position.y = 1.6;
    return s.child(dust, 'dust').group();
  },
  clockWall: () => {
    const hands = new THREE.Group();
    hands.add(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.01), new THREE.MeshBasicMaterial({ color: black })).translateY(0.05));
    hands.add(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.015, 0.01), new THREE.MeshBasicMaterial({ color: red })).translateX(0.06));
    hands.position.set(0, 0, 0.045);
    return b().cyl(0.22, 0.05, darkWood, 0, -0.025, 0, { rx: Math.PI / 2, seg: 24 }).cyl(0.19, 0.06, cream, 0, -0.03, 0, { rx: Math.PI / 2, seg: 24 })
      .child(hands, 'hands').group(false);
  },
  plant: () => plantPot(b().box(0.3, 0.3, 0.3, wood), 0, 0.3, 0, 1.6).group(),
  cactus: () => b().cyl(0.09, 0.14, 0xb5623d, 0, 0, 0, { top: 0.11 }).cyl(0.06, 0.34, green, 0, 0.14).ball(0.06, green, 0, 0.48)
    .cyl(0.03, 0.14, green, 0.09, 0.26, 0, { rz: -0.5 }).ball(0.02, pink, 0, 0.55).group(),
  chandelier: () => {
    const g = b().cyl(0.01, 0.4, black, 0, 0.1).cyl(0.22, 0.04, gold, 0, 0.1);
    for (let i = 0; i < 4; i++) {
      const bulb = glow(0xffe4a8, 0.055);
      bulb.position.set(Math.cos(i * 1.57) * 0.22, 0.07, Math.sin(i * 1.57) * 0.22);
      g.child(bulb, 'bulb' + i);
    }
    return g.group(false);
  },
  underpants: () => b().box(0.34, 0.07, 0.03, white, 0, 0.14).box(0.14, 0.17, 0.03, white, -0.1, 0).box(0.14, 0.17, 0.03, white, 0.1, 0)
    .box(0.1, 0.09, 0.03, white, 0, 0.08).ball(0.028, red, -0.1, 0.09, 0.016, [1, 1, 0.3]).ball(0.028, red, 0.08, 0.06, 0.016, [1, 1, 0.3]).ball(0.028, red, 0.11, 0.17, 0.016, [1, 1, 0.3]).group(),
  radiator: () => {
    const r = b().box(1.3, 0.04, 0.05, metal, 0, 0.55).box(1.3, 0.04, 0.05, metal, 0, 0.14);
    for (let i = 0; i < 14; i++) r.box(0.06, 0.48, 0.09, white, -0.62 + i * 0.095, 0.12);
    return r.group();
  },
  tree: () => {
    const crown = new THREE.Group();
    crown.name = 'crown';
    const c = b().cyl(0.08, 0.35, darkWood, 0, 0.1).cyl(0.3, 0.1, red, 0, 0);
    [[0.62, 0.62, 0.38], [0.5, 0.58, 0.72], [0.38, 0.52, 1.07], [0.25, 0.46, 1.4]].forEach(([r, h, y], i) =>
      c.add(new THREE.ConeGeometry(r, h, 11), i % 2 ? 0x2c7048 : 0x23603d, 0, y + h / 2));
    c.add(new THREE.OctahedronGeometry(0.1), gold, 0, 1.95);
    const balls = new THREE.Group();
    balls.name = 'balls';
    const bulbs = b();
    for (let i = 0; i < 30; i++) {
      const y = 0.45 + (i / 30) * 1.35, angle = i * 1.7, r = 0.63 - (y - 0.45) * 0.38;
      bulbs.ball(0.028, [0xff4d4d, 0xffd23f, 0x3ddc84, 0x4aa8ff][i % 4], Math.cos(angle) * r, y, Math.sin(angle) * r);
    }
    // Все лампочки — один светящийся меш.
    const lights = new THREE.Mesh(mergeGeometries(bulbs.parts), new THREE.MeshBasicMaterial({ vertexColors: true }));
    lights.name = 'lights';
    lights.visible = false;
    crown.add(c.group(), balls, lights);
    return b().child(crown, 'crown').group();
  },
  garlandBox: () => b().box(0.4, 0.22, 0.3, 0xb08455).box(0.42, 0.03, 0.14, 0x9c7248, 0, 0.22, 0.14, { rx: -0.5 })
    .ring(0.09, 0.012, green, -0.05, 0.25, 0, { rx: 1.3 }).ring(0.07, 0.012, green, 0.06, 0.26, 0.02, { rx: 1.8 })
    .ball(0.025, red, 0.08, 0.28).ball(0.025, gold, -0.12, 0.28).group(),
  fridge: () => b().box(0.66, 1.85, 0.68, white).box(0.02, 0.6, 0.66, 0xdcd8ce, -0.34, 1.22).box(0.04, 0.4, 0.03, metal, -0.36, 1.3, 0.22)
    .box(0.04, 0.55, 0.03, metal, -0.36, 0.55, 0.22).box(0.015, 0.11, 0.15, blue, -0.355, 1.5, -0.1, { rx: 0.2 }).box(0.015, 0.09, 0.09, red, -0.355, 1.37, -0.2).group(),
  stove: () => {
    const s = b().box(0.62, 0.86, 0.6, white).box(0.64, 0.04, 0.62, black, 0, 0.86).box(0.02, 0.38, 0.45, black, -0.31, 0.24).box(0.03, 0.03, 0.44, metal, -0.34, 0.66);
    for (const x of [-0.14, 0.14]) for (const z of [-0.14, 0.14]) s.ring(0.08, 0.012, metal, x, 0.91, z, { rx: Math.PI / 2 });
    return s.box(0.06, 0.3, 0.62, white, 0.28, 0.9).cyl(0.13, 0.14, red, 0.12, 0.9, -0.12).group();
  },
  board: () => {
    const s = cabinet(0.9).box(0.4, 0.035, 0.55, 0xd9a860, -0.02, 0.91);
    s.box(0.26, 0.02, 0.05, metal, -0.02, 0.945, 0.14, { ry: 0.3 }).box(0.12, 0.03, 0.05, black, 0.16, 0.945, 0.08, { ry: 0.3 });
    return s.cyl(0.04, 0.07, 0xf2c94c, -0.08, 0.95, -0.14).cyl(0.035, 0.14, orange, 0.02, 0.98, -0.1, { rz: 1.57 }).ball(0.055, 0xc98a6b, 0.08, 0.99, -0.2).group();
  },
  kitchenSink: () => cabinet(0.8).box(0.42, 0.02, 0.56, metal, -0.02, 0.91).box(0.32, 0.012, 0.44, 0x5d646b, -0.03, 0.925)
    .cyl(0.022, 0.25, metal, 0.2, 0.91).box(0.16, 0.03, 0.03, metal, 0.13, 1.15)
    .cyl(0.13, 0.015, white, -0.04, 0.94, 0.06).cyl(0.13, 0.015, 0xf3efe6, -0.02, 0.956, 0.09).cyl(0.05, 0.1, blue, -0.05, 0.94, -0.13).group(),
  counter: () => cabinet(0.7).group(),
  microwave: () => b().box(0.4, 0.3, 0.52, 0x41444c).box(0.015, 0.22, 0.32, black, -0.205, 0.04, 0.05).box(0.015, 0.04, 0.09, 0x52e08a, -0.205, 0.22, -0.18).group(),
  kettle: () => b().cyl(0.1, 0.18, metal, 0, 0, 0, { top: 0.08 }).ring(0.07, 0.012, black, 0, 0.2).cyl(0.02, 0.12, metal, -0.11, 0.09, 0, { rz: 0.8 }).group(),
  breadbox: () => b().box(0.28, 0.18, 0.4, 0xc99256).cyl(0.09, 0.4, 0xd9a866, 0, 0.09, 0, { rx: Math.PI / 2 }).group(),
  pepper: () => b().cyl(0.06, 0.14, 0xd9d4c8).cyl(0.062, 0.025, red, 0, 0.14).cyl(0.012, 0.11, 0xe1261c, -0.02, 0.165, 0, { rz: 0.9, top: 0.028 })
    .cyl(0.012, 0.11, 0xe1261c, 0.02, 0.17, 0.02, { rz: -0.7, top: 0.028 }).box(0.01, 0.06, 0.07, black, -0.06, 0.04).group(),
  kitchenTable: () => {
    const t = b().legs(1.1, 0.75, 0.74, white).box(1.1, 0.05, 0.75, 0xd6bd92, 0, 0.74);
    for (const s of [-1, 1]) {
      const x = s * 0.8;
      t.box(0.4, 0.05, 0.4, wood, x, 0.45).box(0.05, 0.5, 0.4, wood, x + s * 0.18, 0.5);
      for (const dx of [-0.16, 0.16]) for (const dz of [-0.16, 0.16]) t.box(0.04, 0.45, 0.04, darkWood, x + dx, 0, dz);
    }
    return t.group();
  },
  bowl: () => {
    const s = b().cyl(0.1, 0.1, blue, 0, 0, 0, { top: 0.19, seg: 18 });
    for (let i = 0; i < 22; i++) s.box(0.04, 0.035, 0.04, [cream, green, orange, 0xf2c94c, pink][i % 5], Math.cos(i * 2.4) * 0.13 * ((i % 4) / 4 + 0.2), 0.085, Math.sin(i * 2.4) * 0.13 * ((i % 4) / 4 + 0.2), { ry: i });
    return s.group();
  },
  mandarins: () => b().cyl(0.14, 0.025, white).ball(0.055, orange, -0.06, 0.075).ball(0.055, orange, 0.06, 0.075, 0.02).ball(0.055, 0xf7992f, 0, 0.075, -0.07)
    .ball(0.055, orange, 0, 0.15).ball(0.018, green, 0, 0.21).group(),
  champagne: () => b().cyl(0.055, 0.22, 0x245c3a).cyl(0.055, 0.08, 0x245c3a, 0, 0.22, 0, { top: 0.018 }).cyl(0.02, 0.07, gold, 0, 0.3).box(0.01, 0.09, 0.08, cream, -0.054, 0.07).group(),
  bin: () => b().cyl(0.17, 0.48, 0x5b6470, 0, 0, 0, { top: 0.21 }).ring(0.21, 0.018, black, 0, 0.48, 0, { rx: Math.PI / 2 }).box(0.18, 0.02, 0.2, 0xd8d2c4, 0.03, 0.46, 0, { rz: 0.4 }).group(),
  calendar: () => b().box(0.36, 0.46, 0.02, white, 0, -0.23).box(0.36, 0.11, 0.025, red, 0, 0.12).child((() => {
    const m = picture(0.32, 0.3, canvasTexture(128, 120, (c) => {
      c.fillStyle = '#222'; c.textAlign = 'center'; c.font = 'bold 74px sans-serif'; c.fillText('31', 64, 74); c.font = '20px sans-serif'; c.fillText('ДЕКАБРЯ', 64, 108);
    }));
    m.position.set(0, -0.06, 0.016);
    return m;
  })(), 'page').group(false),
  bed: () => {
    const s = b().box(1.5, 0.3, 2.05, wood).box(1.42, 0.18, 1.96, white, 0, 0.3).box(1.5, 0.8, 0.08, darkWood, 0, 0, -1.04);
    s.box(1.46, 0.06, 1.25, blue, 0, 0.47, 0.34).box(0.6, 0.13, 0.36, white, -0.3, 0.48, -0.7, { ry: 0.15 }).box(0.55, 0.12, 0.36, cream, 0.38, 0.48, -0.68, { ry: -0.3 });
    return s.box(0.3, 0.04, 0.2, red, 0.2, 0.53, 0.3, { ry: 0.6 }).group();
  },
  desk: () => b().box(1.3, 0.05, 0.65, wood, 0, 0.72).box(0.05, 0.72, 0.6, darkWood, -0.6, 0).box(0.35, 0.72, 0.6, darkWood, 0.45, 0)
    .box(0.02, 0.01, 0.01, gold, 0.45, 0.5, 0.31).cyl(0.04, 0.1, red, -0.45, 0.77, 0.1).group(),
  computer: () => {
    const s = screen(0.56, 0.32, 'screen');
    s.position.set(0, 0.29, 0.022);
    return b().box(0.62, 0.38, 0.035, black, 0, 0.1).box(0.04, 0.12, 0.03, black).box(0.22, 0.015, 0.14, black)
      .box(0.42, 0.02, 0.14, 0x3b3f4a, 0, 0, 0.26).box(0.06, 0.025, 0.09, 0x3b3f4a, 0.3, 0, 0.26).child(s, 'screen').group();
  },
  phone: () => {
    const s = screen(0.075, 0.15, 'screen');
    s.rotation.x = -Math.PI / 2;
    s.position.y = 0.016;
    (s.material as THREE.MeshBasicMaterial).color.set(0x7fd8ff);
    return b().box(0.09, 0.014, 0.17, black).child(s, 'screen').group();
  },
  chair: () => b().box(0.46, 0.06, 0.46, black, 0, 0.45).box(0.44, 0.55, 0.06, black, 0, 0.55, -0.22).cyl(0.03, 0.42, metal, 0, 0.05)
    .box(0.5, 0.04, 0.06, black, 0, 0.03).box(0.06, 0.04, 0.5, black, 0, 0.03).group(),
  wardrobe: () => b().box(1.1, 2.1, 0.6, 0x9c6b46).box(0.53, 2.0, 0.02, 0xae7b53, -0.275, 0.05, 0.31).box(0.53, 2.0, 0.02, 0xae7b53, 0.275, 0.05, 0.31)
    .box(0.02, 0.2, 0.03, gold, -0.05, 1.0, 0.33).box(0.02, 0.2, 0.03, gold, 0.05, 1.0, 0.33).box(0.16, 0.5, 0.02, red, 0.02, 1.3, 0.325, { rz: 0.2 }).group(),
  mirror: () => b().box(0.66, 1.5, 0.04, gold, 0, 0.25).group(false),
  hallMirror: () => b().box(0.62, 0.9, 0.04, darkWood, 0, 0.95).box(0.7, 0.04, 0.16, darkWood, 0, 0.9, 0.05).group(false),
  guitar: () => b().ball(0.19, 0xb9772f, 0, 0.22, 0, [1, 1.15, 0.4]).ball(0.15, 0xb9772f, 0, 0.45, 0, [1, 1, 0.45]).cyl(0.05, 0.02, black, 0, 0.3, 0.07, { rx: Math.PI / 2 })
    .box(0.05, 0.55, 0.035, darkWood, 0, 0.55).box(0.09, 0.14, 0.04, darkWood, 0, 1.08).group(),
  globe: () => {
    const ball = b().ball(0.13, blue).ball(0.06, green, 0.08, 0.04, 0.06).ball(0.05, green, -0.07, -0.02, 0.08).ball(0.06, green, -0.03, 0.05, -0.1).group();
    ball.position.y = 0.2;
    return b().cyl(0.08, 0.025, darkWood).cyl(0.012, 0.06, gold).child(ball, 'ball').group();
  },
  piggybank: () => b().ball(0.09, pink, 0, 0.1, 0, [1.25, 1, 1]).cyl(0.035, 0.04, 0xc77488, 0.12, 0.08, 0, { rz: 1.57 }).ball(0.02, black, 0.09, 0.14, 0.045)
    .box(0.06, 0.008, 0.012, black, 0, 0.187).legs(0.15, 0.1, 0.05, pink, 0.03).group(),
  basket: () => b().cyl(0.22, 0.45, 0xc8a15d, 0, 0, 0, { top: 0.27 }).ring(0.27, 0.025, 0xa67f42, 0, 0.45, 0, { rx: Math.PI / 2 })
    .ring(0.245, 0.012, 0xa67f42, 0, 0.22, 0, { rx: Math.PI / 2 }).group(),
  shoes: () => {
    const s = b().box(0.9, 0.02, 0.4, darkWood);
    [[black, -0.3], [0x6e4a32, 0], [pink, 0.3]].forEach(([c, x]) => {
      for (const dx of [-0.07, 0.07]) s.box(0.11, 0.09, 0.26, c, x + dx, 0.02).box(0.11, 0.08, 0.1, c, x + dx, 0.09, -0.08);
    });
    return s.group();
  },
  slippers: () => {
    const s = b();
    for (const x of [-0.09, 0.09]) s.box(0.13, 0.035, 0.29, 0x4a7ab5, x).ball(0.075, pink, x, 0.05, 0.07, [0.9, 0.7, 1]).ball(0.016, black, x - 0.025, 0.09, 0.13).ball(0.016, black, x + 0.025, 0.09, 0.13);
    return s.group();
  },
  coatrack: () => {
    const hat = b().ball(0.15, 0x6b4a35, 0, 0, 0, [1, 0.7, 1]).box(0.06, 0.16, 0.16, 0x8a6348, -0.15, -0.14).box(0.06, 0.16, 0.16, 0x8a6348, 0.15, -0.14).group();
    hat.position.y = 1.83;
    return b().cyl(0.22, 0.03, darkWood).cyl(0.03, 1.75, darkWood).box(0.5, 0.03, 0.03, darkWood, 0, 1.55)
      .box(0.34, 0.75, 0.18, 0x3f5d48, -0.2, 0.8).box(0.28, 0.65, 0.16, 0x8a2f35, 0.21, 0.88).child(hat, 'hat').group();
  },
  umbrella: () => b().cyl(0.02, 0.8, black, 0, 0, 0, { top: 0.008 }).cyl(0.015, 0.55, red, 0, 0.12, 0, { top: 0.07 }).ring(0.05, 0.012, darkWood, 0.04, 0.82).group(),
  switch_hall: () => b().box(0.12, 0.12, 0.02, white, 0, -0.06).box(0.05, 0.06, 0.02, 0xbdb8ac, 0, -0.03, 0.012).group(false),
  toilet: () => b().cyl(0.14, 0.32, white, 0, 0, 0.06, { top: 0.21 }).ring(0.17, 0.035, white, 0, 0.42, 0.08, { rx: Math.PI / 2 })
    .cyl(0.17, 0.02, 0x7fc4e0, 0, 0.34, 0.08).box(0.42, 0.42, 0.18, white, 0, 0.42, -0.22).cyl(0.03, 0.02, metal, 0, 0.84, -0.22).group(),
  wcSink: () => b().cyl(0.06, 0.78, white).cyl(0.12, 0.14, white, 0, 0.72, 0, { top: 0.24 }).cyl(0.18, 0.012, 0x9fc9da, 0, 0.855)
    .cyl(0.015, 0.14, metal, 0, 0.86, -0.19).box(0.03, 0.025, 0.11, metal, 0, 0.98, -0.14).group(),
  duck: () => b().ball(0.06, 0xf5cf2e, 0, 0.05, 0, [1.2, 0.85, 1]).ball(0.038, 0xf5cf2e, 0.04, 0.12).box(0.035, 0.015, 0.03, orange, 0.085, 0.105).ball(0.007, black, 0.065, 0.135, 0.025).group(),
  litterbox: () => {
    const poop = b().ball(0.035, 0x5a4330, -0.08, 0.1, 0.03, [1.4, 0.8, 1]).ball(0.03, 0x5a4330, 0.11, 0.1, -0.06).ball(0.025, 0x6b5140, 0.02, 0.1, 0.09).group();
    return b().box(0.46, 0.04, 0.55, blue).box(0.46, 0.14, 0.03, blue, 0, 0, 0.27).box(0.46, 0.14, 0.03, blue, 0, 0, -0.27)
      .box(0.03, 0.14, 0.55, blue, 0.23).box(0.03, 0.14, 0.55, blue, -0.23).box(0.43, 0.05, 0.51, 0xcbbd9c, 0, 0.04).child(poop, 'poop').group();
  },
  toiletPaper: () => b().box(0.16, 0.02, 0.1, metal, 0, 0.09).cyl(0.07, 0.11, white, 0, 0, 0, { rz: Math.PI / 2 }).box(0.11, 0.16, 0.005, white, 0, -0.1, 0.068).group(false),
  freshener: () => b().cyl(0.035, 0.2, green).cyl(0.02, 0.04, white, 0, 0.2).box(0.008, 0.08, 0.05, white, -0.035, 0.07).group(),
  skis: () => b().box(0.08, 1.75, 0.025, red, -0.06, 0, 0, { rz: 0.06 }).box(0.08, 1.75, 0.025, red, 0.07, 0, 0, { rz: -0.03 })
    .cyl(0.012, 1.3, metal, 0.19, 0).box(0.14, 0.02, 0.03, black, -0.06, 0.8).group(),
  sled: () => b().box(0.4, 0.035, 0.75, wood, 0, 0.16).box(0.03, 0.16, 0.7, metal, -0.18).box(0.03, 0.16, 0.7, metal, 0.18).ring(0.09, 0.015, metal, 0, 0.16, 0.38, { ry: Math.PI / 2 }).group(),
  jar: () => {
    const s = b().cyl(0.13, 0.3, 0x8fbf9a).cyl(0.11, 0.04, gold, 0, 0.3);
    for (let i = 0; i < 6; i++) s.ball(0.035, 0x4d7a2a, Math.cos(i) * 0.11, 0.08 + i * 0.03, Math.sin(i) * 0.11, [0.8, 1.8, 0.8]);
    return s.group();
  },
  balconyStool: () => plantPot(b().legs(0.3, 0.3, 0.4, darkWood, 0.04).box(0.32, 0.04, 0.32, wood, 0, 0.4), 0, 0.44, 0, 0.9).group(),
  box: () => b().box(0.5, 0.35, 0.4, 0xb08455).box(0.1, 0.355, 0.405, cream).box(0.36, 0.26, 0.3, 0xa57b4f, 0.04, 0.35, 0, { ry: 0.25 }).group(),
  painting: () => {
    const m = picture(0.8, 0.56, canvasTexture(256, 180, (c) => {
      c.fillStyle = '#7fb4d8'; c.fillRect(0, 0, 256, 180);
      c.fillStyle = '#f4f4ef'; c.beginPath(); c.ellipse(128, 180, 180, 60, 0, 0, 7); c.fill();
      c.fillStyle = '#2f6b45'; for (const x of [40, 80, 210]) { c.beginPath(); c.moveTo(x, 70); c.lineTo(x - 24, 140); c.lineTo(x + 24, 140); c.fill(); }
      c.fillStyle = '#d9772b'; c.beginPath(); c.ellipse(145, 125, 34, 22, 0, 0, 7); c.arc(174, 105, 17, 0, 7); c.fill();
      c.beginPath(); c.moveTo(162, 94); c.lineTo(165, 76); c.lineTo(175, 90); c.moveTo(178, 89); c.lineTo(190, 77); c.lineTo(188, 97); c.fill();
      c.fillStyle = '#222'; c.fillRect(169, 102, 4, 4); c.fillRect(181, 102, 4, 4);
    }));
    m.position.z = 0.025;
    return b().box(0.9, 0.66, 0.03, gold, 0, -0.33).child(m, 'art').group(false);
  },
  poster: () => {
    const m = picture(0.55, 0.75, canvasTexture(200, 272, (c) => {
      c.fillStyle = '#f2e7c9'; c.fillRect(0, 0, 200, 272); c.fillStyle = '#b3332d'; c.textAlign = 'center';
      c.font = 'bold 30px sans-serif'; c.fillText('СОХРАНЯЙ', 100, 60); c.fillText('СПОКОЙСТВИЕ', 100, 96);
      c.font = '90px sans-serif'; c.fillText('🥒', 100, 190); c.font = 'bold 22px sans-serif'; c.fillText('И РЕЖЬ ДАЛЬШЕ', 100, 245);
    }));
    m.position.z = 0.012;
    return new THREE.Group().add(m);
  },
};
