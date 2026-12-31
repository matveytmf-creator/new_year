"""Озвучивает shared/voices.js офлайн-голосами Piper и складывает mp3 в public/assets/voices.

Запуск: python tools/gen_voices.py [--force]   (нужны piper-tts и imageio-ffmpeg; node в PATH)
Матвей — ru_RU-dmitri, гости — ru_RU-denis, Алиса и соседка — ru_RU-irina.
Уже существующие файлы не перегенерируются (после смены текста удалите файл или добавьте --force).
"""
import json
import subprocess
import sys
import wave
from pathlib import Path
from urllib.request import urlretrieve

import imageio_ffmpeg
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "piper"
OUT = ROOT / "public" / "assets" / "voices"
BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/main/ru/ru_RU/{name}/medium/"
MODELS = {"matvey": "dmitri", "guest": "denis", "alisa": "irina", "neighbor": "irina"}

# Интонация: (темп, высота, выразительность, доп. фильтр ffmpeg)
STYLES = {
    "": (1.0, 1.0, 0.75, ""),
    "joy": (0.93, 1.05, 0.9, ""),
    "surprise": (0.92, 1.08, 1.0, ""),
    "irony": (1.1, 0.97, 0.65, ""),
    "calm": (1.08, 0.98, 0.55, ""),
    "worry": (0.88, 1.07, 1.0, "vibrato=f=6.5:d=0.18"),
    "panic": (0.84, 1.12, 1.05, "acompressor"),
    "angry": (0.93, 0.94, 0.95, "acompressor,treble=g=3"),
    "tired": (1.18, 0.93, 0.6, "lowpass=f=5200"),
    "pain": (1.0, 1.1, 1.1, "vibrato=f=7:d=0.25,acompressor"),
    "metal": (1.05, 0.95, 0.3, "aecho=0.8:0.7:12|21:0.5|0.35,flanger=delay=3:depth=2"),
    "max": (0.95, 1.0, 1.0, "volume=6,acrusher=bits=8:mix=0.4"),
}


def lines() -> dict:
    js = ("import('./shared/voices.js').then(m => console.log(JSON.stringify(Object.fromEntries("
          "Object.entries(m.LINES).map(([id, l]) => [id, {texts: l.texts, style: l.style, speaker: m.speakerOf(id)}])))))")
    return json.loads(subprocess.check_output(["node", "-e", js], cwd=ROOT))


def load(name: str) -> PiperVoice:
    model = f"ru_RU-{name}-medium.onnx"
    for file in (model, model + ".json"):
        if not (CACHE / file).exists():
            urlretrieve(BASE.format(name=name) + file, CACHE / file)
    return PiperVoice.load(CACHE / model)


def main() -> None:
    force = "--force" in sys.argv
    CACHE.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    voices: dict[str, PiperVoice] = {}
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    wanted = set()
    for voice_id, spec in lines().items():
        for i, text in enumerate(spec["texts"]):
            target = OUT / f"{voice_id}_{i}.mp3"
            wanted.add(target.name)
            if target.exists() and not force:
                continue
            name = MODELS[spec["speaker"]]
            if name not in voices:
                voices[name] = load(name)
            tempo, pitch, life, extra = STYLES[spec["style"]]
            if spec["speaker"] == "neighbor":
                tempo, pitch, extra = 0.92, 0.84, "acompressor"
            elif spec["speaker"] == "alisa":
                pitch *= 1.04
            # asetrate меняет и высоту, и скорость, поэтому темп модели компенсирует pitch.
            config = SynthesisConfig(length_scale=tempo * pitch * (0.98 + 0.04 * (i % 3)), noise_scale=life * 0.85, noise_w_scale=life)
            wav = CACHE / "line.wav"
            with wave.open(str(wav), "wb") as f:
                voices[name].synthesize_wav(text, f, syn_config=config)
            rate = voices[name].config.sample_rate
            filters = [f"asetrate={int(rate * pitch)}", f"aresample={rate}"]
            filters += [extra] if extra else []
            filters += ["highpass=f=80", f"loudnorm=I={-12 if spec['style'] == 'max' else -17}"]
            subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", str(wav), "-af", ",".join(filters),
                            "-ac", "1", "-ar", "22050", "-b:a", "40k", str(target)], check=True)
    stale = [p for p in OUT.glob("*.mp3") if p.name not in wanted]
    for path in stale:
        path.unlink()
    total = sum(p.stat().st_size for p in OUT.glob("*.mp3")) / 1e6
    print(f"готово: {len(wanted)} реплик, {total:.1f} МБ, удалено устаревших: {len(stale)}")


if __name__ == "__main__":
    main()
