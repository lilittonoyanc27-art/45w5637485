import React from 'react';

/* ============================================================================
   1. PARTICIPANT AVATARS (RAZMIK & GAYANE)
   ============================================================================ */

export function RazmikAvatar({ active = false, size = 76 }: { active?: boolean; size?: number }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-2xl transition-transform duration-200 ${
        active ? 'scale-105' : ''
      }`}
      style={{ width: size, height: size }}
    >
      {active && (
        <span className="absolute -inset-1 rounded-2xl border-2 border-orange-400 animate-pulse-ring pointer-events-none" />
      )}
      <svg viewBox="0 0 100 100" width={size} height={size} className="rounded-2xl shadow-sm">
        <defs>
          <linearGradient id="razBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFEDD5" />
            <stop offset="100%" stopColor="#FDBA74" />
          </linearGradient>
          <linearGradient id="razJersey" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="22" fill="url(#razBg)" />
        {/* Subtle pitch arc */}
        <circle cx="84" cy="18" r="22" fill="#FFFFFF" fillOpacity="0.35" />
        {/* Shoulders & Soccer Jersey */}
        <path d="M18 100 C20 75 34 69 50 69 C66 69 80 75 82 100 Z" fill="url(#razJersey)" />
        <path d="M40 70 L50 79 L60 70" fill="none" stroke="#FFF7ED" strokeWidth="3" strokeLinecap="round" />
        <text x="50" y="92" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
          10
        </text>
        {/* Neck & Head */}
        <rect x="44" y="57" width="12" height="13" rx="5" fill="#F1C29B" />
        <ellipse cx="50" cy="43" rx="19" ry="21" fill="#F6CCA8" />
        {/* Hair */}
        <path d="M31 40 C30 22 44 16 58 19 C68 21 71 30 69 40 C66 31 59 27 49 27 C40 27 35 32 31 40 Z" fill="#1E293B" />
        <path d="M35 23 C42 15 56 14 65 21" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        {/* Eyes & Smile */}
        <circle cx="43" cy="43" r="2.6" fill="#0F172A" />
        <circle cx="57" cy="43" r="2.6" fill="#0F172A" />
        <circle cx="43.8" cy="42.2" r="0.8" fill="#FFFFFF" />
        <circle cx="57.8" cy="42.2" r="0.8" fill="#FFFFFF" />
        <path d="M43 52 Q50 58 57 52" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
        {/* Mini Soccer Ball emblem */}
        <g transform="translate(76, 76)">
          <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#0F2544" strokeWidth="1.8" />
          <polygon points="0,-5 4.8,-1.5 3,4.2 -3,4.2 -4.8,-1.5" fill="#0F2544" />
          <line x1="0" y1="-5" x2="0" y2="-11" stroke="#0F2544" strokeWidth="1.3" />
          <line x1="4.8" y1="-1.5" x2="10.5" y2="-3.5" stroke="#0F2544" strokeWidth="1.3" />
          <line x1="-4.8" y1="-1.5" x2="-10.5" y2="-3.5" stroke="#0F2544" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

export function GayaneAvatar({ active = false, size = 76 }: { active?: boolean; size?: number }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-2xl transition-transform duration-200 ${
        active ? 'scale-105' : ''
      }`}
      style={{ width: size, height: size }}
    >
      {active && (
        <span className="absolute -inset-1 rounded-2xl border-2 border-pink-400 animate-pulse-ring pointer-events-none" />
      )}
      <svg viewBox="0 0 100 100" width={size} height={size} className="rounded-2xl shadow-sm">
        <defs>
          <linearGradient id="gayBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCE7F3" />
            <stop offset="100%" stopColor="#F9A8D4" />
          </linearGradient>
          <linearGradient id="gayTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" rx="22" fill="url(#gayBg)" />
        <circle cx="18" cy="20" r="20" fill="#FFFFFF" fillOpacity="0.38" />
        {/* Long dark hair back */}
        <path d="M26 42 C24 68 28 84 36 90 L64 90 C72 84 76 68 74 42 C72 20 62 15 50 15 C38 15 28 20 26 42 Z" fill="#1E1B4B" />
        {/* Shoulders & Stylish Top */}
        <path d="M20 100 C23 75 35 69 50 69 C65 69 77 75 80 100 Z" fill="url(#gayTop)" />
        <path d="M41 72 Q50 82 59 72" fill="none" stroke="#FDF2F8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Neck & Face */}
        <rect x="45" y="57" width="10" height="13" rx="5" fill="#F7CEB0" />
        <ellipse cx="50" cy="43" rx="18" ry="20" fill="#FBD6BA" />
        {/* Hair bangs */}
        <path d="M31 40 C32 23 44 19 52 21 C63 22 68 30 69 40 C64 32 58 29 51 28 C42 28 36 33 31 40 Z" fill="#1E1B4B" />
        {/* Headphones */}
        <path d="M29 44 C29 19 71 19 71 44" fill="none" stroke="#DB2777" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="26" y="38" width="6.5" height="13" rx="3.2" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.2" />
        <rect x="67.5" y="38" width="6.5" height="13" rx="3.2" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.2" />
        {/* Eyes & Smile */}
        <circle cx="43.5" cy="43.5" r="2.5" fill="#0F172A" />
        <circle cx="56.5" cy="43.5" r="2.5" fill="#0F172A" />
        <circle cx="44.3" cy="42.7" r="0.8" fill="#FFFFFF" />
        <circle cx="57.3" cy="42.7" r="0.8" fill="#FFFFFF" />
        <path d="M44 52 Q50 57.5 56 52" fill="none" stroke="#BE185D" strokeWidth="2.3" strokeLinecap="round" />
        {/* Music Note Badge */}
        <g transform="translate(76, 76)">
          <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.8" />
          <path d="M-2 4 L-2 -5 L5 -7 L5 2" fill="none" stroke="#DB2777" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-4" cy="4.5" r="2.4" fill="#DB2777" />
          <circle cx="3" cy="2.5" r="2.4" fill="#DB2777" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   2. SPOT THE DIFFERENCE DUAL-SVG ENGINE (32+ PAIRS, EXACT COORDINATES!)
   ============================================================================ */

