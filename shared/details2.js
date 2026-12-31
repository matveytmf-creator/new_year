// Пакет №2: интерактивные мелочи и скрытые сценарии. Формат тот же, что в events.js.
// Дополнительные последствия: ['matvey', id реплики], ['anim', жест Матвея], ['wobble', объект],
// ['flap', дверца], ['drop', объект], ['album', подпись], ['alisa', id реплики], ['scenario', id].

const d = (id, object, label, actions, extra = {}) =>
  ({ id: `d_${id}`, title: label, detail: true, object, label, on: `DETAIL:d_${id}`, do: actions, cooldown: 4, ...extra });
const say = (text) => ['toast', text];

export const DETAILS2 = [
  d('paintingTilt', 'painting', 'Поправить картину', [['wobble', 'painting'], ['sound', 'creak'], say('Теперь криво в другую сторону. Симметрия.'), ['anim', 'thinker']]),
  d('paintingLook', 'painting', 'Посмотреть в глаза нарисованному коту', [['sound', 'boom'], say('Он моргнул первым. Нет, вторым.'), ['cat', 'stare'], ['matvey', 'm_weird']], { max: 1 }),
  d('posterRead', 'poster', 'Перечитать плакат', [say('«Сохраняй спокойствие и режь дальше». Мудро.'), ['anim', 'thinker'], ['param', 'mood', 6]]),
  d('posterDab', 'poster', 'Поклясться на плакате', [['anim', 'dab'], ['sound', 'rimshot'], say('Клятва дана. Огурец свидетель.'), ['album', 'Клятва на огурце']]),
  d('chairSpin', 'chair', 'Крутануться на стуле', [['anim', 'surrender'], ['sound', 'whoosh'], ['wobble', 'chair'], ['shake', 0.3], say('Уи-и-и. Взрослый человек, между прочим.'), ['album', 'Взрослый человек крутится на стуле']]),
  d('chairSit', 'chair', 'Присесть «на дорожку»', [['anim', 'sit'], ['param', 'stamina', 100], say('Посидели. Никуда не едем, но традиция.')], { cooldown: 25 }),
  d('boxKick', 'box', 'Пнуть «разобрать в марте»', [['wobble', 'box'], ['sound', 'thud'], ['sound', 'squeak'], say('Из коробки пискнули. Март отменяется.'), ['mouse', 'roam']]),
  d('boxLabel', 'box', 'Прочитать, что в коробке', [say('«Провода. Ещё провода. Один провод от неизвестно чего».'), ['sound', 'paper']]),
  d('tvChannel', 'tv', 'Переключить канал', [['tv', 'weird'], ['sound', 'static'], say('По всем каналам — оливье крупным планом.')], { cooldown: 3 }),
  d('sofaRemote', 'sofa', 'Найти пульт в подушках', [['sound', 'spring'], ['anim', 'pickUp'], say('Пульт провалился глубже. Он ушёл в другое измерение.'), ['matvey', 'm_miss']]),
  d('bedJump', 'bed', 'Прыгнуть на кровать', [['sound', 'spring'], ['shake', 0.6], ['wobble', 'bed'], ['anim', 'tpose'], say('Десять из десяти. Кровать подала жалобу.'), ['noise', 22], ['album', 'Олимпийский прыжок на кровать']], { cooldown: 15 }),
  d('globeTravel', 'globe', 'Выбрать отпуск на глобусе', [['obj', 'globe', 'spin'], ['sound', 'whoosh'], say('Палец попал в кухню. Отпуск: кухня, все включено.')]),
  d('mirrorPose', 'mirror', 'Позировать перед зеркалом', [['anim', 'flex'], ['matvey', 'm_mirror'], ['sound', 'dazzle'], ['album', 'Фотосессия перед зеркалом без фотографа']]),
  d('mirrorWink', 'mirror', 'Подмигнуть отражению', [['anim', 'heart'], say('Отражение сделало сердечко. Вы — нет. Или да.'), ['sound', 'boing']]),
  d('hallPose', 'hallMirror', 'Проверить причёску', [['anim', 'scratchHead'], say('Причёска: «ветер, шапка, 31 декабря».'), ['matvey', 'm_mirror']]),
  d('hatOn', 'coatrack', 'Примерить мамину шубу', [['anim', 'sigma'], ['obj', 'coatrack', 'shake'], say('Вы выглядите как директор Нового года.'), ['sound', 'dazzle'], ['album', 'Директор Нового года']]),
  d('doorKnock', 'frontDoor', 'Постучать самому себе', [['sound', 'knock'], ['anim', 'knock'], say('Никто не открыл. Вы же внутри.'), ['noise', 10]]),
  d('stoveSniff', 'stove', 'Понюхать духовку', [['anim', 'lean'], say('Пахнет праздником и немного паникой.'), ['matvey', 'm_food'], ['flap', 'counter']]),
  d('kettleTalk', 'kettle', 'Поговорить с чайником', [say('Чайник выслушал и закипел от возмущения.'), ['sound', 'kettle'], ['anim', 'talk']], { cooldown: 20 }),
  d('sinkSing', 'kitchenSink', 'Спеть в кран', [['sound', 'water'], ['anim', 'dance'], say('Акустика как в консерватории. Соседи не оценили.'), ['noise', 14]], { cooldown: 12 }),
  d('sponge', 'kitchenSink', 'Выжать губку', [['sound', 'splash'], say('Губка помнит борщ 2019 года.')]),
  d('cupboard', 'counter', 'Открыть тумбу', [['flap', 'counter'], ['sound', 'cabinet'], ['drop', 'counter'], ['sound', 'clink'], say('Из тумбы выпала ложка. Это к гостю. К ещё одному.')]),
  d('underSink', 'kitchenSink', 'Заглянуть под раковину', [['flap', 'kitchenSink'], ['sound', 'cabinet'], ['anim', 'crouch'], ['mouse', 'peek'], say('Там кто-то живёт и не платит.')]),
  d('micEmpty', 'microwave', 'Заглянуть в микроволновку', [['sound', 'beep'], say('Пусто. Но она всё равно пищит. Из принципа.'), ['anim', 'inspect']]),
  d('boardTap', 'board', 'Отбить ритм ножом', [['sound', 'chop'], ['sound', 'rimshot'], ['anim', 'dance'], say('Ту-дум-тс. Шеф в ударе.')], { cooldown: 10 }),
  d('tableTaste', 'table', 'Стащить что-нибудь со стола', [['sound', 'crunch'], ['param', 'satiety', 10], ['matvey', 'm_food'], say('Гости не заметят. Гости всегда замечают.'), ['cat', 'look']], { cooldown: 15 }),
  d('treeSmell', 'tree', 'Понюхать ёлку', [['anim', 'lean'], ['wobble', 'tree', 0.4], ['sound', 'bells'], say('Пахнет ёлкой. Подтверждено экспертом.')], { cooldown: 15 }),
  d('garlandListen', 'garlandBox', 'Прислушаться к коробке', [['sound', 'zap'], say('Гирлянда внутри завязывается обратно. Прямо сейчас.'), ['matvey', 'm_garland']]),
  d('shelfBook', 'shelf', 'Достать книгу с верхней полки', [['anim', 'reachHigh'], ['drop', 'shelf'], ['sound', 'thud'], say('Упала «Как всё успеть». Нечитаная.'), ['matvey', 'm_miss'], ['album', 'Битва с верхней полкой']]),
  d('shelfPhoto', 'shelf', 'Посмотреть семейное фото', [['anim', 'inspect'], say('Матвей, 6 лет, в костюме зайца. Уши великоваты до сих пор.'), ['param', 'mood', 10]]),
  d('radiatorWarm', 'radiator', 'Погреть руки', [['anim', 'use'], say('Тепло. Можно остаться тут жить.'), ['param', 'stamina', 100]], { cooldown: 30 }),
  d('radioDance', 'radio', 'Покрутить ручку радио', [['sound', 'radio'], ['anim', 'griddy'], ['sound', 'bells'], say('Поймали станцию «Праздничный гридди».'), ['album', 'Гридди под радио']], { cooldown: 20 }),
  d('plantTalk', 'plant', 'Поздравить фикус', [['anim', 'wave'], say('Фикус тронут до корней.'), ['wobble', 'plant']]),
  d('cactusStare', 'cactus', 'Дуэль взглядов с кактусом', [['anim', 'sigma'], ['sound', 'sting'], say('Ничья. Кактус тоже не моргает.')], { cooldown: 20 }),
  d('piggyWhisper', 'piggybank', 'Пообещать копилке начать копить', [say('Копилка слышала это в прошлом году.'), ['sound', 'coin'], ['anim', 'shrug']]),
  d('duckDrama', 'duck', 'Уронить уточку', [['drop', 'duck'], ['sound', 'squeakToy'], ['sound', 'sting'], say('Уточка выжила. Морально — не уверена.'), ['matvey', 'm_weird']]),
  d('guitarSong', 'guitar', 'Сыграть три аккорда', [['sound', 'guitar'], ['anim', 'dance'], ['wobble', 'guitar'], say('Это были все три.'), ['noise', 15]], { cooldown: 10 }),
  d('skisDream', 'skis', 'Помечтать о лыжах', [['anim', 'thinker'], say('Вы мысленно съехали с горы. Устали. Вернулись.')]),
  d('sledRide', 'sled', 'Сесть в санки', [['anim', 'sit'], ['sound', 'bells'], say('Балкон — лучший курорт этого сезона.'), ['album', 'Санный спорт на балконе']], { cooldown: 20 }),
  d('jarCount', 'jar', 'Пересчитать огурцы', [['anim', 'inspect'], say('Шесть. Вчера было семь. Кот в очках молчит.'), ['sound', 'plate']]),
  d('flowerSnow', 'balconyStool', 'Стряхнуть снег с цветка', [['wobble', 'balconyStool'], ['sound', 'rustle'], say('Цветок думал, что он в Сочи.')]),
  d('yell', 'balconyWindow', 'Крикнуть «С НАСТУПАЮЩИМ!»', [['anim', 'surrender'], ['noise', 25], ['emit', 'STREET_ANSWER'], say('Весь двор ответил. Один — матом.')], { cooldown: 30 }),
  d('paperHat', 'toiletPaper', 'Сделать из бумаги шарф', [['sound', 'paper'], ['anim', 'sigma'], say('Haute couture. Неделя моды в туалете.'), ['album', 'Неделя моды']], { max: 1 }),
  d('spraySelf', 'freshener', 'Надушиться «Ёлкой»', [['sound', 'spray'], ['anim', 'flex'], say('Теперь вы главное дерево вечера.'), ['cat', 'flee']], { cooldown: 25 }),
  d('toiletThrone', 'toilet', 'Подумать о жизни', [['anim', 'thinker'], say('Итоги года: был кот.'), ['sound', 'crickets']], { cooldown: 25 }),
  d('wcMirror', 'wcSink', 'Умыться холодной водой', [['sound', 'splash'], ['anim', 'rubFace'], ['param', 'fatigue', -40], say('Бодрит! Аж гирлянду захотелось распутать.')], { cooldown: 20 }),
  d('litterZen', 'litterbox', 'Порисовать грабельками', [['sound', 'rustle'], say('Японский сад камней. Ну, почти камней.'), ['cat', 'stare']]),
  d('candleWish', 'candle', 'Загадать желание', [['anim', 'heart'], ['sound', 'dazzle'], say('Желание принято. Срок исполнения — 14 рабочих лет.'), ['param', 'mood', 8]], { cooldown: 20 }),
  d('speakerPet', 'speaker', 'Погладить колонку', [['alisa', 'a_love'], ['sound', 'boing']], { cooldown: 15 }),
  d('basketShot', 'basket', 'Бросить носок трёхочковым', [['anim', 'reachHigh'], ['sound', 'whoosh'], ['sound', 'applause'], say('ГОЛ! Или как это называется.'), ['album', 'Трёхочковый носком']], { cooldown: 20 }),
  d('binKarate', 'bin', 'Открыть ведро ногой', [['sound', 'bin'], ['anim', 'toeHop'], say('Ведро открылось. Нога закрылась.'), ['noise', 10]], { cooldown: 20 }),
  d('deskDraw', 'desk', 'Выдвинуть ящик стола', [['sound', 'cabinet'], ['drop', 'desk'], ['sound', 'clink'], say('Ложка. Почему в столе ложка? Почему она прыгает?')]),
];

/** Скрытые сценарии: редкие цепочки, которые разыгрывает src/game/secrets.ts. */
const sc = (id, title, extra = {}) => ({ id: `sc_${id}`, title: `Сценарий: ${title}`, random: true, weight: 0.45, cooldown: 120, max: 1, do: [['scenario', id]], ...extra });
export const SCENARIO_RULES = [
  sc('conspiracy', 'кошачий заговор'), sc('slipper', 'тапок путешествует'), sc('clocks', 'часы расходятся во мнениях'),
  sc('offtopic', 'Алиса не к месту'), sc('doorbell', 'настойчивый звонок'), sc('dance', 'тайный танец', { weight: 0.35 }),
  sc('chair', 'стул переезжает'), sc('shoes', 'обувь уходит'), sc('remote', 'телевизор сам листает'), sc('spoon', 'ложка-беглянка'),
  sc('guard', 'кот караулит лоток'), sc('microwave', 'микроволновка настаивает'), sc('disco', 'холодильник устраивает дискотеку'),
  sc('dash', 'мышиный спринт перед камерой'), sc('unknown', 'что-то где-то упало', { max: 2, weight: 0.8 }),
];
