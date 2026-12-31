// Всё, что выглядит как кино: полосы кат-сцены, видео, затемнение, титры и мемные вставки.
import { useEffect, useState } from 'react';
import type { Game, UiState } from '../game/Game';
import type { ShownMeme } from '../game/memes';
import type { Expr } from './art';
import { Face } from './Face';

export function CutsceneLayer({ game, ui }: { game: Game; ui: UiState }) {
  return (
    <div className="cinema" data-testid="cutscene" data-scene={ui.cutscene!.id}>
      <div className="bar top"><span>{ui.cutscene!.title}</span></div>
      <div className="bar bottom" />
      <div className="fade" style={{ opacity: ui.fade }} />
      {ui.video && <Video key={ui.video.id} game={game} video={ui.video} />}
      {ui.credits && <Credits game={game} />}
      {ui.subtitle && <div className="subtitle cine">{ui.subtitle}</div>}
      {!ui.video && <button className="btn small skip" data-testid="skip" onClick={() => game.director.skip()}>Пропустить ▸▸</button>}
    </div>
  );
}

/** Ролик заказчика. Пока файла нет, показываем честную заглушку вместо чужого видео. */
function Video({ game, video }: { game: Game; video: NonNullable<UiState['video']> }) {
  const [broken, setBroken] = useState(!video.url);
  const done = () => game.director.videoDone();
  useEffect(() => {
    if (!broken) return;
    const t = setTimeout(done, 7000);
    return () => clearTimeout(t);
  }, [broken]);
  return (
    <div className="video" data-testid="video">
      {broken ? (
        <div className="video-stub">
          <b>ЗДЕСЬ БУДЕТ ВАШЕ ВИДЕО</b>
          <p>Положите файл <code>public/videos/final/{video.id}.mp4</code> или загрузите его в админке.</p>
        </div>
      ) : (
        <video src={video.url!} autoPlay playsInline onEnded={done} onError={() => setBroken(true)}
          ref={(el) => { if (el) { el.volume = Math.min(1, game.prefs.cutscene); void el.play().catch(() => { el.controls = true; }); } }} />
      )}
      <button className="btn small skip" data-testid="skip-video" onClick={done}>Пропустить видео ▸▸</button>
    </div>
  );
}

const CREDITS = [
  ['МАТВЕЙ: 31 ДЕКАБРЯ', ''],
  ['В главной роли', 'Матвей'],
  ['Кот', 'Начальник (играет сам себя)'],
  ['Мышь', 'Мышь (гонорар сыром)'],
  ['Гости', 'Лена, Гена и Дима'],
  ['Соседка', 'и её скалка'],
  ['Умная колонка', 'Алиса (всё поняла неправильно)'],
  ['Ёлка', 'выжила. В основном'],
  ['Оливье', 'светлая память'],
  ['Озвучка', 'открытые голоса Piper (ru_RU)'],
  ['Звуки и музыка', 'настоящие записи, список в SOUND_CREDITS.md'],
  ['Ни один носок', 'не был найден при съёмках'],
  ['', 'С Новым годом, короче.'],
];

function Credits({ game }: { game: Game }) {
  const moments = game.album.moments.filter((m) => m.image);
  return (
    <div className="credits" data-testid="credits">
      <div className="roll">
        {CREDITS.map(([role, name], i) => <p key={i}><small>{role}</small><b>{name}</b></p>)}
        {moments.map((m) => <figure key={m.id}><img src={m.image!} alt="" /><figcaption>{m.title}</figcaption></figure>)}
        <p><b>Конец</b></p>
      </div>
    </div>
  );
}

const Picture = ({ meme, size }: { meme: ShownMeme; size: number }) =>
  meme.image ? <img src={meme.image} alt={meme.def.title} /> : <Face expr={meme.def.face as Expr} size={size} />;

/** Короткая вставка на весь экран (игра в это время стоит). */
export const MemeCard = ({ meme }: { meme: ShownMeme }) => (
  <div className="meme" data-testid="meme" key={meme.key}>
    <div className={`meme-card ${meme.image ? 'photo' : ''}`} style={{ background: meme.def.bg }}>
      <b>{meme.def.title}</b>
      <Picture meme={meme} size={220} />
      <i>{meme.def.sub}</i>
    </div>
  </div>
);

/** «Наклейка» сбоку рядом с позой персонажа: игру не останавливает. */
export const SyncMeme = ({ meme }: { meme: ShownMeme }) => (
  <div className="sticker" data-testid="sticker" key={meme.key} style={{ background: meme.def.bg, animationDuration: `${meme.seconds}s` }}>
    <b>{meme.def.title}</b>
    <Picture meme={meme} size={96} />
    <i>{meme.def.sub}</i>
  </div>
);
