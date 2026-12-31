// Каталог квартиры: планировка и все предметы. Чтобы добавить предмет — допишите строку
// (и модель в models.ts, если нужна новая). Действия берутся из заданий и shared/events.js по id.

export type RoomId = 'living' | 'kitchen' | 'corridor' | 'bedroom' | 'toilet' | 'balcony';
export interface Room { id: RoomId; name: string; x0: number; x1: number; z0: number; z1: number; floor: 'wood' | 'tile' | 'lino' | 'concrete'; wall: number }

export const ROOMS: Room[] = [
  { id: 'living', name: 'Гостиная', x0: 0, x1: 5.5, z0: 0, z1: 4.5, floor: 'wood', wall: 0xd9c9a3 },
  { id: 'kitchen', name: 'Кухня', x0: 5.5, x1: 9.5, z0: 0, z1: 4.5, floor: 'tile', wall: 0xc4d8c9 },
  { id: 'corridor', name: 'Коридор', x0: 0, x1: 9.5, z0: 4.5, z1: 6, floor: 'lino', wall: 0xd7b98f },
  { id: 'bedroom', name: 'Спальня', x0: 0, x1: 4.5, z0: 6, z1: 10, floor: 'wood', wall: 0xaebdd4 },
  { id: 'toilet', name: 'Туалет', x0: 4.5, x1: 6.5, z0: 6, z1: 8.4, floor: 'tile', wall: 0xbcd9dd },
  { id: 'balcony', name: 'Балкон', x0: 0, x1: 4.5, z0: 10, z1: 11.4, floor: 'concrete', wall: 0xcfc9bd },
];

