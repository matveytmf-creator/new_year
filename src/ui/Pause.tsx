import { useState } from 'react';
import type { Prefs } from '../engine/prefs';
import type { Game } from '../game/Game';
import { Collection, Gallery } from './Devices';
import { HowToLive, IOSGuide } from './Help';
import { canFullscreen, toggleFullscreen } from './platform';
import { PrefsPanel } from './Screens';

const TITLES = { main: 'Пауза', howto: 'Как тут жить', album: 'Альбом вечера', settings: 'Настройки' };

export function Pause({ game, prefs, setPrefs, restart }: { game: Game; prefs: Prefs; setPrefs: (p: Partial<Prefs>) => void; restart: () => void }) {
  const [view, setView] = useState<keyof typeof TITLES>('main');
  return (
    <div className="modal">
      <div className="sheet" data-testid="pause">
        <header><h2>{TITLES[view]}</h2>{view !== 'main' && <button className="btn small" onClick={() => setView('main')}>← Назад</button>}</header>
        {view === 'main' && (
          <>
            <p>Таймер стоит. Кот тоже (делает вид).</p>
            <div className="grid2">
              <button className="btn primary" data-testid="resume" onClick={() => game.pause(false)}>Продолжить</button>
              <button className="btn" data-testid="pause-howto" onClick={() => setView('howto')}>Как тут жить</button>
              <button className="btn" data-testid="pause-album" onClick={() => setView('album')}>Альбом ({game.album.moments.length})</button>
              <button className="btn" data-testid="pause-settings" onClick={() => setView('settings')}>Настройки</button>
              {canFullscreen() && <button className="btn" onClick={toggleFullscreen}>⛶ Во весь экран</button>}
              <button className="btn" onClick={() => setPrefs({ music: prefs.music ? 0 : 1 })}>{prefs.music ? 'Выключить музыку' : 'Включить музыку'}</button>
              <button className="btn" onClick={restart}>Начать заново</button>
              <button className="btn" onClick={() => game.quit()}>Сдаться</button>
            </div>
            <IOSGuide />
          </>
        )}
        {view === 'howto' && <HowToLive />}
        {view === 'album' && <><Gallery shots={game.album.moments} empty="Пока нечего вспомнить. Ударьтесь обо что-нибудь." /><Collection /></>}
        {view === 'settings' && <PrefsPanel prefs={prefs} setPrefs={setPrefs} />}
      </div>
    </div>
  );
}
