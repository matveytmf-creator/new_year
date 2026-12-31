// Мини-игры рисуются на холсте 640×420 и одинаково управляются мышью и пальцем.
import { drawFace } from './art';

type C = CanvasRenderingContext2D;
export const W = 640, H = 420;

export interface Mini {
  help: string;
  draw(c: C, t: number): void;
  down?(x: number, y: number): void;
  move?(x: number, y: number, held: boolean): void;
  up?(x: number, y: number): void;
  /** Строка означает «пройдено» (для еды — что выбрано). */
  result: string | null;
}
export interface Ctx { sound: (name: string) => void; difficulty: number; emit: (event: string) => void; art?: string }

const rect = (c: C, x: number, y: number, w: number, h: number, fill: string, r = 8) => { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const circle = (c: C, x: number, y: number, r: number, fill: string) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const text = (c: C, s: string, x: number, y: number, size = 22, color = '#2b211c', align: CanvasTextAlign = 'center') => {
  c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle'; c.font = `${size}px Neucha, sans-serif`; c.fillText(s, x, y);
};
/** Сколько секунд прошло с прошлого кадра: скорость заполнения не зависит от FPS. */
const stepper = () => { let last = 0; return (t: number) => { const dt = last ? Math.min(0.1, t - last) : 0; last = t; return dt; }; };
const bar = (c: C, k: number) => { rect(c, 170, 392, 300, 16, '#0004'); rect(c, 170, 392, 300 * Math.min(1, k), 16, '#3f9155'); };

function wipe(ctx: Ctx, style: 'shelf' | 'mirror' | 'dishes'): Mini {
  const size = 20, cols = 32, rows = 19;
  const rounds = style === 'dishes' ? 3 : 1;
  let round = 0;
  let dirt: number[] = [];
  let last = 0;
  const inPlate = (x: number, y: number) => style !== 'dishes' || Math.hypot(x - 320, y - 195) < 165;
  const fresh = () => {
    dirt = Array.from({ length: cols * rows }, (_, i) => (inPlate((i % cols) * size + 10, Math.floor(i / cols) * size + 10) ? 1 : 0));
  };
  fresh();
  let total = dirt.filter(Boolean).length;
  let pointer = { x: -99, y: -99 };
  const mini: Mini = {
    help: style === 'dishes' ? 'Трите тарелки губкой (3 штуки)' : 'Зажмите и водите тряпкой по грязи',
    result: null,
    draw(c) {
      if (style === 'shelf') { rect(c, 0, 0, W, H, '#8a5a3b', 0); for (let i = 0; i < 18; i++) rect(c, 30 + i * 33, 90 + (i % 3) * 18, 26, 190 - (i % 3) * 18, ['#c2413b', '#3f6c9e', '#2f7a4a', '#e0b04a'][i % 4], 3); rect(c, 0, 280, W, 18, '#5a3825', 0); }
      else if (style === 'mirror') { rect(c, 0, 0, W, H, '#a9c3cc', 0); drawFace(c, 'idle', 320, 220, 280); }
      else { rect(c, 0, 0, W, H, '#8fae9f', 0); circle(c, 320, 195, 170, '#f3efe6'); circle(c, 320, 195, 112, '#e4dfd3'); text(c, `тарелка ${round + 1} из 3`, 90, 30, 20); }
      const fill = style === 'dishes' ? '150,110,40' : style === 'mirror' ? '235,235,225' : '160,155,140';
      dirt.forEach((v, i) => { if (v) circle(c, (i % cols) * size + 10 + (i % 5) - 2, Math.floor(i / cols) * size + 10, 13, `rgba(${fill},${0.55 + (i % 4) * 0.08})`); });
      rect(c, pointer.x - 28, pointer.y - 18, 56, 36, style === 'dishes' ? '#f2c94c' : '#d98ca0', 10);
      bar(c, 1 - dirt.filter(Boolean).length / total);
    },
    move(x, y, held) {
      pointer = { x, y };
      if (!held) return;
      let cleaned = 0;
      dirt.forEach((v, i) => {
        if (v && Math.hypot((i % cols) * size + 10 - x, Math.floor(i / cols) * size + 10 - y) < 34) { dirt[i] = 0; cleaned++; }
      });
      if (cleaned && performance.now() - last > 120) { last = performance.now(); ctx.sound('scrub'); }
      if (dirt.filter(Boolean).length < total * 0.06) {
        if (++round >= rounds) mini.result = 'ok';
        else { ctx.sound('plate'); fresh(); total = dirt.filter(Boolean).length; }
      }
    },
    down(x, y) { this.move!(x, y, true); },
  };
  return mini;
}

function chop(ctx: Ctx): Mini {
  const food = [['морковь', '#f08a24'], ['колбаса', '#e58b8b'], ['огурец', '#4f8a32']];
  const need = Math.round(6 * ctx.difficulty);
  let item = 0, cuts = 0, swing = 0, pieces: { x: number; y: number; color: string; a: number }[] = [];
  const mini: Mini = {
    help: 'Жмите по доске — каждый удар отрезает кусочек',
    result: null,
    draw(c) {
      rect(c, 0, 0, W, H, '#6f9486', 0);
      rect(c, 70, 70, 500, 290, '#d9a860', 20);
      pieces.forEach((p) => { c.save(); c.translate(p.x, p.y); c.rotate(p.a); rect(c, -12, -12, 24, 24, p.color, 5); c.restore(); });
      if (item < food.length) {
        const length = 260 * (1 - cuts / need);
        rect(c, 120, 170, length + 16, 58, food[item][1], 26);
        text(c, food[item][0], 130, 100, 30, '#2b211c', 'left');
        const kx = 136 + length, ky = 170 - swing * 70;
        rect(c, kx - 6, ky - 80, 14, 110, '#cfd4da', 3);
        rect(c, kx - 8, ky - 130, 18, 56, '#23242a', 6);
      }
      swing = Math.max(0, swing - 0.12);
      bar(c, (item + cuts / need) / food.length);
    },
    down() {
      if (mini.result) return;
      ctx.sound('chop');
      swing = 1;
      cuts++;
      pieces.push({ x: 450 + Math.random() * 90, y: 130 + Math.random() * 200, color: food[item][1], a: Math.random() * 3 });
      if (cuts >= need) { cuts = 0; if (++item === food.length) mini.result = 'ok'; }
    },
  };
  return mini;
}

function stir(ctx: Ctx): Mini {
  const CX = 320, CY = 205, R = 150, ARM = 122;
  const goal = Math.PI * 2 * 5 * ctx.difficulty;
  const COLORS = ['#f1e3c6', '#3f9155', '#f08a24', '#f2c94c', '#e58b8b'];
  // Сначала ингредиенты лежат секторами, мешание их перемешивает.
  const bits = Array.from({ length: 130 }, (_, i) => {
    const kind = i % 5;
    return { a: (kind + ((i * 0.618) % 1) * 0.86) * 1.2566, r: 16 + Math.sqrt((i * 0.754877) % 1) * 118, color: COLORS[kind], size: 9 + (i % 4) * 2, tilt: i * 1.7 };
  });
  let turned = 0, angle: number | null = null, spoon = { x: CX + 70, y: CY }, aim = spoon, heard = 0, clink = 0, mayo = 0;
  const clamp = (x: number, y: number) => {
    const d = Math.hypot(x - CX, y - CY);
    return d <= ARM ? { x, y } : { x: CX + ((x - CX) / d) * ARM, y: CY + ((y - CY) / d) * ARM };
  };
  const stirBits = (da: number) => {
    const sa = Math.atan2(spoon.y - CY, spoon.x - CX), sr = Math.hypot(spoon.x - CX, spoon.y - CY);
    bits.forEach((b, i) => {
      const near = Math.max(0, 1 - Math.hypot(Math.cos(b.a) * b.r - Math.cos(sa) * sr, Math.sin(b.a) * b.r - Math.sin(sa) * sr) / 75);
      // Всё в миске плывёт по кругу, а то, что у ложки, ещё и тасуется.
      b.a += da * (0.25 + near * (0.9 + (i % 7) * 0.12));
      b.r = Math.max(14, Math.min(134, b.r + near * Math.abs(da) * ((i % 2 ? 1 : -1) * (12 + (i % 5) * 4))));
      b.tilt += da * near * 3;
    });
  };
  const mini: Mini = {
    help: 'Зажми и веди ложку по кругу',
    result: null,
    draw(c) {
      spoon = { x: spoon.x + (aim.x - spoon.x) * 0.45, y: spoon.y + (aim.y - spoon.y) * 0.45 };
      const done = Math.min(1, turned / goal);
      rect(c, 0, 0, W, H, '#c4d8c9', 0);
      circle(c, CX, CY + 8, R + 24, '#0002');
      circle(c, CX, CY, R + 22, '#3f6c9e');
      circle(c, CX, CY, R, '#fbf3df');
      // Майонез тянется спиралью и постепенно покрывает всё.
      c.strokeStyle = `rgba(255,250,225,${0.35 + done * 0.3})`; c.lineWidth = 16; c.lineCap = 'round';
      bits.forEach((b) => { c.save(); c.translate(CX + Math.cos(b.a) * b.r, CY + Math.sin(b.a) * b.r); c.rotate(b.tilt); rect(c, -b.size / 2, -b.size / 2, b.size, b.size, b.color, 3); c.restore(); });
      c.beginPath();
      for (let i = 0; i < 90 * done; i++) { const a = i * 0.23 + mayo, r = 12 + i * 1.35; if (i) c.lineTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r); else c.moveTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r); }
      c.stroke();
      // Ложка: черпак там, где палец, ручка торчит наружу.
      const out = Math.atan2(spoon.y - CY, spoon.x - CX) - 0.5;
      c.strokeStyle = '#8a5a3b'; c.lineWidth = 16;
      c.beginPath(); c.moveTo(spoon.x, spoon.y); c.lineTo(spoon.x + Math.cos(out) * 120, spoon.y + Math.sin(out) * 120 - 46); c.stroke();
      c.fillStyle = '#a9764c'; c.beginPath(); c.ellipse(spoon.x, spoon.y, 30, 22, out, 0, 7); c.fill();
      c.fillStyle = '#c69365'; c.beginPath(); c.ellipse(spoon.x, spoon.y, 20, 13, out, 0, 7); c.fill();
      if (angle === null && !turned) {
        c.setLineDash([10, 10]); c.strokeStyle = '#2b211c88'; c.lineWidth = 5;
        c.beginPath(); c.arc(CX, CY, 80, 0.3, 5.4); c.stroke(); c.setLineDash([]);
        text(c, '↻ Зажми и веди ложку по кругу', CX, 24, 28);
      } else text(c, done < 0.34 ? 'Пока это отдельные продукты…' : done < 0.7 ? 'Уже дружат!' : 'Это почти оливье', CX, 24, 26);
      bar(c, done);
    },
    move(x, y, held) {
      aim = clamp(x, y);
      const a = Math.atan2(y - CY, x - CX);
      if (held && angle !== null && Math.hypot(x - CX, y - CY) > 28) {
        const d = Math.atan2(Math.sin(a - angle), Math.cos(a - angle));
        turned += Math.abs(d);
        mayo += d * 0.6;
        stirBits(d);
        if (turned - heard > 2.6) { heard = turned; ctx.sound('stir'); }
        // Ложка стукается о край миски.
        if (Math.hypot(x - CX, y - CY) > ARM && turned - clink > 3.3) { clink = turned; ctx.sound('clink'); }
        if (turned >= goal) mini.result = 'ok';
      }
      angle = held ? a : null;
    },
    down(x, y) { aim = spoon = clamp(x, y); angle = Math.atan2(y - CY, x - CX); ctx.sound('clink'); },
    up() { angle = null; },
  };
  return mini;
}

