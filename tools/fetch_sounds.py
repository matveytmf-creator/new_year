"""Скачивает настоящие записи из открытых библиотек, обрезает, выравнивает громкость
и пишет public/assets/sounds.json и SOUND_CREDITS.md.

Запуск: python tools/fetch_sounds.py   (нужен imageio-ffmpeg и интернет)
Игре интернет не нужен: результат хранится в public/sounds и public/assets/music.
"""
import io
import json
import re
import subprocess
import time
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

import imageio_ffmpeg

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
CACHE = ROOT / ".cache" / "sounds"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

MIXKIT_LICENSE = "Mixkit Sound Effects Free License (https://mixkit.co/license/#sfxFree), атрибуция не требуется"
OGA_ZIPS = {
    "cc0a": ("100-CC0-SFX_0.zip", "100 CC0 SFX", "aijikl", "https://opengameart.org/content/100-cc0-sfx"),
    "cc0b": ("sfx_100_v2.zip", "100 CC0 SFX #2", "rubberduck / geekygnome", "https://opengameart.org/content/100-cc0-sfx-2"),
    "steps": ("%5Bkdd%5DDifferentSteps_0.zip", "Different steps on wood, stone, leaves…", "qubodup",
              "https://opengameart.org/content/different-steps-on-wood-stone-leaves-gravel-and-mud"),
}
COMMONS = {
    "hiss": ("Cat hissing - Zabuhailo.wav", "Zabuhailo", "CC0"),
    "purr1": ("Purring cat bertie.ogg", "см. страницу файла", "Public domain"),
    "purr2": ("Whiskers' purr.ogg", "см. страницу файла", "Public domain"),
    "danube": ("Strauss, An der schönen blauen Donau.ogg", "European Archive (Musopen)", "CC0"),
    "crumple": ("Food wrapper crumpling.ogg", "stilgar", "Public domain"),
}
OGA_FILES = {
    "catpurr": ("https://opengameart.org/content/cat-purr-meow", "Cat Purr & Meow", "см. страницу", "CC0"),
    "christmas5": ("https://opengameart.org/content/christmas-special-5", "Christmas Special 5", "Snabisch", "CC0"),
    "christmas2": ("https://opengameart.org/content/christmas-special-2", "Christmas Special 2", "Snabisch", "CC0"),
}
OGA_URLS = {
    "cat_softmew": "cat_softmew.wav", "cat_mewfood": "cat_mewfood.wav", "cat_mewpurr": "cat_mewpurr.wav",
    "cat_mewpurr2": "cat_mewpurr2.wav", "cat_sleepy": "cat_purrsleepy_loop.wav",
}

# M(id, title) — Mixkit; Z(pack, file) — CC0-архив OpenGameArt; C(key) — Wikimedia Commons;
# F(key) — отдельный файл OpenGameArt; B(num) — BigSoundBank (CC0).
M = lambda i, title: ("mixkit", i, title)
Z = lambda pack, name: ("zip", pack, name)
C = lambda key: ("commons", key)
F = lambda key: ("ogafile", key)
B = lambda num: ("bsb", num)


def S(*clips, folder="foley", dur=2.5, start=0.0, gain=0.0, af=""):
    return dict(clips=list(clips), folder=folder, dur=dur, start=start, gain=gain, af=af)


cats = lambda *c, **kw: S(*c, folder="cats", **kw)
mouse = lambda *c, **kw: S(*c, folder="mouse", **kw)
people = lambda *c, **kw: S(*c, folder="characters", **kw)
amb = lambda *c, **kw: S(*c, folder="ambience", **kw)
memes = lambda *c, **kw: S(*c, folder="memes", **kw)
scenes = lambda *c, **kw: S(*c, folder="scenes", **kw)

