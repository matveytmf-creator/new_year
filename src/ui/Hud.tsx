import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as RPointer } from 'react';
import { TASK_BY_ID } from '../../shared/tasks.js';
import type { Game, UiState } from '../game/Game';
import { listen, speechSupported, type Command } from '../audio/speech';
import type { Prefs } from '../engine/prefs';
import { CutsceneLayer, MemeCard, SyncMeme } from './Cinema';
import { ComputerView, PhoneView, PhotoBooth } from './Devices';
import { Face } from './Face';
import { Tutorial } from './Help';
import { Icon } from './icons';
import { createMini, H, W } from './minigames';
import { touch } from './platform';

export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function Minigame({ game, task }: { game: Game; task: string }) {
  const def = TASK_BY_ID[task] as any;
  const ref = useRef<HTMLCanvasElement>(null);
  const [mini] = useState(() => createMini(def.mechanic, {
    sound: (n) => game.audio.play(n), difficulty: game.config.values.taskDifficulty * (game.config.tasks[task]?.difficulty ?? 1), emit: (e) => game.bus.emit(e), art: def.art,
  }));

  useEffect(() => {
    let raf = 0, finished = false, shown = 0, last = performance.now();
    const c = ref.current!.getContext('2d')!;
    const draw = (now: number) => {
      // Во время мема и паузы мини-игра тоже стоит.
      if (!game.clock.paused) shown += Math.min(0.1, (now - last) / 1000);
      last = now;
      mini.draw(c, shown);
      if (mini.result && !finished) { finished = true; setTimeout(() => game.minigameDone(task, mini.result!), 250); }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [game, mini, task]);

  const at = (e: RPointer<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H] as const;
  };
  const act = (fn: (() => void) | undefined) => !game.clock.paused && fn?.();
  return (
    <div className="modal">
      <div className="sheet mini">
        <header><h2><Icon id={task} /> {def.title}</h2><button className="btn small" data-testid="close-mini" onClick={() => game.closeOverlay()}>Закрыть ✕</button></header>
        <p>{mini.help}</p>
        <canvas ref={ref} width={W} height={H} data-testid="minigame"
          onPointerDown={(e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* синтетическое событие */ } act(() => mini.down?.(...at(e))); }}
          onPointerMove={(e) => act(() => mini.move?.(...at(e), e.buttons > 0))}
          onPointerUp={(e) => act(() => mini.up?.(...at(e)))}
          onPointerCancel={(e) => act(() => mini.up?.(...at(e)))} />
      </div>
    </div>
  );
}

const COMMANDS: [Command, string][] = [['on', 'Включи музыку'], ['off', 'Выключи музыку'], ['next', 'Следующая песня'], ['quieter', 'Сделай потише'], ['louder', 'Сделай погромче'], ['max', 'Громкость на максимум']];
const QUESTIONS = ['Который час?', 'Что мне делать?', 'Где кот?', 'Где мышь?', 'Я красивый?', 'Расскажи шутку', 'Спой песню', 'Какая погода?'];

