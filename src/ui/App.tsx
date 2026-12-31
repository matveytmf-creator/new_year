import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { modeById } from '../../shared/modes.js';
import { sanitizeConfig } from '../../shared/settings.js';
import { loadPrefs, savePrefs, type Prefs } from '../engine/prefs';
import { Game } from '../game/Game';
import { SCENES } from '../game/scenes';
import { finishRun, profiles, startRun, watchConfig } from '../net/api';
import { Hud } from './Hud';
import { About, Board, HowTo, Menu, Music, Profiles, Results, Settings, Setup, type Nav, type Screen } from './Screens';
import { Pause } from './Pause';
import { enterFullscreen, touch } from './platform';

const preview = new URLSearchParams(location.search).has('preview');

export function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<Game | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let instance: Game;
    let stop = () => {};
    let cancelled = false;
    const onPreview = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data?.type === 'm31-preview') instance?.setConfig(sanitizeConfig(e.data.config).config as never);
    };
    try {
      instance = new Game(canvas.current!, loadPrefs());
    } catch (e) {
      console.error(e);
      setError('Не удалось запустить 3D. Нужен браузер с поддержкой WebGL.');
      return;
    }
    void instance.audio.loadRegistry().then(() => {
      if (cancelled) return;
      // В режиме предпросмотра настройки приходят из админки, а не с сервера.
      if (preview) window.addEventListener('message', onPreview);
      else stop = watchConfig((c) => instance.setConfig(sanitizeConfig(c).config as never));
      setGame(instance);
      if (import.meta.env.DEV || import.meta.env.MODE === 'test') (window as any).__game = instance;
    });
    return () => { cancelled = true; stop(); window.removeEventListener('message', onPreview); instance.dispose(); };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="world" />
      {error && <div className="loading">{error}</div>}
      {!game && !error && <div className="loading">Матвей ищет носки…</div>}
      {game && <Shell game={game} />}
    </>
  );
}

function Shell({ game }: { game: Game }) {
  const [prefs, update] = useState<Prefs>(game.prefs);
  const [screen, setScreen] = useState<Screen>(game.prefs.setupDone || preview ? 'menu' : 'setup');
  const [saved, setSaved] = useState('');
  const ui = useSyncExternalStore(game.subscribe, game.snapshot);

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--ui', String(prefs.uiScale));
    root.setProperty('--safe-x', `${prefs.safeX}px`);
    root.setProperty('--safe-y', `${prefs.safeY}px`);
  }, [prefs]);

  const setPrefs = (patch: Partial<Prefs>) => {
    const next = { ...game.prefs, ...patch };
    savePrefs(next);
    game.applyPrefs(next);
    update(next);
  };

  const start = (mode?: string) => {
    const profile = profiles.current();
    if (!profile) return setScreen('profiles');
    setSaved('Сохраняем результат…');
    game.start(mode ?? game.mode);
    setScreen('game');
    if (modeById(game.mode).ranked) void startRun(profile);
    if (touch()) void enterFullscreen();
  };
  const go = (next: Screen, mode?: string) => (next === 'game' ? start(mode) : setScreen(next));

  // Браузеры не дают играть звук без касания: каждое касание будит то, что ждёт.
  useEffect(() => {
    const wake = () => game.audio.gesture();
    const events = ['pointerup', 'touchend', 'click', 'keydown'];
    events.forEach((type) => window.addEventListener(type, wake, true));
    return () => events.forEach((type) => window.removeEventListener(type, wake, true));
  }, [game]);

  // Музыка меню — при входе в игру и после раунда; выключенную в разделе «Музыка» не включаем заново.
  const menuMusicDue = useRef(true);
  useEffect(() => {
    if (screen === 'game') menuMusicDue.current = true;
    if (screen !== 'menu' || preview || !menuMusicDue.current) return;
    menuMusicDue.current = false;
    game.applyVolumes();
    void game.audio.playMenu(game.config.values.defaultTrack as string).then(() => game.applyVolumes());
  }, [screen, game]);

  // Результат отправляется один раз, когда раунд закончился.
  useEffect(() => {
    const result = ui.result;
    const profile = profiles.current();
    if (!result || !profile) return;
    if (!modeById(result.mode).ranked) return setSaved('Тренировка: результат в таблицу не идёт.');
    const local = { name: profile.nickname, score: result.score, done: result.done, time: result.gameTime, date: new Date().toISOString(), outcome: result.outcome };
    const log = { outcome: result.outcome, gameTime: result.gameTime, tasks: result.tasks, bonus: result.bonus };
    void finishRun(profile, log, local).then((r) =>
      setSaved(r.verified ? `Сервер проверил результат: ${r.score} очков, место ${r.rank}.` : `Не в общей таблице: ${r.reason}.`));
  }, [ui.result]);

  // Репетиция из админки: запускает раунд в окне предпросмотра и проигрывает выбранное.
  useEffect(() => {
    if (!preview) return;
    const rehearse = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.data?.type !== 'm31-rehearse') return;
      const { action, id } = e.data;
      if (!game.ui.running) { game.start('classic'); setScreen('game'); }
      setTimeout(() => {
        if (action === 'meme') { const def = game.memes.events.find((m) => m.id === id); if (def) game.memes.fire(def, true); }
        else if (action === 'scene') { const scene = SCENES[id]; if (scene) game.director.play(scene, true); }
        else if (action === 'cat' || action === 'player') game.perform(action, id);
      }, 300);
    };
    window.addEventListener('message', rehearse);
    // Сообщаем админке о готовности только теперь: иначе первая команда репетиции потеряется.
    window.parent.postMessage({ type: 'm31-ready' }, location.origin);
    return () => window.removeEventListener('message', rehearse);
  }, [game]);

  const nav: Nav = { go, prefs, setPrefs, game };
  const Page = { menu: Menu, setup: Setup, profiles: Profiles, settings: Settings, music: Music, board: Board, about: About, howto: HowTo, game: null }[screen];
  return (
    <div className="ui">
      {screen !== 'game' && Page && <Page {...nav} />}
      {screen === 'game' && <Hud game={game} setPrefs={setPrefs} />}
      {screen === 'game' && ui.paused && <Pause game={game} prefs={prefs} setPrefs={setPrefs} restart={() => start()} />}
      {screen === 'game' && ui.result && !ui.running && <Results result={ui.result} saved={saved} game={game} again={() => start()} menu={() => setScreen('menu')} />}
      <div className="rotate">Поверните телефон горизонтально ↻</div>
    </div>
  );
}