SOUNDS = {
    # ── кот ──
    "meow": cats(M(93, "Sweet kitty meow"), M(91, "Cartoon little cat meow"), F("cat_softmew"), F("cat_mewpurr")),
    "meowLoud": cats(M(45, "Domestic cat hungry meow"), M(86, "Little cat attention meow"), M(92, "Cartoon kitty begging meow"), F("cat_mewfood")),
    "purr": cats(C("purr1"), C("purr2"), F("cat_mewpurr2"), dur=3.0),
    "hiss": cats(C("hiss")),
    "catGrumble": cats(M(94, "Angry cartoon kitty meow"), M(90, "Big wild cat slow moan"), dur=2.0),
    "catPlay": cats(F("cat_mewpurr"), M(91, "Cartoon little cat meow"), dur=1.4),
    "catScare": cats(M(87, "Little cat pain meow"), M(94, "Angry cartoon kitty meow"), dur=1.4),
    "catSleep": cats(F("cat_sleepy"), dur=4.0, gain=-4),
    "catYawn": cats(M(2268, "Cartoon vocal yawn"), dur=1.6, gain=-6, af="asetrate=44100*1.45,aresample=44100"),
    "catRun": cats(M(37, "Cartoon insect running fast"), dur=0.7, gain=-6),
    "catJump": cats(M(2151, "Soft quick punch"), Z("cc0a", "hit_02.ogg"), dur=0.5, gain=-6),
    "catKnock": cats(M(1010, "Cartoon panic squeak"), dur=0.8, gain=-6),
    # ── мышь ──
    "squeak": mouse(B("0459"), dur=0.55, start=0.0),
    "squeak2": mouse(M(1019, "Mouse squeak"), M(1018, "Little squeak"), dur=0.8),
    "scurry": mouse(M(37, "Cartoon insect running fast"), dur=1.0),
    "mouseRustle": mouse(C("crumple"), dur=0.7, start=3.0, gain=-4),
    # ── персонажи ──
    "sigh": people(M(2232, "Strong breathing of a person"), M(2238, "Deep child breathing and exhaling"), dur=1.8),
    "gasp": people(M(964, "Female astonished gasp"), dur=1.2),
    "laugh": people(M(411, "Human male casual laugh"), M(2883, "Person nasal laugh"), dur=2.0),
    "ouch": people(M(2204, "Ow exclamation of pain"), dur=1.0),
    "pant": people(M(378, "Old male gasping breath"), dur=2.0),
    "yawn": people(M(2278, "Young tired male yawns"), dur=2.5),
    "grumble": people(M(2226, "Male clearing the throat"), M(2224, "Man coughing"), dur=1.0),
    "sneeze": people(M(2212, "Adult sneeze"), M(2213, "Sick man sneeze"), dur=1.4),
    "snore": people(M(2478, "Man strong snore"), M(1911, "Sleep soft snore"), dur=3.0),
    "kids": people(M(424, "Crowd laugh"), M(423, "Small man crowd laughing"), dur=3.0),
    "applause": scenes(M(517, "Small group light applause"), M(3035, "Small crowd clapping"), dur=3.5),
    "cheer": scenes(M(518, "Small group cheer and applause"), M(531, "Birthday crowd party cheer"), dur=3.5),
    # ── шаги ──
    "step_wood": S(Z("cc0b", "sfx100v2_footstep_wood_01.ogg"), Z("cc0b", "sfx100v2_footstep_wood_02.ogg"), Z("cc0b", "sfx100v2_footstep_wood_03.ogg"), Z("cc0b", "sfx100v2_footstep_wood_04.ogg"), dur=0.4),
    "step_tile": S(Z("steps", "stone01.ogg"), Z("cc0b", "sfx100v2_footstep_01.ogg"), Z("cc0b", "sfx100v2_footstep_02.ogg"), dur=0.35),
    "step_carpet": S(Z("cc0b", "sfx100v2_footstep_wood_02.ogg"), Z("cc0b", "sfx100v2_footstep_wood_04.ogg"), dur=0.35, gain=-6, af="lowpass=f=900"),
    "stomp": S(Z("steps", "wood01.ogg"), Z("steps", "wood02.ogg"), Z("steps", "wood03.ogg"), dur=0.4),
    # ── удары и падения ──
    "slide": S(M(2888, "Funny video game slide"), dur=0.9, gain=-6),
    "bump": S(Z("cc0a", "hit_01.ogg"), Z("cc0a", "hit_03.ogg"), Z("cc0b", "sfx100v2_wood_hit_01.ogg"), dur=0.6),
    "fall": S(M(753, "Heavy fall into mud"), M(398, "Garbage pile falling"), dur=1.6),
    "thud": S(Z("cc0a", "hit_04.ogg"), Z("cc0b", "sfx100v2_wood_hit_02.ogg"), dur=0.6),
    "toe": S(Z("cc0b", "sfx100v2_wood_hit_03.ogg"), dur=0.6),
    "kick": S(M(2153, "Body punch quick hit"), dur=0.6),
    "knock": S(M(197, "Knocking on a thick wooden door"), dur=1.6),
    "radiator": S(Z("cc0b", "sfx100v2_metal_hit_01.ogg"), Z("cc0b", "sfx100v2_metal_hit_02.ogg"), Z("cc0a", "metal_03.ogg"), dur=1.0),
    "rollingPin": S(M(2894, "Boing hit sound"), dur=1.0),
    "clatter": S(M(3136, "Wood plank dominoes fall"), M(1848, "Kitchen plates rattle"), Z("cc0a", "wooden_02.ogg"), dur=1.8),
    "treeFall": scenes(M(2958, "Collapsing structure"), dur=2.8),
    "glass": S(M(759, "Glass break with hammer thud"), Z("cc0a", "glass_02.ogg"), Z("cc0b", "sfx100v2_glass_03.ogg"), dur=1.4),
    "bauble": S(Z("cc0b", "sfx100v2_glass_01.ogg"), Z("cc0b", "sfx100v2_glass_05.ogg"), dur=0.8, gain=-4),
    # ── дом ──
    "door": S(M(195, "Creaky door open"), M(189, "Creaky closing wood door"), Z("cc0a", "door_01.ogg"), dur=1.6),
    "cabinet": S(M(192, "Cabinet door closing"), M(1908, "Cupboard soft sliding door"), dur=1.2),
    "doorClose": S(Z("cc0a", "door_close_01.ogg"), Z("cc0a", "door_close_03.ogg"), dur=0.8),
    "creak": S(M(178, "Slow creaking floorboard"), M(176, "Short creaking floorboard"), dur=1.4),
    "fridge": S(M(1861, "Refrigerator door open"), M(1863, "Refrigerator soft door open"), dur=1.5),
    "fridgeClose": S(M(1862, "Refrigerator door close"), dur=1.2),
    "hum": amb(M(1865, "Fridge motor hum"), dur=5.0),
    "click": S(M(2585, "On or off light switch tap"), M(2582, "Quick switch click"), M(2579, "Light switch sound"), dur=0.4),
    "uiClick": S(M(1120, "Modern click box check"), dur=0.3, gain=-6),
    "rustle": S(Z("cc0a", "paper_01.ogg"), Z("cc0a", "paper_02.ogg"), C("crumple"), dur=0.8),
    "paper": S(Z("cc0a", "paper_03.ogg"), Z("cc0a", "paper_04.ogg"), dur=0.9),
    "chop": S(M(136, "Cutting hard vegetables with knife"), dur=0.22, start=0.02),
    "stir": S(M(2835, "Stirring cutlery in ceramic plate"), dur=0.7, start=0.2),
    "clink": S(M(132, "Placing cutlery on a plate"), M(133, "Taking cutlery from a plate"), M(2935, "Plate over a plate"), dur=0.45),
    "plate": S(Z("cc0a", "dishes_01.ogg"), Z("cc0a", "dishes_02.ogg"), Z("cc0a", "dishes_03.ogg"), dur=0.7),
    "scrub": S(M(850, "Wood polishing electrical tool"), dur=0.18, start=0.6, gain=-10, af="highpass=f=900"),
    "water": S(M(1875, "Bathroom sink water running"), M(1819, "Filling sink with water"), dur=2.2),
    "bin": S(M(389, "Falling empty can"), dur=1.0),
    "kettle": S(M(1817, "Kettle boiling"), dur=4.0),
    "microwave": S(M(1838, "Kitchen oven ding"), Z("cc0a", "microwave_door_close.ogg"), dur=1.6),
    "beep": S(M(221, "Positive interface beep"), dur=0.5),
    "spring": S(Z("cc0a", "spring_01.ogg"), Z("cc0a", "spring_04.ogg"), Z("cc0a", "spring_07.ogg"), dur=0.9),
    "boing": S(M(2895, "Metallic boing hit"), M(2894, "Boing hit sound"), dur=1.0),
    "coin": S(M(1939, "Coins handling"), M(2003, "Coins sound"), dur=1.0),
    "whoosh": S(M(1489, "Air woosh"), M(2607, "Fast air woosh"), dur=0.8),
    "whistle": S(M(395, "Cartoon falling whistle"), dur=1.6),
    "squeakToy": S(M(1014, "Rubber duck squeak"), M(1882, "Bath duck squeeze"), dur=0.8),
    "pop": S(M(2364, "Hard pop click"), M(2358, "Long pop"), dur=0.6),
    "spray": S(Z("cc0b", "sfx100v2_air_01.ogg"), Z("cc0b", "sfx100v2_air_02.ogg"), dur=1.0),
    "bells": S(M(584, "Sleigh Bells"), M(945, "Sleigh bell"), dur=1.8),
    "guitar": S(M(2320, "Guitar notification alert"), dur=2.0),
    "drill": amb(M(1823, "Drill on and off"), dur=3.0, gain=-6, af="lowpass=f=1800"),
    "zap": S(M(2596, "Electric whoosh"), dur=0.8, gain=-4),
    "buzz": S(M(2504, "Industrial machine hum"), dur=1.0, gain=-6),
    "static": S(Z("cc0a", "noise_01.ogg"), dur=1.2, gain=-10),
    "tick": S(M(1061, "Clock ticker single"), dur=0.25),
    "clockStrike": S(M(1058, "Classic melodic clock strike"), dur=4.0),
    "gong": scenes(M(1067, "Long clock gong"), dur=4.0),
    "alarm": S(M(988, "Alarm clock beep"), dur=1.6),
    "notify": S(M(2354, "Message pop alert"), M(2357, "Bubble pop up alert notification"), M(951, "Positive notification"), dur=1.0),
    "phoneRing": S(M(2976, "Urgent simple tone loop"), dur=2.0),
    "shutter": S(M(1133, "Camera shutter click"), dur=0.6),
    "keys": S(M(2531, "Typing on a laptop keyboard"), dur=0.8),
    "radio": amb(M(704, "Vinyl stop fast scratch"), dur=1.0),
    "toyBell": S(M(560, "Toy drums and bell ding"), dur=1.2),
    "musicBox": S(M(700, "Baby toy music box lullaby"), dur=5.0),
    "toilet": S(Z("cc0a", "toilet_01.ogg"), Z("cc0a", "toilet_02.ogg"), dur=4.0),
    "splash": S(M(1311, "Water splash"), dur=1.0),
    "doorbell": S(M(109, "Home standard ding dong"), M(333, "Doorbell single press"), M(932, "Apartment buzzer bell press"), dur=2.2),
    "stairs": amb(M(461, "Big army crowd marching"), dur=2.5, gain=-8, af="lowpass=f=600"),
    "choir": amb(M(368, "People in fair ambience and laughter"), dur=5.0, gain=-6, af="lowpass=f=900"),
    "growl": S(M(2231, "Loud creature breathing"), dur=1.4, gain=-8),
    "crunch": S(M(2244, "Chewing something crunchy"), dur=1.2),
    # ── ракета и эффекты ──
    "rocketStart": S(M(1714, "Fast rocket whoosh"), dur=1.8),
    "rocketLoop": S(M(2650, "Engine slow spinning whoosh"), dur=1.0, gain=-6),
    "rocketStop": S(M(3053, "Cartoon fail blow fart"), dur=1.4),
    "recover": S(M(2350, "Magic sparkle whoosh"), dur=1.0, gain=-6),
    "task": S(M(952, "Correct answer reward"), dur=1.4),
    "win": scenes(M(2061, "Final level bonus"), dur=3.0),
    "lose": scenes(M(471, "Sad game over trombone"), dur=3.0),
    # ── улица ──
    "street": amb(M(369, "Urban city sounds and light car traffic"), dur=7.0, start=1.0),
    "car": amb(M(1538, "Fast car drive by"), M(1554, "Passing car and urban ambience"), dur=3.5),
    "carHorn": amb(M(719, "Car double horn"), M(1565, "Classic car horn"), dur=1.4),
    "voices": amb(M(368, "People in fair ambience and laughter"), M(364, "Big crowd talking loop"), dur=5.0, start=2.0, gain=-8, af="lowpass=f=1600"),
    "fireworks": amb(M(2989, "Fireworks bang in sky"), M(1689, "Multiple fireworks explosions"), M(3106, "Whistles firework echo and explosion"), dur=3.5),
    "wind": amb(M(1175, "Winter wind loop"), dur=6.0),
    "dog": amb(M(1, "Dog barking twice"), dur=1.4, gain=-8),
    "crickets": memes(M(1780, "Single cricket screech"), dur=2.2),
    "neighborMusic": amb(C("danube"), dur=9.0, start=62.0, gain=-6, af="lowpass=f=500"),
    "partyNoise": amb(M(444, "Restaurant crowd talking ambience"), dur=8.0, gain=-8),
    # ── комедия и мемы ──
    "memeSad": memes(M(471, "Sad game over trombone"), M(744, "Trombone disappoint"), dur=2.6),
    "memeBonk": memes(M(2894, "Boing hit sound"), M(579, "Drum joke accent"), dur=1.4),
    "memeHorn": memes(M(715, "Clown horn at circus"), M(2886, "Funny clown horn sounds"), dur=1.6),
    "boom": memes(M(563, "Drum deep impact"), dur=2.2),
    "scratch": memes(M(702, "Record player vinyl scratch"), dur=1.0),
    "sting": memes(M(795, "Cinematic drama anticipation"), M(492, "Cinematic mystery heartbeat transition"), dur=2.5),
    "drumroll": memes(M(566, "Drum Roll"), dur=3.0),
    "rimshot": memes(M(2893, "Bad joke drums"), dur=1.4),
    "partyHorn": memes(M(527, "Cartoon sad party horn"), dur=1.6),
    "dazzle": memes(M(746, "Cartoon dazzle hit and birds"), dur=2.0),
    "gigachad": scenes(M(2918, "Epic movie trailer whoosh impact"), M(2909, "Cool impact movie trailer"), dur=3.0),
}

