import { useId } from 'react';
import { SDG_COLORS } from '../data/sdgColors.js';

/**
 * Animated, on-brand SVG illustrations for each technical domain. Used where
 * a photograph would be generic or mismatched. All motion is CSS-driven
 * (see `.dv-*` rules in index.css) and halts under prefers-reduced-motion.
 */

const TEAL = '#2EE6C5';
const BLUE = '#4C8DFF';
const VIOLET = '#8B5CF6';

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={TEAL} />
        <stop offset="55%" stopColor={BLUE} />
        <stop offset="100%" stopColor={VIOLET} />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor={BLUE} stopOpacity="0.35" />
        <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function AI({ id }) {
  const layers = [
    [60, [50, 100, 150]],
    [150, [35, 75, 125, 165]],
    [240, [70, 130]],
  ];
  const links = [];
  for (let l = 0; l < layers.length - 1; l += 1) {
    const [x1, ys1] = layers[l];
    const [x2, ys2] = layers[l + 1];
    ys1.forEach((y1) => ys2.forEach((y2) => links.push([x1, y1, x2, y2])));
  }
  return (
    <>
      <circle cx="150" cy="100" r="110" fill={`url(#${id}-glow)`} />
      {links.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
          <line
            className="dv-pulse"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={`url(#${id}-g)`}
            strokeWidth="1.6"
            style={{ animationDelay: `${(i * 0.23) % 3}s` }}
          />
        </g>
      ))}
      {layers.map(([x, ys], l) =>
        ys.map((y, i) => (
          <g key={`${l}-${i}`}>
            <circle cx={x} cy={y} r="9" fill="#0B1226" stroke={`url(#${id}-g)`} strokeWidth="1.6" />
            <circle className="dv-blink" cx={x} cy={y} r="3.4" fill={l === 1 ? BLUE : TEAL} style={{ animationDelay: `${(l + i) * 0.35}s` }} />
          </g>
        ))
      )}
    </>
  );
}

function IoT() {
  const sensors = [
    [55, 150],
    [245, 140],
    [70, 50],
    [235, 55],
  ];
  return (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="dv-wave" cx="150" cy="100" r="30" fill="none" stroke={TEAL} strokeWidth="1.4" style={{ animationDelay: `${i * 1}s` }} />
      ))}
      {sensors.map(([x, y], i) => (
        <g key={i}>
          <line x1="150" y1="100" x2={x} y2={y} stroke="rgba(255,255,255,0.12)" strokeDasharray="3 5" className="dv-flow" />
          <rect x={x - 9} y={y - 9} width="18" height="18" rx="5" fill="#0B1226" stroke={BLUE} strokeWidth="1.4" />
          <circle className="dv-blink" cx={x} cy={y} r="3" fill={TEAL} style={{ animationDelay: `${i * 0.5}s` }} />
        </g>
      ))}
      <rect x="134" y="76" width="32" height="48" rx="9" fill="#0B1226" stroke={TEAL} strokeWidth="1.8" />
      <rect x="128" y="66" width="44" height="10" rx="2" fill={BLUE} opacity="0.85" />
      <circle className="dv-blink" cx="150" cy="96" r="4" fill={TEAL} />
    </>
  );
}