function cook(ctx: Ctx): Mini {
  let hits = 0, time = 0, message = '';
  const width = 0.24 / ctx.difficulty;
  const needle = () => (Math.sin(time * (2.2 + hits * 0.8) * ctx.difficulty) + 1) / 2;
  const mini: Mini = {
    help: 'Жмите, когда стрелка в зелёной зоне (3 раза)',
    result: null,
    draw(c, t) {
      time = t;
      rect(c, 0, 0, W, H, '#e9e6dd', 0);
      rect(c, 150, 40, 340, 220, '#23242a', 18);
      rect(c, 175, 65, 290, 170, `rgb(${120 + hits * 40},60,20)`);
      circle(c, 320, 175, 55, ['#f0c9a0', '#dda15e', '#bc6c25', '#a4521a'][hits]);
      circle(c, 265, 185, 20, '#f1e3c6'); circle(c, 375, 185, 20, '#f1e3c6');
      rect(c, 100, 300, 440, 34, '#c2413b');
      rect(c, 100 + 440 * (0.5 - width / 2), 300, 440 * width, 34, '#3f9155', 0);
      rect(c, 96 + 440 * needle(), 286, 8, 62, '#111');
      text(c, message, 320, 370, 24);
      bar(c, hits / 3);
    },
    down() {
      if (Math.abs(needle() - 0.5) < width / 2) { ctx.sound('click'); hits++; message = ['Пахнет!', 'Почти!', 'Идеально!'][hits - 1]; if (hits === 3) mini.result = 'ok'; }
      else { ctx.sound('buzz'); hits = Math.max(0, hits - 1); message = 'Мимо! Курица обиделась.'; }
    },
  };
  return mini;
}