# Музыка: полноценные записи вместо прежних синтезированных заглушек.
MUSIC = {
    "track_02": dict(clip=F("christmas5"), dur=75, start=0),
    "track_03": dict(clip=C("danube"), dur=90, start=36),
    "waltz_cat": dict(clip=C("danube"), dur=34, start=62),
    "party": dict(clip=F("christmas2"), dur=60, start=0),
}

UA = {"User-Agent": "Mozilla/5.0 (MatveyGameAssets)"}


def download(url: str, name: str) -> Path:
    path = CACHE / name
    if path.exists() and path.stat().st_size > 500:
        return path
    for attempt in range(5):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
            path.write_bytes(data)
            time.sleep(0.3)
            return path
        except Exception as error:  # сеть и лимиты библиотек — повторяем с паузой
            last = error
            time.sleep(4 * (attempt + 1))
    raise RuntimeError(f"{url}: {last}")


def oga_file_url(key: str) -> tuple[str, tuple]:
    if key in OGA_URLS:
        return "https://opengameart.org/sites/default/files/" + OGA_URLS[key], OGA_FILES["catpurr"]
    page = OGA_FILES[key]
    html = download(page[0], f"page_{key}.html").read_text("utf-8", "replace")
    files = re.findall(r'href="(https://opengameart.org/sites/default/files/[^"]+\.(?:wav|ogg|mp3))"', html)
    files.sort(key=lambda f: "instrumental" not in f.lower())
    return files[0], page


