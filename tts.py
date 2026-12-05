"""Buat narasi suara per scene + simpan durasi asli ke src/data/durations.json.
Jalankan:  pip install -r requirements.txt  &&  python tts.py
"""
import asyncio, json, pathlib
import edge_tts
from mutagen.mp3 import MP3

VOICE = "id-ID-ArdiNeural"   # alternatif suara perempuan: id-ID-GadisNeural
RATE = "-20%"                # makin negatif = makin pelan (video makin panjang)

async def main():
    narr = json.load(open("src/data/narration.json", encoding="utf-8"))
    out = pathlib.Path("public/audio")
    out.mkdir(parents=True, exist_ok=True)
    durs = {}
    for k, text in narr.items():
        f = out / f"{k}.mp3"
        await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(f))
        durs[k] = round(MP3(str(f)).info.length, 2)
        print(k, durs[k], "detik")
    json.dump(durs, open("src/data/durations.json", "w"), indent=1)
    total = sum(durs.values())
    print(f"TOTAL narasi: {total/60:.1f} menit")

asyncio.run(main())
