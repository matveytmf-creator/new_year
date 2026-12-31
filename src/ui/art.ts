// Нарисованное кодом: туповатое лицо Матвея, Гигачад. Используется в зеркалах, мемах и HUD.
export type Expr = 'idle' | 'surprise' | 'annoyed' | 'tired' | 'panic' | 'joy' | 'confused' | 'hurt';
type C = CanvasRenderingContext2D;

const ellipse = (c: C, x: number, y: number, rx: number, ry: number, fill?: string, stroke = true, rot = 0) => {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) c.stroke();
};
const line = (c: C, ...p: number[]) => {
  c.beginPath();
  c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.stroke();
};

/** Лицо в квадрате size×size с центром (x, y). */
export function drawFace(c: C, expr: Expr, x: number, y: number, size: number, t = 0) {
  c.save();
  c.translate(x, y);
  c.scale(size / 200, size / 200);
  c.lineWidth = 5;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.strokeStyle = '#2a1a12';
  const skin = expr === 'panic' ? '#f7b7a0' : '#f4bd93';
  // плечи в свитере с оленем
  c.fillStyle = '#a3282f';
  c.fillRect(-72, 70, 144, 40);
  c.fillStyle = '#fff';
  for (let i = -64; i < 70; i += 16) c.fillRect(i, 92, 8, 5);
  // оттопыренные уши и голова-картошка
  ellipse(c, -70, 0, 17, 23, skin);
  ellipse(c, 70, 4, 17, 23, skin);
  ellipse(c, 0, 0, 66, 80, skin);
  // три волосины и чёлка
  c.fillStyle = '#6b4226';
  c.beginPath();
  c.moveTo(-60, -34); c.quadraticCurveTo(-50, -92, 10, -82); c.quadraticCurveTo(62, -78, 60, -36); c.quadraticCurveTo(30, -66, 4, -52); c.quadraticCurveTo(-30, -68, -60, -34);
  c.fill(); c.stroke();
  line(c, 0, -80, -6, -100, 4, -104);
  line(c, 12, -80, 22, -96);

  const wide = expr === 'surprise' || expr === 'panic';
  const shut = expr === 'hurt';
  const half = expr === 'tired' || expr === 'annoyed';
  const eyes: [number, number][] = [[-26, wide ? 22 : 19], [26, wide ? 18 : 14]];
  for (const [ex, r] of eyes) {
    if (shut) line(c, ex - 14, -20, ex, -10, ex + 14, -20);
    else if (expr === 'joy') { c.beginPath(); c.arc(ex, -10, 13, Math.PI, 0); c.stroke(); }
    else {
      ellipse(c, ex, -14, r, r, '#fff');
      const px = expr === 'confused' ? (ex < 0 ? 7 : -7) : ex < 0 ? 3 : -2;
      ellipse(c, ex + px + Math.sin(t * 2 + ex) * 1.5, -12, wide ? 3 : 5, wide ? 3 : 5, '#2a1a12', false);
      if (half) { c.fillStyle = skin; c.fillRect(ex - r - 2, -14 - r - 2, r * 2 + 4, r + (expr === 'annoyed' ? 0 : 3)); line(c, ex - r, -14 + (expr === 'tired' ? 3 : 0), ex + r, -14 + (expr === 'tired' ? 3 : 0)); }
    }
  }
  const brow = expr === 'annoyed' ? 10 : expr === 'panic' || expr === 'hurt' ? -10 : 0;
  line(c, -44, -44 - brow, -12, -44 + brow);
  line(c, 12, expr === 'confused' ? -54 : -44 + brow, 44, expr === 'confused' ? -44 : -44 - brow);
  // нос
  ellipse(c, 2, 10, 17, 15, '#eaa07c');

  c.fillStyle = '#5a1420';
  if (expr === 'surprise') ellipse(c, 0, 46, 13, 17, '#5a1420');
  else if (expr === 'panic' || expr === 'hurt') {
    ellipse(c, 0, 46, 32, 19 + Math.sin(t * 20) * 2, '#5a1420');
    ellipse(c, 0, 55, 17, 8, '#e56b7a', false);
    c.fillStyle = '#fff'; c.fillRect(-13, 29, 12, 9); c.fillRect(2, 29, 12, 9);
  } else if (expr === 'joy') {
    c.beginPath(); c.moveTo(-36, 34); c.quadraticCurveTo(0, 82, 36, 34); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.fillRect(-12, 36, 11, 13); c.fillRect(2, 36, 11, 11);
  } else if (expr === 'annoyed') line(c, -26, 50, -8, 42, 10, 48, 26, 40);
  else if (expr === 'tired') { line(c, -22, 48, 22, 46); c.fillStyle = '#e56b7a'; ellipse(c, 12, 56, 9, 11, '#e56b7a'); }
  else {
    // idle и confused: приоткрытый рот с двумя зубами
    c.beginPath(); c.moveTo(-28, 40); c.quadraticCurveTo(0, expr === 'confused' ? 46 : 66, 28, expr === 'confused' ? 52 : 40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.fillRect(-9, 40, 10, 10); c.fillRect(3, 41, 10, 9);
  }
  ellipse(c, -46, 24, 11, 7, 'rgba(230,90,90,.45)', false);
  ellipse(c, 46, 24, 11, 7, 'rgba(230,90,90,.45)', false);
  c.restore();
}

/** Квадратный подбородок, взгляд вдаль, полная уверенность. */
export function drawGigachad(c: C, w: number, h: number, t: number) {
  c.save();
  const bg = c.createRadialGradient(w / 2, h * 0.4, 10, w / 2, h * 0.4, h * 0.7);
  bg.addColorStop(0, '#8d8d8d');
  bg.addColorStop(1, '#0c0c0c');
  c.fillStyle = bg;
  c.fillRect(0, 0, w, h);
  const s = (w / 200) * (1 + Math.min(0.14, t * 0.035));
  c.translate(w / 2, h * 0.46);
  c.scale(s, s);
  c.lineJoin = 'round';
  c.strokeStyle = '#111';
  c.lineWidth = 3;
  const poly = (fill: string, pts: number[]) => {
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.stroke();
  };
  poly('#777', [-120, 130, -55, 45, 55, 45, 120, 130, 120, 220, -120, 220]); // плечи
  poly('#999', [-38, 20, 38, 20, 46, 80, -46, 80]); // шея
  poly('#b9b9b9', [-52, -62, 48, -66, 56, -10, 52, 34, 28, 66, -16, 70, -48, 44, -58, -8]); // голова
  poly('#8a8a8a', [-48, 12, -30, 34, -2, 38, 30, 32, 52, 10, 52, 34, 28, 66, -16, 70, -48, 44]); // щетина и челюсть
  poly('#222', [-56, -40, -60, -78, -20, -100, 40, -94, 58, -66, 50, -44, 40, -70, -14, -66, -46, -56]); // укладка
  poly('#333', [-42, -26, -10, -22, -12, -15, -40, -19]); // брови
  poly('#333', [8, -22, 44, -30, 42, -22, 10, -15]);
  c.fillStyle = '#111';
  c.fillRect(-32, -13, 14, 4);
  c.fillRect(18, -15, 14, 4);
  poly('#a5a5a5', [-2, -20, 8, 14, -10, 16]); // нос
  c.beginPath(); c.moveTo(-20, 30); c.quadraticCurveTo(6, 36, 30, 24); c.stroke(); // полуулыбка
  c.beginPath(); c.moveTo(-4, 58); c.lineTo(-4, 68); c.stroke(); // ямочка на подбородке
  c.restore();
}