def source(clip: tuple) -> tuple[Path, dict]:
    """Возвращает локальный файл и сведения для SOUND_CREDITS.md."""
    kind = clip[0]
    if kind == "mixkit":
        _, ident, title = clip
        url = f"https://assets.mixkit.co/active_storage/sfx/{ident}/{ident}-preview.mp3"
        return download(url, f"mx{ident}.mp3"), dict(title=title, source="Mixkit", url=url, author="Mixkit", license=MIXKIT_LICENSE)
    if kind == "zip":
        _, pack, name = clip
        archive, title, author, page = OGA_ZIPS[pack]
        local = download("https://opengameart.org/sites/default/files/" + archive, pack + ".zip")
        out = CACHE / f"{pack}_{name}"
        if not out.exists():
            with zipfile.ZipFile(io.BytesIO(local.read_bytes())) as z:
                member = next(m for m in z.namelist() if m.endswith(name))
                out.write_bytes(z.read(member))
        return out, dict(title=f"{title}: {name}", source="OpenGameArt", url=page, author=author, license="CC0 1.0")
    if kind == "commons":
        title, author, licence = COMMONS[clip[1]]
        quoted = urllib.parse.quote(title.replace(" ", "_"))
        local = download(f"https://commons.wikimedia.org/wiki/Special:FilePath/{quoted}", clip[1] + Path(title).suffix)
        return local, dict(title=title, source="Wikimedia Commons", url=f"https://commons.wikimedia.org/wiki/File:{quoted}", author=author, license=licence)
    if kind == "ogafile":
        url, page = oga_file_url(clip[1])
        local = download(url, clip[1] + Path(url).suffix)
        return local, dict(title=f"{page[1]}: {urllib.parse.unquote(url.rsplit('/', 1)[1])}", source="OpenGameArt", url=page[0], author=page[2], license=page[3])
    if kind == "bsb":
        number = clip[1]
        local = download(f"https://bigsoundbank.com/UPLOAD/mp3/{number}.mp3", f"bsb{number}.mp3")
        return local, dict(title="Mouse screams", source="BigSoundBank", url="https://bigsoundbank.com/mouse-screams-s0459.html",
                           author="Joseph SARDIN", license="CC0 1.0 (public domain)")
    raise ValueError(kind)


