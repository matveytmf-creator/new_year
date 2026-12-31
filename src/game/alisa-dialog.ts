// Локальные ответы Алисы: намерение по тексту + настоящее состояние игры.
// Ничего не выдумывает: если спросить, где кот, ответ берётся из его координат.
import { intentOf } from '../../shared/alisa.js';
import { roomAt } from '../world/catalog';
import type { Command } from '../audio/speech';

export interface AliceWorld {
  cat: { pos: { x: number; z: number }; state: string };
  mouse: { pos: { x: number; z: number }; state: string };
  player: { x: number; z: number };
  openMains: string[];
  noise: number;
  chaos: number;
  guests: number;
  timeLeft: number;
  round: number;
  track: string | null;
}
export interface AliceReply { say: string[]; command?: Command; scene?: 'catWaltz' | 'alisaSong' }

const COMMANDS = new Set(['on', 'off', 'next', 'quieter', 'louder', 'max']);
const SIMPLE: Record<string, string> = {
  hello: 'a_hi', how: 'a_how', doing: 'a_doing', tired: 'a_tired', boss: 'a_boss', who: 'a_who', love: 'a_love', rude: 'a_rude', thanks: 'a_thanks', bye: 'a_bye',
  weather: 'a_weather', catfood: 'a_cat_fed', help: 'a_tip', recipe: 'a_recipe', joke: 'a_joke', sing: 'a_sing', present: 'a_present', sleep: 'a_sleepq',
  secret: 'a_secret', robot: 'a_robot',
};
const QUESTIONS = ['q_tea', 'q_cat', 'q_ready'];

export class AliceDialog {
  private counts = new Map<string, number>();
  /** Вопрос, на который Алиса ждёт «да» или «нет». */
  pending: string | null = null;

  constructor(private random: () => number = Math.random) {}

  reset() {
    this.counts.clear();
    this.pending = null;
  }

  /** Алиса сама задаёт вопрос. */
  ask(): string[] {
    this.pending = QUESTIONS[Math.floor(this.random() * QUESTIONS.length)];
    return [this.pending];
  }

  answer(text: string, world: AliceWorld): AliceReply {
    const intent = intentOf(text) as string;
    if (this.pending && (intent === 'yes' || intent === 'no')) {
      const id = `${this.pending}_${intent}`;
      this.pending = null;
      return { say: [id] };
    }
    this.pending = null;
    if (intent === 'waltz') return { say: [], scene: 'catWaltz' };
    if (intent === 'badsong') return { say: [], scene: 'alisaSong' };
    if (COMMANDS.has(intent)) return { say: [], command: intent as Command };

    const seen = (this.counts.get(intent) ?? 0) + 1;
    this.counts.set(intent, seen);
    // Один и тот же вопрос в третий раз — Алиса это замечает.
    if (seen >= 3 && intent !== 'unknown' && this.random() < 0.6) {
      this.counts.set(intent, 0);
      return { say: ['a_again'] };
    }
    if (this.random() < 0.03) return { say: ['a_secret'] };
    return { say: this.reply(intent, world) };
  }

  private reply(intent: string, w: AliceWorld): string[] {
    if (SIMPLE[intent]) return [SIMPLE[intent]];
    switch (intent) {
      case 'cat': {
        const extra = w.cat.state === 'meow' ? ['c_meow'] : w.cat.state === 'sleep' ? ['c_sleep'] : w.cat.state === 'table' ? ['c_table'] : w.cat.state === 'box' ? ['c_box'] : [];
        return ['a_cat', `r_${roomAt(w.cat.pos.x, w.cat.pos.z)}`, ...extra];
      }
      case 'mouse': return w.mouse.state === 'hidden' ? ['a_mouse_hidden'] : ['a_mouse', `r_${roomAt(w.mouse.pos.x, w.mouse.pos.z)}`];
      case 'where': return ['a_you', `r_${roomAt(w.player.x, w.player.z)}`];
      case 'tasks': {
        const n = w.openMains.length;
        if (!n) return ['a_done_all'];
        const example = `t_${w.openMains[Math.floor(this.random() * n)]}`;
        return ['a_tasks', `n_${Math.min(12, n)}`, example];
      }
      case 'timeleft': {
        const k = w.timeLeft / w.round;
        return [w.timeLeft <= 60 ? 'a_left_min' : k < 0.25 ? 'a_left_few' : k < 0.55 ? 'a_left_half' : 'a_left_many'];
      }
      case 'time': return ['a_timeq'];
      case 'flat': return [w.noise > 0.4 ? 'a_noisy' : w.chaos > 35 ? 'a_chaos' : 'a_quietflat'];
      case 'guests': return [w.guests ? 'a_guests_yes' : 'a_guests_no'];
      case 'nowplaying': {
        if (!w.track) return ['a_song_off'];
        const name = ({ track_01: 's_zlaya', track_02: 's_chimes', track_03: 's_waltz', party: 's_party' } as Record<string, string>)[w.track] ?? 'a_song_other';
        return ['a_song_on', name];
      }
      default: return ['a_nonsense'];
    }
  }
}
