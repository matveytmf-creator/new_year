// Реестр ресурсов и мемных событий. Свои картинки, звуки и видео кладутся в public/ под этими ID
// (см. public/memes/README.md) или загружаются в админке. Пока файла нет — нейтральная заглушка.

const A = (id, kind, folder, title) => ({ id, kind, folder, title });
export const ASSET_EXTS = { image: ['webp', 'png', 'jpg', 'jpeg', 'gif'], sound: ['mp3', 'ogg', 'wav', 'm4a'], video: ['mp4', 'webm'] };
export const ASSET_LIST = [
  A('CAT_POSE_01', 'image', 'memes/cat', 'Кот перекатился на бок'),
  A('CAT_POSE_02', 'image', 'memes/cat', 'Кот смотрит прямо в камеру'),
  A('CAT_POSE_03', 'image', 'memes/cat', 'Кот-буханка'),
  A('CAT_POSE_04', 'image', 'memes/cat', 'Кот чешется'),
  A('CAT_POSE_05', 'image', 'memes/cat', 'Кот соскользнул с дивана'),
  A('PLAYER_REACTION_01', 'image', 'memes/player', 'Реакция Матвея на мизинец'),
  A('PLAYER_REACTION_02', 'image', 'memes/player', 'Матвей фейспалмит'),
  A('PLAYER_FALL_01', 'image', 'memes/player', 'Матвей на полу'),
  A('REACTION_SURPRISE', 'image', 'memes/reactions', 'Общая реакция «удивление»'),
  A('SCENE_CARD_01', 'image', 'memes/scenes', 'Картинка для самостоятельной вставки'),
  A('MEME_SOUND_01', 'sound', 'sounds/memes', 'Звук к позе кота'),
  A('MEME_SOUND_02', 'sound', 'sounds/memes', 'Звук к реакции Матвея'),
  A('WALTZ_SCENE_SOUND', 'sound', 'sounds/scenes', 'Музыка кошачьего вальса'),
  A('FINAL_GREETING_VIDEO', 'video', 'videos/final', 'Видеопоздравление в финале (даёт заказчик)'),
  A('CUTSCENE_VIDEO_01', 'video', 'videos/cutscenes', 'Своё видео вместо сцены с Гигачадом'),
];
export const ASSET_BY_ID = Object.fromEntries(ASSET_LIST.map((a) => [a.id, a]));

/** Анимации, которые можно назначить мемному событию и проверить в репетиции. */
export const REHEARSAL = {
  cat: ['roll', 'camera', 'loaf', 'wash', 'scratch', 'stretch', 'yawn', 'blink', 'slip', 'knock', 'jump', 'beg', 'headTurn', 'skid', 'splat'],
  player: ['toeHop', 'fall', 'facepalm', 'shrug', 'dab', 'tpose', 'flex', 'sigma', 'griddy', 'dance', 'thinker', 'heart', 'surrender', 'point', 'wave', 'scratchHead', 'rubFace', 'stretch', 'relief', 'flinch'],
};

/**
 * Мемное событие. trigger — событие игровой шины; type: 'sync' — картинка появляется рядом с анимацией
 * и не останавливает игру; 'card' — короткая вставка на весь экран с паузой.
 */
const M = (id, type, trigger, o) => ({ id, type, trigger, chance: 1, priority: 1, seconds: 2.2, cooldown: 30, face: 'surprise', bg: '#3a6ea5', sound: 'memeBonk', ...o });

