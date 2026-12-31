// Телефон, компьютер, фотосессия и альбом.
import { useState } from 'react';
import { REHEARSAL } from '../../shared/memes.js';
import type { Game } from '../game/Game';
import { found, photos, type Shot } from '../game/memory';
import { ODDITIES } from '../game/secrets';

export function Gallery({ shots, empty }: { shots: Shot[]; empty: string }) {
  const [big, setBig] = useState<Shot | null>(null);
  if (!shots.length) return <p className="muted">{empty}</p>;
  return (
    <>
      <div className="gallery">
        {shots.map((s) => (
          <button key={s.id} onClick={() => s.image && setBig(s)}>
            {s.image ? <img src={s.image} alt={s.title} /> : <span>📝</span>}
            <small>{s.title}</small>
          </button>
        ))}
      </div>
      {big && (
        <div className="lightbox" onClick={() => setBig(null)}>
          <img src={big.image!} alt={big.title} />
          <b>{big.title}</b>
          <a className="btn small" href={big.image!} download={`matvey-${big.id}.jpg`} onClick={(e) => e.stopPropagation()}>Сохранить</a>
        </div>
      )}
    </>
  );
}

export function Collection() {
  const have = new Set(found.all());
  return (
    <>
      <p>Странности по углам квартиры: {have.size} из {ODDITIES.length}. Каждый раунд лежат в разных местах.</p>
      <ul className="oddities">{ODDITIES.map((o) => <li key={o.id} className={have.has(o.id) ? '' : 'locked'}><b>{have.has(o.id) ? o.name : '???'}</b><small>{have.has(o.id) ? o.comment : 'ещё не найдено'}</small></li>)}</ul>
    </>
  );
}

const Close = ({ game }: { game: Game }) => <button className="btn small" data-testid="close-device" onClick={() => game.closeOverlay()}>Закрыть ✕</button>;

const REPLIES = ['Всё по плану', 'Почти (нет)', '🎄👍', 'Кот виноват'];

export function PhoneView({ game }: { game: Game }) {
  const [tab, setTab] = useState<'chats' | 'notes' | 'calls' | 'photos' | 'finds'>('chats');
  const [chat, setChat] = useState<string | null>(null);
  const [, refresh] = useState(0);
  const { phone } = game;
  const tabs = [['chats', '💬', 'Чаты'], ['notes', '🔔', 'Уведомл.'], ['calls', '📞', 'Звонки'], ['photos', '🖼️', 'Фото'], ['finds', '🧦', 'Находки']] as const;
  const reply = (text: string) => {
    phone.reply(chat!, text, game.clockText());
    game.audio.play('pop');
    game.gesture('talk');
    refresh((n) => n + 1);
  };
  return (
    <div className="modal">
      <div className="phone" data-testid="phone">
        <header><b>{game.clockText()}</b><span>🔋31%</span><Close game={game} /></header>
        <div className="screen">
          {tab === 'chats' && !chat && Object.entries(phone.chats).reverse().map(([name, list]) => (
            <button key={name} className="row" onClick={() => setChat(name)}><b>{name}</b><small>{list.at(-1)?.text}</small></button>
          ))}
          {tab === 'chats' && chat && (
            <>
              <button className="btn small" onClick={() => setChat(null)}>← {chat}</button>
              {phone.chats[chat].map((m, i) => <p key={i} className={`bubble ${m.mine ? 'mine' : ''}`}>{m.picture && <span className="pic">{m.picture}</span>}{m.text}<small>{m.time}</small></p>)}
              <div className="replies">{REPLIES.map((r) => <button key={r} className="btn small" onClick={() => reply(r)}>{r}</button>)}</div>
            </>
          )}
          {tab === 'notes' && phone.notes.map((n, i) => <p key={i} className="row"><b>{n.icon} {n.time}</b><small>{n.text}</small></p>)}
          {tab === 'calls' && phone.calls.map((c, i) => (
            <button key={i} className="row" onClick={() => { game.audio.play('beep'); game.toast(`${c.name}: абонент тоже режет салат.`); }}>
              <b>{{ in: '↙', out: '↗', missed: '✖' }[c.kind]} {c.name}</b><small>{c.time} · нажмите, чтобы перезвонить</small>
            </button>
          ))}
          {tab === 'photos' && (
            <>
              <button className="btn primary" data-testid="open-photo" onClick={() => game.openPhoto()}>📸 Новое фото</button>
              <Gallery shots={[...photos.all()].reverse()} empty="Пока пусто. Сделайте первый кадр." />
            </>
          )}
          {tab === 'finds' && <Collection />}
        </div>
        <nav>{tabs.map(([id, icon, name]) => <button key={id} className={tab === id ? 'on' : ''} data-testid={`tab-${id}`} onClick={() => { setTab(id); setChat(null); }}><span>{icon}</span>{name}</button>)}</nav>
      </div>
    </div>
  );
}

