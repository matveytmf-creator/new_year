// Все голоса идут через один менеджер: одновременно звучит только одна фраза,
// важные перебивают болтовню, у реплик Матвея есть паузы и нет повторов подряд.
import { LINES, SPEAKER_NAMES, speakerOf } from '../../shared/voices.js';
import { ASSETS, type AudioEngine, type Channel } from './audio';

export type Speaker = 'matvey' | 'guest' | 'neighbor' | 'alisa';
export interface SayOptions { priority?: number; force?: boolean }
export interface Utterance { speaker: Speaker; text: string; ids: string[]; priority: number; until: number }

interface Line { texts: string[]; priority?: number; cooldown?: number; chance?: number }
const CHANNEL: Record<Speaker, Channel> = { matvey: 'matvey', guest: 'matvey', neighbor: 'alisa', alisa: 'alisa' };
/** Минимальный промежуток между необязательными репликами Матвея. */
const MATVEY_GAP = 5;

export class VoiceManager {
  current: Utterance | null = null;
  matveyEnabled = true;
  /** Множитель частоты болтовни из настроек. */
  chatter = 1;
  onStart: (u: Utterance) => void = () => {};
  onEnd: (u: Utterance) => void = () => {};
  private last = new Map<string, number>();
  private variant = new Map<string, number>();
  private lastMatvey = -99;
  private sources: AudioBufferSourceNode[] = [];
  private token = 0;

  constructor(private audio: AudioEngine, private now: () => number = () => performance.now() / 1000, private random: () => number = Math.random) {}

  reset() {
    this.stop();
    this.last.clear();
    this.lastMatvey = -99;
  }

  /** Выбирает вариант, не повторяя предыдущий. */
  private choose(id: string, count: number) {
    let i = Math.floor(this.random() * count);
    if (count > 1 && i === this.variant.get(id)) i = (i + 1) % count;
    this.variant.set(id, i);
    return i;
  }

  /**
   * Произнести реплику или цепочку реплик («Кот сейчас» + «на кухне»).
   * Возвращает текст, если реплика принята, иначе ''.
   */
  say(input: string | string[], opts: SayOptions = {}): string {
    const ids = ([] as string[]).concat(input).filter((id) => (LINES as Record<string, Line>)[id]);
    if (!ids.length) return '';
    const head = ids[0], line = (LINES as Record<string, Line>)[head];
    const speaker = speakerOf(head) as Speaker;
    const priority = opts.priority ?? line.priority ?? 2;
    const t = this.now();
    if (speaker === 'matvey' && !opts.force) {
      if (!this.matveyEnabled) return '';
      if (t - (this.last.get(head) ?? -999) < (line.cooldown ?? 0) / this.chatter) return '';
      if (priority < 3 && t - this.lastMatvey < MATVEY_GAP / this.chatter) return '';
      if (this.random() > (line.chance ?? 1) * Math.min(1, this.chatter)) return '';
    } else if (speaker === 'matvey' && !this.matveyEnabled) return '';
    const busy = this.current && this.current.until > t;
    // Перебить можно только более важной фразой (или явно — ответом на команду).
    if (busy && !opts.force && priority <= this.current!.priority) return '';

    this.stop();
    this.last.set(head, t);
    if (speaker === 'matvey') this.lastMatvey = t;
    const picks = ids.map((id) => ({ id, i: this.choose(id, (LINES as Record<string, Line>)[id].texts.length) }));
    const text = picks.map((p) => (LINES as Record<string, Line>)[p.id].texts[p.i]).join(' ');
    const utterance: Utterance = { speaker, text, ids, priority, until: t + 1 + text.length * 0.075 };
    this.current = utterance;
    this.audio.setDucked(true);
    this.onStart(utterance);
    void this.playChain(picks.map((p) => `${ASSETS}voices/${p.id}_${p.i}.mp3`), CHANNEL[speaker], utterance, ++this.token);
    return text;
  }

  private async playChain(urls: string[], channel: Channel, utterance: Utterance, token: number) {
    const sources = await Promise.all(urls.map((u) => this.audio.voice(u, channel)));
    const ctx = this.audio.ctx;
    if (token !== this.token || !ctx) return;
    let at = ctx.currentTime;
    for (const src of sources) {
      if (!src) continue;
      src.start(at);
      at += src.buffer!.duration - 0.04;
      this.sources.push(src);
    }
    if (this.sources.length) utterance.until = this.now() + (at - ctx.currentTime);
  }

  /** Вызывать каждый кадр: закрывает закончившуюся реплику. */
  update() {
    if (this.current && this.current.until <= this.now()) {
      const done = this.current;
      this.current = null;
      this.sources = [];
      this.audio.setDucked(false);
      this.onEnd(done);
    }
  }

  stop() {
    this.token++;
    for (const s of this.sources) try { s.stop(); } catch { /* ещё не запущен */ }
    this.sources = [];
    if (this.current) {
      const done = this.current;
      this.current = null;
      this.audio.setDucked(false);
      this.onEnd(done);
    }
  }

  get subtitle() { return this.current ? `${SPEAKER_NAMES[this.current.speaker]}: ${this.current.text}` : ''; }
}
