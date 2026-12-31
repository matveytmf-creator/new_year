// Альбом памятных моментов, снимки из фотосессии, найденные странности и переписка в телефоне.

export interface Shot { id: number; title: string; image: string | null; time: number }

const read = <T>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) ?? '') as T; } catch { return fallback; }
};
/** localStorage на телефоне невелик: при переполнении выбрасываем самые старые. */
function write(key: string, list: unknown[]) {
  for (;;) {
    try { return localStorage.setItem(key, JSON.stringify(list)); }
    catch { if (!list.length) return; list.shift(); }
  }
}

/** Уменьшенный снимок того, что сейчас нарисовано на холсте игры. */
export function thumbnail(source: HTMLCanvasElement, width = 320, caption = '') {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = Math.round((width * source.height) / Math.max(1, source.width));
  const ctx = c.getContext('2d')!;
  ctx.drawImage(source, 0, 0, c.width, c.height);
  if (caption) {
    ctx.fillStyle = '#f6ecd2';
    ctx.fillRect(0, c.height - 26, c.width, 26);
    ctx.fillStyle = '#2b211c';
    ctx.font = '17px Neucha, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(caption, c.width / 2, c.height - 8);
  }
  return c.toDataURL('image/jpeg', 0.72);
}

/** Альбом текущего прохождения. */
export class Album {
  moments: Shot[] = [];
  private seen = new Set<string>();
  /** Моменты, для которых снимок делается на ближайшем кадре. */
  pending: { title: string }[] = [];
  private ids = 0;

  reset() {
    this.moments = [];
    this.pending = [];
    this.seen.clear();
  }

  /** Один ключ — одна карточка. image === null: запись без снимка. */
  add(key: string, title: string, image?: null) {
    if (this.seen.has(key) || this.moments.length + this.pending.length >= 14) return;
    this.seen.add(key);
    if (image === null) this.moments.push({ id: ++this.ids, title, image: null, time: Date.now() });
    else this.pending.push({ title });
  }

  /** Вызывается сразу после отрисовки кадра. */
  capture(canvas: HTMLCanvasElement) {
    const next = this.pending.shift();
    if (next) this.moments.push({ id: ++this.ids, title: next.title, image: thumbnail(canvas, 300), time: Date.now() });
  }
}

export const photos = {
  all: () => read<Shot[]>('m31.photos', []),
  add(title: string, image: string) {
    const list = this.all();
    list.push({ id: Date.now(), title, image, time: Date.now() });
    write('m31.photos', list.slice(-18));
  },
};

export const found = {
  all: () => read<string[]>('m31.found', []),
  add(id: string) {
    const list = this.all();
    if (!list.includes(id)) write('m31.found', [...list, id]);
  },
};

export interface Message { from: string; text: string; mine?: boolean; time: string; picture?: string }
export interface Call { name: string; kind: 'in' | 'out' | 'missed'; time: string }

/** Переписки и уведомления зависят от происходящего: см. on(). */
export class Phone {
  chats: Record<string, Message[]> = {};
  notes: { icon: string; text: string; time: string }[] = [];
  calls: Call[] = [];
  unread = 0;
  private sent = new Set<string>();

  reset() {
    this.sent.clear();
    this.unread = 0;
    this.chats = {
      'Мама': [{ from: 'Мама', text: 'Ты ел сегодня?', time: '18:02' }],
      'Лена': [{ from: 'Лена', text: 'Мы к 11! Всё готово? 🎄', time: '18:40' }],
      'Гена': [{ from: 'Гена', text: 'Колбасу брать или у тебя есть колбаса?', time: '19:15' }],
      'Чат дома': [{ from: 'Соседка', text: 'Напоминаю: после 23:00 НЕ ТОПАТЬ', time: '12:00' }],
    };
    this.notes = [{ icon: '🔋', text: 'Заряд 31%. Как и число.', time: '18:00' }, { icon: '📅', text: 'Напоминание: «купить подарки». Отложено 14 раз.', time: '10:00' }];
    this.calls = [{ name: 'Мама', kind: 'missed', time: '17:55' }, { name: 'Курьер (не ваш)', kind: 'in', time: '16:10' }, { name: 'Начальник', kind: 'missed', time: '15:31' }, { name: 'Начальник', kind: 'missed', time: '15:32' }];
  }

  message(key: string, chat: string, text: string, clock: string, picture?: string) {
    if (this.sent.has(key)) return false;
    this.sent.add(key);
    (this.chats[chat] ??= []).push({ from: chat, text, time: clock, picture });
    this.notes.unshift({ icon: '💬', text: `${chat}: ${text}`, time: clock });
    this.unread++;
    return true;
  }

  reply(chat: string, text: string, clock: string) {
    this.chats[chat]?.push({ from: 'Я', text, mine: true, time: clock });
  }
}

/** [событие игры, чат, сообщение, картинка-эмодзи] */
export const PHONE_EVENTS: [string, string, string, string?][] = [
  ['TREE_FELL', 'Лена', 'Мне показалось, или у тебя что-то упало? Я услышала из маршрутки', '🎄💥'],
  ['CAT_CALMED', 'Мама', 'Пришли фото кота. Кота, не себя', '🐈'],
  ['CAT_FAILED', 'Чат дома', 'Чей кот орёт?! Это уже вокал', '🙀'],
  ['NOISE_WARN_1', 'Чат дома', 'КТО ТОПАЕТ. Я узнаю', '👣'],
  ['NEIGHBOR_GONE', 'Чат дома', 'Ладно. В этот раз прощаю', '🥖'],
  ['TOE_HIT', 'Гена', 'Почему я слышал крик? Мизинец?', '🦶'],
  ['PLAYER_FELL', 'Лена', 'Ты там живой? 😂 Не лежи на полу, простынешь', '🤸'],
  ['SPICY_FOOD_EATEN', 'Мама', 'Что ты там ешь?! У меня сердце-вещун', '🌶️'],
  ['SALAD_HIT', 'Гена', 'Скажи, что оливье жив. СКАЖИ', '🥗'],
  ['TASK_DONE:tree', 'Лена', 'Ёлка стоит?? Покажи!', '🎄'],
  ['TASK_DONE:cook', 'Мама', 'Курицу в духовке не забудь', '🍗'],
  ['TASK_DONE:stir', 'Гена', 'Майонеза побольше. Я серьёзно', '🥣'],
  ['TASK_DONE:table', 'Лена', 'Стол накрыт? Всё, выезжаем!', '🥂'],
  ['ALL_MAIN_DONE', 'Лена', 'Мы у подъезда! Открывай!', '🚪🎁'],
  ['TIME_HALF', 'Мама', 'Половина времени. Надеюсь, ты хотя бы умылся', '🕰️'],
  ['TIME_MINUTE', 'Гена', 'МИНУТА. Где шампанское', '🍾'],
  ['TRASH_OUT_WINDOW', 'Чат дома', 'С пятого этажа летают пакеты. Это новогоднее чудо?', '🗑️'],
];
