import { useEffect, useState, type ReactNode } from 'react';
import { MODES } from '../../shared/modes.js';
import { userTracks } from '../audio/audio';
import { guessLevel, QUALITY_NAMES, type Prefs, type Quality } from '../engine/prefs';
import type { Game, RunResult } from '../game/Game';
import { leaderboard, profiles, type Profile, type Score } from '../net/api';
import { Gallery } from './Devices';
import { Face } from './Face';
import { HowToLive, IOSGuide } from './Help';
import { fmt } from './Hud';
import { canFullscreen, toggleFullscreen } from './platform';

export interface Nav { go: (screen: Screen, mode?: string) => void; prefs: Prefs; setPrefs: (p: Partial<Prefs>) => void; game: Game }
export type Screen = 'menu' | 'setup' | 'profiles' | 'settings' | 'music' | 'board' | 'about' | 'howto' | 'game';

const Page = ({ title, back, children }: { title: string; back?: () => void; children: ReactNode }) => (
  <div className="page">
    <div className="sheet">
      <header><h2>{title}</h2>{back && <button className="btn small" onClick={back}>← Назад</button>}</header>
      {children}
    </div>
  </div>
);

const Slider = ({ label, value, min, max, step, onChange, show }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show?: string }) => (
  <label className="slider"><span>{label}</span><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} /><em>{show ?? `${Math.round(value * 100)}%`}</em></label>
);

export function Menu({ go, game }: Nav) {
  const profile = profiles.current();
  const play = (mode = 'classic') => { game.audio.unlock(); go(profile ? 'game' : 'profiles', mode); };
  return (
    <div className="menu">
      <div className="calendar"><div className="rings" /><small>декабрь</small><b>31</b><small>Матвей</small></div>
      <nav>
        <h1>Матвей:<br />31 ДЕКАБРЯ</h1>
        <button className="btn big primary" data-testid="play" onClick={() => play()}>Начать игру</button>
        {MODES.slice(1).map((m) => <button key={m.id} className="btn" data-testid={`mode-${m.id}`} onClick={() => play(m.id)}>{m.title.split(':')[0]}</button>)}
        <button className="btn" onClick={() => go('profiles')}>Игрок: {profile?.nickname ?? 'не выбран'}</button>
        <button className="btn" onClick={() => go('settings')}>Настройки</button>
        <button className="btn" onClick={() => { game.audio.unlock(); go('music'); }}>Музыка</button>
        <button className="btn" onClick={() => go('board')}>Таблица лидеров</button>
        <button className="btn" data-testid="howto-button" onClick={() => go('howto')}>Как тут жить</button>
        <button className="btn" onClick={() => go('about')}>О проекте</button>
        {canFullscreen() && <button className="btn" data-testid="fullscreen" onClick={toggleFullscreen}>⛶ Во весь экран</button>}
      </nav>
    </div>
  );
}