def peak_db(path: Path, pre: list[str]) -> float:
    log = subprocess.run([FFMPEG, "-hide_banner", *pre, "-i", str(path), "-af", "volumedetect", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    found = re.search(r"max_volume: (-?[\d.]+) dB", log)
    return float(found.group(1)) if found else 0.0


def convert(src: Path, out: Path, dur: float, start: float, gain: float, af: str, stereo=False, bitrate="80k", trim=True):
    out.parent.mkdir(parents=True, exist_ok=True)
    # Сначала убираем тишину, потом режем по длине: иначе поздно начинающийся звук пропадает целиком.
    pre = ["-ss", str(start), "-t", str(dur + 3)]
    filters = ([af] if af else []) + [f"atrim=duration={dur}"]
    if trim:
        filters.insert(0, "silenceremove=start_periods=1:start_threshold=-42dB")
    level = -3.0 - peak_db(src, pre) + gain
    filters += [f"volume={level:.1f}dB", f"afade=t=out:st={max(0.02, dur - 0.12):.2f}:d=0.12"]
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", *pre, "-i", str(src), "-af", ",".join(filters),
                    "-ac", "2" if stereo else "1", "-ar", "44100", "-b:a", bitrate, str(out)], check=True)


def main() -> None:
    CACHE.mkdir(parents=True, exist_ok=True)
    manifest, credits, failed = {}, {}, []
    for name, spec in SOUNDS.items():
        files = []
        for i, clip in enumerate(spec["clips"]):
            try:
                src, info = source(clip)
                rel = f"sounds/{spec['folder']}/{name}_{i}.mp3"
                convert(src, PUBLIC / rel, spec["dur"], spec["start"], spec["gain"], spec["af"])
                files.append(rel)
                credits.setdefault((info["source"], info["title"], info["url"]), {**info, "used": []})["used"].append(name)
            except Exception as error:
                failed.append(f"{name}[{i}]: {error}")
        manifest[name] = {"folder": spec["folder"], "files": files}
    for name, spec in MUSIC.items():
        try:
            src, info = source(spec["clip"])
            convert(src, PUBLIC / f"assets/music/{name}.mp3", spec["dur"], spec["start"], -2, "", stereo=True, bitrate="96k", trim=False)
            credits.setdefault((info["source"], info["title"], info["url"]), {**info, "used": []})["used"].append(f"музыка {name}")
        except Exception as error:
            failed.append(f"{name}: {error}")
    (PUBLIC / "assets" / "sounds.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), "utf-8")
    lines = ["# Звуки и музыка", "",
             "Все эффекты — настоящие записи из открытых библиотек. Они обрезаны, переведены в моно MP3 и выровнены по громкости",
             "скриптом `tools/fetch_sounds.py`; там же видно, где применены фильтры (например, «музыка за стеной»).", "",
             "| Название | Источник | Автор | Лицензия и атрибуция | Где в игре | Страница |", "| --- | --- | --- | --- | --- | --- |"]
    for info in sorted(credits.values(), key=lambda x: (x["source"], x["title"])):
        lines.append(f"| {info['title']} | {info['source']} | {info['author']} | {info['license']} | {', '.join(dict.fromkeys(info['used']))} | {info['url']} |")
    lines += ["", "## Голоса", "", "Синтезированы заранее офлайн-движком Piper (`tools/gen_voices.py`):",
              "Матвей — `ru_RU-dmitri`, гости — `ru_RU-denis` (датасеты CC0), Алиса и соседка — `ru_RU-irina`",
              "(лицензия датасета не указана — проверьте перед коммерческим распространением).", "",
              "## Чего не хватает", "", "- Песня «Злая» (`public/assets/music/track_01.mp3`) — файл заказчика.",
              "- Видеопоздравление `public/videos/final/FINAL_GREETING_VIDEO.mp4` — файл заказчика."]
    (ROOT / "SOUND_CREDITS.md").write_text("\n".join(lines) + "\n", "utf-8")
    total = sum(p.stat().st_size for p in PUBLIC.glob("sounds/*/*.mp3")) / 1e6
    print(f"эффектов: {len(manifest)}, файлов: {sum(len(v['files']) for v in manifest.values())}, {total:.1f} МБ")
    print("не получилось:", *failed, sep="\n  ") if failed else print("все источники скачаны")


if __name__ == "__main__":
    main()