export type DiffTheme =
  | 'estadio'
  | 'videojuego'
  | 'baile'
  | 'comercial'
  | 'dormitorio'
  | 'supermercado'
  | 'aeropuerto'
  | 'playa'
  | 'invierno'
  | 'cafeteria'
  | 'parque'
  | 'aparcamiento'
  | 'concierto'
  | 'restaurante'
  | 'esqui';

export type DiffKind =
  | 'color'
  | 'missing'
  | 'extra'
  | 'number'
  | 'move'
  | 'count'
  | 'shape';

export interface SpotDiffItem {
  id: string;
  x: number; // 0..560
  y: number; // 0..340
  r: number; // hit radius
  kind: DiffKind;
  descEs: string;
  descHy: string;
  // Rendering parameters for A vs B
  propType:
    | 'sun'
    | 'cloud'
    | 'ball'
    | 'car'
    | 'person'
    | 'shirtNum'
    | 'window'
    | 'tree'
    | 'lamp'
    | 'cup'
    | 'clock'
    | 'flag'
    | 'star'
    | 'dog'
    | 'bag'
    | 'sign'
    | 'bird'
    | 'guitar'
    | 'plane'
    | 'snowman'
    | 'umbrella';
  colorA: string;
  colorB: string;
  labelA?: string;
  labelB?: string;
  dxB?: number;
  dyB?: number;
  countA?: number;
  countB?: number;
  presentInA?: boolean;
  presentInB?: boolean;
}

export interface SpotDiffPair {
  id: string;
  titleEs: string;
  titleHy: string;
  theme: DiffTheme;
  difficulty: 'facil' | 'media' | 'dificil';
  skyTop: string;
  skyBottom: string;
  groundColor: string;
  accentColor: string;
  diffs: SpotDiffItem[];
}

