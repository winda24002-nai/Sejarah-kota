# Semarang Bergolak — video 15 menit (Remotion)

## Langkah di Antigravity
1. `npm install`
2. `pip install -r requirements.txt && python tts.py`   → buat narasi suara + durasi asli per scene
3. `npm run studio`   → preview & cek tampilan
4. `npm run render`   → hasil: `out/semarang-buruh.mp4`

## Ubah-ubah
- Teks narasi: `src/data/narration.json` (lalu jalankan ulang `python tts.py`)
- Visual per scene (peta, angka, grafik, timeline): `src/scenes.ts`
- Intro/outro, kredit, durasi target, musik, ilustrasi: `src/config.ts`
- Ilustrasi: taruh gambar `public/img/s01.jpg … s30.jpg`, lalu `USE_IMAGES = true`
- Musik: `public/music/bgm.mp3`, lalu `HAS_BGM = true`
- Durasi: jeda antar scene otomatis menyesuaikan ke 15 menit (maks 5 detik/scene).
  Kalau narasi masih terlalu pendek, turunkan `RATE` di `tts.py` (mis. -30%).
