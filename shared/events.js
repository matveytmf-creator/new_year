import { DETAILS2, SCENARIO_RULES } from './details2.js';

// Все происшествия, реакции и мелочи описаны данными и проходят через одну систему событий.
//
// Поля правила:
//   id, title        — уникальный ID и название (видно в админке)
//   random: true     — выбирается планировщиком случайных происшествий (weight — относительный шанс)
//   on: 'NAME'       — реакция на игровое событие
//   if: [[param, op, value]] — условия (room, noise, satiety, timeLeft, chaos, mice…)
//   chance, cooldown, delay, max (раз за раунд), priority
//   duration         — длительность; в конце выполняется end; cancelOn отменяет досрочно
//   do / end         — последствия: ['sound', id] ['say', voiceId] ['toast', текст] ['face', выражение]
//                      ['meme', id] ['effect', id, сек] ['noise', n] ['param', имя, дельта]
//                      ['cat', команда] ['mouse', команда] ['obj', объект, анимация] ['lights', режим]
//                      ['tv', вкл] ['task', id] ['undo', id] ['shake', сила] ['emit', 'NAME']

// ── 1. Мелочи: появляются как действия у предметов ─────────────────────────
const d = (id, object, label, actions, extra = {}) =>
  ({ id: `d_${id}`, title: label, detail: true, object, label, on: `DETAIL:d_${id}`, do: actions, cooldown: 2, ...extra });

