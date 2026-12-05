import durationsJson from './data/durations.json';
import {scenes} from './scenes';
import {FPS, INTRO_SEC, OUTRO_SEC, TARGET_SEC} from './config';

const durs = durationsJson as Record<string, number>;

// Durasi narasi: dari audio asli (setelah `python tts.py`), kalau belum ada pakai perkiraan kata.
export const narrSec = (id: string, text: string) => durs[id] ?? text.split(/\s+/).length / 2.0;
export const hasAudio = (id: string) => durs[id] !== undefined;

const base = scenes.reduce((a, s) => a + narrSec(s.id, s.text), 0);
// Jeda tambahan per scene supaya total mendekati TARGET (min 0.8s, maks 5s).
export const PAD_SEC = Math.min(5, Math.max(0.8, (TARGET_SEC - INTRO_SEC - OUTRO_SEC - base) / scenes.length));

export const sceneFrames = (id: string, text: string) => Math.round((narrSec(id, text) + PAD_SEC) * FPS);
export const INTRO_F = INTRO_SEC * FPS;
export const OUTRO_F = OUTRO_SEC * FPS;
export const TOTAL_F = INTRO_F + OUTRO_F + scenes.reduce((a, s) => a + sceneFrames(s.id, s.text), 0);
