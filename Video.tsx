import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, Series, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {scenes, Scene} from './scenes';
import {VisualView, INK, PAPER, RED, HEAD, SERIF} from './Visuals';
import {CREDITS, FPS, HAS_BGM, SUBTITLE, TITLE, USE_IMAGES} from './config';
import {INTRO_F, OUTRO_F, hasAudio, narrSec, sceneFrames} from './timing';

const NOISE = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
);

const Paper: React.FC<{dark: boolean; children?: React.ReactNode}> = ({dark, children}) => (
  <AbsoluteFill style={{background: dark ? '#141210' : PAPER}}>
    {children}
    <AbsoluteFill style={{opacity: dark ? 0.12 : 0.2, mixBlendMode: dark ? 'screen' : 'multiply',
      backgroundImage: `url("data:image/svg+xml;utf8,${NOISE}")`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
  </AbsoluteFill>
);

const chunks = (t: string) => {
  const out: string[] = [];
  for (const s of t.split(/(?<=[.!?])\s+/)) {
    if (s.length <= 130) { out.push(s); continue; }
    let cur = '';
    for (const p of s.split(/(?<=,)\s+/)) {
      if (cur && (cur + ' ' + p).length > 130) { out.push(cur); cur = p; } else cur = (cur + ' ' + p).trim();
    }
    if (cur) out.push(cur);
  }
  return out;
};

const Subtitle: React.FC<{text: string; frames: number; start: number}> = ({text, frames, start}) => {
  const f = useCurrentFrame() - start;
  const cs = chunks(text);
  const total = cs.reduce((a, c) => a + c.length, 0);
  let acc = 0;
  let cur = cs[cs.length - 1];
  for (const c of cs) {
    acc += (c.length / total) * frames;
    if (f < acc) { cur = c; break; }
  }
  if (f < 0 || f > frames) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 1560, background: 'rgba(0,0,0,0.72)', color: '#fff', fontFamily: SERIF, fontSize: 40,
        lineHeight: 1.35, padding: '16px 34px', borderRadius: 6, textAlign: 'center'}}>{cur}</div>
    </div>
  );
};

const SceneView: React.FC<{scene: Scene}> = ({scene}) => {
  const f = useCurrentFrame();
  const total = sceneFrames(scene.id, scene.text);
  const dark = scene.tone === 'dark';
  const fg = dark ? PAPER : INK;
  const fade = Math.min(interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'}), interpolate(f, [total - 10, total], [1, 0], {extrapolateLeft: 'clamp'}));
  const kb = interpolate(f, [0, total], [1, 1.12]);
  const narrF = Math.round(narrSec(scene.id, scene.text) * FPS);
  return (
    <Paper dark={dark}>
      <AbsoluteFill style={{opacity: fade}}>
        {USE_IMAGES && (
          <AbsoluteFill style={{opacity: dark ? 0.45 : 0.35, transform: `scale(${kb})`}}>
            <Img src={staticFile(`img/${scene.id}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.7) grayscale(0.4) contrast(1.1)'}} />
          </AbsoluteFill>
        )}
        <div style={{position: 'absolute', top: 50, left: 70, fontFamily: HEAD, fontSize: 34, letterSpacing: 4, color: '#fff',
          background: RED, padding: '6px 22px'}}>{scene.section}</div>
        <VisualView v={scene.visual} fg={fg} />
        <Subtitle text={scene.text} frames={narrF} start={9} />
      </AbsoluteFill>
      {hasAudio(scene.id) && (
        <Sequence from={9}><Audio src={staticFile(`audio/${scene.id}.mp3`)} /></Sequence>
      )}
    </Paper>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 10, fps, config: {damping: 200}});
  const out = interpolate(f, [INTRO_F - 12, INTRO_F], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <Paper dark>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out}}>
        <div style={{width: 600 * p, height: 8, background: RED, marginBottom: 40}} />
        <div style={{fontFamily: HEAD, fontSize: 180, color: PAPER, letterSpacing: 10, transform: `scale(${0.9 + 0.1 * p})`, opacity: p}}>{TITLE}</div>
        <div style={{fontFamily: SERIF, fontSize: 48, color: PAPER, marginTop: 30, opacity: interpolate(f, [40, 70], [0, 0.9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{SUBTITLE}</div>
      </AbsoluteFill>
    </Paper>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const b = interpolate(f, [90, 130], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const out = interpolate(f, [OUTRO_F - 20, OUTRO_F], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <Paper dark>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: out, padding: 160, textAlign: 'center'}}>
        <div style={{fontFamily: HEAD, fontSize: 84, color: PAPER, letterSpacing: 4, lineHeight: 1.2, opacity: a, maxWidth: 1500}}>
          HAK PEKERJA HARI INI <span style={{color: RED}}>BERAKAR</span> PADA KEBERANIAN KAUM BURUH MASA LALU
        </div>
        <div style={{marginTop: 90, opacity: b}}>
          {CREDITS.map((c, i) => <div key={i} style={{fontFamily: SERIF, fontSize: 38, color: PAPER, marginBottom: 14, opacity: 0.85}}>{c}</div>)}
        </div>
      </AbsoluteFill>
    </Paper>
  );
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Series>
      <Series.Sequence durationInFrames={INTRO_F}><Intro /></Series.Sequence>
      {scenes.map((s) => (
        <Series.Sequence key={s.id} durationInFrames={sceneFrames(s.id, s.text)}><SceneView scene={s} /></Series.Sequence>
      ))}
      <Series.Sequence durationInFrames={OUTRO_F}><Outro /></Series.Sequence>
    </Series>
    {HAS_BGM && <Audio src={staticFile('music/bgm.mp3')} volume={0.12} loop />}
  </AbsoluteFill>
);