function Web({ id }) {
  return (
    <>
      <rect x="40" y="30" width="220" height="140" rx="14" fill="#0B1226" stroke="rgba(255,255,255,0.14)" />
      <line x1="40" y1="54" x2="260" y2="54" stroke="rgba(255,255,255,0.1)" />
      {[56, 68, 80].map((x, i) => (
        <circle key={x} cx={x} cy="42" r="3.5" fill={[TEAL, BLUE, VIOLET][i]} opacity="0.85" />
      ))}
      <rect x="100" y="37" width="120" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
      <rect x="56" y="70" width="90" height="62" rx="8" fill={`url(#${id}-g)`} opacity="0.28" />
      {[72, 88, 104, 120].map((y, i) => (
        <rect key={y} className="dv-shimmer" x="160" y={y} width={[84, 66, 76, 50][i]} height="7" rx="3.5" fill="rgba(255,255,255,0.16)" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      <rect x="56" y="146" width="188" height="6" rx="3" fill="rgba(255,255,255,0.07)" />
      <rect className="dv-load" x="56" y="146" width="188" height="6" rx="3" fill={`url(#${id}-g)`} />
      <g transform="translate(222 14)">
        <rect width="46" height="22" rx="11" fill="#0B1226" stroke={TEAL} strokeWidth="1.2" />
        <text x="23" y="15" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill={TEAL}>
          2G ✓
        </text>
      </g>
    </>
  );
}

function Embedded({ id }) {
  const traces = [
    'M115 80 H70 V40 H30',
    'M115 100 H40',
    'M115 120 H80 V165 H35',
    'M185 80 H230 V35 H270',
    'M185 100 H265',
    'M185 120 H220 V170 H270',
    'M140 65 V20',
    'M160 135 V185',
  ];
  return (
    <>
      {traces.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
          <path className="dv-trace" d={d} fill="none" stroke={i % 2 ? BLUE : TEAL} strokeWidth="2" strokeLinecap="round" style={{ animationDelay: `${i * 0.37}s` }} />
        </g>
      ))}
      <rect x="112" y="62" width="76" height="76" rx="10" fill="#0B1226" stroke={`url(#${id}-g)`} strokeWidth="2" />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} fill="rgba(255,255,255,0.35)">
          <rect x={120 + i * 13} y="56" width="5" height="6" rx="1" />
          <rect x={120 + i * 13} y="138" width="5" height="6" rx="1" />
        </g>
      ))}
      <rect x="128" y="78" width="44" height="44" rx="6" fill={`url(#${id}-g)`} opacity="0.22" />
      <text x="150" y="105" textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#E8ECFF" opacity="0.8">
        MCU
      </text>
    </>
  );
}

function Network() {
  const pts = [
    [50, 60], [110, 35], [175, 55], [245, 40],
    [80, 120], [150, 100], [215, 125], [270, 100],
    [45, 170], [120, 165], [190, 175], [255, 165],
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7],
    [4, 8], [4, 9], [5, 9], [5, 10], [6, 10], [6, 11], [7, 11], [8, 9], [9, 10], [10, 11],
  ];
  return (
    <>
      {edges.map(([a, b], i) => (
        <g key={i}>
          <line x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
          <line
            className="dv-pulse"
            x1={pts[a][0]}
            y1={pts[a][1]}
            x2={pts[b][0]}
            y2={pts[b][1]}
            stroke={i % 3 === 0 ? VIOLET : TEAL}
            strokeWidth="1.8"
            style={{ animationDelay: `${(i * 0.31) % 4}s` }}
          />
        </g>
      ))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 5 ? 9 : 6} fill="#0B1226" stroke={i === 5 ? TEAL : BLUE} strokeWidth="1.6" />
          <circle className="dv-blink" cx={x} cy={y} r={i === 5 ? 3.5 : 2.2} fill={TEAL} style={{ animationDelay: `${(i * 0.4) % 3}s` }} />
        </g>
      ))}
    </>
  );
}

