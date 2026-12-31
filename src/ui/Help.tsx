// Обучение по ходу дела, справка «Как тут жить» и установка на экран «Домой».
import { useEffect, useState } from 'react';
import type { Game, UiState } from '../game/Game';
import type { Prefs } from '../engine/prefs';
import { canFullscreen, isIOS, isStandalone, touch } from './platform';

export function HowToLive() {
  const mobile = touch();
  const sections: [string, string[]][] = [
    ['Цель', ['За 10 минут закрыть главные дела из списка слева и нажать «Встретить Новый год». Дополнительные дают очки.']],
    ['Управление', mobile
      ? ['Джойстик слева — ходьба. Свайп справа — камера.', 'Кнопки под прицелом — действия. «Бегом» и «Спринт» — справа внизу.', 'Сверху: телефон, фотоаппарат, пауза.']
      : ['WASD — ходьба, Shift — спринт, R — бег. Мышь — обзор.', 'E / Q / F — действия под прицелом, клик — первое из них.', 'T — Алиса, P — телефон, C — фото, L — фонарик, Esc — пауза.']],
    ['Кот', ['Орёт — погладьте 10 раз за 20 секунд. Иногда просто лежит поперёк прохода. Это тоже работа.']],
    ['Шум', ['Топот, удары и крики копят шум. Переполнится — придёт соседка. Замрите, когда она у двери.']],
    ['Тело', ['Мизинец — хромота, спринт отключён. Перец — ракета на несколько секунд. Упали — отлежитесь и вставайте.']],
    ['Алиса', ['Спрашивайте что угодно: «где кот?», «сколько времени?», «спой». Иногда она отвечает правильно.']],
    ['Секреты', ['Жмите на всё подряд: зеркала, банки, коробки, санки. Смотрите подолгу в зеркало в спальне. Ищите странности по углам.']],
  ];
  return <div className="howto" data-testid="howto">{sections.map(([title, lines]) => <section key={title}><h3>{title}</h3>{lines.map((l) => <p key={l}>{l}</p>)}</section>)}</div>;
}

type Hint = [id: string, text: (mobile: boolean) => string, when: (ui: UiState) => boolean];
const HINTS: Hint[] = [
  ['move', (m) => (m ? 'Левый палец — идти, правый — смотреть по сторонам.' : 'WASD — идти, мышь — смотреть. Клик захватывает курсор.'), (ui) => ui.timeLeft > 0],
  ['act', (m) => (m ? 'Наведите белую точку на предмет и жмите кнопку действия.' : 'Наведите прицел на предмет и нажмите E.'), (ui) => !!ui.target?.acts.length],
  ['cat', () => 'Кот орёт: подойдите и гладьте. Кнопка «Погладить» — много раз.', (ui) => ui.meowing],
  ['noise', () => 'Шкала шума растёт. Идите шагом, пока снизу не постучали.', (ui) => ui.noise > 0.3],
  ['carry', () => 'Мусор несите в ведро, вещи — в корзину. Окно — плохая идея.', (ui) => !!ui.carrying],
  ['tired', () => 'Силы кончаются: спринт вернётся, если немного пройтись.', (ui) => ui.stamina < 0.15],
  ['phone', (m) => (m ? 'Пришло сообщение: значок телефона сверху.' : 'Пришло сообщение: нажмите P.'), (ui) => ui.unread > 0],
  ['finish', () => 'Главное готово! Жмите «Встретить Новый год», когда будете готовы.', (ui) => ui.canFinish],
];

/** Одна короткая подсказка в нужный момент; каждая показывается один раз на устройстве. */
export function Tutorial({ game, ui, setPrefs }: { game: Game; ui: UiState; setPrefs: (p: Partial<Prefs>) => void }) {
  const [hint, setHint] = useState<Hint | null>(null);
  const busy = !!(ui.overlay || ui.paused || ui.meme);
  useEffect(() => {
    if (hint || busy) return;
    const next = HINTS.find(([id, , when]) => !game.prefs.seen.includes(id) && when(ui));
    if (next) { setHint(next); setPrefs({ seen: [...game.prefs.seen, next[0]] }); }
  }, [ui, hint, busy]);
  useEffect(() => {
    if (!hint || busy) return;
    const t = setTimeout(() => setHint(null), 7000);
    return () => clearTimeout(t);
  }, [hint, busy]);
  if (!hint || busy) return null;
  return <button className="hint" data-testid="hint" onClick={() => setHint(null)}>💡 {hint[1](touch())} <small>✕</small></button>;
}

/** Показываем там, где полноэкранная кнопка не поможет: Safari на iPhone. */
export function IOSGuide() {
  if (!isIOS() || isStandalone() || canFullscreen()) return null;
  return (
    <div className="notice ios" data-testid="ios-guide">
      <b>iPhone: как убрать панели Safari</b>
      <ol>
        <li>Нажмите «Поделиться» <span aria-hidden>⎋</span> внизу Safari.</li>
        <li>Выберите «На экран „Домой“».</li>
        <li>Запустите игру ярлыком и поверните телефон боком.</li>
      </ol>
    </div>
  );
}