function garland(ctx: Ctx): Mini {
  const n = Math.round(6 + ctx.difficulty);
  // Точки по кругу в «перепутанном» порядке гарантированно дают пересечения.
  const step = n % 3 === 0 ? 4 : 3;
  const points = Array.from({ length: n }, (_, i) => {
    const slot = (i * (n % step === 0 ? step + 1 : step)) % n;
    return { x: 320 + Math.cos((slot / n) * 6.28) * 220, y: 195 + Math.sin((slot / n) * 6.28) * 150 };
  });
  let held: (typeof points)[number] | null = null;
  type P = { x: number; y: number };
  const side = (a: P, b: P, p: P) => Math.sign((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x));
  const crossings = () => {
    let count = 0;
    for (let i = 0; i < n - 1; i++) for (let j = i + 2; j < n - 1; j++) {
      const [a, b, p, q] = [points[i], points[i + 1], points[j], points[j + 1]];
      if (side(a, b, p) !== side(a, b, q) && side(p, q, a) !== side(p, q, b)) count++;
    }
    return count;
  };
  const mini: Mini = {
    help: 'Перетаскивайте лампочки, пока провод не перестанет пересекаться',
    result: null,
    draw(c) {
      rect(c, 0, 0, W, H, '#20263a', 0);
      const left = crossings();
      c.strokeStyle = left ? '#5f8f5f' : '#8cff9a'; c.lineWidth = 7; c.lineJoin = 'round';
      c.beginPath(); points.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.stroke();
      points.forEach((p, i) => { circle(c, p.x, p.y, 20, ['#ff4d4d', '#ffd23f', '#3ddc84', '#4aa8ff', '#ff7ad9'][i % 5]); circle(c, p.x - 6, p.y - 6, 5, '#fff9'); });
      text(c, `пересечений: ${left}`, 320, 398, 26, '#fff');
    },
    down(x, y) { held = points.find((p) => Math.hypot(p.x - x, p.y - y) < 36) ?? null; },
    move(x, y) { if (held) { held.x = Math.max(24, Math.min(W - 24, x)); held.y = Math.max(24, Math.min(360, y)); } },
    up() { if (held && crossings() === 0) { ctx.sound('bells'); mini.result = 'ok'; } held = null; },
  };
  return mini;
}