function Sdg({ id }) {
  const colors = Object.values(SDG_COLORS);
  return (
    <>
      <circle cx="150" cy="100" r="105" fill={`url(#${id}-glow)`} />
      <g className="dv-spin" style={{ transformOrigin: '150px 100px' }}>
        <ellipse cx="150" cy="100" rx="88" ry="30" fill="none" stroke="rgba(255,255,255,0.12)" />
        {colors.map((c, i) => {
          const a = (i / colors.length) * Math.PI * 2;
          return <circle key={c} cx={150 + Math.cos(a) * 88} cy={100 + Math.sin(a) * 30} r="6" fill={c} />;
        })}
      </g>
      <circle cx="150" cy="100" r="48" fill="#0B1226" stroke={`url(#${id}-g)`} strokeWidth="2" />
      <g className="dv-meridian" style={{ transformOrigin: '150px 100px' }}>
        <ellipse cx="150" cy="100" rx="22" ry="48" fill="none" stroke="rgba(255,255,255,0.22)" />
      </g>
      <ellipse cx="150" cy="100" rx="48" ry="16" fill="none" stroke="rgba(255,255,255,0.14)" />
      <line x1="102" y1="100" x2="198" y2="100" stroke="rgba(255,255,255,0.14)" />
      <path d="M140 84 q8 -6 14 0 q6 8 -2 14 q-6 4 -4 12 q-10 -2 -10 -12 q-6 -8 2 -14z" fill={TEAL} opacity="0.6" />
    </>
  );
}

function Data({ id }) {
  const bars = [62, 90, 48, 110, 78, 124, 96];
  return (
    <>
      <line x1="40" y1="170" x2="265" y2="170" stroke="rgba(255,255,255,0.14)" />
      {[60, 95, 130].map((y) => (
        <line key={y} x1="40" y1={y} x2="265" y2={y} stroke="rgba(255,255,255,0.05)" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          className="dv-bar"
          x={52 + i * 31}
          y={170 - h}
          width="18"
          height={h}
          rx="4"
          fill={`url(#${id}-g)`}
          opacity="0.75"
          style={{ animationDelay: `${i * 0.18}s`, transformOrigin: `${61 + i * 31}px 170px` }}
        />
      ))}
      <path className="dv-draw" d="M52 120 L83 96 L114 128 L145 70 L176 92 L207 52 L238 66" fill="none" stroke="#E8ECFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {[[52, 120], [83, 96], [114, 128], [145, 70], [176, 92], [207, 52], [238, 66]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.4" fill="#0B1226" stroke={TEAL} strokeWidth="1.6" />
      ))}
    </>
  );
}

function Research({ id }) {
  return (
    <>
      <rect x="30" y="30" width="240" height="140" rx="14" fill="#0B1226" stroke="rgba(255,255,255,0.12)" />
      {[60, 90, 120, 150].map((x) => <line key={x} x1={x * 1.5 - 30} y1="30" x2={x * 1.5 - 30} y2="170" stroke="rgba(255,255,255,0.05)" />)}
      <line x1="30" y1="100" x2="270" y2="100" stroke="rgba(255,255,255,0.08)" />
      <clipPath id={`${id}-clip`}>
        <rect x="44" y="30" width="212" height="140" />
      </clipPath>
      <g clipPath={`url(#${id}-clip)`}>
        <g className="dv-scroll-x">
          <path d="M0 100 Q 20 50 40 100 T 80 100 T 120 100 T 160 100 T 200 100 T 240 100 T 280 100 T 320 100 T 360 100 T 400 100 T 440 100 T 480 100" fill="none" stroke={`url(#${id}-g)`} strokeWidth="2.4" />
          <path d="M0 100 Q 40 140 80 100 T 160 100 T 240 100 T 320 100 T 400 100 T 480 100" fill="none" stroke={VIOLET} strokeOpacity="0.45" strokeWidth="1.4" />
        </g>
      </g>
      <circle className="dv-blink" cx="246" cy="44" r="4" fill={TEAL} />
    </>
  );
}

const MAP = {
  ai: AI,
  'brain-circuit': AI,
  iot: IoT,
  'radio-tower': IoT,
  web: Web,
  globe: Web,
  embedded: Embedded,
  cpu: Embedded,
  network: Network,
  sdg: Sdg,
  sprout: Sdg,
  data: Data,
  database: Data,
  research: Research,
  'flask-conical': Research,
};

export default function DomainVisual({ kind = 'ai', className = '' }) {
  const id = `dv${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const Visual = MAP[kind] || AI;
  return (
    <svg className={`domain-visual ${className}`} viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <Defs id={id} />
      <Visual id={id} />
    </svg>
  );
}