function renderDiffObject(item: SpotDiffItem, isB: boolean) {
  const present = isB ? item.presentInB !== false : item.presentInA !== false;
  if (!present) return null;

  const cx = item.x + (isB && item.dxB ? item.dxB : 0);
  const cy = item.y + (isB && item.dyB ? item.dyB : 0);
  const color = isB ? item.colorB : item.colorA;
  const label = isB ? item.labelB : item.labelA;
  const count = isB ? (item.countB ?? 1) : (item.countA ?? 1);

  switch (item.propType) {
    case 'sun':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle r="22" fill={color} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-27"
              x2="0"
              y2="-33"
              stroke={color}
              strokeWidth="3.2"
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      );
    case 'cloud':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="4" rx="28" ry="12" fill={color} />
          <circle cx="-12" cy="-3" r="12" fill={color} />
          <circle cx="6" cy="-6" r="14" fill={color} />
          <circle cx="18" cy="1" r="10" fill={color} />
        </g>
      );
    case 'ball':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle r="15" fill={color} stroke="#0F2544" strokeWidth="2" />
          <polygon points="0,-6 5.5,-2 3.5,5 -3.5,5 -5.5,-2" fill="#0F2544" />
          <line x1="0" y1="-6" x2="0" y2="-14" stroke="#0F2544" strokeWidth="1.5" />
          <line x1="5.5" y1="-2" x2="13" y2="-5" stroke="#0F2544" strokeWidth="1.5" />
          <line x1="-5.5" y1="-2" x2="-13" y2="-5" stroke="#0F2544" strokeWidth="1.5" />
        </g>
      );
    case 'car':
      return (
        <g transform={`translate(${cx - 38}, ${cy - 18})`}>
          <rect x="4" y="14" width="68" height="18" rx="6" fill={color} stroke="#0F2544" strokeWidth="1.8" />
          <path d="M16 14 L24 3 L52 3 L60 14 Z" fill={color} stroke="#0F2544" strokeWidth="1.8" />
          <rect x="25" y="6" width="11" height="7" rx="1.5" fill="#E0F2FE" />
          <rect x="40" y="6" width="11" height="7" rx="1.5" fill="#E0F2FE" />
          <circle cx="19" cy="32" r="7.5" fill="#1E293B" />
          <circle cx="19" cy="32" r="3" fill="#CBD5E1" />
          <circle cx="57" cy="32" r="7.5" fill="#1E293B" />
          <circle cx="57" cy="32" r="3" fill="#CBD5E1" />
          <rect x="66" y="18" width="5" height="4" rx="1" fill="#FDE047" />
        </g>
      );
    case 'person':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="-22" r="10" fill="#F6CCA8" stroke="#0F2544" strokeWidth="1.5" />
          <path d="M-9 -24 C-8 -33 8 -33 9 -24" fill="#1E293B" />
          <rect x="-11" y="-11" width="22" height="26" rx="6" fill={color} stroke="#0F2544" strokeWidth="1.5" />
          <rect x="-8" y="15" width="6" height="15" rx="2.5" fill="#1E293B" />
          <rect x="2" y="15" width="6" height="15" rx="2.5" fill="#1E293B" />
          {label && (
            <text x="0" y="6" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
              {label}
            </text>
          )}
        </g>
      );
    case 'shirtNum':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path d="M-16 -14 L-8 -18 L8 -18 L16 -14 L22 -4 L15 2 L12 -3 L12 20 L-12 20 L-12 -3 L-15 2 L-22 -4 Z" fill={color} stroke="#0F2544" strokeWidth="1.6" />
          <text x="0" y="8" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
            {label || '10'}
          </text>
        </g>
      );
    case 'window':
      return (
        <g transform={`translate(${cx - 18}, ${cy - 18})`}>
          <rect width="36" height="36" rx="4" fill={color} stroke="#0F2544" strokeWidth="2" />
          <line x1="18" y1="0" x2="18" y2="36" stroke="#0F2544" strokeWidth="1.8" />
          <line x1="0" y1="18" x2="36" y2="18" stroke="#0F2544" strokeWidth="1.8" />
        </g>
      );
    case 'tree':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x="-5" y="6" width="10" height="22" rx="2" fill="#78350F" />
          <circle cx="0" cy="-6" r="19" fill={color} stroke="#14532D" strokeWidth="1.5" />
          <circle cx="-11" cy="2" r="12" fill={color} />
          <circle cx="11" cy="2" r="12" fill={color} />
        </g>
      );
    case 'lamp':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x="-2.5" y="-6" width="5" height="28" fill="#475569" />
          <path d="M-15 -6 L-9 -24 L9 -24 L15 -6 Z" fill={color} stroke="#0F2544" strokeWidth="1.6" />
          <rect x="-10" y="21" width="20" height="4" rx="2" fill="#334155" />
        </g>
      );
    case 'cup':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          {Array.from({ length: count }).map((_, idx) => {
            const ox = (idx - (count - 1) / 2) * 20;
            return (
              <g key={idx} transform={`translate(${ox}, 0)`}>
                <rect x="-8" y="-8" width="16" height="16" rx="3" fill={color} stroke="#0F2544" strokeWidth="1.5" />
                <path d="M8 -5 C13 -5 13 4 8 4" fill="none" stroke="#0F2544" strokeWidth="1.8" />
              </g>
            );
          })}
        </g>
      );
    case 'clock':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle r="18" fill="#FFFFFF" stroke={color} strokeWidth="3.5" />
          <line x1="0" y1="0" x2="0" y2="-11" stroke="#0F2544" strokeWidth="2.2" strokeLinecap="round" />
          <line
            x1="0"
            y1="0"
            x2={label === '9' ? -9 : 9}
            y2="0"
            stroke="#DC2626"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle r="2.2" fill="#0F2544" />
        </g>
      );
    case 'flag':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <line x1="-10" y1="22" x2="-10" y2="-22" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <polygon points="-9,-21 20,-13 -9,-4" fill={color} stroke="#0F2544" strokeWidth="1.3" />
        </g>
      );
    case 'star':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          {Array.from({ length: count }).map((_, idx) => {
            const ox = (idx - (count - 1) / 2) * 22;
            return (
              <polygon
                key={idx}
                transform={`translate(${ox}, 0)`}
                points="0,-13 3.8,-4.5 13,-4.5 5.5,1.5 8.5,10.5 0,5 -8.5,10.5 -5.5,1.5 -13,-4.5 -3.8,-4.5"
                fill={color}
                stroke="#0F2544"
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      );
    case 'dog':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="4" rx="16" ry="10" fill={color} stroke="#0F2544" strokeWidth="1.5" />
          <circle cx="14" cy="-5" r="8" fill={color} stroke="#0F2544" strokeWidth="1.5" />
          <ellipse cx="10" cy="-9" rx="3" ry="6" fill="#78350F" />
          <circle cx="17" cy="-6" r="1.6" fill="#0F172A" />
          <line x1="-15" y1="0" x2="-22" y2="-7" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="-11" y="10" width="4" height="10" rx="1.5" fill={color} />
          <rect x="6" y="10" width="4" height="10" rx="1.5" fill={color} />
        </g>
      );
    case 'bag':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path d="M-7 -12 C-7 -20 7 -20 7 -12" fill="none" stroke="#0F2544" strokeWidth="2.4" />
          <rect x="-14" y="-12" width="28" height="24" rx="5" fill={color} stroke="#0F2544" strokeWidth="1.8" />
          <rect x="-8" y="-3" width="16" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.65" />
        </g>
      );
    case 'sign':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x="-32" y="-14" width="64" height="26" rx="5" fill={color} stroke="#0F2544" strokeWidth="1.8" />
          <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
            {label || 'OPEN'}
          </text>
        </g>
      );
    case 'bird':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          {Array.from({ length: count }).map((_, idx) => {
            const ox = (idx - (count - 1) / 2) * 24;
            return (
              <path
                key={idx}
                d={`M${ox - 10} 2 Q${ox - 5} -7 ${ox} 0 Q${ox + 5} -7 ${ox + 10} 2`}
                fill="none"
                stroke={color}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      );
    case 'guitar':
      return (
        <g transform={`translate(${cx}, ${cy}) rotate(-20)`}>
          <rect x="-2.5" y="-26" width="5" height="22" fill="#78350F" />
          <circle cx="0" cy="4" r="12" fill={color} stroke="#0F2544" strokeWidth="1.6" />
          <circle cx="0" cy="-6" r="8.5" fill={color} stroke="#0F2544" strokeWidth="1.6" />
          <circle cx="0" cy="1" r="3.5" fill="#1E293B" />
        </g>
      );
    case 'plane':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <path d="M-24 0 L24 0 L30 -4 L22 5 L-22 5 Z" fill={color} stroke="#0F2544" strokeWidth="1.5" />
          <polygon points="-4,0 8,-14 14,-14 6,0" fill={color} stroke="#0F2544" strokeWidth="1.4" />
          <polygon points="-22,0 -28,-10 -22,-10 -15,0" fill="#0EA5E9" />
        </g>
      );
    case 'snowman':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <circle cx="0" cy="12" r="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="0" cy="-5" r="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="-11" y="-17" width="22" height="4" rx="2" fill={color} />
          <rect x="-7" y="-27" width="14" height="10" rx="2" fill={color} />
          <polygon points="0,-5 10,-3 0,-1" fill="#F97316" />
        </g>
      );
    case 'umbrella':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <line x1="0" y1="-16" x2="0" y2="24" stroke="#78350F" strokeWidth="3" />
          <path d="M-26 -4 C-24 -24 24 -24 26 -4 Z" fill={color} stroke="#0F2544" strokeWidth="1.6" />
          <path d="M-10 -4 C-8 -22 8 -22 10 -4 Z" fill="#FFFFFF" fillOpacity="0.65" />
        </g>
      );
    default:
      return <circle cx={cx} cy={cy} r="14" fill={color} />;
  }
}