interface Piece { x: number; y: number; tx: number; ty: number; placed: boolean; paint: (c: C, x: number, y: number) => void }

/** Общая основа «перетащи на место». */
function dragTo(ctx: Ctx, help: string, pieces: Piece[], background: (c: C) => void, sound: string, anySlot: boolean): Mini {
  let held: Piece | null = null;
  const slots = pieces.map((p) => ({ x: p.tx, y: p.ty, used: false }));
  const mini: Mini = {
    help, result: null,
    draw(c) {
      background(c);
      c.setLineDash([6, 6]); c.strokeStyle = '#fffc'; c.lineWidth = 3;
      slots.forEach((s) => { if (!s.used) { c.beginPath(); c.arc(s.x, s.y, 26, 0, 7); c.stroke(); } });
      c.setLineDash([]);
      pieces.forEach((p) => p.paint(c, p.x, p.y));
      bar(c, pieces.filter((p) => p.placed).length / pieces.length);
    },
    down(x, y) { held = pieces.find((p) => !p.placed && Math.hypot(p.x - x, p.y - y) < 40) ?? null; },
    move(x, y) { if (held) { held.x = x; held.y = y; } },
    up() {
      if (!held) return;
      const piece = held;
      const slot = slots.find((s) => !s.used && Math.hypot(s.x - piece.x, s.y - piece.y) < 40 && (anySlot || (s.x === piece.tx && s.y === piece.ty)));
      if (slot) { slot.used = true; piece.x = slot.x; piece.y = slot.y; piece.placed = true; ctx.sound(sound); }
      held = null;
      if (pieces.every((p) => p.placed)) mini.result = 'ok';
    },
  };
  return mini;
}