export const DETAILS = [
  d('underpants', 'chandelier', 'Дёрнуть трусы', [['obj', 'underpants', 'fall'], ['sound', 'whoosh'], ['face', 'confused'], ['toast', 'Трусы упали. Откуда они там — неизвестно.'], ['emit', 'EGG']], { max: 1 }),
  d('slipper', 'slippers', 'Пнуть тапок', [['obj', 'slippers', 'fly'], ['sound', 'kick'], ['toast', 'Тапок улетел под диван. Он так решил.'], ['noise', 8]]),
  d('tvOn', 'tv', 'Щёлкнуть телевизор', [['tv', 'toggle'], ['sound', 'click']]),
  d('tvHit', 'tv', 'Постучать по телевизору', [['sound', 'knock'], ['noise', 10], ['tv', 'static'], ['toast', 'Телевизор обиделся и показывает рябь.']]),
  d('sofaSit', 'sofa', 'Плюхнуться на диван', [['sound', 'spring'], ['face', 'joy'], ['param', 'stamina', 100], ['toast', 'Пружина застонала. Силы вернулись.']], { cooldown: 25 }),
  d('sofaCoins', 'sofa', 'Пошарить под подушками', [['sound', 'coin'], ['toast', 'Три рубля, пульт от прошлого телевизора и мандариновая корка.'], ['emit', 'EGG']], { max: 1 }),
  d('clock', 'clockWall', 'Посмотреть на часы', [['sound', 'tick'], ['toast', 'На часах 25:71. Значит, ещё успеваем.'], ['face', 'confused']]),
  d('plant', 'plant', 'Полить фикус', [['sound', 'water'], ['toast', 'Фикус благодарен. Или это был не фикус.']]),
  d('piano', 'radio', 'Включить радио', [['sound', 'radio'], ['toast', '«…пробки в девять баллов, а вы ещё не нарезали салат…»']]),
  d('radiator', 'radiator', 'Постучать по батарее в ответ', [['sound', 'knock'], ['noise', 30], ['say', 'n_hey'], ['face', 'panic'], ['toast', 'Это была плохая идея.']]),
  d('window', 'window_living', 'Помахать в окно', [['sound', 'whistle'], ['toast', 'Дед с собакой помахал в ответ. Собака — нет.']]),
  d('fridgeLook', 'fridge', 'Заглянуть в холодильник', [['sound', 'fridge'], ['emit', 'FRIDGE_OPENED']], { cooldown: 0.6 }),
  d('fridgeMagnet', 'fridge', 'Поправить магнит', [['sound', 'click'], ['toast', 'Магнит «Анапа-2009» снова кривой.']]),
  d('kettle', 'kettle', 'Поставить чайник', [['sound', 'kettle'], ['toast', 'Чайник шумит так, будто взлетает.'], ['noise', 6]], { cooldown: 15 }),
  d('micro', 'microwave', 'Нажать «разморозка»', [['sound', 'microwave'], ['toast', 'Пик. Пик. Пик. Внутри ничего не было.']]),
  d('bread', 'breadbox', 'Открыть хлебницу', [['sound', 'door'], ['toast', 'Внутри зарядка от телефона. Хлеба нет.'], ['emit', 'EGG']], { max: 1 }),
  d('pepper', 'pepper', 'Съесть перец «Огонь преисподней»', [['emit', 'SPICY_FOOD_EATEN']], { cooldown: 25 }),
  d('calendar', 'calendar', 'Оторвать листок календаря', [['sound', 'paper'], ['toast', 'Под 31 декабря — ещё одно 31 декабря.'], ['emit', 'EGG']], { max: 1 }),
  d('pickles', 'jar', 'Взять огурчик из банки', [['sound', 'crunch'], ['param', 'satiety', 10], ['face', 'joy']], { cooldown: 8 }),
  d('skis', 'skis', 'Потрогать лыжи', [['sound', 'clatter'], ['noise', 14], ['toast', 'Лыжи упали. Они ждали этого с 1998 года.'], ['obj', 'skis', 'fall']]),
  d('sled', 'sled', 'Позвенеть санками', [['sound', 'bells'], ['toast', 'Санки напомнили, что на улице +4 и грязь.']]),
  d('lookOut', 'balconyWindow', 'Высунуться с балкона', [['sound', 'fireworks'], ['toast', 'Кто-то уже запускает салют. Торопыга.'], ['face', 'surprise']]),
  d('bed', 'bed', 'Прилечь «на минуточку»', [['effect', 'sleep', 6], ['sound', 'snore'], ['toast', 'Шесть секунд сна — как новый человек.'], ['param', 'stamina', 100]], { cooldown: 30 }),
  d('pillow', 'bed', 'Взбить подушку', [['sound', 'thud'], ['obj', 'bed', 'bounce'], ['toast', 'Из подушки вылетел носок.']]),
  d('wardrobe', 'wardrobe', 'Открыть шкаф', [['obj', 'wardrobe', 'shake'], ['sound', 'clatter'], ['toast', 'Шкаф вернул всё, что в него запихивали.'], ['noise', 9]]),
  d('guitar', 'guitar', 'Бренькнуть на гитаре', [['sound', 'guitar'], ['noise', 12], ['cat', 'meow']]),
  d('globe', 'globe', 'Крутануть глобус', [['sound', 'whoosh'], ['obj', 'globe', 'spin'], ['toast', 'Выпала Антарктида. Там тоже режут оливье.']]),
  d('piggy', 'piggybank', 'Потрясти копилку', [['sound', 'coin'], ['obj', 'piggybank', 'shake'], ['toast', 'Звенит одна монета. Она напугана.']]),
  d('monitor', 'computer', 'Подвигать мышку компьютера', [['sound', 'click'], ['toast', 'Обновление 3%. Осталось 4 часа.']]),
  d('shoes', 'shoes', 'Расставить обувь', [['sound', 'thud'], ['toast', 'Один ботинок всё равно смотрит в стену.'], ['param', 'cleanliness', 3]], { cooldown: 20 }),
  d('coat', 'coatrack', 'Надеть шапку-ушанку', [['sound', 'whoosh'], ['face', 'joy'], ['obj', 'coatrack', 'shake'], ['toast', 'В шапке всё выглядит срочнее.'], ['emit', 'EGG']], { max: 1 }),
  d('peephole', 'frontDoor', 'Посмотреть в глазок', [['sound', 'creak'], ['toast', 'Глазок смотрит на вас с той стороны… а, это курьер перепутал дверь.'], ['face', 'surprise']]),
  d('umbrella', 'umbrella', 'Открыть зонт дома', [['sound', 'whoosh'], ['obj', 'umbrella', 'spin'], ['param', 'chaos', 10], ['toast', 'Плохая примета. Хаос растёт.']]),
  d('flush', 'toiletPaper', 'Размотать туалетную бумагу', [['sound', 'paper'], ['obj', 'toiletPaper', 'spin'], ['toast', 'Рулон теперь вдвое меньше, а радости — вдвое больше.']]),
  d('duck', 'duck', 'Пискнуть уткой', [['sound', 'squeak'], ['obj', 'duck', 'bounce'], ['cat', 'look']]),
  d('spray', 'freshener', 'Пшикнуть освежителем «Ёлка»', [['sound', 'spray'], ['toast', 'Теперь пахнет лесом, в котором кто-то был.']]),
  d('tap', 'wcSink', 'Открыть кран', [['sound', 'water'], ['toast', 'Кран сначала кашлянул.']]),
  d('switch', 'switch_hall', 'Щёлкнуть выключатель', [['sound', 'click'], ['emit', 'SWITCH_FLIPPED']], { cooldown: 0.3 }),
  d('mandarin', 'mandarins', 'Съесть мандарин', [['sound', 'crunch'], ['param', 'satiety', 8], ['face', 'joy'], ['toast', 'Запахло Новым годом.']], { cooldown: 6 }),
  d('champagne', 'champagne', 'Потрясти шампанское', [['sound', 'pop'], ['shake', 0.5], ['noise', 18], ['face', 'panic'], ['toast', 'Пробка сделала два рикошета.']], { max: 2 }),
  d('cactus', 'cactus', 'Погладить кактус вместо кота', [['sound', 'ouch'], ['face', 'hurt'], ['toast', 'Это не кот.'], ['emit', 'EGG']]),
];

