import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import type {Visual} from './scenes';

export const INK = '#1b1b1b';
export const PAPER = '#efe6d2';
export const RED = '#b3261e';
export const HEAD = "'Anton','Impact','Arial Black',sans-serif";
export const SERIF = "Georgia,'Times New Roman',serif";

const useSpring = (delay = 0) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 200}});
};
const fmt = (n: number, d = 0) =>
  n.toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, d ? '' : '.');

const Center: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', padding: '0 140px 190px'}}>{children}</div>
);

const Keyword: React.FC<{lines: string[]; sub?: string; fg: string}> = ({lines, sub, fg}) => {
  const size = lines.length > 3 ? 92 : lines.length > 1 ? 110 : 140;
  return (
    <Center>
      {lines.map((l, i) => {
        const p = useSpring(i * 14);
        return (
          <div key={i} style={{fontFamily: HEAD, fontSize: size, color: i % 2 ? RED : fg, letterSpacing: 4,
            textAlign: 'center', lineHeight: 1.12, opacity: p, transform: `translateX(${(1 - p) * 120 * (i % 2 ? 1 : -1)}px)`}}>{l}</div>
        );
      })}
      {sub && <SubLine text={sub} fg={fg} delay={lines.length * 14 + 8} />}
    </Center>
  );
};

const SubLine: React.FC<{text: string; fg: string; delay: number}> = ({text, fg, delay}) => {
  const p = useSpring(delay);
  return (
    <div style={{marginTop: 36, fontFamily: SERIF, fontSize: 44, color: fg, opacity: p * 0.9, textAlign: 'center',
      borderTop: `4px solid ${RED}`, paddingTop: 24, maxWidth: 1400}}>{text}</div>
  );
};

const Year: React.FC<{big: string; sub?: string; fg: string}> = ({big, sub, fg}) => {
  const p = useSpring(0);
  return (
    <Center>
      <div style={{fontFamily: HEAD, fontSize: big.length > 6 ? 200 : 320, color: fg, transform: `scale(${0.8 + 0.2 * p})`,
        opacity: p, letterSpacing: 6, lineHeight: 1}}>{big}</div>
      {sub && <SubLine text={sub} fg={fg} delay={14} />}
    </Center>
  );
};

const Stat: React.FC<{item: any; i: number; fg: string; big: boolean}> = ({item, i, fg, big}) => {
  const f = useCurrentFrame();
  const p = useSpring(i * 12);
  const k = interpolate(f - i * 12, [0, 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 50}px)`, maxWidth: 520}}>
      <div style={{fontFamily: HEAD, fontSize: big ? 230 : 130, color: i % 2 ? RED : fg, lineHeight: 1}}>
        {item.prefix ?? ''}{fmt(item.value * k, item.decimals ?? 0)}{item.suffix ?? ''}
      </div>
      <div style={{fontFamily: SERIF, fontSize: 38, color: fg, marginTop: 18, lineHeight: 1.3}}>{item.label}</div>
    </div>
  );
};

const Stats: React.FC<{items: any[]; fg: string}> = ({items, fg}) => (
  <Center>
    <div style={{display: 'flex', gap: 90, justifyContent: 'center', flexWrap: 'wrap'}}>
      {items.map((it, i) => <Stat key={i} item={it} i={i} fg={fg} big={items.length < 3} />)}
    </div>
  </Center>
);

const Bars: React.FC<{items: {label: string; value: number}[]; unit?: string; fg: string}> = ({items, unit, fg}) => {
  const max = Math.max(...items.map((x) => x.value));
  return (
    <Center>
      <div style={{width: 1400}}>
        {items.map((it, i) => {
          const p = useSpring(i * 8);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: 14}}>
              <div style={{width: 330, fontFamily: SERIF, fontSize: 36, color: fg, textAlign: 'right', paddingRight: 24}}>{it.label}</div>
              <div style={{height: 54, width: `${(it.value / max) * 900 * p}px`, background: i === 0 ? RED : fg, minWidth: 4}} />
              <div style={{fontFamily: HEAD, fontSize: 44, color: fg, marginLeft: 20, opacity: p}}>{Math.round(it.value * p)}</div>
            </div>
          );
        })}
        {unit && <div style={{fontFamily: SERIF, fontSize: 30, color: fg, opacity: 0.7, textAlign: 'right'}}>jumlah {unit} yang mogok</div>}
      </div>
    </Center>
  );
};

const Timeline: React.FC<{items: {date: string; text: string}[]; fg: string}> = ({items, fg}) => (
  <Center>
    <div style={{borderLeft: `6px solid ${RED}`, paddingLeft: 50, width: 1400}}>
      {items.map((it, i) => {
        const p = useSpring(i * 22);
        return (
          <div key={i} style={{marginBottom: 34, opacity: p, transform: `translateX(${(1 - p) * 80}px)`, position: 'relative'}}>
            <div style={{position: 'absolute', left: -69, top: 14, width: 24, height: 24, borderRadius: 12, background: RED}} />
            <div style={{fontFamily: HEAD, fontSize: 60, color: RED, letterSpacing: 2}}>{it.date}</div>
            <div style={{fontFamily: SERIF, fontSize: 44, color: fg, lineHeight: 1.25}}>{it.text}</div>
          </div>
        );
      })}
    </div>
  </Center>
);

const COAST = 'M0,520 C150,470 230,560 360,500 C470,450 520,380 620,400 C760,430 820,330 960,350 C1080,370 1150,300 1280,330 L1280,0 L0,0 Z';

const MapView: React.FC<{points: {label: string; x: number; y: number}[]; route?: boolean; title?: string; fg: string}> = ({points, route, title, fg}) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [10, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
  return (
    <Center>
      <svg viewBox="0 0 1280 640" style={{width: 1500, height: 750, marginBottom: -40}}>
        <path d={COAST} fill={fg} opacity={0.12} />
        <path d={COAST} fill="none" stroke={fg} strokeWidth={4} opacity={0.6} />
        {route && points.length > 1 && (
          <path d={d} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="22 14" pathLength={1}
            style={{strokeDasharray: '0.02 0.012', strokeDashoffset: 0, opacity: draw}} />
        )}
        {points.map((p, i) => {
          const pr = spring({frame: f - 12 - i * 14, fps: 30, config: {damping: 12}});
          const pulse = 1 + 0.35 * Math.sin((f + i * 8) / 8);
          return (
            <g key={i} transform={`translate(${p.x},${p.y})`} opacity={pr}>
              <circle r={34 * pulse} fill={RED} opacity={0.25} />
              <circle r={16 * pr} fill={RED} />
              <text y={-48} textAnchor="middle" fontSize={44} fontFamily={SERIF} fontWeight={700} fill={fg}>{p.label}</text>
            </g>
          );
        })}
      </svg>
      {title && <div style={{fontFamily: HEAD, fontSize: 90, color: fg, letterSpacing: 6}}>{title}</div>}
    </Center>
  );
};

export const VisualView: React.FC<{v: Visual; fg: string}> = ({v, fg}) => {
  switch (v.k) {
    case 'keyword': return <Keyword lines={v.lines} sub={v.sub} fg={fg} />;
    case 'year': return <Year big={v.big} sub={v.sub} fg={fg} />;
    case 'stats': return <Stats items={v.items} fg={fg} />;
    case 'bars': return <Bars items={v.items} unit={v.unit} fg={fg} />;
    case 'timeline': return <Timeline items={v.items} fg={fg} />;
    case 'map': return <MapView points={v.points} route={v.route} title={v.title} fg={fg} />;
  }
};
