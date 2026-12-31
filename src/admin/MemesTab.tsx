// Мемы и ресурсы заказчика: настройка каждой вставки, загрузка файлов и репетиция в окне предпросмотра.
import { useEffect, useState, type ReactNode } from 'react';
import { ASSET_EXTS, ASSET_LIST, MEME_EVENTS, REHEARSAL } from '../../shared/memes.js';

type Pick = (kind: string, accept: string, then: (path: string) => any) => ReactNode;
export interface MemesProps {
  draft: any; registry: any; patch: (section: 'memes', id: string, change: object) => void;
  saveRegistry: (next: any) => void; pickFile: Pick; rehearse: (action: 'meme' | 'cat' | 'player' | 'scene', id: string) => void;
}

const SCENES: [string, string][] = [['catStare', 'Кот смотрит'], ['treeFall', 'Ёлка падает'], ['gigachad', 'Гигачад'], ['neighbor', 'Соседка'], ['alisaSong', 'Алиса поёт'], ['catWaltz', 'Кошачий вальс'], ['finale', 'Финал']];
const ACCEPT: Record<string, string> = { image: 'image/png,image/jpeg,image/webp', sound: 'audio/*', video: 'video/mp4,video/webm' };
const KIND: Record<string, string> = { image: 'memes', sound: 'sounds', video: 'videos' };

/** Есть ли файл ресурса: загруженный в админке или положенный в public/. */
async function findAsset(id: string, kind: string, folder: string, override?: string) {
  const urls = override ? [`./assets/${override}`] : (ASSET_EXTS as Record<string, string[]>)[kind].map((ext) => `./${folder}/${id}.${ext}`);
  for (const url of urls) {
    const res = await fetch(url, { method: 'HEAD' }).catch(() => null);
    if (res && res.status === 200 && !res.headers.get('content-type')?.startsWith('text/')) return url;
  }
  return null;
}

export function MemesTab({ draft, registry, patch, saveRegistry, pickFile, rehearse }: MemesProps) {
  const [files, setFiles] = useState<Record<string, string | null>>({});
  const own = registry.assets ?? {};
  useEffect(() => {
    void Promise.all(ASSET_LIST.map(async (a: any) => [a.id, await findAsset(a.id, a.kind, a.folder, own[a.id])])).then((list) => setFiles(Object.fromEntries(list)));
  }, [registry]);
  const missing = ASSET_LIST.filter((a: any) => files[a.id] === null);
  const setAsset = (id: string, path?: string) => ({ ...registry, assets: { ...own, [id]: path } });
  return (
    <>
      <section className="wide" data-testid="assets">
        <h2>Ваши картинки, звуки и видео</h2>
        <p className={missing.length ? 'warn' : ''}>{missing.length ? `Не хватает файлов: ${missing.length} из ${ASSET_LIST.length}. Пока их нет, игра показывает нейтральные заглушки.` : 'Все файлы на месте.'}</p>
        <table>
          <thead><tr><th>ID</th><th>Что это</th><th>Файл</th><th /></tr></thead>
          <tbody>{ASSET_LIST.map((a: any) => (
            <tr key={a.id}>
              <td>{a.id}</td><td>{a.title}</td>
              <td>{files[a.id] ? <a href={files[a.id]!} target="_blank" rel="noreferrer">открыть</a> : <span className="warn">нет · public/{a.folder}/{a.id}.{(ASSET_EXTS as any)[a.kind][0]}</span>}</td>
              <td>{pickFile(KIND[a.kind], ACCEPT[a.kind], (path) => setAsset(a.id, path))} {own[a.id] && <button onClick={() => saveRegistry(setAsset(a.id, undefined))}>Убрать</button>}</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <section className="wide">
        <h2>Мемные события</h2>
        <p>Общий выключатель, частота и громкость — на вкладке «Параметры». Кнопка «▶» показывает вставку в окне предпросмотра.</p>
        <table>
          <thead><tr><th>Вкл</th><th>Событие</th><th>Шанс</th><th>Длительность, сек</th><th>Громкость</th><th /></tr></thead>
          <tbody>{(MEME_EVENTS as any[]).map((m) => {
            const o = draft.memes[m.id] ?? {};
            const field = (key: string, def: number, min: number, max: number, step: number) => (
              <input type="number" min={min} max={max} step={step} value={o[key] ?? def} onChange={(e) => e.target.value !== '' && patch('memes', m.id, { [key]: +e.target.value })} />
            );
            return (
              <tr key={m.id}>
                <td><input type="checkbox" checked={o.enabled ?? true} disabled={m.required} onChange={(e) => patch('memes', m.id, { enabled: e.target.checked })} /></td>
                <td>{m.title}<small>{m.type === 'sync' ? 'рядом с анимацией' : 'вставка'} · {m.trigger}</small></td>
                <td>{field('chance', m.chance, 0, 1, 0.05)}</td>
                <td>{field('seconds', m.type === 'card' ? draft.values.memeSeconds : m.seconds, 0.8, 6, 0.2)}</td>
                <td>{field('volume', 1, 0, 1, 0.05)}</td>
                <td><button data-testid={`try-${m.id}`} onClick={() => rehearse('meme', m.id)}>▶</button></td>
              </tr>
            );
          })}</tbody>
        </table>
      </section>
      <section className="wide" data-testid="rehearsal">
        <h2>Репетиция</h2>
        <p>Откроется предпросмотр игры: анимация проиграется перед камерой.</p>
        <h3>Кот</h3>
        <p className="buttons">{REHEARSAL.cat.map((a: string) => <button key={a} onClick={() => rehearse('cat', a)}>{a}</button>)}</p>
        <h3>Матвей</h3>
        <p className="buttons">{REHEARSAL.player.map((a: string) => <button key={a} onClick={() => rehearse('player', a)}>{a}</button>)}</p>
        <h3>Кат-сцены</h3>
        <p className="buttons">{SCENES.map(([id, title]) => <button key={id} data-testid={`scene-${id}`} onClick={() => rehearse('scene', id)}>{title}</button>)}</p>
      </section>
    </>
  );
}