function tree(ctx: Ctx): Mini {
  const spots = [[245, 90], [215, 160], [290, 155], [180, 240], [260, 230], [315, 245], [150, 320], [285, 320], [345, 325], [220, 315]];
  const count = Math.min(10, Math.round(8 * ctx.difficulty));
  const pieces: Piece[] = spots.slice(0, count).map(([tx, ty], i) => ({
    x: 470 + (i % 3) * 55, y: 90 + Math.floor(i / 3) * 75, tx, ty, placed: false,
    paint: (c, x, y) => { rect(c, x - 6, y - 28, 12, 10, '#e0b04a', 2); circle(c, x, y, 21, ['#e63946', '#ffd166', '#4dabf7', '#f783ac', '#c0c0c0'][i % 5]); circle(c, x - 7, y - 7, 6, '#fff8'); },
  }));
  return dragTo(ctx, 'Развесьте игрушки по пунктирным кружкам', pieces, (c) => {
    rect(c, 0, 0, W, H, '#7a4a55', 0);
    rect(c, 232, 340, 32, 40, '#5a3825');
    c.fillStyle = '#23603d';
    for (const [top, half, bottom] of [[30, 80, 170], [100, 130, 265], [180, 170, 355]]) { c.beginPath(); c.moveTo(248, top); c.lineTo(248 - half, bottom); c.lineTo(248 + half, bottom); c.fill(); }
    text(c, '★', 248, 32, 48, '#ffd23f');
  }, 'plate', true);
}

function serve(ctx: Ctx): Mini {
  const dishes: [string, number, number][] = [['🥗', 200, 180], ['🍊', 310, 130], ['🍗', 330, 250], ['🍾', 440, 160], ['🥒', 220, 280]];
  return dragTo(ctx, 'Расставьте угощение по местам на скатерти', dishes.map(([icon, tx, ty], i) => ({
    x: 60 + i * 130, y: 45, tx, ty, placed: false,
    paint: (c, x, y) => { circle(c, x, y, 30, '#fff'); text(c, icon, x, y + 2, 34); text(c, ['оливье', 'мандарины', 'курица', 'шампанское', 'огурчики'][i], x, y + 44, 18, '#fff'); },
  })), (c) => {
    rect(c, 0, 0, W, H, '#8a5a3b', 0);
    rect(c, 120, 90, 400, 260, '#a3282f', 16);
    ([['салат', 200, 180], ['фрукты', 310, 130], ['горячее', 330, 250], ['напиток', 440, 160], ['закуска', 220, 280]] as const).forEach(([s, x, y]) => text(c, s, x, y, 17, '#fffa'));
  }, 'plate', false);
}

function litter(ctx: Ctx): Mini {
  let phase = 0, sand = 0, pouring = false, held: { x: number; y: number } | null = null;
  const tick = stepper();
  let poops = [{ x: 140, y: 180 }, { x: 230, y: 260 }, { x: 290, y: 170 }];
  const mini: Mini = {
    help: '1. Комочки в пакет  2. Завяжите пакет  3. Насыпьте свежий наполнитель',
    result: null,
    draw(c, t) {
      const dt = tick(t);
      rect(c, 0, 0, W, H, '#bcd9dd', 0);
      rect(c, 70, 100, 300, 230, '#3f6c9e', 16);
      rect(c, 90, 120, 260, 190, phase === 2 ? '#a79a7c' : '#cbbd9c');
      if (phase === 2) rect(c, 90, 310 - 190 * sand, 260, 190 * sand, '#e7dcc0');
      circle(c, 500, 260, phase >= 2 ? 46 : 70, '#2b2d33');
      rect(c, 478, phase >= 2 ? 200 : 180, 44, 30, '#2b2d33');
      poops.forEach((p) => { circle(c, p.x, p.y, 22, '#5a4330'); circle(c, p.x + 14, p.y + 6, 14, '#6b5140'); });
      text(c, ['Перетащите комочки в пакет →', 'Нажмите на пакет, чтобы завязать', 'Зажмите лоток, чтобы насыпать'][phase], 320, 55, 28);
      if (phase === 2) { if (pouring) sand += dt * 0.45; bar(c, sand); if (sand >= 1) mini.result = 'ok'; }
    },
    down(x, y) {
      if (phase === 0) held = poops.find((p) => Math.hypot(p.x - x, p.y - y) < 36) ?? null;
      else if (phase === 1 && Math.hypot(x - 500, y - 250) < 80) { ctx.sound('rustle'); phase = 2; }
      else if (phase === 2) { pouring = true; ctx.sound('water'); }
    },
    move(x, y) { if (held) { held.x = x; held.y = y; } },
    up() {
      pouring = false;
      if (held && Math.hypot(held.x - 500, held.y - 250) < 90) { poops = poops.filter((p) => p !== held); ctx.sound('rustle'); if (!poops.length) phase = 1; }
      held = null;
    },
  };
  return mini;
}