function renderThemeBackdrop(pair: SpotDiffPair) {
  const { theme, skyTop, skyBottom, groundColor, accentColor } = pair;
  const gradId = `bg-${pair.id}`;
  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
      </defs>
      <rect width="560" height="340" fill={`url(#${gradId})`} />
      {/* Horizon / Floor */}
      <rect x="0" y="215" width="560" height="125" fill={groundColor} />

      {/* Theme-specific rich architectural structure */}
      {theme === 'estadio' && (
        <g>
          <path d="M20 215 L60 115 L500 115 L540 215 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="75" y="130" width="410" height="65" rx="6" fill="#CBD5E1" />
          <rect x="210" y="148" width="140" height="67" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
          <line x1="0" y1="265" x2="560" y2="265" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.7" />
          <ellipse cx="280" cy="278" rx="65" ry="20" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.75" />
        </g>
      )}

      {theme === 'videojuego' && (
        <g>
          {[30, 120, 220, 340, 445].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={70 + (idx % 3) * 28}
              width={78}
              height={145 - (idx % 3) * 28}
              rx="4"
              fill={idx % 2 === 0 ? '#334155' : '#475569'}
              stroke="#0F172A"
              strokeWidth="2"
            />
          ))}
          <rect x="0" y="245" width="560" height="45" fill="#1E293B" />
          {[30, 110, 190, 270, 350, 430, 510].map((x) => (
            <rect key={x} x={x} y="265" width="42" height="5" rx="2" fill="#FACC15" />
          ))}
        </g>
      )}

      {theme === 'baile' && (
        <g>
          <rect x="30" y="45" width="500" height="165" rx="10" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2.5" />
          <rect x="65" y="65" width="430" height="125" rx="6" fill="#E0F2FE" fillOpacity="0.75" stroke="#93C5FD" strokeWidth="2" />
          <line x1="65" y1="155" x2="495" y2="155" stroke="#94A3B8" strokeWidth="4" />
          {[100, 200, 300, 400, 500].map((x) => (
            <line key={x} x1={x} y1="215" x2={x - 30} y2="340" stroke="#D97706" strokeOpacity="0.25" strokeWidth="2" />
          ))}
        </g>
      )}

      {(theme === 'comercial' || theme === 'supermercado' || theme === 'cafeteria' || theme === 'restaurante') && (
        <g>
          <rect x="28" y="65" width="504" height="150" rx="8" fill="#FFFFFF" fillOpacity="0.88" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="28" y="65" width="504" height="28" rx="6" fill={accentColor} />
          <rect x="65" y="118" width="125" height="75" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="218" y="118" width="125" height="75" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="370" y="118" width="125" height="75" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
        </g>
      )}

      {theme === 'dormitorio' && (
        <g>
          <rect x="20" y="35" width="520" height="180" rx="8" fill="#FEFCE8" stroke="#E2E8F0" strokeWidth="2" />
          {/* Bed */}
          <rect x="45" y="165" width="175" height="65" rx="8" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="52" y="150" width="48" height="22" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Desk */}
          <rect x="345" y="175" width="155" height="14" rx="3" fill="#B45309" />
          <rect x="355" y="189" width="10" height="45" fill="#78350F" />
          <rect x="480" y="189" width="10" height="45" fill="#78350F" />
        </g>
      )}

      {theme === 'aeropuerto' && (
        <g>
          <rect x="25" y="115" width="510" height="100" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="50" y="135" width="460" height="58" rx="4" fill="#BAE6FD" />
          <rect x="0" y="242" width="560" height="55" fill="#475569" />
          {[40, 140, 240, 340, 440].map((x) => (
            <rect key={x} x={x} y="268" width="52" height="5" fill="#FFFFFF" />
          ))}
        </g>
      )}

      {theme === 'playa' && (
        <g>
          <rect x="0" y="168" width="560" height="54" fill="#38BDF8" />
          <path d="M0 198 Q70 188 140 198 T280 198 T420 198 T560 198 L560 225 L0 225 Z" fill="#7DD3FC" />
        </g>
      )}

      {(theme === 'invierno' || theme === 'esqui') && (
        <g>
          <polygon points="0,215 110,85 230,215" fill="#CBD5E1" />
          <polygon points="150,215 295,62 435,215" fill="#E2E8F0" />
          <polygon points="340,215 470,92 560,215" fill="#CBD5E1" />
          <polygon points="295,62 260,104 330,104" fill="#FFFFFF" />
          <polygon points="110,85 83,118 137,118" fill="#FFFFFF" />
        </g>
      )}

      {theme === 'parque' && (
        <g>
          <circle cx="445" cy="145" r="62" fill="none" stroke="#F43F5E" strokeWidth="4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1="445"
              y1="145"
              x2={445 + Math.cos((a * Math.PI) / 180) * 62}
              y2={145 + Math.sin((a * Math.PI) / 180) * 62}
              stroke="#FB7185"
              strokeWidth="2"
            />
          ))}
          <polygon points="445,145 415,218 475,218" fill="none" stroke="#475569" strokeWidth="4" />
        </g>
      )}

      {theme === 'aparcamiento' && (
        <g>
          <rect x="20" y="95" width="520" height="120" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          {[110, 220, 330, 440].map((x) => (
            <line key={x} x1={x} y1="215" x2={x - 24} y2="338" stroke="#FFFFFF" strokeWidth="3.5" />
          ))}
        </g>
      )}

      {theme === 'concierto' && (
        <g>
          <rect x="40" y="55" width="480" height="160" rx="10" fill="#1E1B4B" stroke="#4338CA" strokeWidth="2.5" />
          <polygon points="120,55 60,215 180,215" fill="#FDE047" fillOpacity="0.14" />
          <polygon points="280,55 210,215 350,215" fill="#EC4899" fillOpacity="0.18" />
          <polygon points="440,55 380,215 500,215" fill="#38BDF8" fillOpacity="0.16" />
          <rect x="60" y="195" width="440" height="22" rx="4" fill="#312E81" />
        </g>
      )}
    </g>
  );
}

