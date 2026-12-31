// Клипы — функции времени, возвращающие позу. Аниматор плавно смешивает
// походку (по скорости) и жест поверх неё.
import { BONES, type Pose } from './humanoid';

type V = [number, number, number];
const { sin, cos, abs, max, min, PI } = Math;
/** 0→1 за первые a секунд, обратно за последние b. */
const env = (t: number, len: number, a = 0.25, b = 0.3) => max(0, min(1, t / a, (len - t) / b));
const ease = (x: number) => { const k = max(0, min(1, x)); return k * k * (3 - 2 * k); };

/** Смешивает две позы; отсутствующая кость — это нули. */
export function mix(a: Pose, b: Pose, k: number): Pose {
  const out: Pose = {};
  for (const n of BONES) {
    const p = a[n], q = b[n];
    if (!p && !q) continue;
    out[n] = [0, 1, 2].map((i) => (p?.[i] ?? 0) * (1 - k) + (q?.[i] ?? 0) * k) as V;
  }
  for (const key of ['y', 'z', 'roll', 'pitch', 'yaw'] as const) out[key] = (a[key] ?? 0) * (1 - k) + (b[key] ?? 0) * k;
  return out;
}

export function idlePose(t: number): Pose {
  const breath = sin(t * 1.9);
  return { chest: [breath * 0.025, 0, 0], spine: [0.02, 0, 0], head: [breath * -0.015, sin(t * 0.37) * 0.08, 0], armL: [0.02, 0, 0.09 + breath * 0.012], armR: [0.02, 0, -0.09 - breath * 0.012], foreL: [-0.15, 0, 0], foreR: [-0.15, 0, 0] };
}

/** Ходьба → бег → спринт одним параметром g (1, 2, 3) без скачков. */
export function gaitPose(phase: number, g: number): Pose {
  const run = max(0, min(1, g - 1)), sprint = max(0, min(1, g - 2));
  const swing = 0.55 + run * 0.3 + sprint * 0.25, lean = 0.05 + run * 0.14 + sprint * 0.18, elbow = -0.3 - run * 1.1 - sprint * 0.2;
  const s = sin(phase), c = cos(phase);
  return {
    hips: [0, s * 0.12, c * 0.04], spine: [lean, -s * 0.1, 0], chest: [lean * 0.4, -s * 0.12, 0], head: [-lean * 0.9, s * 0.08, 0],
    thighL: [-s * swing, 0, 0], thighR: [s * swing, 0, 0],
    shinL: [max(0, c) * (0.8 + run * 0.9) + 0.06, 0, 0], shinR: [max(0, -c) * (0.8 + run * 0.9) + 0.06, 0, 0],
    footL: [max(0, -s) * 0.25, 0, 0], footR: [max(0, s) * 0.25, 0, 0],
    armL: [s * swing * 0.9, 0, 0.1 + sprint * 0.12], armR: [-s * swing * 0.9, 0, -0.1 - sprint * 0.12],
    foreL: [elbow - max(0, -s) * 0.35, 0, 0], foreR: [elbow - max(0, s) * 0.35, 0, 0],
    y: abs(c) * (0.025 + run * 0.045) - 0.02,
  };
}

const sitLegs: Pose = { thighL: [-1.5, 0.1, 0.08], thighR: [-1.5, -0.1, -0.08], shinL: [1.5, 0, 0], shinR: [1.5, 0, 0] };
const armsUp = (z: number, x = 0): Pose => ({ armL: [x, 0, z], armR: [x, 0, -z] });

interface Clip { len: number; loop?: boolean; pose: (t: number, k: number) => Pose }
const clip = (len: number, pose: Clip['pose'], loop = false): Clip => ({ len, pose, loop });

