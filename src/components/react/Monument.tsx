import { useId } from 'react';
import './scene.css';
import './monument.css';

// Strong, pillar-led illustrations with depth: columns built from flat-shaded cylinders
// (light, mid and shadow faces), cast shadows and a floor. Solid colours only, no gradients.
export type MonumentName = 'design' | 'code' | 'brand' | 'care';

type Pal = { l: string; m: string; d: string; t: string };
const CREAM: Pal = { l: '#ffffff', m: '#f7f5f2', d: '#cfc8bc', t: '#ffffff' };
const INK: Pal = { l: '#4a443f', m: '#26211e', d: '#0e0c0b', t: '#54504a' };
const ORANGE: Pal = { l: '#f08a63', m: '#de542d', d: '#a93a18', t: '#f4a07f' };
const SAND: Pal = { l: '#f4f0e9', m: '#e6e0d6', d: '#c5bdb0', t: '#fbf9f5' };

export const monumentBg: Record<MonumentName, string> = { design: '#de542d', code: '#f7f5f2', brand: '#b9411f', care: '#e6e0d6' };
const FLOOR: Record<MonumentName, string> = { design: '#a93a18', code: '#e6e0d6', brand: '#8a2f13', care: '#c5bdb0' };
const SHADOW: Record<MonumentName, string> = { design: '#8a2f13', code: '#cfc8bc', brand: '#6e240e', care: '#a99f90' };

