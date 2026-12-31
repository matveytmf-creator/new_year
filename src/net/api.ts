// Профили, результаты и лидерборд. Если сервер недоступен, всё хранится в браузере
// и помечается как локальное (непроверенное).
export interface Profile { id: string; nickname: string; secret?: string; createdAt: string; attempts: number; best: number; achievements: string[] }
export interface Score { name: string; score: number; done: number; time: number; date: string; outcome: string; local?: boolean }

const BASE = import.meta.env.BASE_URL;
const read = <T>(key: string, fallback: T): T => { try { return JSON.parse(localStorage.getItem(key)!) ?? fallback; } catch { return fallback; } };
const write = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

export async function call(path: string, body?: unknown, method = body ? 'POST' : 'GET', headers: Record<string, string> = {}) {
  const res = await fetch(`${BASE}api/${path}`, {
    method, signal: AbortSignal.timeout(5000),
    headers: body ? { 'content-type': 'application/json', ...headers } : headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.headers.get('content-type')?.includes('json')) throw new Error('сервер не отвечает');
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? res.statusText);
  return data;
}

export const profiles = {
  all: () => read<Profile[]>('m31.profiles', []),
  current: () => profiles.all().find((p) => p.id === read('m31.profile', '')) ?? null,
  select: (id: string) => write('m31.profile', id),
  save(p: Profile) { write('m31.profiles', [...profiles.all().filter((x) => x.id !== p.id), p]); },
  async create(nickname: string) {
    let p: Profile;
    try { p = await call('profiles', { nickname }); }
    catch { p = { id: `local-${crypto.randomUUID?.() ?? Date.now()}`, nickname, createdAt: new Date().toISOString(), attempts: 0, best: 0, achievements: [] }; }
    this.save(p);
    this.select(p.id);
    return p;
  },
  async rename(p: Profile, nickname: string) {
    if (p.secret) await call(`profiles/${p.id}`, { nickname, secret: p.secret }, 'PATCH').catch(() => {});
    this.save({ ...p, nickname });
  },
};

let run: { runId: string; token: string } | null = null;

export async function startRun(profile: Profile) {
  run = null;
  if (!profile.secret) return;
  run = await call('runs/start', { profileId: profile.id, secret: profile.secret }).catch(() => null);
}

export async function finishRun(profile: Profile, log: object, local: Score): Promise<{ verified: boolean; score?: number; rank?: number; reason?: string }> {
  const current = profiles.current() ?? profile;
  current.attempts++;
  current.best = Math.max(current.best, local.score);
  profiles.save(current);
  if (run) {
    try {
      const res = await call('runs/finish', { ...run, log });
      run = null;
      profiles.save({ ...current, best: res.profile.best, attempts: res.profile.attempts, achievements: res.profile.achievements });
      return { verified: true, score: res.score, rank: res.rank };
    } catch (e) {
      write('m31.scores', [...read<Score[]>('m31.scores', []), { ...local, local: true }].slice(-100));
      return { verified: false, reason: (e as Error).message };
    }
  }
  write('m31.scores', [...read<Score[]>('m31.scores', []), { ...local, local: true }].slice(-100));
  return { verified: false, reason: 'сервер недоступен — результат сохранён на этом устройстве' };
}

export async function leaderboard(sort: string): Promise<{ rows: Score[]; online: boolean }> {
  try { return { rows: (await call(`leaderboard?sort=${sort}`)).rows, online: true }; }
  catch {
    const key = sort === 'time' ? 'time' : sort === 'done' ? 'done' : sort === 'date' ? 'date' : 'score';
    const rows = read<Score[]>('m31.scores', []).sort((a: any, b: any) => (key === 'time' ? a[key] - b[key] : a[key] < b[key] ? 1 : -1));
    return { rows, online: false };
  }
}

/** Периодически забирает настройки из админки. */
export function watchConfig(apply: (config: any) => void) {
  let rev = -1;
  const poll = async () => {
    try {
      const data = await call('config');
      if (data.rev !== rev) { rev = data.rev; apply(data.config); }
    } catch { /* без сервера играем на стандартных настройках */ }
  };
  void poll();
  const timer = setInterval(poll, 3000);
  return () => clearInterval(timer);
}
