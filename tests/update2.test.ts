// Проверки пакета №2: целостность ресурсов и требования, которые можно проверить без браузера.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import SOUNDS from '../public/assets/sounds.json';
import { DETAILS2, SCENARIO_RULES } from '../shared/details2.js';
import { RULES } from '../shared/events.js';
import { ASSET_LIST, MEME_EVENTS, REHEARSAL } from '../shared/memes.js';
import { defaultConfig, sanitizeConfig, SETTINGS } from '../shared/settings.js';
import { VOICES } from '../shared/voices.js';
import { INTENTS, intentOf } from '../shared/alisa.js';
import { ITEMS } from '../src/world/catalog';

const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const source = files('src').filter((f) => /\.tsx?$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
const sounds = SOUNDS as Record<string, { folder: string; files: string[] }>;

describe('ресурсы', () => {
  it('для каждого звука есть настоящий файл', () => {
    for (const [name, s] of Object.entries(sounds)) for (const f of s.files) expect(existsSync(`public/${f}`), `${name}: ${f}`).toBe(true);
  });
  it('код вызывает только существующие звуки', () => {
    const used = [...source.matchAll(/(?:audio\.play|\bsound|\bat|ctx\.sound)\('([\w]+)'/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(40);
    expect([...new Set(used)].filter((n) => !sounds[n])).toEqual([]);
  });
  it('каждая реплика озвучена', () => {
    for (const [id, lines] of Object.entries(VOICES as Record<string, string[]>)) lines.forEach((_, i) => expect(existsSync(`public/assets/voices/${id}_${i}.mp3`), `${id}_${i}`).toBe(true));
  });
  it('код ссылается только на существующие реплики', () => {
    const used = [...source.matchAll(/(?:say|reply)\('([amgn]_\w+)'/g)].map((m) => m[1]);
    expect([...new Set(used)].filter((id) => !(id in VOICES))).toEqual([]);
  });
  it('у ресурсов заказчика уникальные ID, а чужие мемы не вложены в игру', () => {
    expect(new Set(ASSET_LIST.map((a: any) => a.id)).size).toBe(ASSET_LIST.length);
    for (const a of ASSET_LIST as any[]) for (const ext of ['mp4', 'webm', 'jpg', 'png', 'webp']) expect(existsSync(`public/${a.folder}/${a.id}.${ext}`)).toBe(false);
  });
});

describe('требования пакета №2', () => {
  it('не меньше 40 новых мелочей на существующих предметах', () => {
    expect(DETAILS2.length).toBeGreaterThanOrEqual(40);
    const items = new Set([...ITEMS.map((i) => i.id), 'frontDoor']);
    for (const d of DETAILS2 as any[]) expect(items, d.id).toContain(d.object);
  });
  it('от 10 скрытых сценариев, и каждый описан', () => {
    expect(SCENARIO_RULES.length).toBeGreaterThanOrEqual(10);
    const secrets = readFileSync('src/game/secrets.ts', 'utf8');
    for (const r of SCENARIO_RULES as any[]) expect(secrets, r.id).toMatch(new RegExp(`\\b${r.id.slice(3)}: \\[`));
  });
  it('реплики и анимации из мемов и событий существуют', () => {
    for (const rule of RULES as any[]) for (const [kind, arg] of rule.do) {
      if (kind === 'matvey' || kind === 'alisa') expect(Object.keys(VOICES), rule.id).toContain(arg);
      if (kind === 'anim') expect([...REHEARSAL.player, 'sit', 'lean', 'pickUp', 'crouch', 'reachHigh', 'knock', 'talk', 'inspect', 'use'], rule.id).toContain(arg);
    }
    for (const m of MEME_EVENTS as any[]) if (m.anim) expect(REHEARSAL[m.actor as 'cat' | 'player']).toContain(m.anim);
  });
  it('режим «не матюкнись» удалён полностью', () => {
    const all = source + files('shared').map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(all).not.toMatch(/матюк|provocation|hasSwear|resisted/i);
  });
  it('ракета длится 8–12 секунд, мемы настраиваются по отдельности', () => {
    const rocket = (SETTINGS as any[]).find((s) => s.key === 'rocketSeconds');
    expect([rocket.min, rocket.max, rocket.def]).toEqual([8, 12, 10]);
    expect(defaultConfig().values.rocketMultiplier).toBe(5);
    const { config, errors } = sanitizeConfig({ memes: { toe: { chance: 0.3, volume: 0.5, seconds: 2 } } });
    expect(errors).toEqual([]);
    expect((config.memes as any).toe).toEqual({ chance: 0.3, volume: 0.5, seconds: 2 });
  });
  it('Алиса понимает обычные вопросы', () => {
    expect(Object.keys(INTENTS).length).toBeGreaterThan(5);
    const cases = { 'который час': 'time', 'где кот?': 'cat', 'а кот?': 'cat', 'что мне делать': 'tasks', 'расскажи анекдот': 'joke', 'спой песню': 'sing' };
    for (const [q, intent] of Object.entries(cases)) expect(intentOf(q), q).toBe(intent);
  });
});