function Cyl({ x, base, h, w, p, flutes = false }: { x: number; base: number; h: number; w: number; p: Pal; flutes?: boolean }) {
  const id = useId().replace(/:/g, '');
  const ry = Math.max(4, w * 0.16);
  const l = x - w / 2;
  const r = x + w / 2;
  const top = base - h;
  return (
    <g>
      <clipPath id={id}>
        <path d={`M${l} ${top}V${base}A${w / 2} ${ry} 0 0 0 ${r} ${base}V${top}Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={l} y={top - 1} width={w * 0.3} height={h + ry + 2} fill={p.l} />
        <rect x={l + w * 0.3} y={top - 1} width={w * 0.34} height={h + ry + 2} fill={p.m} />
        <rect x={l + w * 0.64} y={top - 1} width={w * 0.36} height={h + ry + 2} fill={p.d} />
        {flutes &&
          [-0.66, -0.33, 0, 0.33, 0.66].map((t) => (
            <path key={t} d={`M${x + (t * w) / 2} ${top}V${base + ry}`} stroke={p.d} strokeOpacity=".4" strokeWidth="1.6" />
          ))}
      </g>
      <ellipse cx={x} cy={top} rx={w / 2} ry={ry} fill={p.t} />
    </g>
  );
}

// A full column: plinth, fluted shaft and capital
function Column({ x, base, h, w = 64, p, cls, delay = 0 }: { x: number; base: number; h: number; w?: number; p: Pal; cls?: string; delay?: number }) {
  const cw = w * 1.42;
  return (
    <g className={cls} style={cls ? { animationDelay: `${delay}s` } : undefined}>
      <Cyl x={x} base={base} h={12} w={cw} p={p} />
      <Cyl x={x} base={base - 12} h={h - 34} w={w} p={p} flutes />
      <Cyl x={x} base={base - h + 22} h={22} w={cw} p={p} />
    </g>
  );
}

function Shadow({ x, base, w, len, c }: { x: number; base: number; w: number; len: number; c: string }) {
  const l = x - (w * 1.42) / 2;
  const r = x + (w * 1.42) / 2;
  return <path d={`M${l} ${base}L${r} ${base}L${r + len} ${base + 26}L${l + len} ${base + 26}Z`} fill={c} />;
}

const B = 300; // floor line

export default function Monument({ name }: { name: MonumentName }) {
  const floor = FLOOR[name];
  const sh = SHADOW[name];
  return (
    <svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}>
      <rect width="600" height="520" fill={monumentBg[name]} />

      {name === 'design' && (
        <>
          <circle className="mn-sun" cx="300" cy="140" r="128" fill="#14110f" />
          <rect x="0" y={B} width="600" height="190" fill={floor} />
          <path d={`M110 ${B}L470 ${B}L540 ${B + 26}L180 ${B + 26}Z`} fill={sh} />
          <Shadow x={520} base={B} w={52} len={60} c={sh} />
          {/* a website drawn as a solid slab: top and side faces give it weight */}
          <g className="sc-bob">
            <path d="M92 36 112 22H474L454 36Z" fill="#ffffff" />
            <path d="M454 36 474 22V250L454 266Z" fill="#b9b1a4" />
            <rect x="92" y="36" width="362" height="230" rx="4" fill="#f7f5f2" />
            <rect x="92" y="36" width="362" height="30" fill="#e6e0d6" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={110 + i * 16} cy="51" r="4.5" fill={i === 0 ? '#de542d' : '#14110f'} />
            ))}
            <rect x="170" y="43" width="160" height="16" rx="8" fill="#f7f5f2" />
            <rect x="110" y="84" width="60" height="8" rx="4" fill="#14110f" />
            <rect x="330" y="84" width="22" height="8" rx="4" fill="#cfc8bc" />
            <rect x="362" y="84" width="22" height="8" rx="4" fill="#cfc8bc" />
            <rect x="394" y="80" width="46" height="16" rx="8" fill="#de542d" />
            <rect x="110" y="116" width="190" height="18" rx="4" fill="#14110f" />
            <rect x="110" y="142" width="140" height="18" rx="4" fill="#14110f" />
            <rect x="110" y="174" width="170" height="7" rx="3.5" fill="#cfc8bc" />
            <rect x="110" y="188" width="120" height="7" rx="3.5" fill="#cfc8bc" />
            <rect x="110" y="212" width="82" height="28" rx="14" fill="#de542d" />
            <rect x="320" y="108" width="116" height="140" rx="12" fill="#de542d" />
            <Cyl x={378} base={236} h={104} w={40} p={CREAM} flutes />
            <Cyl x={378} base={140} h={12} w={58} p={CREAM} />
            <rect className="sc-march" x="104" y="108" width="206" height="58" fill="none" stroke="#de542d" strokeWidth="1.6" strokeDasharray="5 4" />
            {[[104, 108], [310, 108], [104, 166], [310, 166]].map(([x, y]) => (
              <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#ffffff" stroke="#de542d" strokeWidth="1.6" />
            ))}
          </g>
          <Column x={520} base={B} h={200} w={50} p={CREAM} />
          <path className="sc-cursor" d="M300 180v44l12-12 9 19 10-5-9-18h17Z" fill="#14110f" stroke="#ffffff" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}

      {name === 'code' && (
        <>
          <circle cx="90" cy="60" r="3" fill="#14110f" />
          <circle cx="520" cy="40" r="4" fill="#de542d" />
          <circle cx="470" cy="150" r="2.5" fill="#14110f" />
          <circle cx="60" cy="200" r="3.5" fill="#de542d" />
          <rect x="0" y={B} width="600" height="190" fill={floor} />
          <path d={`M170 ${B}L430 ${B}L500 ${B + 24}L240 ${B + 24}Z`} fill={sh} />
          {/* back half of the ring */}
          <ellipse className="mn-ring" cx="300" cy="150" rx="215" ry="52" fill="none" stroke="#de542d" strokeWidth="16" transform="rotate(-14 300 150)" />
          {/* planet: flat-shaded sphere with a crescent of shadow */}
          <clipPath id="planet"><circle cx="300" cy="150" r="104" /></clipPath>
          <circle cx="300" cy="150" r="104" fill="#26211e" />
          <g clipPath="url(#planet)">
            <circle cx="340" cy="120" r="104" fill="#14110f" />
            <path d="M196 176c60 30 140 30 208-6v36H196Z" fill="#14110f" opacity=".55" />
            <path d="M210 112c40-14 100-10 190 14" fill="none" stroke="#54504a" strokeWidth="6" strokeLinecap="round" />
            <path d="M200 140c40-10 110-4 200 20" fill="none" stroke="#54504a" strokeWidth="4" strokeLinecap="round" opacity=".7" />
          </g>
          {/* front half of the ring, crossing over the planet */}
          <clipPath id="ringfront"><rect x="0" y="150" width="600" height="200" /></clipPath>
          <g clipPath="url(#ringfront)">
            <ellipse cx="300" cy="150" rx="215" ry="52" fill="none" stroke="#de542d" strokeWidth="16" transform="rotate(-14 300 150)" />
          </g>
          <g transform="rotate(-14 300 150)">
            <circle r="13" fill="#f7f5f2" stroke="#14110f" strokeWidth="4">
              <animateMotion dur="9s" repeatCount="indefinite" path="M85 150a215 52 0 1 0 430 0a215 52 0 1 0 -430 0" />
            </circle>
          </g>
          <g className="sc-bob b2">
            <rect x="60" y="238" width="72" height="44" rx="8" fill="#14110f" />
            <rect x="72" y="250" width="30" height="6" rx="3" fill="#f7f5f2" />
            <rect x="72" y="262" width="46" height="6" rx="3" fill="#de542d" />
          </g>
        </>
      )}

      {name === 'brand' && (
        <>
          <circle className="mn-sun" cx="450" cy="105" r="80" fill="#f7f5f2" />
          <rect x="0" y={B} width="600" height="190" fill={floor} />
          <path d={`M210 ${B}L410 ${B}L560 ${B + 30}L360 ${B + 30}Z`} fill={sh} />
          {/* monolith with the P mark: front, side and top faces */}
          <path d={`M170 ${B}V40L300 40V${B}Z`} fill="#26211e" />
          <path d={`M300 40L350 20V${B - 20}L300 ${B}Z`} fill="#0e0c0b" />
          <path d="M170 40L220 20H350L300 40Z" fill="#54504a" />
          <image href="/brand/mark.png" x="196" y="110" width="80" height="86" />
          <rect x="150" y={B - 22} width="170" height="22" fill="#3a3430" />
          <g className="sc-bob b2"><rect x="400" y={B - 58} width="58" height="58" rx="6" fill="#de542d" /></g>
          <g className="sc-bob"><rect x="468" y={B - 38} width="38" height="38" rx="5" fill="#f7f5f2" /></g>
        </>
      )}

      {name === 'care' && (
        <>
          <circle className="mn-sun" cx="470" cy="90" r="76" fill="#de542d" />
          <rect x="0" y={B} width="600" height="190" fill={floor} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Shadow key={i} x={90 + i * 105} base={B} w={52} len={50 + i * 8} c={sh} />
          ))}
          {[70, 115, 160, 205, 250].map((h, i) => (
            <Column key={i} x={90 + i * 105} base={B} h={h} w={52} p={i === 4 ? ORANGE : INK} cls="mn-grow" delay={i * 0.25} />
          ))}
        </>
      )}
    </svg>
  );
}