export const roomAt = (x: number, z: number): RoomId =>
  ROOMS.find((r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1)?.id ?? 'corridor';

/** Стена вдоль оси x (z постоянна) или z (x постоянна). Проёмы: [от, до, тип]. */
export interface Wall { axis: 'x' | 'z'; at: number; from: number; to: number; openings?: [number, number, 'door' | 'arch' | 'window', string?][] }

export const WALLS: Wall[] = [
  { axis: 'x', at: 0, from: 0, to: 9.5, openings: [[1.2, 3.2, 'window'], [6.6, 8.2, 'window']] },
  { axis: 'z', at: 0, from: 0, to: 11.4, openings: [[6.5, 7.6, 'window']] },
  { axis: 'z', at: 9.5, from: 0, to: 6 },
  { axis: 'z', at: 5.5, from: 0, to: 4.5, openings: [[1.4, 2.7, 'arch']] },
  { axis: 'x', at: 4.5, from: 0, to: 9.5, openings: [[2.2, 3.3, 'door', 'doorLiving'], [6.7, 7.8, 'door', 'doorKitchen']] },
  { axis: 'x', at: 6, from: 0, to: 9.5, openings: [[1.6, 2.65, 'door', 'doorBedroom'], [5.0, 5.95, 'door', 'doorToilet'], [7.9, 8.9, 'door', 'frontDoor']] },
  { axis: 'z', at: 4.5, from: 6, to: 11.4 },
  { axis: 'z', at: 6.5, from: 6, to: 8.4 },
  { axis: 'x', at: 8.4, from: 4.5, to: 6.5 },
  { axis: 'x', at: 10, from: 0, to: 4.5, openings: [[1.2, 2.2, 'door', 'balconyDoor'], [2.7, 3.9, 'window']] },
  { axis: 'x', at: 11.4, from: 0, to: 4.5, openings: [[0.3, 4.2, 'window']] },
];

export interface Item {
  id: string; name: string; type: 'furniture' | 'appliance' | 'decor' | 'item'; model: string;
  x: number; z: number; y?: number; rot?: number; solid?: boolean; movable?: boolean;
}

const item = (id: string, name: string, type: Item['type'], model: string, x: number, z: number, extra: Partial<Item> = {}): Item =>
  ({ id, name, type, model, x, z, ...extra });
const solid = { solid: true };
const W = -Math.PI / 2, E = Math.PI / 2, N = Math.PI; // куда смотрит «лицо»

export const ITEMS: Item[] = [
  // гостиная
  item('sofa', 'Диван', 'furniture', 'sofa', 0.55, 2.3, { rot: E, ...solid }),
  item('tv', 'Телевизор', 'appliance', 'tv', 5.22, 3.55, { rot: W, ...solid }),
  item('radio', 'Радио', 'appliance', 'radio', 5.2, 4.15, { y: 0.46, rot: W }),
  item('tree', 'Ёлка', 'decor', 'tree', 4.7, 0.75, solid),
  item('garlandBox', 'Коробка с гирляндой', 'item', 'garlandBox', 3.75, 0.4),
  item('table', 'Праздничный стол', 'furniture', 'table', 3.5, 2.95, solid),
  item('carpet', 'Ковёр', 'decor', 'carpet', 2.6, 2.4),
  item('shelf', 'Полки', 'furniture', 'shelf', 0.62, 0.22, solid),
  item('speaker', 'Алиса', 'appliance', 'speaker', 0.35, 3.8, solid),
  item('plant', 'Фикус', 'decor', 'plant', 0.3, 4.2, solid),
  item('chandelier', 'Люстра', 'decor', 'chandelier', 2.6, 2.3, { y: 2.2 }),
  item('underpants', 'Трусы на люстре', 'item', 'underpants', 2.84, 2.3, { y: 2.1, movable: true }),
  item('radiator', 'Батарея', 'appliance', 'radiator', 2.2, 0.14),
  item('window_living', 'Окно гостиной', 'decor', 'none', 2.2, 0.12, { y: 1.5 }),
  item('clockWall', 'Часы', 'decor', 'clockWall', 0.6, 4.41, { y: 1.95, rot: N }),
  item('painting', 'Картина с котом', 'decor', 'painting', 0.09, 2.3, { y: 1.75, rot: E }),
  item('candle', 'Свеча', 'item', 'candle', 3.02, 3.2, { y: 0.775 }),
  // кухня
  item('fridge', 'Холодильник', 'appliance', 'fridge', 9.08, 3.9, solid),
  item('stove', 'Плита', 'appliance', 'stove', 9.1, 2.95, solid),
  item('board', 'Разделочная доска', 'item', 'board', 9.1, 2.18, solid),
  item('kitchenSink', 'Раковина', 'appliance', 'kitchenSink', 9.1, 1.32, solid),
  item('counter', 'Тумба', 'furniture', 'counter', 9.1, 0.55, solid),
  item('microwave', 'Микроволновка', 'appliance', 'microwave', 9.18, 0.45, { y: 0.91 }),
  item('pepper', 'Острый перец', 'item', 'pepper', 8.95, 0.8, { y: 0.91 }),
  item('kettle', 'Чайник', 'appliance', 'kettle', 9.2, 2.5, { y: 0.91 }),
  item('breadbox', 'Хлебница', 'item', 'breadbox', 9.2, 1.78, { y: 0.91 }),
  item('kitchenTable', 'Кухонный стол', 'furniture', 'kitchenTable', 7.2, 1.7, solid),
  item('bowl', 'Миска с оливье', 'item', 'bowl', 7.35, 1.7, { y: 0.79, movable: true }),
  item('mandarins', 'Мандарины', 'item', 'mandarins', 6.9, 1.6, { y: 0.79 }),
  item('champagne', 'Шампанское', 'item', 'champagne', 6.82, 1.93, { y: 0.79 }),
  item('bin', 'Мусорное ведро', 'item', 'bin', 5.85, 4.1, solid),
  item('calendar', 'Календарь', 'decor', 'calendar', 6.1, 0.09, { y: 1.6 }),
  item('window_kitchen', 'Окно кухни', 'decor', 'none', 7.4, 0.12, { y: 1.5 }),
  item('poster', 'Плакат', 'decor', 'poster', 5.59, 3.5, { y: 1.6, rot: E }),
  // коридор
  item('hallMirror', 'Зеркало в коридоре', 'decor', 'hallMirror', 0.09, 5.25, { rot: E }),
  item('basket', 'Корзина для вещей', 'item', 'basket', 0.4, 5.66, solid),
  item('cactus', 'Кактус', 'decor', 'cactus', 3.55, 5.82),
  item('switch_hall', 'Выключатель', 'item', 'switch_hall', 4.1, 4.6, { y: 1.3 }),
  item('shoes', 'Обувь', 'item', 'shoes', 7.3, 5.72),
  item('slippers', 'Тапки', 'item', 'slippers', 6.5, 5.45, { rot: 0.4, movable: true }),
  item('coatrack', 'Вешалка', 'furniture', 'coatrack', 9.2, 5.65, solid),
  item('umbrella', 'Зонт', 'item', 'umbrella', 9.3, 4.75),
  // спальня
  item('bed', 'Кровать', 'furniture', 'bed', 0.9, 8.65, solid),
  item('desk', 'Стол', 'furniture', 'desk', 4.1, 7.15, { rot: W, ...solid }),
  item('computer', 'Компьютер', 'appliance', 'computer', 4.22, 7.1, { y: 0.77, rot: W }),
  item('phone', 'Телефон', 'item', 'phone', 3.95, 7.55, { y: 0.775, rot: W }),
  item('globe', 'Глобус', 'decor', 'globe', 4.2, 6.65, { y: 0.77 }),
  item('piggybank', 'Копилка', 'item', 'piggybank', 3.95, 6.7, { y: 0.77 }),
  item('chair', 'Стул', 'furniture', 'chair', 3.4, 7.15, { rot: E, ...solid }),
  item('mirror', 'Большое зеркало', 'decor', 'mirror', 4.41, 8.6, { rot: W }),
  item('wardrobe', 'Шкаф', 'furniture', 'wardrobe', 3.85, 9.62, { rot: N, ...solid }),
  item('guitar', 'Гитара', 'item', 'guitar', 0.25, 6.4, { rot: E }),
  item('box', 'Коробка «разобрать в марте»', 'item', 'box', 0.4, 9.68, solid),
  item('window_bedroom', 'Окно спальни', 'decor', 'none', 0.12, 7.05, { y: 1.5 }),
  // туалет
  item('toilet', 'Унитаз', 'appliance', 'toilet', 5.5, 8.02, { rot: N, ...solid }),
  item('wcSink', 'Раковина в туалете', 'appliance', 'wcSink', 4.77, 7.15, { rot: E, ...solid }),
  item('duck', 'Резиновая уточка', 'item', 'duck', 4.73, 7.3, { y: 0.86 }),
  item('litterbox', 'Кошачий лоток', 'item', 'litterbox', 6.17, 6.55),
  item('toiletPaper', 'Туалетная бумага', 'item', 'toiletPaper', 6.34, 7.75, { y: 0.75, rot: W }),
  item('freshener', 'Освежитель', 'item', 'freshener', 6.28, 8.22),
  // балкон
  item('skis', 'Лыжи', 'item', 'skis', 0.25, 10.55, { rot: E }),
  item('sled', 'Санки', 'item', 'sled', 4.12, 10.75),
  item('jar', 'Банка огурцов', 'item', 'jar', 3.35, 11.15),
  item('balconyStool', 'Табурет с цветком', 'decor', 'balconyStool', 0.75, 11.1, solid),
  item('balconyWindow', 'Окно балкона', 'decor', 'none', 2.2, 11.3, { y: 1.45 }),
];

/** Где могут лежать вещи и мусор (точки свободны от мебели). */
export const SPOTS: [number, number][] = [
  [1.5, 1.2], [1.6, 3.6], [3.2, 1.0], [4.4, 1.9], [4.3, 4.0], [6.3, 3.3], [8.0, 3.2], [6.2, 0.8], [8.2, 1.0],
  [1.3, 5.3], [3.6, 5.2], [6.0, 5.1], [8.3, 4.95], [2.0, 6.9], [2.4, 8.6], [2.7, 9.4], [1.0, 7.0], [5.1, 6.8], [1.6, 10.7], [3.0, 10.5],
];

/** Узлы для перемещения кота, мыши и соседки. */
export const NAV_NODES: Record<string, [number, number]> = {
  living: [2.4, 2.0], living2: [4.3, 2.0], livingDoor: [2.75, 4.0], arch: [5.5, 2.05], kitchen: [6.2, 2.4], kitchen2: [8.2, 3.0], kitchenDoor: [7.25, 3.9],
  hallWest: [1.0, 5.25], hallA: [2.6, 5.25], hallB: [5.45, 5.25], hallC: [7.25, 5.25], hallDoor: [8.4, 5.3],
  bedDoor: [2.1, 6.3], bedroom: [2.3, 7.6], bedroom2: [2.5, 9.3], balconyDoor: [1.7, 9.8], balcony: [1.9, 10.7], toilet: [5.45, 6.9],
};
export const NAV_EDGES: [string, string][] = [
  ['living', 'living2'], ['living', 'livingDoor'], ['living2', 'arch'], ['arch', 'kitchen'], ['kitchen', 'kitchen2'], ['kitchen', 'kitchenDoor'], ['kitchen2', 'kitchenDoor'],
  ['livingDoor', 'hallA'], ['kitchenDoor', 'hallC'], ['hallWest', 'hallA'], ['hallA', 'hallB'], ['hallB', 'hallC'], ['hallC', 'hallDoor'],
  ['hallA', 'bedDoor'], ['bedDoor', 'bedroom'], ['bedroom', 'bedroom2'], ['bedroom2', 'balconyDoor'], ['balconyDoor', 'balcony'], ['hallB', 'toilet'],
];