const MAILS = [
  ['Отдел кадров', 'График отпусков на 31 декабря', 'Отпуска нет. Есть оливье.'],
  ['Интернет-магазин', 'Ваш подарок приедет 14 января', 'Спасибо за понимание, которого у вас нет.'],
  ['Дед Мороз', 'Re: мой список', 'Велосипед в 2009-м отклонён окончательно. Заявку на «выспаться» рассмотрим.'],
  ['Банк', 'Итоги года', 'Главная категория трат: «мандарины».'],
  ['СПАМ', 'Горячие одинокие гирлянды рядом с вами', 'Распутаем за 1 клик.'],
];
const SEARCHES: [string, string][] = [
  ['как распутать гирлянду', 'Шаг 1: купите новую. Шаг 2: повторите через год.'],
  ['сколько майонеза много', 'Вопрос поставлен некорректно.'],
  ['кот смотрит в пустоту что делать', 'Не смотрите туда же. Просто не смотрите.'],
  ['курица внутри розовая это нормально', 'Нет. Верните её в духовку и закройте вкладку.'],
  ['как извиниться перед соседкой', 'Мандарины. Много мандаринов. Уходите на носочках.'],
];

export function ComputerView({ game }: { game: Game }) {
  const [app, setApp] = useState<'desk' | 'mail' | 'search' | 'photos' | 'bin' | 'music'>('desk');
  const [mails, setMails] = useState(MAILS);
  const [open, setOpen] = useState<number | null>(null);
  const [answer, setAnswer] = useState('');
  const [binned, setBinned] = useState(['отчёт_финал.docx', 'отчёт_финал2.docx', 'отчёт_точно_финал.docx', 'кот_в_шапке.jpg']);
  const apps = [['mail', '✉️', 'Почта'], ['search', '🔎', 'Поиск'], ['photos', '🖼️', 'Фото'], ['music', '🎵', 'Музыка'], ['bin', '🗑️', 'Корзина']] as const;
  return (
    <div className="modal">
      <div className="computer" data-testid="computer">
        <header><b>{app === 'desk' ? 'Рабочий стол' : apps.find((a) => a[0] === app)![2]}</b>{app !== 'desk' && <button className="btn small" onClick={() => { setApp('desk'); setOpen(null); }}>← Стол</button>}<span>{game.clockText()}</span><Close game={game} /></header>
        <div className="screen">
          {app === 'desk' && <div className="icons">{apps.map(([id, icon, name]) => <button key={id} data-testid={`app-${id}`} onClick={() => { game.audio.play('click'); setApp(id); }}><span>{icon}</span>{name}</button>)}</div>}
          {app === 'mail' && mails.map((m, i) => (
            <div key={m[1]} className="row">
              <button onClick={() => setOpen(open === i ? null : i)}><b>{m[0]}</b> {m[1]}</button>
              {open === i && <p>{m[2]} <button className="btn small" onClick={() => { setMails(mails.filter((x) => x !== m)); setOpen(null); game.audio.play('rustle'); }}>Удалить</button></p>}
            </div>
          ))}
          {app === 'mail' && !mails.length && <p>Входящих ноль. Впервые с 2014 года.</p>}
          {app === 'search' && (
            <>
              {SEARCHES.map(([q, a]) => <button key={q} className="row" onClick={() => { game.audio.play('click'); game.gesture('thinker'); setAnswer(a); }}>🔎 {q}</button>)}
              {answer && <p className="notice">{answer}</p>}
            </>
          )}
          {app === 'photos' && <Gallery shots={[...photos.all()].reverse()} empty="Фотографии из фотосессии появятся здесь." />}
          {app === 'music' && (
            <div className="grid2">
              {game.audio.registry.music.map((t) => <button key={t.id} className="btn" onClick={() => { game.audio.select(t.id); void game.audio.playMusic(); game.tasks.complete('music'); }}>▶ {t.title}</button>)}
              <button className="btn" onClick={() => game.audio.pauseMusic()}>⏸ Тишина</button>
            </div>
          )}
          {app === 'bin' && (
            <>
              <ul>{binned.map((f) => <li key={f}>📄 {f}</li>)}</ul>
              {binned.length ? <button className="btn" onClick={() => { setBinned([]); game.audio.play('bin'); game.toast('Корзина очищена. Отчёт всё равно всплывёт 2 января.'); }}>Очистить корзину</button> : <p>Чисто. Хоть где-то.</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const POSE_NAMES: Record<string, string> = {
  toeHop: 'Мизинец', fall: 'Падение', facepalm: 'Фейспалм', shrug: 'Ну и что', dab: 'Дэб', tpose: 'Т-поза', flex: 'Бицуха', sigma: 'Сигма',
  griddy: 'Гридди', dance: 'Танец', thinker: 'Мыслитель', heart: 'Сердечко', surrender: 'Сдаюсь', point: 'Вон он!', wave: 'Привет',
  scratchHead: 'Задумался', rubFace: 'Умылся', stretch: 'Потянулся', relief: 'Уф', flinch: 'Ой',
};

export function PhotoBooth({ game }: { game: Game }) {
  const [filter, setFilter] = useState('');
  const captions = ['', '31 декабря, всё под контролем', 'POV: ты Матвей', 'Ждём гостей', 'Сигма уборки'];
  const [caption, setCaption] = useState(1);
  const look = (f: string) => { setFilter(f); game.photoFilter = f; };
  return (
    <div className="booth" data-testid="booth">
      {filter === 'frame' && <div className="booth-frame" />}
      <header><b>Фотосессия</b><button className="btn small" data-testid="close-booth" onClick={() => game.closeOverlay()}>Готово ✕</button></header>
      <div className="poses">{REHEARSAL.player.map((p) => <button key={p} className="btn small" onClick={() => game.matvey.react(p as never, 'joy', 6, 5)}>{POSE_NAMES[p]}</button>)}</div>
      <div className="shutter">
        <button className="btn small" onClick={() => setCaption((caption + 1) % captions.length)}>Подпись: {captions[caption] || 'без'}</button>
        <button className="round snap" data-testid="snap" aria-label="Сделать снимок" onClick={() => game.snapPhoto(captions[caption])}>📸</button>
        <button className="btn small" onClick={() => look({ '': 'sepia(0.8)', 'sepia(0.8)': 'grayscale(1)', 'grayscale(1)': 'saturate(2.2)', 'saturate(2.2)': '' }[filter] ?? '')}>Фильтр: {({ '': 'нет', 'sepia(0.8)': 'старое фото', 'grayscale(1)': 'ч/б', 'saturate(2.2)': 'тикток' } as Record<string, string>)[filter]}</button>
      </div>
    </div>
  );
}
