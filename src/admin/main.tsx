import { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/neucha';
import { SETTING_GROUPS, defaultConfig } from '../../shared/settings.js';
import { checkCustomRule } from '../../shared/custom.js';
import { Icon } from '../ui/icons';
import { RULES } from '../../shared/events.js';
import { TASKS } from '../../shared/tasks.js';
import { MemesTab } from './MemesTab';
import { VOICES } from '../../shared/voices.js';
import { call } from '../net/api';
import './admin.css';

type Config = any;
type Registry = { music: { id: string; title: string; file?: string }[]; sounds: Record<string, any>; memes: Record<string, any>; assets?: Record<string, string> };
const APPLY = { instant: 'сразу', round: 'со следующего раунда', reload: 'после перезагрузки' } as Record<string, string>;

const auth = () => ({ authorization: `Bearer ${sessionStorage.getItem('m31.admin') ?? ''}` });

function Login({ done }: { done: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  return (
    <form className="login" onSubmit={(e) => {
      e.preventDefault();
      call('admin/login', { password }).then((r) => { sessionStorage.setItem('m31.admin', r.token); done(); }).catch((x) => setError(x.message));
    }}>
      <h1>Пульт квартиры</h1>
      <p>Пароль печатается в окне сервера при запуске.</p>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" aria-label="Пароль" autoFocus />
      <button>Войти</button>
      <p className="error">{error}</p>
    </form>
  );
}

const Num = ({ value, def, onChange, min, max, step = 1 }: { value: number | undefined; def: number; onChange: (v: number) => void; min: number; max: number; step?: number }) => (
  <input type="number" min={min} max={max} step={step} value={value ?? def} onChange={(e) => e.target.value !== '' && onChange(+e.target.value)} />
);

const TEMPLATE = {
  id: 'c_my_event', title: 'Моё событие', random: true, weight: 2, cooldown: 60,
  if: [['noise', '<', 50]],
  do: [['toast', 'Где-то хлопнула хлопушка.'], ['sound', 'pop'], ['face', 'surprise']],
};

/** Конструктор своих событий: условия и последствия в виде JSON с проверкой до сохранения. */
function CustomEvents({ list, onChange }: { list: any[]; onChange: (list: any[]) => void }) {
  const [text, setText] = useState(JSON.stringify(TEMPLATE, null, 2));
  const [error, setError] = useState('');
  const add = () => {
    try {
      const { rule, error: problem } = checkCustomRule(JSON.parse(text)) as { rule?: { id: string }; error?: string };
      if (!rule) return setError(problem ?? 'ошибка');
      onChange([...list.filter((r) => r.id !== rule.id), rule]);
      setError('Добавлено в черновик. Нажмите «Сохранить».');
    } catch { setError('Это не похоже на JSON: проверьте кавычки и запятые.'); }
  };
  return (
    <section className="wide">
      <h2>Свои события</h2>
      <p>"random": true — случайное происшествие; или "on": "TOE_HIT" — реакция. "if" — условия, "do" — последствия, "end" вместе с "duration" — что сделать потом.</p>
      <textarea data-testid="custom-json" rows={12} value={text} onChange={(e) => setText(e.target.value)} aria-label="Описание события" />
      <p><button onClick={add} data-testid="custom-add">Добавить или обновить</button> {error}</p>
      <table><tbody>{list.map((r) => (
        <tr key={r.id}><td>{r.title}<small>{r.id} · {r.random ? 'случайно' : r.on}</small></td>
          <td><button onClick={() => setText(JSON.stringify(r, null, 2))}>Изменить</button> <button onClick={() => onChange(list.filter((x) => x !== r))}>Удалить</button></td></tr>
      ))}</tbody></table>
    </section>
  );
}

function Admin() {
  const [logged, setLogged] = useState(!!sessionStorage.getItem('m31.admin'));
  const [tab, setTab] = useState('Параметры');
  const [saved, setSaved] = useState<{ rev: number; config: Config; history: { at: string; note: string }[] } | null>(null);
  const [draft, setDraft] = useState<Config>(defaultConfig());
  const [registry, setRegistry] = useState<Registry>({ music: [], sounds: {}, memes: {} });
  const [message, setMessage] = useState('');
  const [previewing, setPreviewing] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const pending = useRef<object | null>(null);
  const [sounds, setSounds] = useState<string[]>([]);
  useEffect(() => void fetch('./assets/sounds.json').then((r) => r.json()).then((m) => setSounds(Object.keys(m).sort())).catch(() => {}), []);

  const load = useCallback(async () => {
    try {
      const s = await call('admin/state', undefined, 'GET', auth());
      setSaved(s);
      setDraft(structuredClone(s.config));
      setRegistry(s.registry);
    } catch (e) {
      if ((e as Error).message === 'нужен вход') { sessionStorage.removeItem('m31.admin'); setLogged(false); }
      else setMessage((e as Error).message);
    }
  }, []);
  useEffect(() => { if (logged) void load(); }, [logged, load]);

  // Черновик уходит в окно предпросмотра, не затрагивая игроков.
  useEffect(() => {
    const send = () => frame.current?.contentWindow?.postMessage({ type: 'm31-preview', config: draft }, location.origin);
    send();
    const ready = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.data?.type !== 'm31-ready') return;
      send();
      if (pending.current) frame.current?.contentWindow?.postMessage(pending.current, location.origin);
      pending.current = null;
    };
    window.addEventListener('message', ready);
    return () => window.removeEventListener('message', ready);
  }, [draft, previewing]);

  /** Репетиция: если предпросмотр закрыт, открываем его и повторяем команду после загрузки. */
  const rehearse = (action: string, id: string) => {
    const message = { type: 'm31-rehearse', action, id };
    if (previewing) frame.current?.contentWindow?.postMessage(message, location.origin);
    else { pending.current = message; setPreviewing(true); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!logged) return <Login done={() => setLogged(true)} />;
  if (!saved) return <p className="login">{message || 'Загрузка…'}</p>;

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved.config);
  const patch = (section: 'events' | 'tasks' | 'memes', id: string, change: object) => setDraft((d: Config) => ({ ...d, [section]: { ...d[section], [id]: { ...d[section][id], ...change } } }));
  const setValue = (key: string, value: unknown) => setDraft((d: Config) => ({ ...d, values: { ...d.values, [key]: value } }));
  const act = async (fn: () => Promise<unknown>, ok: string) => {
    try { await fn(); await load(); setMessage(ok); }
    catch (e) { setMessage(`Не получилось: ${(e as Error).message}`); }
  };
  const changes = () => [
    ...SETTING_GROUPS.flatMap((g) => g.items).filter((s) => draft.values[s.key] !== saved.config.values[s.key]).map((s) => s.label),
    ...(JSON.stringify(draft.custom) !== JSON.stringify(saved.config.custom) ? ['свои события'] : []),
    ...(['events', 'tasks', 'memes'] as const).flatMap((k) => Object.keys(draft[k]).filter((id) => JSON.stringify(draft[k][id]) !== JSON.stringify(saved.config[k][id]))),
  ];
  const save = () => act(() => call('admin/config', { rev: saved.rev, config: draft, note: `изменено: ${changes().join(', ').slice(0, 180)}` }, 'PUT', auth()), 'Сохранено. Игра подхватит за несколько секунд.');
  const saveRegistry = (next: Registry) => act(() => call('admin/registry', next, 'PUT', auth()), 'Ресурсы сохранены (применятся после перезагрузки игры).');
  const upload = async (kind: string, file: File) => {
    const name = file.name.toLowerCase().replace(/[^a-z0-9_.-]+/g, '-');
    const res = await fetch(`./api/admin/upload?kind=${kind}&name=${encodeURIComponent(name)}`, { method: 'POST', headers: auth(), body: file });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data.file as string;
  };
  const pickFile = (kind: string, accept: string, then: (path: string) => Registry) => (
    <label className="file">Загрузить<input type="file" accept={accept} hidden onChange={(e) => {
      const file = e.target.files?.[0];
      if (file) void upload(kind, file).then((path) => saveRegistry(then(path))).catch((x) => setMessage(`Не получилось: ${x.message}`));
      e.target.value = '';
    }} /></label>
  );

  return (
    <div className="admin">
      <header>
        <h1>Пульт квартиры</h1>
        <span className={dirty ? 'dirty' : ''}>{dirty ? 'есть несохранённые изменения' : `версия ${saved.rev}`}</span>
        <button className="primary" disabled={!dirty} onClick={save} data-testid="save">Сохранить</button>
        <button disabled={!dirty} onClick={() => setDraft(structuredClone(saved.config))}>Отменить</button>
        <button onClick={() => confirm('Вернуть все стандартные настройки?') && void act(() => call('admin/reset', {}, 'POST', auth()), 'Настройки сброшены.')}>Стандартные</button>
        <button onClick={() => setPreviewing(!previewing)}>{previewing ? 'Закрыть предпросмотр' : 'Предпросмотр'}</button>
      </header>
      <p className="message" data-testid="message">{message}</p>
      <nav>{['Параметры', 'События', 'Свои события', 'Задания', 'Мемы', 'Музыка и звуки', 'История'].map((t) => <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</nav>
      {previewing && <iframe ref={frame} className="preview" src="./index.html?preview=1" title="Предпросмотр игры" />}
      <main>
        {tab === 'Параметры' && SETTING_GROUPS.map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            {g.items.map((s: any) => (
              <label key={s.key} className={draft.values[s.key] !== saved.config.values[s.key] ? 'row changed' : 'row'}>
                <span>{s.label}<small>{APPLY[s.apply]}</small></span>
                {s.type === 'boolean' ? <input type="checkbox" data-key={s.key} checked={draft.values[s.key]} onChange={(e) => setValue(s.key, e.target.checked)} />
                  : s.type === 'select' ? <select data-key={s.key} value={draft.values[s.key]} onChange={(e) => setValue(s.key, e.target.value)}>{s.options.map(([v, l]: string[]) => <option key={v} value={v}>{l}</option>)}</select>
                  : <span className="num"><input type="range" min={s.min} max={s.max} step={s.step} value={draft.values[s.key]} onChange={(e) => setValue(s.key, +e.target.value)} />
                    <input type="number" data-key={s.key} min={s.min} max={s.max} step={s.step} value={draft.values[s.key]} onChange={(e) => { if (e.target.value !== '') setValue(s.key, +e.target.value); }} /></span>}
              </label>
            ))}
          </section>
        ))}
        {tab === 'События' && (
          <section className="wide">
            <p>Условия и последствия описаны в <code>shared/events.js</code>; здесь — включение, шанс, частота и длительность.</p>
            <table>
              <thead><tr><th>Вкл</th><th>Событие</th><th>Когда</th><th>Шанс (вес)</th><th>Не чаще, сек</th><th>Длится, сек</th></tr></thead>
              <tbody>{(RULES as any[]).map((r) => {
                const o = draft.events[r.id] ?? {};
                return (
                  <tr key={r.id}>
                    <td><input type="checkbox" checked={o.enabled ?? true} onChange={(e) => patch('events', r.id, { enabled: e.target.checked })} /></td>
                    <td>{r.title}<small>{r.id} · {r.do.map((a: string[]) => a[0]).join(', ')}</small></td>
                    <td>{r.random ? 'случайно' : r.detail ? 'действие игрока' : r.on}{r.if && <small>если {r.if.map((c: unknown[]) => c.join(' ')).join(' и ')}</small>}</td>
                    <td>{r.random ? <Num value={o.weight} def={r.weight ?? 1} min={0} max={10} step={0.1} onChange={(v) => patch('events', r.id, { weight: v })} /> : '—'}</td>
                    <td><Num value={o.cooldown} def={r.cooldown ?? 0} min={0} max={3600} onChange={(v) => patch('events', r.id, { cooldown: v })} /></td>
                    <td>{r.end ? <Num value={o.duration} def={r.duration ?? 0} min={0} max={600} onChange={(v) => patch('events', r.id, { duration: v })} /> : '—'}</td>
                  </tr>
                );
              })}</tbody>
            </table>
          </section>
        )}
        {tab === 'Свои события' && <CustomEvents list={draft.custom ?? []} onChange={(custom) => setDraft((d: Config) => ({ ...d, custom }))} />}
        {tab === 'Задания' && (
          <section className="wide">
            <p>Изменения действуют со следующего раунда. Количество и сложность — на вкладке «Параметры».</p>
            <table>
              <thead><tr><th>Вкл</th><th>Задание</th><th>Тип</th><th>Очки</th><th>Сложность</th></tr></thead>
              <tbody>{(TASKS as any[]).map((t) => (
                <tr key={t.id}>
                  <td><input type="checkbox" checked={draft.tasks[t.id]?.enabled ?? true} disabled={t.kind === 'random' || t.kind === 'hidden'} onChange={(e) => patch('tasks', t.id, { enabled: e.target.checked })} /></td>
                  <td><Icon id={t.id} /> {t.title}</td>
                  <td>{{ main: 'основное', extra: 'дополнительное', random: 'поручение', hidden: 'скрытое' }[t.kind as 'main']}</td>
                  <td><Num value={draft.tasks[t.id]?.points} def={t.points} min={0} max={1000} step={10} onChange={(v) => patch('tasks', t.id, { points: v })} /></td>
                  <td><Num value={draft.tasks[t.id]?.difficulty} def={1} min={0.5} max={2} step={0.1} onChange={(v) => patch('tasks', t.id, { difficulty: v })} /></td>
                </tr>
              ))}</tbody>
            </table>
          </section>
        )}
        {tab === 'Мемы' && <MemesTab draft={draft} registry={registry} patch={patch} saveRegistry={(next) => void saveRegistry(next)} pickFile={pickFile} rehearse={rehearse} />}
        {tab === 'Музыка и звуки' && (
          <>
            <section className="wide">
              <h2>Треки</h2>
              <table>
                <thead><tr><th>ID</th><th>Название</th><th>Файл</th><th /></tr></thead>
                <tbody>{registry.music.map((t, i) => {
                  const set = (v: object) => ({ ...registry, music: registry.music.map((x, j) => (j === i ? { ...x, ...v } : x)) });
                  return (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td><input defaultValue={t.title} onBlur={(e) => { if (e.target.value !== t.title) void saveRegistry(set({ title: e.target.value })); }} /></td>
                      <td>{t.file ?? '—'}</td>
                      <td>{pickFile('music', 'audio/*', (path) => set({ file: path }))} {i > 0 && <button onClick={() => void saveRegistry({ ...registry, music: registry.music.filter((x) => x !== t) })}>Убрать</button>}</td>
                    </tr>
                  );
                })}</tbody>
              </table>
              <button onClick={() => {
                const n = Math.max(0, ...registry.music.map((t) => +t.id.split('_')[1] || 0)) + 1;
                const id = `track_${String(n).padStart(2, '0')}`;
                void saveRegistry({ ...registry, music: [...registry.music, { id, title: id, file: `music/${id}.mp3` }] });
              }}>+ Добавить трек</button>
            </section>
            <section className="wide">
              <h2>Звуки событий</h2>
              <p>Встроенные записи перечислены в SOUND_CREDITS.md. Свой файл заменяет все варианты звука.</p>
              <table><tbody>{sounds.map((name) => (
                <tr key={name}>
                  <td>{name}</td><td>{[registry.sounds[name] ?? 'встроенная запись'].flat().join(', ')}</td>
                  <td>{pickFile('sounds', 'audio/*', (path) => ({ ...registry, sounds: { ...registry.sounds, [name]: path } }))} {registry.sounds[name] && <button onClick={() => { const { [name]: _, ...rest } = registry.sounds; void saveRegistry({ ...registry, sounds: rest }); }}>Вернуть</button>}</td>
                </tr>
              ))}</tbody></table>
            </section>
            <section className="wide">
              <h2>Голоса: Матвей, гости, Алиса и соседка</h2>
              <p>Чтобы заменить реплику, загрузите свой mp3 в нужной строке.</p>
              <table><tbody>{Object.entries(VOICES as Record<string, string[]>).flatMap(([id, list]) => list.map((text, i) => (
                <tr key={`${id}_${i}`}>
                  <td>{id}_{i}.mp3</td><td>{text}</td>
                  <td><button onClick={() => void new Audio(`./assets/voices/${id}_${i}.mp3?${Date.now()}`).play()}>▶</button>{' '}
                    <label className="file">Заменить<input type="file" accept="audio/mpeg" hidden onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void upload('voices', new File([file], `${id}_${i}.mp3`)).then(() => setMessage('Реплика заменена.')).catch((x) => setMessage(x.message));
                    }} /></label></td>
                </tr>
              )))}</tbody></table>
            </section>
          </>
        )}
        {tab === 'История' && (
          <section className="wide">
            <h2>История изменений</h2>
            {saved.history.length === 0 && <p>Изменений ещё не было.</p>}
            <table><tbody>{saved.history.map((h, i) => (
              <tr key={h.at + i}><td>{new Date(h.at).toLocaleString('ru')}</td><td>{h.note}</td>
                <td><button onClick={() => void act(() => call('admin/restore', { index: i }, 'POST', auth()), 'Вернули прежние настройки.')}>Вернуть, как было до этого</button></td></tr>
            ))}</tbody></table>
          </section>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<Admin />);