/** Проверка перед первым стартом: звук, экран, управление, графика. */
export function Setup({ go, prefs, setPrefs, game }: Nav) {
  const [step, setStep] = useState(0);
  const [keys, setKeys] = useState<string[]>([]);
  const [joy, setJoy] = useState('');
  const steps = ['Звук', 'Изображение', 'Управление', 'Графика'];
  useEffect(() => {
    if (step !== 2) return;
    const down = (e: KeyboardEvent) => setKeys((k) => [...new Set([...k, e.code])]);
    const click = () => setKeys((k) => [...new Set([...k, 'Mouse'])]);
    window.addEventListener('keydown', down);
    window.addEventListener('mousedown', click);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('mousedown', click); };
  }, [step]);
  const test = (fn: () => void) => { game.audio.unlock(); game.applyVolumes(); setTimeout(fn, 60); };
  const finish = () => { setPrefs({ setupDone: true }); go('menu'); };
  return (
    <Page title={`Перед стартом: ${steps[step]} (${step + 1}/4)`}>
      {step === 0 && (
        <>
          <p>Нажмите кнопки и проверьте, что всё слышно.</p>
          <div className="grid2">
            <button className="btn" data-testid="test-sfx" onClick={() => test(() => game.audio.play('meow'))}>🐈 Эффект</button>
            <button className="btn" data-testid="test-voice" onClick={() => test(() => void game.voice.say('a_hello', { force: true }))}>🗣 Алиса</button>
            <button className="btn" onClick={() => test(() => void game.voice.say('m_greet', { force: true }))}>🧑 Матвей</button>
            <button className="btn" onClick={() => test(() => { game.audio.select('track_02'); void game.audio.playMusic(); })}>🎵 Музыка</button>
            <button className="btn" onClick={() => game.audio.pauseMusic()}>Тихо</button>
          </div>
          <Slider label="Эффекты" min={0} max={1} step={0.05} value={prefs.sfx} onChange={(sfx) => setPrefs({ sfx })} />
          <Slider label="Музыка" min={0} max={1.6} step={0.05} value={prefs.music} onChange={(music) => setPrefs({ music })} />
          <Slider label="Голос" min={0} max={1} step={0.05} value={prefs.voice} onChange={(voice) => setPrefs({ voice })} />
        </>
      )}
      {step === 1 && (
        <>
          <p>Четыре жёлтых уголка должны быть видны целиком, а текст — читаться. Если нет, отодвиньте края.</p>
          <div className="safe-frame"><i /><i /><i /><i /></div>
          {canFullscreen() && <button className="btn" onClick={toggleFullscreen}>⛶ Во весь экран</button>}
          <IOSGuide />
          <Slider label="Отступ по бокам" min={0} max={80} step={2} value={prefs.safeX} onChange={(safeX) => setPrefs({ safeX })} show={`${prefs.safeX}px`} />
          <Slider label="Отступ сверху/снизу" min={0} max={50} step={2} value={prefs.safeY} onChange={(safeY) => setPrefs({ safeY })} show={`${prefs.safeY}px`} />
          <Slider label="Размер интерфейса" min={0.7} max={1.4} step={0.05} value={prefs.uiScale} onChange={(uiScale) => setPrefs({ uiScale })} />
        </>
      )}
      {step === 2 && (
        <>
          <p><b>Компьютер:</b> нажмите W, A, S, D, Shift, E и кнопку мыши — клавиши загорятся.</p>
          <div className="keys">{['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'KeyE', 'Mouse'].map((k) => <kbd key={k} className={keys.includes(k) ? 'on' : ''}>{k.replace('Key', '').replace('ShiftLeft', 'Shift').replace('Mouse', 'Мышь')}</kbd>)}</div>
          <p><b>Телефон:</b> поводите пальцем по площадке. В игре слева — джойстик, справа — свайп камеры и кнопки. Держите телефон горизонтально.</p>
          <div className="pad" onPointerDown={() => setJoy('касание есть')} onPointerMove={(e) => e.buttons && setJoy('свайп работает ✔')}>{joy || 'поводите здесь'}</div>
          <Slider label="Чувствительность камеры" min={0.3} max={2.5} step={0.1} value={prefs.sensitivity} onChange={(sensitivity) => setPrefs({ sensitivity })} />
        </>
      )}
      {step === 3 && <QualityPicker prefs={prefs} setPrefs={setPrefs} />}
      <footer>
        {step > 0 && <button className="btn" onClick={() => setStep(step - 1)}>← Назад</button>}
        <button className="btn" onClick={finish}>Пропустить</button>
        {step < 3 ? <button className="btn primary" data-testid="setup-next" onClick={() => { game.audio.pauseMusic(); setStep(step + 1); }}>Дальше →</button>
          : <button className="btn primary" data-testid="setup-done" onClick={finish}>Готово, в меню</button>}
      </footer>
    </Page>
  );
}

export function QualityPicker({ prefs, setPrefs }: Pick<Nav, 'prefs' | 'setPrefs'>) {
  return (
    <>
      <p>Графика. «Авто» подбирает качество под устройство (сейчас: {QUALITY_NAMES[guessLevel()].toLowerCase()}) и снижает его, если падают кадры.</p>
      <div className="grid4">{(Object.keys(QUALITY_NAMES) as Quality[]).map((q) => <button key={q} data-testid={`quality-${q}`} className={`btn ${prefs.quality === q ? 'primary' : ''}`} onClick={() => setPrefs({ quality: q })}>{QUALITY_NAMES[q]}</button>)}</div>
    </>
  );
}

const CHANNELS: [keyof Prefs, string, number][] = [
  ['music', 'Музыка', 1.6], ['matvey', 'Голос Матвея', 1], ['voice', 'Алиса и соседка', 1], ['animals', 'Кот и мышь', 1],
  ['sfx', 'Предметы и шаги', 1], ['ambience', 'Атмосфера', 1], ['memes', 'Мемы', 1], ['cutscene', 'Кат-сцены', 1],
];
const TOGGLES: [keyof Prefs, string][] = [['matveyOn', 'Матвей разговаривает'], ['subtitles', 'Субтитры'], ['pip', 'Камера Матвея в углу'], ['effects', 'Эффекты камеры: тряска, замедление, наезды']];

/** Личные настройки: общие для меню и паузы. */
export function PrefsPanel({ prefs, setPrefs }: Pick<Nav, 'prefs' | 'setPrefs'>) {
  return (
    <>
      <h3>Звук</h3>
      {CHANNELS.map(([key, label, max]) => <Slider key={key} label={label} min={0} max={max} step={0.05} value={prefs[key] as number} onChange={(v) => setPrefs({ [key]: v })} />)}
      <h3>Картинка и управление</h3>
      {TOGGLES.map(([key, label]) => <label key={key} className="toggle"><input type="checkbox" data-testid={`toggle-${key}`} checked={prefs[key] as boolean} onChange={(e) => setPrefs({ [key]: e.target.checked })} /> {label}</label>)}
      <Slider label="Чувствительность" min={0.3} max={2.5} step={0.1} value={prefs.sensitivity} onChange={(sensitivity) => setPrefs({ sensitivity })} />
      <Slider label="Размер интерфейса" min={0.7} max={1.4} step={0.05} value={prefs.uiScale} onChange={(uiScale) => setPrefs({ uiScale })} />
      <QualityPicker prefs={prefs} setPrefs={setPrefs} />
    </>
  );
}

export function Settings({ go, prefs, setPrefs }: Nav) {
  return (
    <Page title="Настройки" back={() => go('menu')}>
      <PrefsPanel prefs={prefs} setPrefs={setPrefs} />
      <IOSGuide />
      <footer>
        <button className="btn" onClick={() => setPrefs({ seen: [] })}>Показать подсказки заново</button>
        <button className="btn" onClick={() => go('setup')}>Проверить звук, экран и управление</button>
        {canFullscreen() && <button className="btn" onClick={toggleFullscreen}>⛶ Во весь экран</button>}
      </footer>
    </Page>
  );
}

export function HowTo({ go }: Nav) {
  return <Page title="Как тут жить" back={() => go('menu')}><HowToLive /></Page>;
}

export function Music({ go, game, prefs, setPrefs }: Nav) {
  const [, refresh] = useState(0);
  const audio = game.audio;
  useEffect(() => { audio.onMusicChange = () => refresh((n) => n + 1); return () => { audio.onMusicChange = () => {}; }; }, [audio]);
  const upload = async (id: string, file?: File) => {
    if (!file) return;
    await userTracks.put(id, file);
    audio.select(id);
    await audio.playMusic();
  };
  return (
    <Page title="Музыка" back={() => go('menu')}>
      <ul className="tracks">
        {audio.registry.music.map((t) => (
          <li key={t.id} className={audio.track?.id === t.id ? 'current' : ''}>
            <button className="btn" onClick={() => { audio.select(t.id); void audio.playMusic(); }}>{audio.playing && audio.track?.id === t.id ? '♫' : '▶'} {t.id} «{t.title}»</button>
            <label className="btn small">Свой файл<input type="file" accept="audio/*" hidden onChange={(e) => void upload(t.id, e.target.files?.[0])} /></label>
          </li>
        ))}
      </ul>
      {audio.trackStatus && <p className="notice">{audio.trackStatus}</p>}
      <div className="grid2">
        <button className="btn" onClick={() => audio.next(-1)}>⏮ Назад</button>
        <button className="btn" onClick={() => (audio.playing ? audio.pauseMusic() : void audio.playMusic())}>{audio.playing ? '⏸ Стоп' : '▶ Играть'}</button>
        <button className="btn" onClick={() => audio.next(1)}>Дальше ⏭</button>
        <button className="btn" onClick={() => setPrefs({ music: prefs.music ? 0 : 1 })}>{prefs.music ? '🔇 Выключить звук музыки' : '🔊 Включить звук музыки'}</button>
      </div>
      <Slider label="Громкость" min={0} max={1.6} step={0.05} value={prefs.music} onChange={(music) => setPrefs({ music })} />
      <p className="muted">Выбранный файл остаётся только на этом устройстве.</p>
    </Page>
  );
}

const ACHIEVEMENTS: Record<string, string> = { newyear: '🥂 Встретил Новый год', quiet: '🤫 Тише мыши', catfriend: '😻 Друг кота', eggs: '🥚 Искатель пасхалок', neighbor: '🥖 Знакомство со скалкой', deaf: '🔇 Алиса, громче!', fast: '⚡ Успел с запасом' };

export function Profiles({ go }: Nav) {
  const [name, setName] = useState('');
  const [, refresh] = useState(0);
  const list = profiles.all();
  const current = profiles.current();
  const rename = async (p: Profile) => {
    if (!name.trim()) return;
    await profiles.rename(p, name.trim().slice(0, 20));
    setName('');
    refresh((n) => n + 1);
  };
  return (
    <Page title="Кто сегодня Матвей?" back={() => go('menu')}>
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) void profiles.create(name.trim().slice(0, 20)).then(() => go('menu')); }}>
        <input data-testid="nickname" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} placeholder="Никнейм" aria-label="Никнейм" />
        <button className="btn small primary" data-testid="create-profile">Создать</button>
        {current && <button type="button" className="btn small" onClick={() => void rename(current)}>Переименовать текущего</button>}
      </form>
      <ul className="profiles">
        {list.map((p) => (
          <li key={p.id}>
            <button className={`btn ${p.id === current?.id ? 'primary' : ''}`} onClick={() => { profiles.select(p.id); refresh((n) => n + 1); }}>{p.nickname}</button>
            <span>попыток {p.attempts} · лучший {p.best} · с {new Date(p.createdAt).toLocaleDateString('ru')}{p.secret ? '' : ' · только на этом устройстве'}</span>
            <small>{p.achievements.map((a) => ACHIEVEMENTS[a]).join(' · ')}</small>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function Board({ go }: Nav) {
  const [sort, setSort] = useState('score');
  const [data, setData] = useState<{ rows: Score[]; online: boolean } | null>(null);
  useEffect(() => void leaderboard(sort).then(setData), [sort]);
  const head = [['score', 'Очки'], ['done', 'Задания'], ['time', 'Время'], ['date', 'Дата']];
  return (
    <Page title="Таблица лидеров" back={() => go('menu')}>
      {data && !data.online && <p className="notice">Сервер недоступен: показаны результаты только этого устройства.</p>}
      <table>
        <thead><tr><th>Место</th><th>Имя</th>{head.map(([k, label]) => <th key={k}><button className={`sort ${sort === k ? 'on' : ''}`} onClick={() => setSort(k)}>{label}</button></th>)}</tr></thead>
        <tbody>{data?.rows.map((r, i) => <tr key={i}><td>{i + 1}</td><td>{r.name}</td><td>{r.score}</td><td>{r.done}</td><td>{fmt(r.time)}</td><td>{new Date(r.date).toLocaleDateString('ru')}</td></tr>)}</tbody>
      </table>
      {data?.rows.length === 0 && <p>Пока пусто. Кто-то должен первым не успеть.</p>}
    </Page>
  );
}

export function About({ go }: Nav) {
  return (
    <Page title="О проекте" back={() => go('menu')}>
      <p>Обычная квартира, 31 декабря. Нужно успеть всё за 10 минут. Квартира против.</p>
      <p><b>Как играть:</b> ходите, наводите прицел на предметы, жмите E (или кнопку). Обязательные дела — в списке слева. Не топайте: внизу соседка. Кота гладьте, когда орёт.</p>
      <p className="muted">Голоса — открытая офлайн-озвучка Piper (ru_RU). Звуки и музыка — настоящие записи (список авторов в SOUND_CREDITS.md). Картинки и модели нарисованы кодом.</p>
    </Page>
  );
}

function comment(r: RunResult) {
  if (r.outcome === 'neighbor') return 'Скалка — весомый аргумент. Новый год встречаем на цыпочках.';
  if (r.outcome === 'deaf') return 'С НОВЫМ ГОДОМ! ГОВОРЮ, С НОВЫМ!.. А, не слышно.';
  if (r.outcome === 'quit') return 'Матвей ушёл из Нового года по-английски.';
  if (r.stats.thrown) return 'Квартира почти готова. Двор — не очень.';
  if (r.stats.falls >= 3) return 'Вы провели праздник преимущественно на полу.';
  if (r.stats.fridge >= 6) return 'Холодильник открывали чаще, чем убирали.';
  if (r.outcome === 'win') return r.gameTime < 420 ? 'Успели с запасом. Подозрительно. Вы точно Матвей?' : 'Куранты бьют, оливье стоит, кот цел. Чудо.';
  if (r.done === 0) return 'Отличный отдых. Квартира осталась в первозданном виде.';
  return r.done > r.total / 2 ? 'Чуть-чуть не хватило. Гости пока топчутся в подъезде.' : 'Новый год наступил раньше, чем закончился старый бардак.';
}

export function Results({ result, saved, again, menu, game }: { result: RunResult; saved: string; again: () => void; menu: () => void; game: Game }) {
  const titles = { win: 'С Новым годом!', timeout: 'Куранты пробили…', neighbor: 'Пришла соседка', deaf: 'Вы оглохли', quit: 'Раунд прерван' };
  const eggs = result.bonus.egg ?? 0;
  const badges = [
    result.bonus.quiet && '🤫 Ни одного стука по батарее', result.bonus.catCalmed && `😻 Кот успокоен ×${result.bonus.catCalmed}`,
    eggs && `🥚 Пасхалки: ${eggs}`,
  ].filter(Boolean) as string[];
  return (
    <Page title={titles[result.outcome]}>
      <div className="result">
        <Face expr={result.outcome === 'win' ? 'joy' : result.outcome === 'timeout' ? 'tired' : 'hurt'} size={150} />
        <div><b className="score" data-testid="score">{result.score}</b><span>очков</span></div>
        <p>{comment(result)}</p>
      </div>
      <p>Заданий выполнено: {result.done} из {result.total} · время {fmt(result.gameTime)}</p>
      <ul className="done-list">{result.tasks.map((t) => <li key={t.id}>{game.tasks.get(t.id)?.def.title}</li>)}</ul>
      <p>{badges.join(' · ')}</p>
      <p className="muted">Ударов о мебель: {result.stats.bumps ?? 0} · падений: {result.stats.falls ?? 0} · стуков снизу: {result.stats.knocks ?? 0} · открытий холодильника: {result.stats.fridge ?? 0} · порядок: {result.stats.cleanliness}% · настроение: {result.stats.mood}%</p>
      <p className="notice">{saved}</p>
      <h3>Альбом этого вечера</h3>
      <Gallery shots={game.album.moments} empty="Вечер прошёл без фотографий. Подозрительно спокойно." />
      <footer><button className="btn big primary" data-testid="again" onClick={again}>Ещё раз</button><button className="btn" onClick={menu}>В меню</button></footer>
    </Page>
  );
}
