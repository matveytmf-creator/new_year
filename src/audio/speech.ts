// Распознавание речи — только по явному согласию игрока. Игра сама аудио не записывает и не хранит,
// но браузер может отправлять звук своему сервису распознавания (об этом предупреждаем в интерфейсе).
export type Command = 'on' | 'off' | 'next' | 'quieter' | 'louder' | 'max' | 'unknown';

export function parseCommand(text: string): Command {
  const s = text.toLowerCase().replace(/ё/g, 'е');
  if (/максим/.test(s)) return 'max';
  if (/(выключи|останови|стоп|пауз|замолчи)/.test(s)) return 'off';
  if (/(следующ|переключи|друг(ую|ой))/.test(s)) return 'next';
  if (/(тише|потише|убав)/.test(s)) return 'quieter';
  if (/(громче|погромче|прибав)/.test(s)) return 'louder';
  if (/(включи|играй|музык|продолж)/.test(s)) return 'on';
  return 'unknown';
}

const Recognition = () => (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
export const speechSupported = () => !!Recognition();

export function listen(onText: (text: string) => void, onError: (message: string) => void) {
  if (!speechSupported()) { onError('Этот браузер не умеет распознавать речь — используйте кнопки.'); return () => {}; }
  const rec = new (Recognition())();
  rec.lang = 'ru-RU';
  rec.continuous = true;
  rec.interimResults = false;
  let stopped = false;
  rec.onresult = (e: any) => { for (let i = e.resultIndex; i < e.results.length; i++) onText(e.results[i][0].transcript); };
  rec.onerror = (e: any) => {
    if (e.error === 'no-speech' || e.error === 'aborted') return;
    stopped = true;
    onError(e.error === 'not-allowed' ? 'Нет доступа к микрофону — используйте кнопки.' : 'Распознавание речи недоступно — используйте кнопки.');
  };
  rec.onend = () => { if (!stopped) try { rec.start(); } catch { stopped = true; } };
  try { rec.start(); } catch { onError('Не удалось включить микрофон.'); }
  return () => { stopped = true; rec.stop(); };
}