// ── 2. Случайные происшествия ──────────────────────────────────────────────
const r = (id, title, actions, extra = {}) =>
  ({ id: `r_${id}`, title, random: true, weight: 1, cooldown: 90, do: actions, ...extra });

export const INCIDENTS = [
  r('tvSelf', 'Телевизор включился сам', [['tv', 'on'], ['sound', 'static'], ['toast', 'Телевизор включился сам. Там уже кто-то поздравляет.']], { duration: 12, end: [['tv', 'off']] }),
  r('blink', 'Свет мигает', [['lights', 'flicker'], ['sound', 'buzz'], ['toast', 'Свет мигает. Проводка празднует раньше всех.']], { duration: 5, end: [['lights', 'normal']] }),
  r('fridgeNoise', 'Холодильник рычит', [['sound', 'growl'], ['obj', 'fridge', 'shake'], ['toast', 'Холодильник издал звук, которого в нём быть не должно.']]),
  r('phoneSpam', 'Странное уведомление', [['sound', 'notify'], ['toast', '📱 «Мама: ты ел?»']], { cooldown: 40, weight: 1.5 }),
  r('phoneBank', 'Уведомление из банка', [['sound', 'notify'], ['toast', '📱 «Банк: одобрен кредит на оливье»']]),
  r('phoneNeighbor', 'Сообщение из домового чата', [['sound', 'notify'], ['toast', '📱 «Чат дома: КТО ТОПАЕТ»']], { if: [['noise', '>', 15]] }),
  r('catTable', 'Кот сел на стол', [['cat', 'table'], ['toast', 'Кот сел на праздничный стол и смотрит прямо на вас.']]),
  r('catBlock', 'Кот занял проход', [['cat', 'block'], ['toast', 'Кот лёг поперёк прохода. Принципиально.']], { duration: 14, end: [['cat', 'roam']] }),
  r('catStare', 'Кот смотрит в камеру', [['cat', 'stare'], ['sound', 'sting']], { duration: 4, end: [['cat', 'roam']] }),
  r('mouseSteal', 'Мышь уносит игрушку', [['mouse', 'steal'], ['sound', 'squeak'], ['toast', 'Мышь уволокла ёлочную игрушку.']]),
  r('mouseTable', 'Мышь на кухонном столе', [['mouse', 'table'], ['sound', 'squeak'], ['toast', 'Мышь гуляет по кухонному столу, как по своему.']]),
  r('chase', 'Мышь гоняет кота', [['mouse', 'chaseCat'], ['cat', 'flee'], ['toast', 'Мышь бежит за котом. Так и живём.']], { duration: 9, end: [['cat', 'roam'], ['mouse', 'roam']] }),
  r('saladCrash', 'Погоня и миска салата', [['mouse', 'table'], ['cat', 'chaseMouse'], ['emit', 'SALAD_CHASE']], { if: [['done:stir', '==', true]], max: 1, delay: 0.5, weight: 1.2 }),
  r('garlandTangle', 'Гирлянда запуталась снова', [['undo', 'garland'], ['sound', 'zap'], ['toast', 'Гирлянда запуталась обратно. Без посторонней помощи.']], { if: [['done:garland', '==', true]], max: 1 }),
  r('ornamentFall', 'Упала ёлочная игрушка', [['sound', 'glass'], ['obj', 'tree', 'ornamentFall'], ['toast', 'С ёлки упал шар. Разбился с достоинством.']]),
  r('puddle', 'Где-то разлилась вода', [['task', 'floor'], ['sound', 'water'], ['toast', 'Что-то куда-то вылилось. Найдите лужу.']], { max: 1 }),
  r('neighbors', 'Звуки из соседней квартиры', [['sound', 'drill'], ['toast', 'Сосед слева сверлит. 31 декабря. Железный человек.']]),
  r('choir', 'Соседи запели', [['sound', 'choir'], ['toast', 'Сверху репетируют «В лесу родилась ёлочка». Мимо.']]),
  r('alisaRandom', 'Алиса заговорила сама', [['say', 'a_random']], { cooldown: 35, weight: 1.6 }),
  r('alisaSong', 'Алиса сама меняет песню', [['emit', 'MUSIC_NEXT'], ['say', 'a_mood']], { cooldown: 120 }),
  r('doorbell', 'Звонок в дверь', [['sound', 'doorbell'], ['toast', 'Звонок. За дверью никого, только пакет с чужими пельменями.'], ['cat', 'meow']], { max: 2 }),
  r('clockLie', 'Часы показывают не то', [['obj', 'clockWall', 'spin'], ['sound', 'tick'], ['toast', 'Стрелки побежали назад. Приятно, но неправда.']]),
  r('sockFly', 'Носок оказался не там', [['obj', 'sock_travel', 'teleport'], ['toast', 'Носок оказался на люстре в спальне. Вопросов нет.']], { max: 2 }),
  r('distract', 'Персонаж отвлёкся', [['effect', 'distracted', 4], ['face', 'confused'], ['toast', 'Вы задумались, зачем вообще пришли в эту комнату.']], { max: 2 }),
  r('window', 'Окно распахнулось', [['sound', 'wind'], ['shake', 0.2], ['toast', 'Окно распахнулось. Мандарины замёрзли.']]),
  r('sneeze', 'Чих от мишуры', [['sound', 'sneeze'], ['shake', 0.6], ['noise', 14], ['face', 'surprise']]),
];