export const CLIPS = {
  // ── привычки в покое ──
  shift: clip(3.5, (t) => ({ ...idlePose(t), hips: [0, 0, sin(t * 1.8) * 0.09], spine: [0.02, 0, -sin(t * 1.8) * 0.07], thighL: [0, 0, -sin(t * 1.8) * 0.06], thighR: [0, 0, -sin(t * 1.8) * 0.06] })),
  lookAround: clip(3.6, (t) => ({ ...idlePose(t), neck: [0, sin(t * 1.75) * 0.55, 0], head: [-0.05, sin(t * 1.75) * 0.5, 0], chest: [0, sin(t * 1.75) * 0.18, 0] })),
  scratchHead: clip(2.8, (t) => ({ ...idlePose(t), armR: [-0.4, 0, -2.35], foreR: [-0.3, 0, -1.55 + sin(t * 17) * 0.18], head: [0.12, 0, -0.18] })),
  rubFace: clip(2.6, (t) => ({ ...idlePose(t), armL: [-1.15, 0, -0.15], armR: [-1.15, 0, 0.15], foreL: [-2.1 + sin(t * 8) * 0.14, 0, -0.35], foreR: [-2.1 - sin(t * 8) * 0.14, 0, 0.35], head: [0.3, sin(t * 4) * 0.1, 0] })),
  stretch: clip(3.2, (t) => ({ ...armsUp(2.85, sin(t * 2) * 0.1), foreL: [0, 0, 0.25], foreR: [0, 0, -0.25], spine: [-0.18, 0, sin(t * 2.2) * 0.12], chest: [-0.2, 0, 0], head: [-0.3, 0, 0], y: 0.02 })),
  shoulders: clip(2.6, (t) => ({ ...idlePose(t), armL: [sin(t * 6) * 0.45, 0, 0.3 + cos(t * 6) * 0.2], armR: [sin(t * 6) * 0.45, 0, -0.3 - cos(t * 6) * 0.2], chest: [sin(t * 6) * 0.08, 0, 0], neck: [0, 0, sin(t * 3) * 0.25] })),
  shrug: clip(2.2, () => ({ armL: [-0.35, 0, 0.75], armR: [-0.35, 0, -0.75], foreL: [-1.35, 0.9, 0.3], foreR: [-1.35, -0.9, -0.3], handL: [0, 1.2, 0], handR: [0, -1.2, 0], head: [0.05, 0, 0.2], spine: [-0.04, 0, 0] })),
  facepalm: clip(2.6, () => ({ armR: [-1.25, 0, 0.3], foreR: [-2.25, 0, 0.3], head: [0.42, 0.1, 0], spine: [0.1, 0, 0], armL: [0, 0, 0.12] })),
  point: clip(2, (t) => ({ armR: [-1.55 + sin(t * 9) * 0.04, 0, 0.02], foreR: [-0.05, 0, 0], handR: [0, 0, 0], chest: [0.05, -0.12, 0], head: [0, 0.05, 0], armL: [0.1, 0, 0.2], foreL: [-0.5, 0, 0] })),
  reachHigh: clip(3, (t) => ({ armR: [-2.75 + sin(t * 7) * 0.12, 0, -0.1], foreR: [-0.05, 0, 0], armL: [-0.3, 0, 0.55], spine: [-0.12, 0, 0.08], head: [-0.45, -0.1, 0], footL: [0.5, 0, 0], footR: [0.5, 0, 0], y: 0.07 + sin(t * 7) * 0.02 })),
  miss: clip(1.3, (t) => ({ armR: [-1.5 - sin(t * 5) * 0.3, 0, 0.5 * sin(t * 6)], foreR: [-0.2, 0, 0], spine: [0.35 * env(t, 1.3), 0, -0.2 * sin(t * 5)], head: [0.1, -0.2, 0], armL: [0.3, 0, 0.7], thighL: [-0.3 * env(t, 1.3), 0, 0] })),
  tiredSlump: clip(3, (t) => ({ spine: [0.3, 0, 0], chest: [0.18 + sin(t * 3) * 0.06, 0, 0], head: [0.3, 0, 0], armL: [-0.25, 0, 0.04], armR: [-0.25, 0, -0.04], thighL: [-0.18, 0, 0], thighR: [-0.18, 0, 0], shinL: [0.34, 0, 0], shinR: [0.34, 0, 0], y: -0.04 })),
  relief: clip(2.4, (t) => { const k = ease(t / 0.7), out = ease((t - 0.8) / 0.8); return { chest: [-0.2 * k + 0.38 * out, 0, 0], head: [-0.3 * k + 0.55 * out, 0, 0], armL: [0, 0, 0.3 * k - 0.2 * out], armR: [0, 0, -0.3 * k + 0.2 * out], y: 0.03 * k - 0.05 * out }; }),
  flinch: clip(0.9, (t) => { const k = env(t, 0.9, 0.08, 0.5); return { spine: [-0.3 * k, 0, 0], head: [-0.25 * k, 0, 0.1 * k], armL: [-1.1 * k, 0, 0.6 * k], armR: [-1.1 * k, 0, -0.6 * k], foreL: [-1.6 * k, 0, 0], foreR: [-1.6 * k, 0, 0], shinL: [0.4 * k, 0, 0], shinR: [0.4 * k, 0, 0], y: 0.09 * k }; }),
  // ── взаимодействия ──
  interact: clip(0.8, (t) => { const k = env(t, 0.8, 0.2, 0.35); return { armR: [-1.35 * k, 0, -0.05], foreR: [-0.45, 0, 0], spine: [0.16 * k, -0.12 * k, 0], head: [0.1 * k, 0, 0], armL: [0, 0, 0.12] }; }),
  pickUp: clip(1.1, (t) => { const k = env(t, 1.1, 0.4, 0.45); return { spine: [0.95 * k, 0, 0], chest: [0.35 * k, 0, 0], head: [-0.35 * k, 0, 0], armR: [-1.35 * k, 0, 0.05], armL: [-0.5 * k, 0, 0.2], thighL: [-0.65 * k, 0, 0], thighR: [-0.55 * k, 0, 0], shinL: [1.0 * k, 0, 0], shinR: [0.9 * k, 0, 0], y: -0.2 * k }; }),
  crouch: clip(2, (t) => { const k = env(t, 2, 0.35, 0.4); return { thighL: [-1.75 * k, 0, 0.15 * k], thighR: [-1.75 * k, 0, -0.15 * k], shinL: [2.2 * k, 0, 0], shinR: [2.2 * k, 0, 0], footL: [-0.45 * k, 0, 0], footR: [-0.45 * k, 0, 0], spine: [0.5 * k, 0, 0], head: [-0.25 * k, 0, 0], armL: [-0.7 * k, 0, 0.15], armR: [-0.7 * k, 0, -0.15], y: -0.5 * k }; }),
  lean: clip(1.8, (t) => { const k = env(t, 1.8, 0.4, 0.4); return { spine: [0.6 * k, 0, 0.1 * k], chest: [0.2 * k, 0, 0], head: [-0.4 * k, 0, 0], armL: [0.4 * k, 0, 0.3], armR: [0.4 * k, 0, -0.3], thighL: [0.1 * k, 0, 0], thighR: [0.1 * k, 0, 0] }; }),
  inspect: clip(2.6, (t) => ({ armR: [-0.85, 0, 0.1], foreR: [-1.55, -0.3, 0], handR: [0, sin(t * 3) * 0.9, 0], head: [0.34, -0.12 + sin(t * 2) * 0.12, sin(t * 1.5) * 0.14], spine: [0.1, 0, 0], armL: [0, 0, 0.15] })),
  use: clip(1.4, (t) => ({ spine: [0.25, 0, 0], armL: [-1.0 + sin(t * 11) * 0.25, 0, 0.1], armR: [-1.0 - sin(t * 11) * 0.25, 0, -0.1], foreL: [-0.8, 0, -0.2], foreR: [-0.8, 0, 0.2], head: [0.3, 0, 0] })),
  sit: clip(4, (t) => ({ ...sitLegs, spine: [-0.08 + sin(t * 1.8) * 0.015, 0, 0], armL: [-0.45, 0, 0.14], armR: [-0.45, 0, -0.14], foreL: [-0.75, 0, -0.1], foreR: [-0.75, 0, 0.1], head: [0.04, sin(t * 0.6) * 0.3, 0], y: -0.38 }), true),
  sleepSit: clip(4, (t) => ({ ...sitLegs, spine: [-0.3, 0, 0.1], chest: [sin(t * 1.5) * 0.06, 0, 0], head: [-0.35 + sin(t * 1.5) * 0.08, 0.1, 0.5], armL: [-0.2, 0, 0.5], armR: [-0.3, 0, -0.15], foreL: [-0.3, 0, 0], foreR: [-0.9, 0, 0], y: -0.4 }), true),
  // ── боль и падения ──
  toeHop: clip(2.6, (t) => { const k = env(t, 2.6, 0.12, 0.4), hop = abs(sin(t * 9)) * k; return { thighR: [-1.35 * k, 0, 0], shinR: [1.9 * k, 0, 0], spine: [0.55 * k, 0, 0], head: [-0.1, 0, 0.2 * sin(t * 9)], armL: [-0.95 * k, 0, 0.2], armR: [-0.95 * k, 0, 0.1], foreL: [-0.9 * k, 0, -0.45], foreR: [-0.9 * k, 0, 0.45], shinL: [0.25 * hop, 0, 0], y: hop * 0.14 }; }),
  fall: clip(1.6, (t) => { const k = ease(t / 0.45); return { pitch: -1.45 * k, y: 0.02 * k + sin(min(1, t / 0.45) * PI) * 0.25, z: -0.2 * k, armL: [-1.8 * k, 0, 1.1 * k], armR: [-1.8 * k, 0, -1.1 * k], thighL: [-0.7 * k * (1 - ease((t - 0.5) / 0.5)) - 0.1, 0, 0.2 * k], thighR: [-0.3 * k, 0, -0.2 * k], shinL: [0.6 * k, 0, 0], head: [0.3 * k, 0.3 * sin(t * 3), 0] }; }),
  lie: clip(3, (t) => ({ pitch: -1.45, y: 0.02, z: -0.2, armL: [-0.1, 0, 1.2], armR: [-0.1, 0, -1.2], thighL: [-0.1, 0, 0.2], thighR: [-0.3, 0, -0.2], shinR: [0.5, 0, 0], head: [0.2, sin(t * 1.3) * 0.5, 0] }), true),
  getUp: clip(1.8, (t) => { const k = 1 - ease(t / 1.4), mid = sin(min(1, t / 1.8) * PI); return { pitch: -1.45 * k, y: -0.12 * mid, z: -0.2 * k, spine: [0.8 * mid, 0, 0], thighL: [-1.4 * mid, 0, 0], shinL: [1.6 * mid, 0, 0], armR: [-0.9 * mid, 0, -0.6 * mid], armL: [0.6 * mid, 0, 0.5 * mid], head: [-0.2 * mid, 0, 0] }; }),
  // ── общение и праздник ──
  wave: clip(2.2, (t) => ({ ...idlePose(t), armR: [-0.2, 0, -2.45], foreR: [0, 0, -0.35 + sin(t * 11) * 0.5], head: [-0.05, 0, -0.12] })),
  talk: clip(3, (t) => ({ ...idlePose(t), armL: [-0.55 + sin(t * 3.1) * 0.25, 0, 0.3], foreL: [-1.2 + sin(t * 5) * 0.4, 0.4, 0], armR: [-0.35 + sin(t * 2.3 + 2) * 0.3, 0, -0.25], foreR: [-1 + cos(t * 4) * 0.45, -0.4, 0], head: [sin(t * 4) * 0.07, sin(t * 1.7) * 0.25, 0] })),
  laugh: clip(2, (t) => ({ spine: [-0.2 + abs(sin(t * 10)) * 0.16, 0, 0], head: [-0.35, 0, sin(t * 5) * 0.08], armL: [-0.6, 0, -0.1], armR: [-0.6, 0, 0.1], foreL: [-1.6, 0, -0.5], foreR: [-1.6, 0, 0.5], y: abs(sin(t * 10)) * 0.015 })),
  clap: clip(2.4, (t) => { const c = abs(sin(t * 11)); return { armL: [-1.1, 0, 0.05 + c * 0.22], armR: [-1.1, 0, -0.05 - c * 0.22], foreL: [-0.7, 0, -0.55 + c * 0.3], foreR: [-0.7, 0, 0.55 - c * 0.3], head: [0, sin(t * 2) * 0.1, 0] }; }),
  dance: clip(4, (t) => { const b = t * 6.6; return { hips: [0, sin(b / 2) * 0.35, sin(b) * 0.16], spine: [0.05, -sin(b / 2) * 0.2, -sin(b) * 0.14], armL: [-0.6 + sin(b) * 0.9, 0, 1.1 + cos(b) * 0.4], armR: [-0.6 - sin(b) * 0.9, 0, -1.1 + cos(b) * 0.4], foreL: [-1.2, 0, 0], foreR: [-1.2, 0, 0], thighL: [-max(0, sin(b)) * 0.5, 0, 0], shinL: [max(0, sin(b)) * 0.9, 0, 0], thighR: [-max(0, -sin(b)) * 0.5, 0, 0], shinR: [max(0, -sin(b)) * 0.9, 0, 0], head: [abs(sin(b)) * 0.12, 0, sin(b / 2) * 0.2], y: abs(sin(b)) * 0.05 }; }, true),
  takeShoes: clip(2.2, (t) => { const k = env(t, 2.2, 0.4, 0.4); return { spine: [1.0 * k, 0, 0], chest: [0.3 * k, 0, 0], head: [-0.4 * k, 0, 0], thighR: [-0.9 * k, 0, 0], shinR: [1.4 * k, 0, 0], armR: [-1.2 * k + sin(t * 9) * 0.12 * k, 0, 0.2], armL: [-1.1 * k, 0, -0.1], y: -0.08 * k }; }),
  knock: clip(2, (t) => ({ armR: [-1.4, 0, -0.1], foreR: [-1.5 + max(0, sin(t * 13)) * 0.8, 0, 0], spine: [0.12, 0, 0], head: [0.05, 0.1, 0], armL: [0.1, 0, 0.7], foreL: [-1.9, 0, -0.9] })),
  scold: clip(3, (t) => ({ armR: [-2.5 + max(0, sin(t * 7)) * 1.4, 0, -0.2], foreR: [-0.3, 0, 0], armL: [0.15, 0, 0.75], foreL: [-1.85, 0, -0.95], spine: [0.18 + sin(t * 7) * 0.06, 0, 0], head: [-0.05, sin(t * 9) * 0.18, 0], y: abs(sin(t * 7)) * 0.03 })),
  stepForward: clip(1.4, (t) => { const k = env(t, 1.4, 0.5, 0.5); return { thighL: [-0.6 * k, 0, 0], shinL: [0.3 * k, 0, 0], thighR: [0.25 * k, 0, 0], armL: [0.2 * k, 0, 0.1], armR: [-0.2 * k, 0, -0.1], chest: [-0.06, 0, 0], y: -0.02 * k }; }),
  clearThroat: clip(2.4, (t) => ({ armR: [-0.9, 0, 0.25], foreR: [-2.0, 0, 0.3], head: [0.12 + max(0, sin(t * 9)) * 0.12, 0, 0], chest: [-0.05, 0, 0], armL: [0, 0, 0.1] })),
  // ── мемные позы ──
  dab: clip(2, (t) => { const k = ease(t / 0.18); return { armL: [-1.5 * k, 0, 1.25 * k], foreL: [-0.1, 0, 0], armR: [-1.7 * k, 0, 0.65 * k], foreR: [-2.0 * k, 0, 0.45 * k], head: [0.5 * k, 0.6 * k, 0], spine: [0.15 * k, 0.2 * k, 0] }; }),
  tpose: clip(2.5, () => ({ armL: [0, 0, PI / 2], armR: [0, 0, -PI / 2] })),
  flex: clip(3, (t) => { const s = sin(t * 4) * 0.08; return { armL: [0, 0, 1.55 + s], armR: [0, 0, -1.55 - s], foreL: [0, 0, 1.75], foreR: [0, 0, -1.75], chest: [-0.16, 0, 0], head: [-0.12, sin(t * 2) * 0.25, 0] }; }, true),
  sigma: clip(3, (t) => ({ armL: [-0.55, 0, -0.2], armR: [-0.55, 0, 0.2], foreL: [-1.5, 0, -0.95], foreR: [-1.62, 0, 0.95], head: [-0.16, sin(t * 0.9) * 0.45, 0.06], chest: [-0.1, 0, 0] })),
  griddy: clip(4, (t) => { const b = t * 8; return { thighL: [-max(0, sin(b)) * 1.0, 0, 0], shinL: [max(0, sin(b)) * 0.5, 0, 0], thighR: [-max(0, -sin(b)) * 1.0, 0, 0], shinR: [max(0, -sin(b)) * 0.5, 0, 0], armL: [-0.9 + sin(b) * 1.0, 0, 0.35], armR: [-0.9 - sin(b) * 1.0, 0, -0.35], foreL: [-1.6, 0, 0], foreR: [-1.6, 0, 0], head: [0, sin(b / 2) * 0.3, 0], spine: [0.12, sin(b / 2) * 0.2, 0], y: abs(sin(b)) * 0.07 }; }, true),
  heart: clip(2.5, () => ({ armL: [-0.3, 0, 2.55], armR: [-0.3, 0, -2.55], foreL: [0, 0, 1.15], foreR: [0, 0, -1.15], head: [0, 0, 0.18] })),
  thinker: clip(3, () => ({ armR: [-0.75, 0, 0.35], foreR: [-2.3, 0, 0.3], armL: [-0.5, 0, -0.25], foreL: [-1.4, 0, -1.1], head: [0.25, 0, 0.12], spine: [0.1, 0, 0] })),
  surrender: clip(2, (t) => ({ armL: [0, 0, 2.6], armR: [0, 0, -2.6], foreL: [0, 0, 0.3 + sin(t * 20) * 0.08], foreR: [0, 0, -0.3 - sin(t * 20) * 0.08], head: [-0.1, 0, 0] })),
} satisfies Record<string, Clip>;