export function SpotDiffCanvas({
  pair,
  variant,
  foundIds,
  showAllSolution,
  wrongClicks,
  onSceneClick,
  label,
}: {
  pair: SpotDiffPair;
  variant: 'A' | 'B';
  foundIds: string[];
  showAllSolution: boolean;
  wrongClicks: Array<{ id: number; x: number; y: number }>;
  onSceneClick: (svgX: number, svgY: number) => void;
  label: string;
}) {
  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 560;
    const y = ((e.clientY - rect.top) / rect.height) * 340;
    onSceneClick(x, y);
  };

  return (
    <div className="relative rounded-xl overflow-hidden border border-sky-200 bg-white shadow-sm select-none">
      <div className="absolute top-2.5 left-2.5 z-10 bg-[#0F2544]/85 text-white text-xs font-bold px-2.5 py-1 rounded-md pointer-events-none">
        {label}
      </div>
      <svg
        viewBox="0 0 560 340"
        onClick={handleClick}
        className="w-full h-auto block cursor-crosshair"
      >
        {renderThemeBackdrop(pair)}
        {pair.diffs.map((item) => (
          <g key={item.id}>{renderDiffObject(item, variant === 'B')}</g>
        ))}

        {/* Found differences green circles */}
        {pair.diffs.map((item, idx) => {
          const isFound = foundIds.includes(item.id);
          if (!isFound && !showAllSolution) return null;
          const cx = item.x + (variant === 'B' && item.dxB ? item.dxB : 0);
          const cy = item.y + (variant === 'B' && item.dyB ? item.dyB : 0);
          return (
            <g key={`mark-${item.id}`} pointerEvents="none">
              <circle
                cx={cx}
                cy={cy}
                r={Math.max(24, item.r - 4)}
                fill={isFound ? '#10B981' : '#F59E0B'}
                fillOpacity="0.18"
                stroke={isFound ? '#059669' : '#D97706'}
                strokeWidth="4"
                strokeDasharray={isFound ? undefined : '6 4'}
              />
              <circle
                cx={cx + Math.max(18, item.r - 10)}
                cy={cy - Math.max(18, item.r - 10)}
                r="11"
                fill={isFound ? '#059669' : '#D97706'}
              />
              <text
                x={cx + Math.max(18, item.r - 10)}
                y={cy - Math.max(18, item.r - 10) + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#FFFFFF"
                fontFamily="Outfit, sans-serif"
              >
                {idx + 1}
              </text>
            </g>
          );
        })}

        {/* Wrong click marks */}
        {wrongClicks.map((w) => (
          <g key={w.id} transform={`translate(${w.x}, ${w.y})`} pointerEvents="none">
            <circle r="15" fill="#EF4444" fillOpacity="0.22" stroke="#DC2626" strokeWidth="2.5" />
            <line x1="-7" y1="-7" x2="7" y2="7" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <line x1="7" y1="-7" x2="-7" y2="7" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ============================================================================
   3. RICH SCENE SVG FOR GAME 1 (OJO DE ÁGUILA) & GAME 10 (DESCRIBE LA IMAGEN)
   ============================================================================ */

export interface EagleSceneConfig {
  id: string;
  placeEs: string;
  placeHy: string;
  theme: DiffTheme;
  doorColorHex: string;
  doorColorEs: string;
  doorColorHy: string;
  peopleCount: number;
  hasDog: boolean;
  phonePlaceEs: string;
  phonePlaceHy: string;
  phonePos: 'mesa' | 'suelo' | 'silla';
  boyItemEs: string;
  boyItemHy: string;
  boyItemEmoji: string;
  weatherEs: string;
  weatherHy: string;
  isSunny: boolean;
  carColorHex?: string;
  carColorEs?: string;
  carColorHy?: string;
}

export function EagleSceneSvg({
  scene,
  showHighlights = false,
}: {
  scene: EagleSceneConfig;
  showHighlights?: boolean;
}) {
  const skyTop = scene.isSunny ? '#BAE6FD' : '#CBD5E1';
  const skyBottom = scene.isSunny ? '#E0F2FE' : '#E2E8F0';
  const ground =
    scene.theme === 'estadio'
      ? '#4ADE80'
      : scene.theme === 'playa'
      ? '#FDE68A'
      : scene.theme === 'invierno'
      ? '#F1F5F9'
      : '#CBD5E1';

  const phoneXY =
    scene.phonePos === 'mesa'
      ? { x: 430, y: 218 }
      : scene.phonePos === 'silla'
      ? { x: 356, y: 245 }
      : { x: 265, y: 292 };

  return (
    <svg viewBox="0 0 560 320" className="w-full h-auto rounded-xl border border-sky-200 shadow-sm bg-white">
      <defs>
        <linearGradient id={`eagle-${scene.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBottom} />
        </linearGradient>
      </defs>
      <rect width="560" height="320" fill={`url(#eagle-${scene.id})`} />
      <rect x="0" y="205" width="560" height="115" fill={ground} />

      {/* Sun or Cloud */}
      {scene.isSunny ? (
        <g transform="translate(495, 52)">
          <circle r="22" fill="#FACC15" />
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <line key={d} x1="0" y1="-27" x2="0" y2="-34" stroke="#F59E0B" strokeWidth="3" transform={`rotate(${d})`} />
          ))}
        </g>
      ) : (
        <g transform="translate(475, 55)">
          <ellipse cx="0" cy="6" rx="34" ry="14" fill="#94A3B8" />
          <circle cx="-14" cy="-4" r="14" fill="#94A3B8" />
          <circle cx="8" cy="-6" r="16" fill="#94A3B8" />
          {[0, 14, 28].map((rx) => (
            <line key={rx} x1={-14 + rx} y1="24" x2={-19 + rx} y2="38" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          ))}
        </g>
      )}

      {/* Main Building & Door */}
      <rect x="35" y="72" width="210" height="133" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
      <rect x="35" y="72" width="210" height="24" rx="4" fill="#1E3A8A" />
      <text x="140" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
        {scene.placeEs.toUpperCase()}
      </text>
      {/* Door */}
      <rect x="65" y="132" width="50" height="73" rx="4" fill={scene.doorColorHex} stroke="#0F2544" strokeWidth="2.2" />
      <circle cx="106" cy="170" r="3.5" fill="#FDE047" />
      {/* Window */}
      <rect x="142" y="122" width="76" height="48" rx="4" fill="#BAE6FD" stroke="#0F2544" strokeWidth="1.8" />
      <line x1="180" y1="122" x2="180" y2="170" stroke="#0F2544" strokeWidth="1.5" />

      {/* Table & Chair on right */}
      <g>
        <rect x="390" y="226" width="84" height="10" rx="3" fill="#B45309" />
        <rect x="400" y="236" width="8" height="42" fill="#78350F" />
        <rect x="456" y="236" width="8" height="42" fill="#78350F" />
        {/* Chair */}
        <rect x="336" y="246" width="38" height="8" rx="2" fill="#D97706" />
        <rect x="336" y="216" width="7" height="36" rx="2" fill="#92400E" />
        <rect x="339" y="254" width="6" height="24" fill="#78350F" />
        <rect x="365" y="254" width="6" height="24" fill="#78350F" />
      </g>

      {/* Optional Car */}
      {scene.carColorHex && (
        <g transform="translate(270, 165)">
          <rect x="0" y="16" width="74" height="20" rx="6" fill={scene.carColorHex} stroke="#0F2544" strokeWidth="1.8" />
          <path d="M12 16 L22 4 L52 4 L62 16 Z" fill={scene.carColorHex} stroke="#0F2544" strokeWidth="1.8" />
          <circle cx="18" cy="36" r="7.5" fill="#0F172A" />
          <circle cx="56" cy="36" r="7.5" fill="#0F172A" />
        </g>
      )}

      {/* People (deterministic count 1..5) */}
      {Array.from({ length: scene.peopleCount }).map((_, idx) => {
        const px = 115 + idx * 54;
        const py = 248 + (idx % 2) * 14;
        const shirtColors = ['#F97316', '#EC4899', '#2563EB', '#10B981', '#8B5CF6'];
        return (
          <g key={idx} transform={`translate(${px}, ${py})`}>
            <circle cx="0" cy="-24" r="10.5" fill="#F6CCA8" stroke="#0F2544" strokeWidth="1.5" />
            <path d="M-9 -27 C-8 -36 8 -36 9 -27" fill="#1E293B" />
            <rect x="-11" y="-12" width="22" height="26" rx="6" fill={shirtColors[idx % shirtColors.length]} stroke="#0F2544" strokeWidth="1.5" />
            <rect x="-8" y="14" width="6" height="16" rx="2" fill="#1E293B" />
            <rect x="2" y="14" width="6" height="16" rx="2" fill="#1E293B" />
            {/* First person (the boy) holds his special item */}
            {idx === 0 && (
              <text x="19" y="2" fontSize="22">
                {scene.boyItemEmoji}
              </text>
            )}
          </g>
        );
      })}

      {/* Dog if present */}
      {scene.hasDog && (
        <g transform="translate(55, 275)">
          <ellipse cx="0" cy="4" rx="18" ry="11" fill="#B45309" stroke="#0F2544" strokeWidth="1.5" />
          <circle cx="16" cy="-5" r="8.5" fill="#B45309" stroke="#0F2544" strokeWidth="1.5" />
          <ellipse cx="12" cy="-9" rx="3" ry="6" fill="#78350F" />
          <circle cx="19" cy="-6" r="1.6" fill="#0F172A" />
          <rect x="-11" y="12" width="4.5" height="10" rx="1.5" fill="#B45309" />
          <rect x="7" y="12" width="4.5" height="10" rx="1.5" fill="#B45309" />
        </g>
      )}

      {/* Smartphone */}
      <g transform={`translate(${phoneXY.x}, ${phoneXY.y})`}>
        <rect x="-8" y="-12" width="16" height="24" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="-5.5" y="-9" width="11" height="16" rx="1" fill="#38BDF8" />
        <circle cx="0" cy="9.5" r="1.3" fill="#FFFFFF" />
      </g>

      {/* Answer highlights overlay */}
      {showHighlights && (
        <g pointerEvents="none">
          <rect x="61" y="128" width="58" height="81" rx="6" fill="none" stroke="#10B981" strokeWidth="3.5" strokeDasharray="6 3" />
          <circle cx={phoneXY.x} cy={phoneXY.y} r="22" fill="#10B981" fillOpacity="0.18" stroke="#059669" strokeWidth="3" />
          {scene.hasDog && (
            <circle cx="58" cy="274" r="28" fill="#F59E0B" fillOpacity="0.18" stroke="#D97706" strokeWidth="3" />
          )}
        </g>
      )}
    </svg>
  );
}

/* ============================================================================
   4. MYSTERY BOX SVG (GAME 7)
   ============================================================================ */

export function MysteryBoxSvg({
  opened,
  shaking,
  emoji,
  onClick,
}: {
  opened: boolean;
  shaking: boolean;
  emoji: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`relative inline-flex flex-col items-center justify-center cursor-pointer select-none ${
        shaking ? 'animate-shake-box' : ''
      }`}
    >
      <svg viewBox="0 0 220 200" width="210" height="190">
        <defs>
          <linearGradient id="boxMain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="boxRibbon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        {/* Ground shadow */}
        <ellipse cx="110" cy="182" rx="72" ry="11" fill="#0F2544" fillOpacity="0.12" />

        {/* Revealed item floating above when opened */}
        {opened && (
          <g className="animate-pop-in">
            <circle cx="110" cy="64" r="42" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
            <text x="110" y="79" textAnchor="middle" fontSize="46">
              {emoji}
            </text>
          </g>
        )}

        {/* Box Base */}
        <rect x="46" y="92" width="128" height="86" rx="12" fill="url(#boxMain)" stroke="#1E3A8A" strokeWidth="3" />
        <rect x="98" y="92" width="24" height="86" fill="url(#boxRibbon)" />

        {/* Question mark if closed */}
        {!opened && (
          <text x="110" y="150" textAnchor="middle" fontSize="42" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
            ?
          </text>
        )}

        {/* Box Lid (lifts/tilts when opened) */}
        <g
          style={{
            transform: opened ? 'translate(38px, -46px) rotate(22deg)' : 'translate(0px, 0px)',
            transformOrigin: '110px 90px',
            transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <rect x="38" y="68" width="144" height="30" rx="8" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" />
          <rect x="98" y="68" width="24" height="30" fill="url(#boxRibbon)" />
          <path d="M110 68 C88 42 66 56 88 68" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <path d="M110 68 C132 42 154 56 132 68" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   5. INTERACTIVE ESCAPE ROOM SVG (GAME 26)
   ============================================================================ */

export type EscapeHotspotId = 'door' | 'wardrobe' | 'painting' | 'safe' | 'clock' | 'desk';

export function EscapeRoomSvg({
  themeColor,
  wallColor,
  inspected,
  hasKey,
  doorOpen,
  showSolution,
  highlightTarget,
  onSelectHotspot,
}: {
  themeColor: string;
  wallColor: string;
  inspected: EscapeHotspotId[];
  hasKey: boolean;
  doorOpen: boolean;
  showSolution: boolean;
  highlightTarget?: EscapeHotspotId;
  onSelectHotspot: (id: EscapeHotspotId) => void;
}) {
  const ring = (id: EscapeHotspotId) => {
    const isHit = inspected.includes(id);
    const isSol = showSolution || highlightTarget === id;
    if (isSol) return '#F59E0B';
    if (isHit) return '#10B981';
    return '#38BDF8';
  };

  return (
    <svg viewBox="0 0 560 300" className="w-full h-auto rounded-xl border border-sky-200 bg-white shadow-sm select-none">
      {/* Wall & Floor */}
      <rect width="560" height="215" fill={wallColor} />
      <rect y="215" width="560" height="85" fill="#CBD5E1" />
      <line x1="0" y1="215" x2="560" y2="215" stroke="#64748B" strokeWidth="3" />

      {/* 1. Wardrobe (Left) */}
      <g onClick={() => onSelectHotspot('wardrobe')} className="cursor-pointer group">
        <rect x="26" y="70" width="88" height="150" rx="6" fill="#78350F" stroke={ring('wardrobe')} strokeWidth="3" />
        <line x1="70" y1="70" x2="70" y2="220" stroke="#451A03" strokeWidth="2.5" />
        <circle cx="62" cy="146" r="4" fill="#FBBF24" />
        <circle cx="78" cy="146" r="4" fill="#FBBF24" />
        <text x="70" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Armario</text>
      </g>

      {/* 2. Painting */}
      <g onClick={() => onSelectHotspot('painting')} className="cursor-pointer">
        <rect x="142" y="54" width="96" height="68" rx="4" fill="#FEF3C7" stroke={ring('painting')} strokeWidth="3.5" />
        <polygon points="154,112 178,76 200,112" fill={themeColor} />
        <circle cx="212" cy="76" r="10" fill="#F59E0B" />
        <text x="190" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Cuadro</text>
      </g>

      {/* 3. Desk & Secret Note */}
      <g onClick={() => onSelectHotspot('desk')} className="cursor-pointer">
        <rect x="136" y="176" width="116" height="12" rx="3" fill="#B45309" stroke={ring('desk')} strokeWidth="2.5" />
        <rect x="145" y="188" width="10" height="44" fill="#78350F" />
        <rect x="234" y="188" width="10" height="44" fill="#78350F" />
        <rect x="172" y="160" width="38" height="16" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="191" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F2544">NOTA</text>
        <text x="194" y="246" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Mesa</text>
      </g>

      {/* 4. Clock */}
      <g onClick={() => onSelectHotspot('clock')} className="cursor-pointer">
        <circle cx="305" cy="78" r="28" fill="#FFFFFF" stroke={ring('clock')} strokeWidth="3.5" />
        <line x1="305" y1="78" x2="305" y2="58" stroke="#0F2544" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="305" y1="78" x2="320" y2="82" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="305" cy="78" r="3" fill="#0F2544" />
        <text x="305" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Reloj</text>
      </g>

      {/* 5. Safe / Code Box */}
      <g onClick={() => onSelectHotspot('safe')} className="cursor-pointer">
        <rect x="275" y="168" width="66" height="58" rx="6" fill="#334155" stroke={ring('safe')} strokeWidth="3" />
        <circle cx="308" cy="197" r="14" fill="#475569" stroke="#CBD5E1" strokeWidth="2" />
        <line x1="308" y1="188" x2="308" y2="206" stroke="#F8FAFC" strokeWidth="2" />
        <line x1="299" y1="197" x2="317" y2="197" stroke="#F8FAFC" strokeWidth="2" />
        <text x="308" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Caja fuerte</text>
      </g>

      {/* 6. Exit Door */}
      <g onClick={() => onSelectHotspot('door')} className="cursor-pointer">
        <rect
          x="412"
          y="64"
          width="102"
          height="156"
          rx="6"
          fill={doorOpen ? '#10B981' : themeColor}
          stroke={ring('door')}
          strokeWidth="3.5"
        />
        <rect x="426" y="80" width="74" height="52" rx="4" fill="#FFFFFF" fillOpacity="0.22" />
        <circle cx="496" cy="148" r="6" fill="#FDE047" />
        <text x="463" y="110" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF" fontFamily="Outfit, sans-serif">
          {doorOpen ? '¡ABIERTA!' : 'SALIDA'}
        </text>
        {hasKey && !doorOpen && (
          <text x="463" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FEF08A">
            🔑 Usar llave
          </text>
        )}
        <text x="463" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F2544">Puerta</text>
      </g>
    </svg>
  );
}