function Alisa({ game }: { game: Game }) {
  const [text, setText] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('');
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const mic = () => {
    stop.current?.();
    setStatus('Слушаю… спросите или скажите «включи музыку»');
    stop.current = listen((said) => { setStatus(`Услышано: ${said}`); game.ask(said); }, setStatus);
  };
  return (
    <div className="modal">
      <div className="sheet alisa">
        <header><h2>Алиса слушает</h2><button className="btn small" onClick={() => game.closeOverlay()}>Закрыть ✕</button></header>
        {game.alice.pending && (
          <div className="grid2 answer"><button className="btn primary" onClick={() => game.ask('да')}>Да</button><button className="btn" onClick={() => game.ask('нет')}>Нет</button></div>
        )}
        <div className="grid2">{COMMANDS.map(([cmd, label]) => <button key={cmd} className="btn" data-testid={`cmd-${cmd}`} onClick={() => game.command(cmd)}>«{label}»</button>)}</div>
        <div className="chips">{QUESTIONS.map((q) => <button key={q} className="btn small" data-testid="question" onClick={() => game.ask(q)}>{q}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); game.ask(text); setText(''); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Спросите что-нибудь…" aria-label="Вопрос Алисе" />
          <button className="btn small">Сказать</button>
        </form>
        {speechSupported() ? (
          consent ? <button className="btn" onClick={mic}>🎤 Говорить</button>
            : <label className="consent"><input type="checkbox" onChange={(e) => setConsent(e.target.checked)} /> Разрешаю микрофон. Браузер может отправлять звук своему сервису распознавания; игра его не записывает.</label>
        ) : <p className="muted">Голос в этом браузере не поддерживается — кнопки и текст работают.</p>}
        <p className="muted">{status}</p>
      </div>
    </div>
  );
}

function TouchControls({ game, ui }: { game: Game; ui: UiState }) {
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const id = useRef<number | null>(null);
  const move = (e: RPointer<HTMLDivElement>) => {
    if (e.pointerId !== id.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    let x = (e.clientX - r.left - r.width / 2) / (r.width / 2.4), y = (e.clientY - r.top - r.height / 2) / (r.height / 2.4);
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    setKnob({ x, y });
    game.input.joy = { x, y: -y };
  };
  const release = () => { id.current = null; setKnob({ x: 0, y: 0 }); game.input.joy = { x: 0, y: 0 }; };
  useEffect(() => release, []);
  const sprint = (on: boolean) => () => (game.input.touchSprint = on);
  const limping = ui.effects.includes('toe');
  return (
    <>
      <div className="joystick" data-testid="joystick"
        onPointerDown={(e) => { id.current = e.pointerId; try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* синтетическое событие */ } move(e); }}
        onPointerMove={move} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
        <span style={{ transform: `translate(${knob.x * 40}px, ${knob.y * 40}px)` }} />
      </div>
      <div className="touch-buttons">
        <button className={`round sprint ${limping ? 'locked' : ''}`} onPointerDown={sprint(true)} onPointerUp={sprint(false)} onPointerLeave={sprint(false)} onPointerCancel={sprint(false)}>{limping ? 'Ай!' : 'Спринт'}</button>
        <button className={`round ${ui.gait === 'run' ? 'on' : ''}`} onClick={() => game.toggleRun()}>{ui.gait === 'walk' ? 'Шагом' : 'Бегом'}</button>
        {ui.night && <button className="round" onClick={() => game.toggleFlashlight()}>🔦</button>}
      </div>
    </>
  );
}

const EFFECT_NAMES: Record<string, string> = { rocket: '🚀 РАКЕТНАЯ ТЯГА', toe: '🦶 Хромаем', stun: '💫 Ой', sleep: '💤 Спим', distracted: '❓ Задумался', deaf: '🔇 ОГЛОХ', winded: '😮‍💨 Отходим' };

export function Hud({ game, setPrefs }: { game: Game; setPrefs: (p: Partial<Prefs>) => void }) {
  const ui = useSyncExternalStore(game.subscribe, game.snapshot);
  const mobile = touch();
  const [open, setOpen] = useState(!mobile);
  if (!ui.running) return null;
  if (ui.cutscene) return <CutsceneLayer game={game} ui={ui} />;
  if (ui.overlay?.type === 'photo') return <PhotoBooth game={game} />;
  const urgent = ui.timeLeft <= 60;
  const mains = ui.tasks.filter((t) => t.kind === 'main');
  const others = ui.tasks.filter((t) => t.kind !== 'main' && !t.done);
  return (
    <div className="hud">
      {ui.effects.includes('rocket') && <div className="speedlines" />}
      {ui.effects.includes('toe') && <div className="ouch" />}
      {ui.effects.includes('sleep') && <div className="blackout">Zzz…</div>}
      <div className={`timer ${urgent ? 'urgent' : ''}`} data-testid="timer"><small>{ui.clockText}</small>{fmt(ui.timeLeft)}</div>
      <div className="corner">
        <button className="btn small" data-testid="phone-button" onClick={() => game.openPhone()} aria-label="Телефон">📱{ui.unread > 0 && <em>{ui.unread}</em>}</button>
        <button className="btn small" data-testid="photo-button" onClick={() => game.openPhoto()} aria-label="Фото">📸</button>
        <button className="btn small pause" onClick={() => game.pause(true)} aria-label="Пауза">❚❚</button>
      </div>

      <aside className={`note ${open ? '' : 'closed'}`}>
        <button className="note-title" onClick={() => setOpen(!open)}>Дела {mains.filter((t) => t.done).length}/{mains.length} {open ? '▾' : '▸'}</button>
        {open && (
          <ul>
            {[...mains, ...others].map((t) => (
              <li key={t.id} className={`${t.done ? 'done' : ''} ${t.kind}`} title={t.hint}>
                <Icon id={t.id} /> {t.title}{t.count > 1 && !t.done ? ` ${t.progress}/${t.count}` : ''}
              </li>
            ))}
          </ul>
        )}
      </aside>

      {ui.canFinish && <button className="btn big finish" data-testid="finish" onClick={() => game.celebrate()}>🥂 Встретить Новый год {!mobile && <kbd>Enter</kbd>}</button>}

      <div className={`crosshair ${ui.target?.acts.length ? 'hot' : ''}`} />
      {ui.target && ui.target.acts.length > 0 && (
        <div className="target" data-testid="target">
          <b>{ui.target.name}</b>
          {ui.target.acts.map((a, i) => (
            <button key={a.id} className="btn act" onClick={() => game.interact(i)}>{!mobile && <kbd>{'EQF'[i]}</kbd>} {a.label}</button>
          ))}
        </div>
      )}

      <div className="status">
        <div className="meter" title="Выносливость"><label>силы</label><i style={{ width: `${ui.stamina * 100}%` }} /></div>
        <div className={`meter noise ${ui.noise > 0.45 ? 'hot' : ''}`} title="Шум"><label>шум</label><i style={{ width: `${ui.noise * 100}%` }} /></div>
        <small>{ui.room} · {{ walk: 'шагом', run: 'бегом', sprint: 'СПРИНТ' }[ui.gait]}{!mobile && ' · R бег · T Алиса · P телефон · C фото · Esc пауза'}{ui.night && !mobile && ' · L фонарик'}</small>
        {ui.carrying && <small className="carry">{ui.carrying}</small>}
      </div>

      {ui.neighbor !== null && <div className="warning">СОСЕДКА У ДВЕРИ ЧЕРЕЗ {Math.ceil(ui.neighbor)} — ЗАМРИТЕ!</div>}
      {ui.strokes && (
        <div className="strokes">
          <b>🐈 Погладить: {ui.strokes.n}/{ui.strokes.need}</b>
          <span>{ui.strokes.n ? `${Math.ceil(ui.strokes.left)} с` : 'подойдите к коту'}</span>
          <i style={{ width: `${(ui.strokes.n / ui.strokes.need) * 100}%` }} />
        </div>
      )}
      <div className="effects">{ui.effects.map((e) => EFFECT_NAMES[e] && <span key={e}>{EFFECT_NAMES[e]}</span>)}</div>
      <div className="toasts">
        {ui.toasts.map((t) => <div key={t.id}>{t.text}</div>)}
        {ui.subtitle && <div className="subtitle" data-testid="subtitle">{ui.subtitle}</div>}
      </div>
      {ui.cam && (
        <div className="pip" data-testid="pip" style={{ left: ui.cam.x, top: ui.cam.y, width: ui.cam.w, height: ui.cam.h }}><span>● Матвей</span></div>
      )}
      {ui.face && <div className="reaction" key={ui.face.id}><Face expr={ui.face.expr} size={mobile ? 80 : 130} /></div>}
      {ui.syncMeme && <SyncMeme meme={ui.syncMeme} />}
      <Tutorial game={game} ui={ui} setPrefs={setPrefs} />
      {mobile && !ui.overlay && !ui.paused && <TouchControls game={game} ui={ui} />}

      {ui.overlay?.type === 'minigame' && <Minigame key={ui.overlay.key} game={game} task={ui.overlay.task} />}
      {ui.overlay?.type === 'alisa' && <Alisa game={game} />}
      {ui.overlay?.type === 'phone' && <PhoneView game={game} />}
      {ui.overlay?.type === 'computer' && <ComputerView game={game} />}
      {ui.meme && <MemeCard meme={ui.meme} />}
    </div>
  );
}