export const MEME_EVENTS = [
  // ── синхронные: поза в игре + фотография рядом ──
  M('cat_roll', 'sync', 'CAT_ACT:roll', { actor: 'cat', anim: 'roll', image: 'CAT_POSE_01', sound: 'MEME_SOUND_01', fallback: 'dazzle', title: 'ЖИДКОСТЬ', sub: 'кот.exe растёкся', chance: 0.7, seconds: 3 }),
  M('cat_camera', 'sync', 'CAT_ACT:camera', { actor: 'cat', anim: 'camera', image: 'CAT_POSE_02', sound: 'MEME_SOUND_01', fallback: 'boom', title: 'ЛОМБАРДНЫЙ ВЗГЛЯД', sub: 'он всё видел', chance: 0.7, seconds: 3 }),
  M('cat_loaf', 'sync', 'CAT_ACT:loaf', { actor: 'cat', anim: 'loaf', image: 'CAT_POSE_03', sound: 'MEME_SOUND_01', fallback: 'rimshot', title: 'ХЛЕБ', sub: 'свежая выпечка', chance: 0.5, seconds: 3 }),
  M('cat_wash', 'sync', 'CAT_ACT:scratch', { actor: 'cat', anim: 'scratch', image: 'CAT_POSE_04', sound: 'MEME_SOUND_01', fallback: 'rimshot', title: 'ГИГИЕНА', sub: 'к празднику готов', chance: 0.25, seconds: 2.5 }),
  M('cat_slip', 'sync', 'CAT_ACT:slip', { actor: 'cat', anim: 'slip', image: 'CAT_POSE_05', sound: 'MEME_SOUND_01', fallback: 'scratch', title: 'ПАРКУР', sub: '10/10, судьи плачут', seconds: 3, priority: 3 }),
  M('player_toe', 'sync', 'TOE_HIT', { actor: 'player', anim: 'toeHop', image: 'PLAYER_REACTION_01', sound: 'MEME_SOUND_02', fallback: 'boom', title: 'УРОН: ЭМОЦИОНАЛЬНЫЙ', sub: '−100 к мизинцу', face: 'hurt', seconds: 2.6, priority: 2 }),
  M('player_facepalm', 'sync', 'CAT_FAILED', { actor: 'player', anim: 'facepalm', image: 'PLAYER_REACTION_02', sound: 'MEME_SOUND_02', fallback: 'crickets', title: 'НУ ТАКОЕ', sub: 'минус вайб', face: 'annoyed', seconds: 2.4 }),
  // ── вставки ──
  M('toe', 'card', 'TOE_HIT', { title: 'МИЗИНЕЦ!!!', sub: 'он знал, на что шёл', face: 'hurt', sound: 'memeSad', bg: '#e8473f', chance: 0.5 }),
  M('fall', 'card', 'PLAYER_FELL', { title: 'ПОЛ ПОБЕДИЛ', sub: 'гравитация 1 : 0', face: 'confused', image: 'PLAYER_FALL_01' }),
  M('rocket', 'card', 'SPICY_FOOD_EATEN', { title: 'ПОЕХАЛИ', sub: 'перец был не сладкий', face: 'panic', sound: 'memeHorn', bg: '#f28c28', priority: 3 }),
  M('tree', 'card', 'TREE_FELL_CARD', { title: 'F', sub: 'ёлочка, покойся с миром', face: 'panic', sound: 'memeSad', bg: '#1f6b45', priority: 5 }),
  M('salad', 'card', 'SALAD_HIT', { title: 'ОЛИВЬЕ ВСЁ', sub: 'помним, любим, режем', sound: 'memeSad', bg: '#7a4fa3', priority: 3 }),
  M('window', 'card', 'TRASH_OUT_WINDOW', { title: 'БУМЕРАНГ', sub: 'мусор всегда возвращается', bg: '#2f7f86' }),
  M('deaf', 'card', 'VOLUME_MAX', { title: 'ЧЕГО?!', sub: 'ЧЕГО ГОВОРИШЬ?!', face: 'panic', sound: 'memeHorn', bg: '#c2255c', priority: 10, cooldown: 0, required: true }),
  M('fridge', 'card', 'FRIDGE_OPENED_6', { title: 'ОПЯТЬ?', sub: 'холодильник устал', face: 'annoyed', bg: '#4a5568' }),
  M('cactus', 'card', 'DETAIL:d_cactus', { title: 'КОЛЮЧИЙ КОТ', sub: 'не мурчит, зараза', face: 'hurt', sound: 'memeSad', bg: '#5c8a2e', chance: 0.6 }),
  M('pop', 'card', 'DETAIL:d_champagne', { title: 'ПОРАНЬШЕ', sub: 'с Новым годом (нет)', sound: 'memeHorn', bg: '#b8860b' }),
  M('neighbor', 'card', 'NEIGHBOR_HIT', { title: 'СКАЛКА', sub: 'тишина — золото', face: 'panic', bg: '#6b2d2d', priority: 10, cooldown: 0, required: true }),
  M('catwin', 'card', 'CAT_CALMED', { title: 'МУР', sub: 'контракт продлён', face: 'joy', sound: 'purr', bg: '#c77d4f', chance: 0.35 }),
  M('sixseven', 'card', 'TIME_SIX_SEVEN', { title: '6 7', sub: 'никто не знает почему', face: 'joy', sound: 'rimshot', bg: '#6c3bd1', cooldown: 600 }),
  M('pov', 'card', 'FRIDGE_OPENED_3', { title: 'POV:', sub: 'ты открыл холодильник «просто посмотреть»', face: 'idle', sound: 'boom', bg: '#22262f', chance: 0.6 }),
  M('npc', 'card', 'MIRROR_FACES', { title: 'NPC MODE', sub: '«ой, спасибо за розочку»', face: 'joy', sound: 'memeHorn', bg: '#d6336c', chance: 0.6 }),
  M('sigma', 'card', 'ALL_MAIN_DONE', { title: 'СИГМА УБОРКИ', sub: 'grindset 31 декабря', face: 'joy', sound: 'boom', bg: '#14141c', image: 'SCENE_CARD_01' }),
  M('cringe', 'card', 'LONG_SCROLL', { title: 'КРИНЖ', sub: 'ты листаешь, а курица сырая', face: 'annoyed', sound: 'crickets', bg: '#495057' }),
  M('baza', 'card', 'DETAIL:d_mandarin', { title: 'ЭТО БАЗА', sub: 'мандарин = Новый год', face: 'joy', sound: 'dazzle', bg: '#e8590c', chance: 0.3 }),
];

export const MEMES = Object.fromEntries(MEME_EVENTS.map((m) => [m.id, m]));