// ── 3. Реакции на то, что делает игрок ─────────────────────────────────────
const on = (id, title, trigger, actions, extra = {}) => ({ id: `x_${id}`, title, on: trigger, do: actions, ...extra });

export const REACTIONS = [
  on('rocket', 'Ракетная тяга', 'SPICY_FOOD_EATEN', [['effect', 'rocket', 'rocketSeconds'], ['sound', 'rocketStart'], ['face', 'panic'], ['say', 'a_rocket'], ['toast', 'РАКЕТНАЯ ТЯГА! Зажмите спринт.']], { priority: 10 }),
  on('knock1', 'Стук по батарее', 'NOISE_WARN_1', [['sound', 'radiator'], ['toast', 'Бам! Бам! Снизу стучат по батарее. Ходите тише.'], ['face', 'surprise']], { priority: 8 }),
  on('knock2', 'Недовольный голос снизу', 'NOISE_WARN_2', [['sound', 'radiator'], ['say', 'n_quiet'], ['toast', 'Соседка теряет терпение.'], ['face', 'panic']], { priority: 8 }),
  on('coming', 'Соседка идёт', 'NEIGHBOR_COMING', [['say', 'n_coming'], ['sound', 'stairs'], ['toast', 'Соседка поднимается! Замрите или идите шагом.'], ['face', 'panic']], { priority: 9 }),
  on('gone', 'Соседка ушла', 'NEIGHBOR_GONE', [['say', 'n_gone'], ['toast', 'Шаги на лестнице удаляются. Фух.'], ['face', 'joy']]),
  on('fridge3', 'Алиса про холодильник', 'FRIDGE_OPENED_3', [['say', 'a_fridge']], { cooldown: 20 }),
  on('fridge6', 'Алиса про холодильник всерьёз', 'FRIDGE_OPENED_6', [['say', 'a_fridge2'], ['emit', 'EGG']], { max: 1 }),
  on('switch', 'Выключатель с характером', 'SWITCH_FLIPPED', [['lights', 'toggle']], { chance: 0.6 }),
  on('toe', 'Удар мизинцем', 'TOE_HIT', [['effect', 'toe', 10], ['sound', 'toe'], ['face', 'hurt'], ['shake', 0.7], ['noise', 20]], { cooldown: 25, priority: 7 }),
  on('fall', 'Падение', 'PLAYER_FELL', [['sound', 'fall'], ['face', 'hurt'], ['noise', 30], ['shake', 1]], { cooldown: 5, priority: 7 }),
  on('treeFall', 'Ёлка упала', 'TREE_FELL', [['obj', 'tree', 'topple'], ['sound', 'treeFall'], ['face', 'panic'], ['undo', 'tree'], ['noise', 35], ['toast', 'Ёлка легла. Поднимите и нарядите заново.']], { priority: 9 }),
  on('salad', 'Салат на полу', 'SALAD_CHASE', [['sound', 'glass'], ['obj', 'bowl', 'fall'], ['undo', 'salad'], ['undo', 'stir'], ['noise', 20], ['toast', 'Кот погнался за мышью и снёс миску. Оливье — заново.']], { delay: 2.5, priority: 8 }),
  on('tiktokCat', 'Кот хулиганит, пока вы в телефоне', 'TIKTOK_LONG', [['cat', 'mischief'], ['sound', 'clatter'], ['undo', 'table'], ['toast', 'Пока вы листали, кот разорил праздничный стол.'], ['param', 'chaos', 15]], { max: 1 }),
  on('mirror', 'Рожи в зеркале', 'MIRROR_STARE', [['emit', 'MIRROR_FACES'], ['sound', 'boing'], ['toast', 'Отражение корчит рожи без вашего разрешения.']], { cooldown: 25 }),
  on('gigachad', 'Гигачад в зеркале', 'GIGACHAD', [['sound', 'gigachad'], ['face', 'surprise'], ['emit', 'EGG']], { cooldown: 40 }),
  on('trashWindow', 'Мусор в окно', 'TRASH_OUT_WINDOW', [['sound', 'whistle'], ['param', 'chaos', 20], ['say', 'n_trash'], ['task', 'neighborSorry'], ['toast', 'Прохожий Валера принёс пакет обратно. Теперь его два.']], { delay: 0.4 }),
  on('deaf', 'Громкость на максимум', 'VOLUME_MAX', [['effect', 'deaf', 8], ['say', 'a_max'], ['face', 'panic'], ['shake', 1], ['emit', 'LOSE_DEAF']], { max: 1, priority: 10 }),
  on('catCalm', 'Кот замурлыкал', 'CAT_CALMED', [['sound', 'purr'], ['face', 'joy'], ['toast', 'Кот доволен. Ненадолго.']]),
  on('catFail', 'Кот не успокоился', 'CAT_FAILED', [['sound', 'hiss'], ['face', 'annoyed'], ['toast', 'Не успели. Кот продолжает орать.'], ['param', 'catIrritation', 15]]),
  on('rocketEnd', 'Двигатель заглох', 'EFFECT_END:rocket', [['sound', 'rocketStop'], ['face', 'tired'], ['toast', 'Топливо кончилось. Ноги гудят.']]),
  on('tired', 'Отдышка', 'EXHAUSTED', [['sound', 'pant'], ['face', 'tired']], { cooldown: 8 }),
  on('hungry', 'Урчит живот', 'HUNGRY', [['sound', 'growl'], ['face', 'tired'], ['toast', 'Живот урчит. Мандарин бы.']], { cooldown: 90 }),
  on('halfTime', 'Половина времени', 'TIME_HALF', [['say', 'a_half']]),
  on('oneMinute', 'Осталась минута', 'TIME_MINUTE', [['say', 'a_minute'], ['sound', 'alarm'], ['face', 'panic']]),
];

export const RULES = [...DETAILS, ...DETAILS2, ...INCIDENTS, ...SCENARIO_RULES, ...REACTIONS];