function toilet(ctx: Ctx): Mini {
  let phase = 0, level = 0, holding = false, pulls = 0;
  const tick = stepper();
  const mini: Mini = {
    help: 'Сосредоточьтесь, оторвите бумагу, смойте',
    result: null,
    draw(c, t) {
      const dt = tick(t);
      rect(c, 0, 0, W, H, '#bcd9dd', 0);
      if (phase === 0) {
        level = holding ? Math.min(1, level + dt * 0.4) : Math.max(0, level - dt * 0.2);
        drawFace(c, holding ? 'panic' : 'tired', 320, 180, 250, performance.now() / 1000);
        text(c, 'Зажмите и держите. Думайте о важном.', 320, 355, 26);
        bar(c, level);
        if (level >= 1) { phase = 1; ctx.sound('bells'); }
      } else if (phase === 1) {
        circle(c, 320, 130, 80, '#fff'); circle(c, 320, 130, 24, '#c9c4b8');
        rect(c, 370, 130, 36, 60 + pulls * 40, '#fff', 2);
        text(c, `Потяните бумагу: ${pulls} из 4`, 320, 390, 26);
      } else {
        rect(c, 230, 120, 180, 100, '#fff', 20); circle(c, 320, 170, 40, '#4aa8ff');
        text(c, 'СМЫТЬ', 320, 170, 28, '#fff');
        text(c, 'Нажмите кнопку', 320, 300, 26);
      }
    },
    down(x, y) {
      if (phase === 0) holding = true;
      else if (phase === 1) { ctx.sound('paper'); if (++pulls >= 4) phase = 2; }
      else if (Math.hypot(x - 320, y - 170) < 70) mini.result = 'ok';
    },
    up() { holding = false; },
  };
  return mini;
}

const VIDEOS: [string, string, string][] = [
  ['Дед варит холодец 14 часов', '🫕', '#7a4a55'], ['Кот против ёлки. Раунд 7', '🐈', '#2f6b45'], ['Как нарезать оливье за 3 секунды', '🔪', '#3a6ea5'],
  ['Мандарин. Просто мандарин. 2 часа', '🍊', '#c8641e'], ['Бабушка разоблачает майонез', '👵', '#7a4fa3'], ['ASMR: сосед сверлит', '🛠️', '#4a5568'],
  ['Топ-5 тапков этого года', '🥿', '#b0508a'], ['Он открыл шкаф. Шкаф ответил', '🚪', '#5a3825'],
];