export type ClipName = keyof typeof CLIPS;
/** Жесты, которые случаются сами, когда персонаж просто стоит. */
export const FIDGETS: ClipName[] = ['shift', 'lookAround', 'scratchHead', 'rubFace', 'stretch', 'shoulders', 'shift', 'lookAround'];

export class Animator {
  private phase = 0;
  private time = 0;
  private gait = 0;
  private moveWeight = 0;
  private action: { name: ClipName; t: number; hold: number } | null = null;
  private previous: Pose = {};
  private fade = 1;
  private actionWeight = 0;
  private lastActionPose: Pose = {};
  /** Накладываемые состояния. */
  tired = 0;
  limp = false;
  lookYaw = 0;
  turn = 0;

  get current() { return this.action?.name ?? null; }

  play(name: ClipName, hold = 0) {
    if (this.action?.name === name && CLIPS[name].loop) { this.action.hold = hold; return; }
    this.previous = this.lastActionPose;
    this.fade = this.actionWeight > 0.05 ? 0 : 1;
    this.action = { name, t: 0, hold };
  }

  stop() { this.action = null; }

  /** speed — м/с. Возвращает позу на этот кадр. */
  update(dt: number, speed: number): Pose {
    this.time += dt;
    const target = speed < 0.15 ? 0 : speed < 2.2 ? 1 : speed < 3.6 ? 2 : 3;
    // Сглаживание убирает мгновенные переключения «стою → бегу».
    this.gait += (target - this.gait) * min(1, dt * 7);
    const accel = target - this.gait;
    this.moveWeight += ((target ? 1 : 0) - this.moveWeight) * min(1, dt * 9);
    this.phase += dt * (speed > 0.15 ? 2.6 + min(speed, 8) * 1.9 : 0);
    let pose = mix(idlePose(this.time), gaitPose(this.phase, max(1, this.gait)), this.moveWeight);
    // Старт и остановка: корпус чуть наклоняется вперёд или откидывается.
    if (pose.spine) pose.spine = [pose.spine[0] + accel * 0.09, pose.spine[1], pose.spine[2] - this.turn * 0.05];
    if (this.limp && this.moveWeight > 0.1) {
      const k = max(0, sin(this.phase)) * this.moveWeight;
      pose.roll = k * 0.13;
      pose.y = (pose.y ?? 0) - k * 0.09;
      pose.shinR = [0.12, 0, 0];
      pose.thighR = [(pose.thighR?.[0] ?? 0) * 0.3, 0, 0];
    }
    if (this.tired > 0.01) pose = mix(pose, { ...pose, spine: [(pose.spine?.[0] ?? 0) + 0.28, 0, 0], head: [(pose.head?.[0] ?? 0) + 0.25, 0, 0], armL: [-0.2, 0, 0.03], armR: [-0.2, 0, -0.03] }, this.tired);
    if (this.lookYaw) {
      const y = max(-1.1, min(1.1, this.lookYaw));
      pose.neck = [0, y * 0.45, 0];
      pose.head = [pose.head?.[0] ?? 0, y * 0.5, pose.head?.[2] ?? 0];
    }

    const a = this.action;
    if (a) {
      a.t += dt;
      const c = CLIPS[a.name] as Clip;
      const length = c.loop ? a.hold || Infinity : max(c.len, a.hold);
      this.actionWeight = min(1, this.actionWeight + dt * 6);
      this.fade = min(1, this.fade + dt * 5);
      const now = c.pose(c.loop ? a.t : min(a.t, c.len), 0);
      this.lastActionPose = this.fade < 1 ? mix(this.previous, now, this.fade) : now;
      if (a.t >= length) this.action = null;
    } else this.actionWeight = max(0, this.actionWeight - dt * 4);
    return this.actionWeight > 0 ? mix(pose, this.lastActionPose, ease(this.actionWeight)) : pose;
  }
}
