// Задания описаны данными. mechanic выбирает механику:
//   мини-игры (открываются у объекта): wipe, dishes, chop, stir, cook, garland, tree, litter, serve, tiktok, toilet, phone, eat
//   действия в квартире (count штук): clutter, trash, floor, switches, alisa, strokes
// minTime — минимально правдоподобное время выполнения (проверяет сервер).

const t = (id, kind, icon, title, hint, mechanic, object, points, minTime, extra = {}) =>
  ({ id, kind, icon, title, hint, mechanic, object, points, minTime, ...extra });

export const TASKS = [
  t('tree', 'main', '🎄', 'Нарядить ёлку', 'Ёлка в гостиной', 'tree', 'tree', 150, 4),
  t('garland', 'main', '💡', 'Распутать гирлянду', 'Коробка у ёлки', 'garland', 'garlandBox', 150, 3),
  t('salad', 'main', '🔪', 'Покрошить оливье', 'Доска на кухне', 'chop', 'board', 150, 4),
  t('stir', 'main', '🥗', 'Размешать салат', 'Миска на кухонном столе', 'stir', 'bowl', 100, 3, { after: 'salad' }),
  t('cook', 'main', '🍗', 'Запечь курицу', 'Плита', 'cook', 'stove', 120, 3),
  t('litter', 'main', '🐈', 'Помыть лоток', 'Туалет', 'litter', 'litterbox', 130, 4),
  t('clutter', 'main', '🧦', 'Убрать вещи в корзину', 'Носки и прочее по квартире', 'clutter', 'basket', 140, 8, { count: 6 }),
  t('trash', 'main', '🗑️', 'Выбросить мусор', 'Собрать и отнести в ведро', 'trash', 'bin', 120, 5, { count: 4 }),
  t('dust', 'main', '🧽', 'Протереть пыль', 'Полки в гостиной', 'wipe', 'shelf', 100, 2),
  t('table', 'main', '🍾', 'Накрыть на стол', 'Праздничный стол', 'serve', 'table', 120, 3),
  t('dishes', 'extra', '🍽️', 'Помыть посуду', 'Раковина на кухне', 'dishes', 'kitchenSink', 90, 2),
  t('eat', 'extra', '🍊', 'Перекусить', 'Холодильник', 'eat', 'fridge', 60, 0.5),
  t('toilet', 'extra', '🚽', 'Сходить в туалет', 'Важное дело', 'toilet', 'toilet', 60, 2),
  t('tiktok', 'extra', '📱', 'Посидеть в ленте', 'Телефон в спальне', 'tiktok', 'phone', 50, 2),
  t('phone', 'extra', '🔔', 'Разгрести уведомления', 'Компьютер', 'phone', 'computer', 70, 2),
  t('mirrorwipe', 'extra', '🪞', 'Протереть зеркало', 'Зеркало в коридоре', 'wipe', 'hallMirror', 70, 2, { art: 'mirror' }),
  t('lights', 'extra', '🕯️', 'Включить праздничный свет', 'Гирлянды: гостиная, окно, балкон', 'switches', null, 90, 3, { count: 3 }),
  t('music', 'extra', '🎵', 'Попросить Алису включить музыку', 'Колонка в гостиной или клавиша T', 'alisa', null, 40, 0.5),
  t('floor', 'random', '🧹', 'Вытереть лужу', 'Где-то разлито', 'floor', null, 80, 1, { count: 1 }),
  t('neighborSorry', 'random', '🙏', 'Подобрать мусор за окном', 'Прохожий вернул ваш пакет', 'trash', 'bin', 80, 3, { count: 2 }),
  t('catHug', 'hidden', '😻', 'Успокоить кота', '', 'strokes', null, 100, 5),
];

export const TASK_BY_ID = Object.fromEntries(TASKS.map((x) => [x.id, x]));