function tiktok(ctx: Ctx): Mini {
  let index = Math.floor(Math.random() * VIDEOS.length), seen = 0, watched = 0, last = 0, long = false, startY: number | null = null, slide = 0;
  const mini: Mini = {
    help: 'Листайте свайпом вверх (или тапом). «Закрыть» — вернуться к делам.',
    result: null,
    draw(c, t) {
      if (last) watched += t - last;
      last = t;
      if (watched > 9 && !long) { long = true; ctx.emit('TIKTOK_LONG'); }
      const [title, icon, bg] = VIDEOS[index];
      rect(c, 0, 0, W, H, '#111', 0);
      rect(c, 200, 10 + slide * 300, 240, 400, bg, 20);
      text(c, icon, 320 + Math.sin(t * 3) * 40, 175 + Math.abs(Math.sin(t * 5)) * -30 + slide * 300, 100 + Math.sin(t * 7) * 10, '#fff');
      const words = title.split(' ');
      for (let i = 0; i < words.length; i += 3) text(c, words.slice(i, i + 3).join(' '), 320, 300 + i * 8 + slide * 300, 24, '#fff');
      text(c, `♥ ${(index + 1) * 13}К`, 410, 240, 18, '#fff');
      text(c, `прошло ${Math.round(watched)} с`, 90, 30, 22, '#fff8');
      text(c, `${Math.min(seen, 3)} / 3`, 560, 30, 22, '#fff');
      slide *= 0.82;
    },
    down(_x, y) { startY = y; },
    up(_x, y) {
      if (startY === null || y > startY + 30) return;
      startY = null;
      index = (index + 1) % VIDEOS.length;
      slide = 1;
      ctx.sound(['boing', 'squeak', 'pop', 'coin'][index % 4]);
      // Задание засчитано после трёх роликов, но лента не отпускает сама.
      if (++seen === 3) ctx.emit('TIKTOK_DONE');
    },
  };
  return mini;
}

function phone(ctx: Ctx): Mini {
  const messages = ['Тётя Зина: с наступающим!!! 🎄🎄🎄', 'Курьер: я у двери (не вашей)', 'Банк: вам одобрен мандарин', 'Чат дома: чей кот орёт?', 'Начальник: маленькая правочка', 'Мама: надень шапку', 'Игра: ваши 5 жизней восстановлены', 'Друг: ты режешь или уже всё?'];
  let index = 0, x = 120, y = 100;
  const mini: Mini = {
    help: 'Смахните все уведомления (жмите по каждому)',
    result: null,
    draw(c) {
      rect(c, 0, 0, W, H, '#1f2a44', 0);
      text(c, `осталось: ${messages.length - index}`, 320, 30, 26, '#fff');
      if (index < messages.length) { rect(c, x, y, 400, 90, '#fff', 14); text(c, messages[index], x + 200, y + 45, 22); }
      bar(c, index / messages.length);
    },
    down(px, py) {
      if (px < x || px > x + 400 || py < y || py > y + 90) return;
      ctx.sound('notify');
      if (++index >= messages.length) mini.result = 'ok';
      x = 20 + Math.random() * 200;
      y = 60 + Math.random() * 230;
    },
  };
  return mini;
}

function eat(ctx: Ctx): Mini {
  const food = [['olivier', '🥗', 'Оливье (пробный)'], ['mandarin', '🍊', 'Мандарин'], ['sausage', '🌭', 'Колбаса «для стола»'], ['pepper', '🌶️', 'ОЧЕНЬ острый перец']];
  const mini: Mini = {
    help: 'Что съесть?',
    result: null,
    draw(c, t) {
      rect(c, 0, 0, W, H, '#e9e6dd', 0);
      food.forEach(([id, icon, name], i) => {
        const x = 25 + i * 152;
        rect(c, x, 90, 138, 220, id === 'pepper' ? '#f6c6bf' : '#fff', 16);
        text(c, icon, x + 69, 170 + (id === 'pepper' ? Math.sin(t * 20) * 3 : 0), 70);
        const words = name.split(' ');
        words.forEach((w, j) => text(c, w, x + 69, 250 + j * 23, 21));
      });
      text(c, 'Холодильник смотрит с осуждением', 320, 370, 24);
    },
    down(x, y) {
      if (y < 90 || y > 310) return;
      const item = food[Math.floor((x - 25) / 152)];
      if (item) { ctx.sound('crunch'); mini.result = item[0]; }
    },
  };
  return mini;
}

export function createMini(mechanic: string, ctx: Ctx): Mini {
  switch (mechanic) {
    case 'wipe': return wipe(ctx, ctx.art === 'mirror' ? 'mirror' : 'shelf');
    case 'dishes': return wipe(ctx, 'dishes');
    case 'chop': return chop(ctx);
    case 'stir': return stir(ctx);
    case 'cook': return cook(ctx);
    case 'garland': return garland(ctx);
    case 'tree': return tree(ctx);
    case 'serve': return serve(ctx);
    case 'litter': return litter(ctx);
    case 'toilet': return toilet(ctx);
    case 'tiktok': return tiktok(ctx);
    case 'phone': return phone(ctx);
    default: return eat(ctx);
  }
}
