/**
 * Parametric, mathematically exact inline SVG primitives, stimulus panel builders,
 * and option card builders for 30 HOTS CPNS 2026 TIU Figural practice questions
 * (10 Analogi + 6 Serial + 4 Ketidaksamaan + 10 Matriks 3x3 = 30 stimuli + 150 option cards).
 *
 * Reuses `wrapOptSvg` and `regularPolygonPoints` from `./figuralSvgBuilders`.
 * Every SVG <pattern> uses a globally unique ID prefix (`pv-fg-...`) to prevent DOM collisions.
 */

import { regularPolygonPoints, wrapOptSvg } from './figuralSvgBuilders';

/* ============================================================================
 * EDITORIAL COLOR PALETTE (LokaUji Crisp Ink & Accents)
 * ============================================================================ */

export const PV_INK = '#171A1F';
export const PV_PAPER = '#FFFDF9';
export const PV_CRIMSON = '#A62626';
export const PV_BLUE = '#1D4ED8';
export const PV_EMERALD = '#047857';
export const PV_GUIDE = '#B4AA99';
export const PV_SUBTLE = '#CBD5E1';
export const PV_TARGET_BG = '#F2ECE1';

/* ============================================================================
 * SHARED PANEL WRAPPERS & PATTERN HELPER
 * ============================================================================ */

export function buildPvHatchDef(uid: string, color: string, angle = 45): string {
  return `<pattern id="${uid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><line x1="0" y1="0" x2="0" y2="6" stroke="${color}" stroke-width="2.2"/></pattern>`;
}

export function buildPvAnalogyPanel(
  c1: string,
  c2: string,
  c3: string,
  aria: string,
  defs = ''
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  return `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">${defsTag}
    <rect x="6" y="12" width="76" height="76" rx="6" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>${c1}
    <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="${PV_INK}">:</text>
    <rect x="110" y="12" width="76" height="76" rx="6" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>${c2}
    <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="${PV_CRIMSON}">::</text>
    <rect x="230" y="12" width="76" height="76" rx="6" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>${c3}
    <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="${PV_INK}">:</text>
    <rect x="334" y="12" width="76" height="76" rx="6" fill="${PV_TARGET_BG}" stroke="${PV_CRIMSON}" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="${PV_CRIMSON}">?</text>
  </svg>`;
}

export function buildPvSerialPanel(
  cells: [string, string, string, string],
  aria: string,
  defs = ''
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  const xs = [8, 95, 182, 269];
  const boxes = cells
    .map(
      (inner, idx) =>
        `<rect x="${xs[idx]}" y="10" width="74" height="74" rx="5" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>${inner}`
    )
    .join('');
  return `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">${defsTag}
    ${boxes}
    <rect x="356" y="10" width="74" height="74" rx="5" fill="${PV_TARGET_BG}" stroke="${PV_CRIMSON}" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="393" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="${PV_CRIMSON}">?</text>
  </svg>`;
}

export function buildPvOddOneOutPanel(
  cells: [string, string, string, string, string],
  aria: string,
  defs = ''
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  const xs = [8, 95, 182, 269, 356];
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const boxes = cells
    .map((inner, idx) => {
      const x = xs[idx];
      const cx = x + 37;
      return `
        <rect x="${cx - 11}" y="4" width="22" height="17" rx="4" fill="${PV_TARGET_BG}" stroke="${PV_GUIDE}" stroke-width="1.1"/>
        <text x="${cx}" y="16.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${PV_INK}">${labels[idx]}</text>
        <rect x="${x}" y="25" width="74" height="74" rx="5" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>${inner}
      `;
    })
    .join('');
  return `<svg viewBox="0 0 440 108" width="440" height="108" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">${defsTag}
    ${boxes}
  </svg>`;
}

export function buildPvMatrix3x3Panel(
  cells8: string[],
  aria: string,
  defs = ''
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  return `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">${defsTag}
    <rect x="6" y="6" width="258" height="258" rx="8" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2"/>
    <line x1="92" y1="6" x2="92" y2="264" stroke="${PV_GUIDE}" stroke-width="1.5"/>
    <line x1="178" y1="6" x2="178" y2="264" stroke="${PV_GUIDE}" stroke-width="1.5"/>
    <line x1="6" y1="92" x2="264" y2="92" stroke="${PV_GUIDE}" stroke-width="1.5"/>
    <line x1="6" y1="178" x2="264" y2="178" stroke="${PV_GUIDE}" stroke-width="1.5"/>
    ${cells8.join('')}
    <rect x="186" y="186" width="70" height="70" rx="6" fill="${PV_TARGET_BG}" stroke="${PV_CRIMSON}" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="${PV_CRIMSON}">?</text>
  </svg>`;
}

/* ============================================================================
 * PART 1: ANALOGI FIGURAL PRIMITIVES (pv-2026-fga-1 .. pv-2026-fga-10)
 * ============================================================================ */

// FGA-1: Block arrow rotating +90 deg CW + color inversion (body & tail dot)
export function drawPvArrowInvert(
  cx: number,
  cy: number,
  angleDeg: 0 | 90 | 180 | 270,
  bodyFilledBlue: boolean,
  dotFilledRed: boolean
): string {
  const bodyFill = bodyFilledBlue ? PV_BLUE : PV_PAPER;
  const dotFill = dotFilledRed ? PV_CRIMSON : PV_PAPER;
  return `<g transform="translate(${cx},${cy}) rotate(${angleDeg})">
    <polygon points="0,-24 18,-4 8,-4 8,22 -8,22 -8,-4 -18,-4" fill="${bodyFill}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="0" cy="12" r="4.5" fill="${dotFill}" stroke="${PV_INK}" stroke-width="1.6"/>
  </g>`;
}

export function optPvArrowInvert(
  angleDeg: 0 | 90 | 180 | 270,
  bodyFilledBlue: boolean,
  dotFilledRed: boolean,
  label: string
): string {
  return wrapOptSvg(drawPvArrowInvert(42, 42, angleDeg, bodyFilledBlue, dotFilledRed), label);
}

// FGA-2: Polygon sides +1 + horizontal mirror of side wing
export function drawPvPolyWing(
  cx: number,
  cy: number,
  sides: number,
  wingSide: 'left' | 'right',
  wingColor: string
): string {
  const startAngle = sides === 4 ? 45 : -90;
  const pts = regularPolygonPoints(sides, cx, cy, 17, startAngle);
  const wing =
    wingSide === 'left'
      ? `<polygon points="${cx - 17},${cy - 8} ${cx - 28},${cy} ${cx - 17},${cy + 8}" fill="${wingColor}" stroke="${PV_INK}" stroke-width="1.6" stroke-linejoin="round"/>`
      : `<polygon points="${cx + 17},${cy - 8} ${cx + 28},${cy} ${cx + 17},${cy + 8}" fill="${wingColor}" stroke="${PV_INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `${wing}<polygon points="${pts}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
}

export function optPvPolyWing(
  sides: number,
  wingSide: 'left' | 'right',
  wingColor: string,
  label: string
): string {
  return wrapOptSvg(drawPvPolyWing(42, 42, sides, wingSide, wingColor), label);
}

// FGA-3: Outer-inner shape swap + stroke style swap (solid <-> dashed)
export type PvBasicShape = 'circle' | 'square' | 'diamond' | 'triangle';

function renderPvLayerShape(
  shape: PvBasicShape,
  cx: number,
  cy: number,
  r: number,
  stroke: string,
  dashed: boolean,
  strokeWidth: number
): string {
  const dashAttr = dashed ? ' stroke-dasharray="5 3"' : '';
  if (shape === 'circle') {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>`;
  }
  if (shape === 'square') {
    return `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}"${dashAttr}/>`;
  }
  if (shape === 'diamond') {
    return `<polygon points="${cx},${cy - r - 2} ${cx + r + 2},${cy} ${cx},${cy + r + 2} ${cx - r - 2},${cy}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${dashAttr}/>`;
  }
  const dy = r * 0.16;
  return `<polygon points="${cx},${cy - r - 2 + dy} ${cx + r + 2},${cy + r - 1 + dy} ${cx - r - 2},${cy + r - 1 + dy}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${dashAttr}/>`;
}

export function drawPvNestedStyleSwap(
  cx: number,
  cy: number,
  outerShape: PvBasicShape,
  innerShape: PvBasicShape,
  outerDashed: boolean,
  innerDashed: boolean,
  innerColor: string
): string {
  const outerEl = renderPvLayerShape(outerShape, cx, cy, 24, PV_INK, outerDashed, 2.2);
  const innerCy = outerShape === 'triangle' ? cy + 5 : cy;
  const innerEl = renderPvLayerShape(innerShape, cx, innerCy, 10.5, innerColor, innerDashed, 2.1);
  return `${outerEl}${innerEl}`;
}

export function optPvNestedStyleSwap(
  outerShape: PvBasicShape,
  innerShape: PvBasicShape,
  outerDashed: boolean,
  innerDashed: boolean,
  innerColor: string,
  label: string
): string {
  return wrapOptSvg(
    drawPvNestedStyleSwap(42, 42, outerShape, innerShape, outerDashed, innerDashed, innerColor),
    label
  );
}

// FGA-4: Whole shape -> split vertically into 2 halves (left keeps color, right turns white) + 1 center dot -> 2 gap dots
export function drawPvSplitHalf(
  cx: number,
  cy: number,
  shape: 'circle' | 'square',
  mode: 'whole' | 'splitV_L' | 'splitV_R' | 'splitV_both' | 'splitH_T' | 'splitV_oneDot',
  color: string
): string {
  const r = 21;
  if (mode === 'whole') {
    const base =
      shape === 'circle'
        ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="${PV_INK}" stroke-width="2"/>`
        : `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="${color}" stroke="${PV_INK}" stroke-width="2"/>`;
    return `${base}<circle cx="${cx}" cy="${cy}" r="3.8" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.2"/>`;
  }

  const gap = 5;
  if (mode === 'splitH_T') {
    const topEl =
      shape === 'circle'
        ? `<path d="M ${cx - r},${cy - gap} A ${r},${r} 0 0,1 ${cx + r},${cy - gap} Z" fill="${color}" stroke="${PV_INK}" stroke-width="1.9"/>`
        : `<rect x="${cx - r}" y="${cy - r - 2}" width="${r * 2}" height="${r - 2}" fill="${color}" stroke="${PV_INK}" stroke-width="1.9"/>`;
    const botEl =
      shape === 'circle'
        ? `<path d="M ${cx - r},${cy + gap} A ${r},${r} 0 0,0 ${cx + r},${cy + gap} Z" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.9"/>`
        : `<rect x="${cx - r}" y="${cy + 4}" width="${r * 2}" height="${r - 2}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.9"/>`;
    return `${topEl}${botEl}<circle cx="${cx - 16}" cy="${cy}" r="3.4" fill="${PV_INK}"/><circle cx="${cx + 16}" cy="${cy}" r="3.4" fill="${PV_INK}"/>`;
  }

  const leftFill = mode === 'splitV_R' ? PV_PAPER : color;
  const rightFill = mode === 'splitV_L' || mode === 'splitV_oneDot' ? PV_PAPER : color;
  const leftEl =
    shape === 'circle'
      ? `<path d="M ${cx - gap},${cy - r} A ${r},${r} 0 0,0 ${cx - gap},${cy + r} Z" fill="${leftFill}" stroke="${PV_INK}" stroke-width="1.9"/>`
      : `<rect x="${cx - r - 3}" y="${cy - r}" width="${r - 2}" height="${r * 2}" fill="${leftFill}" stroke="${PV_INK}" stroke-width="1.9"/>`;
  const rightEl =
    shape === 'circle'
      ? `<path d="M ${cx + gap},${cy - r} A ${r},${r} 0 0,1 ${cx + gap},${cy + r} Z" fill="${rightFill}" stroke="${PV_INK}" stroke-width="1.9"/>`
      : `<rect x="${cx + 5}" y="${cy - r}" width="${r - 2}" height="${r * 2}" fill="${rightFill}" stroke="${PV_INK}" stroke-width="1.9"/>`;
  const dots =
    mode === 'splitV_oneDot'
      ? `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${PV_INK}"/>`
      : `<circle cx="${cx}" cy="${cy - 17}" r="3.4" fill="${PV_INK}"/><circle cx="${cx}" cy="${cy + 17}" r="3.4" fill="${PV_INK}"/>`;
  return `${leftEl}${rightEl}${dots}`;
}

export function optPvSplitHalf(
  shape: 'circle' | 'square',
  mode: 'whole' | 'splitV_L' | 'splitV_R' | 'splitV_both' | 'splitH_T' | 'splitV_oneDot',
  color: string,
  label: string
): string {
  return wrapOptSvg(drawPvSplitHalf(42, 42, shape, mode, color), label);
}

// FGA-5: Quadrant shift (+1 CW) + Scale (small -> large) + Rotate (+90 deg CW) + Opposite dot shift
export type PvQuad = 'TL' | 'TR' | 'BR' | 'BL';

export function drawPvQuadScaleRotate(
  cx: number,
  cy: number,
  shape: 'dome' | 'triangle',
  quad: PvQuad,
  size: 'small' | 'large',
  angleDeg: 0 | 90 | 180 | 270,
  fill: string,
  dotQuad: PvQuad
): string {
  const half = 27;
  const offset = 13.5;
  const map: Record<PvQuad, [number, number]> = {
    TL: [cx - offset, cy - offset],
    TR: [cx + offset, cy - offset],
    BR: [cx + offset, cy + offset],
    BL: [cx - offset, cy + offset],
  };
  const [sx, sy] = map[quad];
  const [dx, dy] = map[dotQuad];
  const r = size === 'large' ? 10.2 : 5.8;

  const glyph =
    shape === 'dome'
      ? `<path d="M ${-r},${r * 0.45} A ${r},${r} 0 0,1 ${r},${r * 0.45} Z" fill="${fill}" stroke="${PV_INK}" stroke-width="1.5" stroke-linejoin="round"/>`
      : `<polygon points="0,${-r} ${r * 0.92},${r * 0.8} ${-r * 0.92},${r * 0.8}" fill="${fill}" stroke="${PV_INK}" stroke-width="1.5" stroke-linejoin="round"/>`;

  return `
    <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" fill="none" stroke="${PV_SUBTLE}" stroke-width="1.2"/>
    <line x1="${cx}" y1="${cy - half}" x2="${cx}" y2="${cy + half}" stroke="${PV_SUBTLE}" stroke-width="1.1" stroke-dasharray="3 2"/>
    <line x1="${cx - half}" y1="${cy}" x2="${cx + half}" y2="${cy}" stroke="${PV_SUBTLE}" stroke-width="1.1" stroke-dasharray="3 2"/>
    <g transform="translate(${sx},${sy}) rotate(${angleDeg})">${glyph}</g>
    <circle cx="${dx}" cy="${dy}" r="4.2" fill="${PV_CRIMSON}"/>
  `;
}

export function optPvQuadScaleRotate(
  shape: 'dome' | 'triangle',
  quad: PvQuad,
  size: 'small' | 'large',
  angleDeg: 0 | 90 | 180 | 270,
  fill: string,
  dotQuad: PvQuad,
  label: string
): string {
  return wrapOptSvg(
    drawPvQuadScaleRotate(42, 42, shape, quad, size, angleDeg, fill, dotQuad),
    label
  );
}

// FGA-6: Horizontal reflection of asymmetric notched C-bracket + dot count +1
export function drawPvBracketDots(
  cx: number,
  cy: number,
  openDir: 'right' | 'left',
  notchPos: 'top' | 'bottom',
  dotCount: number,
  color: string
): string {
  // Base path opens to the right with a downward serif at top-right tip
  const sx = openDir === 'right' ? 1 : -1;
  const sy = notchPos === 'top' ? 1 : -1;
  const bracket = `<g transform="translate(${cx},${cy}) scale(${sx},${sy})">
    <path d="M 14,-10 V -20 H -16 V 20 H 12" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;

  const dotX = openDir === 'right' ? cx + 2 : cx - 2;
  const spacing = 10;
  const startY = cy - ((dotCount - 1) * spacing) / 2;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const dy = (startY + i * spacing).toFixed(1);
    return `<circle cx="${dotX}" cy="${dy}" r="3.6" fill="${PV_CRIMSON}"/>`;
  }).join('');

  return `${bracket}${dots}`;
}

export function optPvBracketDots(
  openDir: 'right' | 'left',
  notchPos: 'top' | 'bottom',
  dotCount: number,
  color: string,
  label: string
): string {
  return wrapOptSvg(drawPvBracketDots(42, 42, openDir, notchPos, dotCount, color), label);
}

// FGA-7: Overlapping pair swapping hatch <-> solid and front <-> back layering
export type PvOverlapShape = 'circle' | 'square' | 'diamond';

function renderPvOverlapItem(
  shape: PvOverlapShape,
  x: number,
  y: number,
  style: 'solid' | 'hatch',
  color: string,
  uid: string
): string {
  const r = 16;
  const makeEl = (fill: string, sw: number) => {
    if (shape === 'circle') {
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}"/>`;
    }
    if (shape === 'square') {
      return `<rect x="${x - r + 1}" y="${y - r + 1}" width="${(r - 1) * 2}" height="${(r - 1) * 2}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}"/>`;
    }
    return `<polygon points="${x},${y - r - 1} ${x + r + 1},${y} ${x},${y + r + 1} ${x - r - 1},${y}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  };
  if (style === 'solid') return makeEl(color, 1.8);
  return `${makeEl(PV_PAPER, 1.8)}${makeEl(`url(#${uid})`, 1.8)}`;
}

export function drawPvOverlapSwap(
  cx: number,
  cy: number,
  leftShape: PvOverlapShape,
  rightShape: PvOverlapShape,
  leftStyle: 'solid' | 'hatch',
  rightStyle: 'solid' | 'hatch',
  front: 'left' | 'right',
  color: string,
  uid: string
): string {
  const leftEl = renderPvOverlapItem(leftShape, cx - 9, cy, leftStyle, color, uid);
  const rightEl = renderPvOverlapItem(rightShape, cx + 9, cy, rightStyle, color, uid);
  return front === 'left' ? `${rightEl}${leftEl}` : `${leftEl}${rightEl}`;
}

export function optPvOverlapSwap(
  leftShape: PvOverlapShape,
  rightShape: PvOverlapShape,
  leftStyle: 'solid' | 'hatch',
  rightStyle: 'solid' | 'hatch',
  front: 'left' | 'right',
  color: string,
  uid: string,
  label: string
): string {
  return wrapOptSvg(
    drawPvOverlapSwap(42, 42, leftShape, rightShape, leftStyle, rightStyle, front, color, uid),
    label,
    buildPvHatchDef(uid, color)
  );
}

// FGA-8: Polygon sides -1 + single frame -> double concentric frame + diameter rotates 90 deg & changes color
export function drawPvPolyDoubleBar(
  cx: number,
  cy: number,
  sides: number,
  isDouble: boolean,
  barOrientation: 'vertical' | 'horizontal',
  barColor: string
): string {
  const startAngle = sides === 4 ? 45 : -90;
  const outerPts = regularPolygonPoints(sides, cx, cy, 24, startAngle);
  const outerEl = `<polygon points="${outerPts}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  const innerEl = isDouble
    ? `<polygon points="${regularPolygonPoints(sides, cx, cy, 16, startAngle)}" fill="none" stroke="${PV_INK}" stroke-width="1.6" stroke-linejoin="round"/>`
    : '';
  const barEl =
    barOrientation === 'vertical'
      ? `<line x1="${cx}" y1="${cy - 12}" x2="${cx}" y2="${cy + 12}" stroke="${barColor}" stroke-width="3.2" stroke-linecap="round"/>`
      : `<line x1="${cx - 12}" y1="${cy}" x2="${cx + 12}" y2="${cy}" stroke="${barColor}" stroke-width="3.2" stroke-linecap="round"/>`;
  return `${outerEl}${innerEl}${barEl}`;
}

export function optPvPolyDoubleBar(
  sides: number,
  isDouble: boolean,
  barOrientation: 'vertical' | 'horizontal',
  barColor: string,
  label: string
): string {
  return wrapOptSvg(drawPvPolyDoubleBar(42, 42, sides, isDouble, barOrientation, barColor), label);
}

// FGA-9: Parallel bars merge into cross (+ or X) + endpoint shape & color swap
export function drawPvBarMerge(
  cx: number,
  cy: number,
  layout: 'parallelV' | 'crossPlus' | 'parallelDiag' | 'crossX',
  endShape: 'circle' | 'square',
  endColor: string
): string {
  const drawEnd = (x: number, y: number) =>
    endShape === 'circle'
      ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.3" fill="${endColor}" stroke="${PV_INK}" stroke-width="1.3"/>`
      : `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" rx="1" fill="${endColor}" stroke="${PV_INK}" stroke-width="1.3"/>`;

  let segs: [number, number, number, number][] = [];
  if (layout === 'parallelV') {
    segs = [
      [cx - 11, cy - 19, cx - 11, cy + 19],
      [cx + 11, cy - 19, cx + 11, cy + 19],
    ];
  } else if (layout === 'crossPlus') {
    segs = [
      [cx, cy - 20, cx, cy + 20],
      [cx - 20, cy, cx + 20, cy],
    ];
  } else if (layout === 'parallelDiag') {
    segs = [
      [cx - 20, cy + 8, cx + 6, cy - 18],
      [cx - 6, cy + 18, cx + 20, cy - 8],
    ];
  } else {
    segs = [
      [cx - 16, cy - 16, cx + 16, cy + 16],
      [cx + 16, cy - 16, cx - 16, cy + 16],
    ];
  }

  const lines = segs
    .map(
      ([x1, y1, x2, y2]) =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${PV_INK}" stroke-width="2.6" stroke-linecap="round"/>`
    )
    .join('');
  const tips = segs.map(([x1, y1, x2, y2]) => `${drawEnd(x1, y1)}${drawEnd(x2, y2)}`).join('');
  return `${lines}${tips}`;
}

export function optPvBarMerge(
  layout: 'parallelV' | 'crossPlus' | 'parallelDiag' | 'crossX',
  endShape: 'circle' | 'square',
  endColor: string,
  label: string
): string {
  return wrapOptSvg(drawPvBarMerge(42, 42, layout, endShape, endColor), label);
}

// FGA-10: 2x2 grid complement + 90 deg CCW rotation + center badge swap
export function drawPvGridComplement(
  cx: number,
  cy: number,
  mask: [boolean, boolean, boolean, boolean],
  fillColor: string,
  centerBadge: 'circle' | 'diamond'
): string {
  const s = 22;
  const coords: [number, number][] = [
    [cx - s, cy - s], // TL
    [cx, cy - s], // TR
    [cx, cy], // BR
    [cx - s, cy], // BL
  ];
  const cells = coords
    .map(
      ([x, y], i) =>
        `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${mask[i] ? fillColor : PV_PAPER}" stroke="${PV_INK}" stroke-width="1.6"/>`
    )
    .join('');
  const badge =
    centerBadge === 'circle'
      ? `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${PV_CRIMSON}" stroke="${PV_PAPER}" stroke-width="1.6"/>`
      : `<polygon points="${cx},${cy - 8} ${cx + 8},${cy} ${cx},${cy + 8} ${cx - 8},${cy}" fill="${PV_CRIMSON}" stroke="${PV_PAPER}" stroke-width="1.6"/>`;
  return `${cells}${badge}`;
}

export function optPvGridComplement(
  mask: [boolean, boolean, boolean, boolean],
  fillColor: string,
  centerBadge: 'circle' | 'diamond',
  label: string
): string {
  return wrapOptSvg(drawPvGridComplement(42, 42, mask, fillColor, centerBadge), label);
}

/* ============================================================================
 * PART 2: SERIAL & KETIDAKSAMAAN PRIMITIVES (pv-2026-fgs-1 .. pv-2026-fgs-10)
 * ============================================================================ */

// FGS-1: Clock hand (+45 deg CW) + outer orbiting dot (-90 deg CCW)
export function drawPvClockOrbit(
  cx: number,
  cy: number,
  handDeg: number,
  dotDeg: number
): string {
  const r = 21;
  const ticks = Array.from({ length: 8 }, (_, idx) => {
    const rad = ((idx * 45 - 90) * Math.PI) / 180;
    const x1 = (cx + (r - 3.5) * Math.cos(rad)).toFixed(1);
    const y1 = (cy + (r - 3.5) * Math.sin(rad)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad)).toFixed(1);
    const y2 = (cy + r * Math.sin(rad)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${PV_GUIDE}" stroke-width="1.4"/>`;
  }).join('');

  const dotRad = ((dotDeg - 90) * Math.PI) / 180;
  const dx = (cx + 26.5 * Math.cos(dotRad)).toFixed(1);
  const dy = (cy + 26.5 * Math.sin(dotRad)).toFixed(1);

  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>
    ${ticks}
    <g transform="translate(${cx},${cy}) rotate(${handDeg})">
      <line x1="0" y1="2" x2="0" y2="-13" stroke="${PV_BLUE}" stroke-width="3" stroke-linecap="round"/>
      <polygon points="0,-19 4.5,-11 -4.5,-11" fill="${PV_BLUE}"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="2.8" fill="${PV_INK}"/>
    <circle cx="${dx}" cy="${dy}" r="4.3" fill="${PV_CRIMSON}" stroke="${PV_PAPER}" stroke-width="1.1"/>
  `;
}

export function optPvClockOrbit(handDeg: number, dotDeg: number, label: string): string {
  return wrapOptSvg(drawPvClockOrbit(42, 42, handDeg, dotDeg), label);
}

// FGS-2: Polygon sides 3->4->5->6->7 + rotating inner bar with blue tip bead (+45 deg CW)
export function drawPvPolyRotBar(
  cx: number,
  cy: number,
  sides: number,
  barDeg: number
): string {
  const startAngle = sides === 4 ? 45 : -90;
  const pts = regularPolygonPoints(sides, cx, cy, 24, startAngle);
  return `
    <polygon points="${pts}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>
    <g transform="translate(${cx},${cy}) rotate(${barDeg})">
      <line x1="0" y1="12" x2="0" y2="-12" stroke="${PV_CRIMSON}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="0" cy="-12" r="4.2" fill="${PV_BLUE}" stroke="${PV_INK}" stroke-width="1.1"/>
    </g>
  `;
}

export function optPvPolyRotBar(sides: number, barDeg: number, label: string): string {
  return wrapOptSvg(drawPvPolyRotBar(42, 42, sides, barDeg), label);
}

// FGS-3: Shifting hatched quadrant (+1 CCW) + 3-color cycle + counter-orbiting dot (+1 CW)
export function drawPvShiftHatchQuad(
  cx: number,
  cy: number,
  hatchQuad: PvQuad,
  dotQuad: PvQuad,
  uid: string
): string {
  const s = 23;
  const rects: Record<PvQuad, [number, number]> = {
    TL: [cx - s, cy - s],
    TR: [cx, cy - s],
    BR: [cx, cy],
    BL: [cx - s, cy],
  };
  const [hx, hy] = rects[hatchQuad];
  const [dx0, dy0] = rects[dotQuad];
  return `
    <rect x="${cx - s}" y="${cy - s}" width="${s * 2}" height="${s * 2}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>
    <rect x="${hx}" y="${hy}" width="${s}" height="${s}" fill="url(#${uid})"/>
    <line x1="${cx}" y1="${cy - s}" x2="${cx}" y2="${cy + s}" stroke="${PV_INK}" stroke-width="1.4"/>
    <line x1="${cx - s}" y1="${cy}" x2="${cx + s}" y2="${cy}" stroke="${PV_INK}" stroke-width="1.4"/>
    <circle cx="${dx0 + s / 2}" cy="${dy0 + s / 2}" r="5.5" fill="${PV_INK}"/>
  `;
}

export function optPvShiftHatchQuad(
  hatchQuad: PvQuad,
  hatchColor: string,
  dotQuad: PvQuad,
  uid: string,
  label: string
): string {
  return wrapOptSvg(
    drawPvShiftHatchQuad(42, 42, hatchQuad, dotQuad, uid),
    label,
    buildPvHatchDef(uid, hatchColor)
  );
}

// FGS-4: Growing dot grid (1, 3, 5, 7, 9) + edge pointer rotating +90 deg CW
export function drawPvDotGridPointer(
  cx: number,
  cy: number,
  dotCount: number,
  pointerSide: 'T' | 'R' | 'B' | 'L'
): string {
  const cell = 11.5;
  const order: [number, number][] = [
    [0, 0],
    [-1, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [0, -1],
    [0, 1],
    [-1, 0],
    [1, 0],
  ];
  const dots = order
    .slice(0, dotCount)
    .map(
      ([gx, gy]) =>
        `<circle cx="${(cx + gx * cell).toFixed(1)}" cy="${(cy + gy * cell).toFixed(1)}" r="3.4" fill="${PV_BLUE}"/>`
    )
    .join('');

  const pointerRot = pointerSide === 'T' ? 0 : pointerSide === 'R' ? 90 : pointerSide === 'B' ? 180 : 270;
  const pointer = `<g transform="translate(${cx},${cy}) rotate(${pointerRot})">
    <polygon points="0,-20 6,-28 -6,-28" fill="${PV_CRIMSON}"/>
  </g>`;

  return `
    <rect x="${cx - 19}" y="${cy - 19}" width="38" height="38" rx="3" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.7"/>
    ${dots}
    ${pointer}
  `;
}

export function optPvDotGridPointer(
  dotCount: number,
  pointerSide: 'T' | 'R' | 'B' | 'L',
  label: string
): string {
  return wrapOptSvg(drawPvDotGridPointer(42, 42, dotCount, pointerSide), label);
}

// FGS-5: Ping-pong marker on 4-slot rail (2->3->4->3->2) + toggling fill + flipping diagonal bar
export function drawPvBounceToggle(
  cx: number,
  cy: number,
  slot: 0 | 1 | 2 | 3,
  filled: boolean,
  slashForward: boolean
): string {
  const railY = cy - 13;
  const xs = [cx - 21, cx - 7, cx + 7, cx + 21];
  const trackLine = `<line x1="${xs[0]}" y1="${railY}" x2="${xs[3]}" y2="${railY}" stroke="${PV_GUIDE}" stroke-width="2"/>`;
  const slots = xs
    .map((sx, idx) => {
      if (idx === slot) {
        return filled
          ? `<circle cx="${sx}" cy="${railY}" r="5.6" fill="${PV_CRIMSON}" stroke="${PV_INK}" stroke-width="1.4"/>`
          : `<circle cx="${sx}" cy="${railY}" r="5.6" fill="${PV_PAPER}" stroke="${PV_CRIMSON}" stroke-width="2.4"/>`;
      }
      return `<circle cx="${sx}" cy="${railY}" r="3.2" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.3"/>`;
    })
    .join('');

  const boxY = cy + 12;
  const diag = slashForward
    ? `<line x1="${cx - 10}" y1="${boxY + 9}" x2="${cx + 10}" y2="${boxY - 9}" stroke="${PV_BLUE}" stroke-width="3.2" stroke-linecap="round"/>`
    : `<line x1="${cx - 10}" y1="${boxY - 9}" x2="${cx + 10}" y2="${boxY + 9}" stroke="${PV_BLUE}" stroke-width="3.2" stroke-linecap="round"/>`;

  return `${trackLine}${slots}<rect x="${cx - 15}" y="${boxY - 13}" width="30" height="26" rx="3" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.6"/>${diag}`;
}

export function optPvBounceToggle(
  slot: 0 | 1 | 2 | 3,
  filled: boolean,
  slashForward: boolean,
  label: string
): string {
  return wrapOptSvg(drawPvBounceToggle(42, 42, slot, filled, slashForward), label);
}

// FGS-6: Swinging pendulum (left <-> center <-> right) + alternating bob color + top counter bars (1..5)
export function drawPvPendulumBars(
  cx: number,
  cy: number,
  swing: 'left' | 'center' | 'right',
  bobColor: string,
  barCount: number
): string {
  const spacing = 8.5;
  const startX = cx - ((barCount - 1) * spacing) / 2;
  const bars = Array.from({ length: barCount }, (_, i) => {
    const bx = (startX + i * spacing).toFixed(1);
    return `<line x1="${bx}" y1="${cy - 26}" x2="${bx}" y2="${cy - 17}" stroke="${PV_CRIMSON}" stroke-width="2.6" stroke-linecap="round"/>`;
  }).join('');

  // Rod points straight down from pivot (cx, cy - 8); +40 deg rotates rod CW to the left, -40 deg rotates CCW to the right
  const rotDeg = swing === 'left' ? 40 : swing === 'right' ? -40 : 0;
  const pivotY = cy - 8;

  return `
    ${bars}
    <line x1="${cx - 22}" y1="${pivotY}" x2="${cx + 22}" y2="${pivotY}" stroke="${PV_INK}" stroke-width="1.8"/>
    <g transform="translate(${cx},${pivotY}) rotate(${rotDeg})">
      <line x1="0" y1="0" x2="0" y2="25" stroke="${PV_INK}" stroke-width="2.2"/>
      <circle cx="0" cy="27" r="6.2" fill="${bobColor}" stroke="${PV_INK}" stroke-width="1.6"/>
    </g>
    <circle cx="${cx}" cy="${pivotY}" r="2.8" fill="${PV_INK}"/>
  `;
}

export function optPvPendulumBars(
  swing: 'left' | 'center' | 'right',
  bobColor: string,
  barCount: number,
  label: string
): string {
  return wrapOptSvg(drawPvPendulumBars(42, 42, swing, bobColor, barCount), label);
}

// FGS-7 (Odd-One-Out 1): Chirality / mirror flip of asymmetric key-flag
export function drawPvOddChirality(
  cx: number,
  cy: number,
  mode: 'rot0' | 'rot90' | 'rot180' | 'rot270' | 'mirror90'
): string {
  const glyph = `
    <line x1="-8" y1="19" x2="-8" y2="-17" stroke="${PV_INK}" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="-8" y1="-17" x2="14" y2="-17" stroke="${PV_INK}" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="-8" y1="-1" x2="6" y2="-1" stroke="${PV_BLUE}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="15" cy="-17" r="5" fill="${PV_CRIMSON}" stroke="${PV_INK}" stroke-width="1.3"/>
  `;
  let transform = `translate(${cx},${cy})`;
  if (mode === 'rot90') transform += ' rotate(90)';
  else if (mode === 'rot180') transform += ' rotate(180)';
  else if (mode === 'rot270') transform += ' rotate(270)';
  else if (mode === 'mirror90') transform += ' rotate(90) scale(-1,1)';
  return `<g transform="${transform}">${glyph}</g>`;
}

export function optPvOddChirality(
  mode: 'rot0' | 'rot90' | 'rot180' | 'rot270' | 'mirror90',
  label: string
): string {
  return wrapOptSvg(drawPvOddChirality(42, 42, mode), label);
}

// FGS-8 (Odd-One-Out 2): Polygon side count === inner dot count invariant (1 breaks it)
export type PvOddPolyType = 'triangle' | 'square' | 'trapezoid' | 'pentagon' | 'hexagon';

export function drawPvOddPolyDots(
  cx: number,
  cy: number,
  poly: PvOddPolyType,
  dotCount: number
): string {
  let shapeEl = '';
  if (poly === 'triangle') {
    shapeEl = `<polygon points="${cx},${cy - 25} ${cx + 25},${cy + 21} ${cx - 25},${cy + 21}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (poly === 'square') {
    shapeEl = `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2"/>`;
  } else if (poly === 'trapezoid') {
    shapeEl = `<polygon points="${cx - 14},${cy - 19} ${cx + 14},${cy - 19} ${cx + 25},${cy + 19} ${cx - 25},${cy + 19}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (poly === 'pentagon') {
    shapeEl = `<polygon points="${regularPolygonPoints(5, cx, cy + 1, 25, -90)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else {
    shapeEl = `<polygon points="${regularPolygonPoints(6, cx, cy, 25, -90)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  }

  const layouts: Record<number, [number, number][]> = {
    3: [
      [0, -4],
      [-7, 9],
      [7, 9],
    ],
    4: [
      [-6.5, -6],
      [6.5, -6],
      [-6.5, 6],
      [6.5, 6],
    ],
    5: [
      [0, -9],
      [-9, -1],
      [9, -1],
      [-5.5, 9],
      [5.5, 9],
    ],
    6: [
      [-9, -6],
      [0, -6],
      [9, -6],
      [-9, 6],
      [0, 6],
      [9, 6],
    ],
  };
  const yShift = poly === 'triangle' ? 4 : 0;
  const dots = (layouts[dotCount] ?? [])
    .map(
      ([dx, dy]) =>
        `<circle cx="${(cx + dx).toFixed(1)}" cy="${(cy + dy + yShift).toFixed(1)}" r="3.3" fill="${PV_BLUE}"/>`
    )
    .join('');

  return `${shapeEl}${dots}`;
}

export function optPvOddPolyDots(
  poly: PvOddPolyType,
  dotCount: number,
  label: string
): string {
  return wrapOptSvg(drawPvOddPolyDots(42, 42, poly, dotCount), label);
}

// FGS-9 (Odd-One-Out 3): Inner arrow pointing to a VERTEX (4 cards) vs EDGE MIDPOINT (1 card)
export type PvVertexPoly = 'triUp' | 'diamond' | 'pentUp' | 'hexPointy' | 'squareFlat';

export function drawPvOddArrowVertex(
  cx: number,
  cy: number,
  poly: PvVertexPoly,
  arrowDeg: 0 | 90 | 180 | 270
): string {
  let shapeEl = '';
  let arrowCy = cy;
  if (poly === 'triUp') {
    shapeEl = `<polygon points="${regularPolygonPoints(3, cx, cy + 4, 26, -90)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
    arrowCy = cy + 4;
  } else if (poly === 'diamond') {
    shapeEl = `<polygon points="${cx},${cy - 25} ${cx + 25},${cy} ${cx},${cy + 25} ${cx - 25},${cy}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (poly === 'pentUp') {
    shapeEl = `<polygon points="${regularPolygonPoints(5, cx, cy + 2, 25, -90)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
    arrowCy = cy + 2;
  } else if (poly === 'hexPointy') {
    shapeEl = `<polygon points="${regularPolygonPoints(6, cx, cy, 25, -90)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else {
    shapeEl = `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2"/>`;
  }

  const arrow = `<g transform="translate(${cx},${arrowCy}) rotate(${arrowDeg})">
    <line x1="0" y1="9" x2="0" y2="-7" stroke="${PV_CRIMSON}" stroke-width="3" stroke-linecap="round"/>
    <polygon points="0,-15 5.5,-5 -5.5,-5" fill="${PV_CRIMSON}"/>
  </g>`;

  return `${shapeEl}${arrow}`;
}

export function optPvOddArrowVertex(
  poly: PvVertexPoly,
  arrowDeg: 0 | 90 | 180 | 270,
  label: string
): string {
  return wrapOptSvg(drawPvOddArrowVertex(42, 42, poly, arrowDeg), label);
}

// FGS-10 (Odd-One-Out 4): Mirror symmetry across blue axis line (4 symmetric vs 1 cross-offset asymmetric)
export type PvSymShape = 'circle' | 'square' | 'diamond' | 'hexagon';

export function drawPvOddSymmetry(
  cx: number,
  cy: number,
  shape: PvSymShape,
  axis: 'vertical' | 'horizontal',
  dot1: [number, number],
  dot2: [number, number]
): string {
  let shapeEl = '';
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cy}" r="24" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2"/>`;
  } else if (shape === 'diamond') {
    shapeEl = `<polygon points="${cx},${cy - 25} ${cx + 25},${cy} ${cx},${cy + 25} ${cx - 25},${cy}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  } else {
    shapeEl = `<polygon points="${regularPolygonPoints(6, cx, cy, 24, 0)}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  }

  const axisLine =
    axis === 'vertical'
      ? `<line x1="${cx}" y1="${cy - 27}" x2="${cx}" y2="${cy + 27}" stroke="${PV_BLUE}" stroke-width="2.4" stroke-dasharray="4 2"/>`
      : `<line x1="${cx - 27}" y1="${cy}" x2="${cx + 27}" y2="${cy}" stroke="${PV_BLUE}" stroke-width="2.4" stroke-dasharray="4 2"/>`;

  return `
    ${shapeEl}
    ${axisLine}
    <circle cx="${cx + dot1[0]}" cy="${cy + dot1[1]}" r="4.5" fill="${PV_CRIMSON}"/>
    <circle cx="${cx + dot2[0]}" cy="${cy + dot2[1]}" r="4.5" fill="${PV_CRIMSON}"/>
  `;
}

export function optPvOddSymmetry(
  shape: PvSymShape,
  axis: 'vertical' | 'horizontal',
  dot1: [number, number],
  dot2: [number, number],
  label: string
): string {
  return wrapOptSvg(drawPvOddSymmetry(42, 42, shape, axis, dot1, dot2), label);
}

/* ============================================================================
 * PART 3: PENALARAN MATRIKS 3x3 PRIMITIVES (pv-2026-fgm-1 .. pv-2026-fgm-10)
 * ============================================================================ */

// FGM-1: Latin Square Shape x Fill x Dot position
export function drawPvMatLatin(
  cx: number,
  cy: number,
  shape: 'circle' | 'square' | 'triangle',
  fillMode: 'empty' | 'blue' | 'emerald',
  dotPos: 'L' | 'C' | 'R'
): string {
  const fill = fillMode === 'empty' ? PV_PAPER : fillMode === 'blue' ? PV_BLUE : PV_EMERALD;
  let shapeEl = '';
  if (shape === 'circle') {
    shapeEl = `<circle cx="${cx}" cy="${cy - 4}" r="18" fill="${fill}" stroke="${PV_INK}" stroke-width="2"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="${cx - 17}" y="${cy - 21}" width="34" height="34" fill="${fill}" stroke="${PV_INK}" stroke-width="2"/>`;
  } else {
    shapeEl = `<polygon points="${cx},${cy - 22} ${cx + 20},${cy + 13} ${cx - 20},${cy + 13}" fill="${fill}" stroke="${PV_INK}" stroke-width="2" stroke-linejoin="round"/>`;
  }
  const dx = dotPos === 'L' ? cx - 18 : dotPos === 'R' ? cx + 18 : cx;
  return `${shapeEl}<circle cx="${dx}" cy="${cy + 23}" r="4.6" fill="${PV_CRIMSON}"/>`;
}

export function optPvMatLatin(
  shape: 'circle' | 'square' | 'triangle',
  fillMode: 'empty' | 'blue' | 'emerald',
  dotPos: 'L' | 'C' | 'R',
  label: string
): string {
  return wrapOptSvg(drawPvMatLatin(42, 42, shape, fillMode, dotPos), label);
}

// FGM-2: Hexagon 6-edge + center diamond XOR overlay (Col1 XOR Col2 = Col3)
export type PvHexEdge = 0 | 1 | 2 | 3 | 4 | 5 | 'C';

export function drawPvMatHexXor(cx: number, cy: number, elems: PvHexEdge[]): string {
  const r = 23;
  const verts: [number, number][] = Array.from({ length: 6 }, (_, i) => {
    const rad = ((-90 + i * 60) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  });
  const guide = `<polygon points="${verts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="${PV_SUBTLE}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
  const edges = elems
    .filter((e): e is 0 | 1 | 2 | 3 | 4 | 5 => e !== 'C')
    .map((idx) => {
      const [x1, y1] = verts[idx];
      const [x2, y2] = verts[(idx + 1) % 6];
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${PV_INK}" stroke-width="3.4" stroke-linecap="round"/>`;
    })
    .join('');
  const core = elems.includes('C')
    ? `<polygon points="${cx},${cy - 8} ${cx + 8},${cy} ${cx},${cy + 8} ${cx - 8},${cy}" fill="${PV_CRIMSON}" stroke="${PV_INK}" stroke-width="1.3"/>`
    : '';
  return `${guide}${edges}${core}`;
}

export function optPvMatHexXor(elems: PvHexEdge[], label: string): string {
  return wrapOptSvg(drawPvMatHexXor(42, 42, elems), label);
}

// FGM-3: Dual-track additive count (Col1 + Col2 = Col3) for top blue dots & bottom red bars
export function drawPvMatAddDual(
  cx: number,
  cy: number,
  blueDots: number,
  redBars: number
): string {
  const dotSpacing = blueDots >= 5 ? 9.5 : 11;
  const dotStartX = cx - ((blueDots - 1) * dotSpacing) / 2;
  const dots = Array.from({ length: blueDots }, (_, i) => {
    const x = (dotStartX + i * dotSpacing).toFixed(1);
    return `<circle cx="${x}" cy="${cy - 12}" r="3.8" fill="${PV_BLUE}"/>`;
  }).join('');

  const barSpacing = redBars >= 5 ? 9 : 10.5;
  const barStartX = cx - ((redBars - 1) * barSpacing) / 2;
  const bars = Array.from({ length: redBars }, (_, i) => {
    const x = (barStartX + i * barSpacing).toFixed(1);
    return `<line x1="${x}" y1="${cy + 6}" x2="${x}" y2="${cy + 21}" stroke="${PV_CRIMSON}" stroke-width="3.2" stroke-linecap="round"/>`;
  }).join('');

  return `
    ${dots}
    <line x1="${cx - 24}" y1="${cy}" x2="${cx + 24}" y2="${cy}" stroke="${PV_SUBTLE}" stroke-width="1.3"/>
    ${bars}
  `;
}

export function optPvMatAddDual(blueDots: number, redBars: number, label: string): string {
  return wrapOptSvg(drawPvMatAddDual(42, 42, blueDots, redBars), label);
}

// FGM-4: Row rotation (+45 deg CW/col, +90 deg CW/row) + core size by row + core color by col
export function drawPvMatRotSizeColor(
  cx: number,
  cy: number,
  angleDeg: number,
  size: 'small' | 'medium' | 'large',
  color: string
): string {
  const rCore = size === 'small' ? 5 : size === 'medium' ? 8.2 : 11.4;
  return `
    <circle cx="${cx}" cy="${cy}" r="24" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.7"/>
    <g transform="translate(${cx},${cy}) rotate(${angleDeg})">
      <line x1="0" y1="0" x2="0" y2="-18" stroke="${PV_INK}" stroke-width="2.8" stroke-linecap="round"/>
      <polygon points="0,-24 4.8,-15 -4.8,-15" fill="${PV_INK}"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="${rCore}" fill="${color}" stroke="${PV_INK}" stroke-width="1.5"/>
  `;
}

export function optPvMatRotSizeColor(
  angleDeg: number,
  size: 'small' | 'medium' | 'large',
  color: string,
  label: string
): string {
  return wrapOptSvg(drawPvMatRotSizeColor(42, 42, angleDeg, size, color), label);
}

// FGM-5: Cyclic outer-inner shape chain + Latin square fill mode
export type PvNestShape = 'circle' | 'square' | 'diamond';
export type PvNestFill = 'innerBlue' | 'outerBlue' | 'innerRed';

function renderPvFilledShape(
  shape: PvNestShape,
  cx: number,
  cy: number,
  r: number,
  fill: string,
  sw: number
): string {
  if (shape === 'circle') {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}"/>`;
  }
  if (shape === 'square') {
    return `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}"/>`;
  }
  return `<polygon points="${cx},${cy - r - 2} ${cx + r + 2},${cy} ${cx},${cy + r + 2} ${cx - r - 2},${cy}" fill="${fill}" stroke="${PV_INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

export function drawPvMatCyclicNest(
  cx: number,
  cy: number,
  outer: PvNestShape,
  inner: PvNestShape,
  fillMode: PvNestFill
): string {
  const outerFill = fillMode === 'outerBlue' ? PV_BLUE : PV_PAPER;
  const innerFill =
    fillMode === 'innerBlue' ? PV_BLUE : fillMode === 'innerRed' ? PV_CRIMSON : PV_PAPER;
  return `${renderPvFilledShape(outer, cx, cy, 23, outerFill, 2)}${renderPvFilledShape(inner, cx, cy, 10, innerFill, 1.7)}`;
}

export function optPvMatCyclicNest(
  outer: PvNestShape,
  inner: PvNestShape,
  fillMode: PvNestFill,
  label: string
): string {
  return wrapOptSvg(drawPvMatCyclicNest(42, 42, outer, inner, fillMode), label);
}

// FGM-6: Quadrant Union (OR) + Overlap Color Change (empty / emerald hatch / solid crimson)
export type PvQuadState = 'empty' | 'hatch' | 'solid';

export function drawPvMatQuadUnion(
  cx: number,
  cy: number,
  states: [PvQuadState, PvQuadState, PvQuadState, PvQuadState],
  uid: string
): string {
  const s = 23;
  const coords: [number, number][] = [
    [cx - s, cy - s], // TL
    [cx, cy - s], // TR
    [cx, cy], // BR
    [cx - s, cy], // BL
  ];
  const cells = coords
    .map(([x, y], i) => {
      const st = states[i];
      const fill = st === 'empty' ? PV_PAPER : st === 'solid' ? PV_CRIMSON : `url(#${uid})`;
      return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${fill}" stroke="${PV_INK}" stroke-width="1.6"/>`;
    })
    .join('');
  return cells;
}

export function optPvMatQuadUnion(
  states: [PvQuadState, PvQuadState, PvQuadState, PvQuadState],
  uid: string,
  label: string
): string {
  return wrapOptSvg(
    drawPvMatQuadUnion(42, 42, states, uid),
    label,
    buildPvHatchDef(uid, PV_EMERALD)
  );
}

// FGM-7: Diagonal progression rule (+1 row, +1 col -> same shape/color, +90 deg CW, +1 red dot)
export type PvDiagShape = 'triBlue' | 'domeGreen' | 'lBlockInk' | 'diamondRed';

export function drawPvMatDiagProg(
  cx: number,
  cy: number,
  shape: PvDiagShape,
  angleDeg: 0 | 90 | 180 | 270,
  dotCount: 1 | 2 | 3
): string {
  let glyph = '';
  if (shape === 'triBlue') {
    glyph = `<polygon points="0,-13 13,11 -13,11" fill="${PV_BLUE}" stroke="${PV_INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  } else if (shape === 'domeGreen') {
    glyph = `<path d="M -13,6 A 13,13 0 0,1 13,6 Z" fill="${PV_EMERALD}" stroke="${PV_INK}" stroke-width="1.6"/>`;
  } else if (shape === 'lBlockInk') {
    glyph = `<path d="M -10,-11 H -2 V 3 H 10 V 11 H -10 Z" fill="${PV_INK}"/>`;
  } else {
    glyph = `<polygon points="0,-13 13,0 0,13 -13,0" fill="${PV_CRIMSON}" stroke="${PV_INK}" stroke-width="1.6"/>`;
  }

  const spacing = 9.5;
  const startX = cx - ((dotCount - 1) * spacing) / 2;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const x = (startX + i * spacing).toFixed(1);
    return `<circle cx="${x}" cy="${cy + 21}" r="3.4" fill="${PV_CRIMSON}"/>`;
  }).join('');

  return `<g transform="translate(${cx},${cy - 6}) rotate(${angleDeg})">${glyph}</g>${dots}`;
}

export function optPvMatDiagProg(
  shape: PvDiagShape,
  angleDeg: 0 | 90 | 180 | 270,
  dotCount: 1 | 2 | 3,
  label: string
): string {
  return wrapOptSvg(drawPvMatDiagProg(42, 42, shape, angleDeg, dotCount), label);
}

// FGM-8: Segment subtraction (Col1 - Col2 = Col3) on 8-ray compass star
export function drawPvMatRaySub(cx: number, cy: number, rays: number[]): string {
  const r = 23;
  const ring = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PV_SUBTLE}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
  const lines = rays
    .map((idx) => {
      const rad = ((idx * 45 - 90) * Math.PI) / 180;
      const x2 = (cx + r * Math.cos(rad)).toFixed(1);
      const y2 = (cy + r * Math.sin(rad)).toFixed(1);
      const color = idx % 2 === 0 ? PV_INK : PV_BLUE;
      return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`;
    })
    .join('');
  return `${ring}${lines}<circle cx="${cx}" cy="${cy}" r="4.2" fill="${PV_CRIMSON}" stroke="${PV_PAPER}" stroke-width="1"/>`;
}

export function optPvMatRaySub(rays: number[], label: string): string {
  return wrapOptSvg(drawPvMatRaySub(42, 42, rays), label);
}

// FGM-9: Dual-pointer angular sum (Blue3 = Blue1 + Blue2 mod 360; Red3 = Red1 + Red2 mod 360)
export function drawPvMatDualAngleSum(
  cx: number,
  cy: number,
  blueDeg: number,
  redDeg: number
): string {
  const r = 24;
  const ticks = Array.from({ length: 8 }, (_, idx) => {
    const rad = ((idx * 45 - 90) * Math.PI) / 180;
    const rIn = idx % 2 === 0 ? r - 4.5 : r - 2.6;
    const x1 = (cx + rIn * Math.cos(rad)).toFixed(1);
    const y1 = (cy + rIn * Math.sin(rad)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad)).toFixed(1);
    const y2 = (cy + r * Math.sin(rad)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${PV_GUIDE}" stroke-width="${idx % 2 === 0 ? 1.7 : 1.1}"/>`;
  }).join('');

  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${PV_PAPER}" stroke="${PV_INK}" stroke-width="1.8"/>
    ${ticks}
    <g transform="translate(${cx},${cy}) rotate(${blueDeg})">
      <line x1="0" y1="0" x2="0" y2="-15" stroke="${PV_BLUE}" stroke-width="3" stroke-linecap="round"/>
      <polygon points="0,-22 4.6,-13 -4.6,-13" fill="${PV_BLUE}"/>
    </g>
    <g transform="translate(${cx},${cy}) rotate(${redDeg})">
      <line x1="0" y1="0" x2="0" y2="-10" stroke="${PV_CRIMSON}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="0" cy="-12" r="3.8" fill="${PV_CRIMSON}" stroke="${PV_PAPER}" stroke-width="1"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="3" fill="${PV_INK}"/>
  `;
}

export function optPvMatDualAngleSum(blueDeg: number, redDeg: number, label: string): string {
  return wrapOptSvg(drawPvMatDualAngleSum(42, 42, blueDeg, redDeg), label);
}

// FGM-10: Nested rings (1..3) + core dots (1..3) + sum parity color (even=emerald, odd=crimson)
export function drawPvMatRingParity(
  cx: number,
  cy: number,
  rings: 1 | 2 | 3,
  dots: 1 | 2 | 3,
  dotColor: string
): string {
  const radii = rings === 1 ? [23] : rings === 2 ? [24, 17] : [25, 19.5, 14];
  const ringEls = radii
    .map(
      (r) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PV_INK}" stroke-width="1.7"/>`
    )
    .join('');

  const dotCoords: Record<1 | 2 | 3, [number, number][]> = {
    1: [[0, 0]],
    2: [
      [-4.6, 0],
      [4.6, 0],
    ],
    3: [
      [0, -4.4],
      [-4.6, 3.8],
      [4.6, 3.8],
    ],
  };
  const dotEls = dotCoords[dots]
    .map(
      ([dx, dy]) =>
        `<circle cx="${(cx + dx).toFixed(1)}" cy="${(cy + dy).toFixed(1)}" r="3.3" fill="${dotColor}"/>`
    )
    .join('');

  return `${ringEls}${dotEls}`;
}

export function optPvMatRingParity(
  rings: 1 | 2 | 3,
  dots: 1 | 2 | 3,
  dotColor: string,
  label: string
): string {
  return wrapOptSvg(drawPvMatRingParity(42, 42, rings, dots, dotColor), label);
}

/* ============================================================================
 * PREBUILT 30 STIMULUS PANELS (pv-2026-fga-1..10, fgs-1..10, fgm-1..10)
 * ============================================================================ */

// --- 10 ANALOGI FIGURAL STIMULI ---

export const PV_FGA_1_SVG = buildPvAnalogyPanel(
  drawPvArrowInvert(44, 50, 0, true, false),
  drawPvArrowInvert(148, 50, 90, false, true),
  drawPvArrowInvert(268, 50, 180, false, true),
  'Analogi figural rotasi panah 90 derajat searah jarum jam disertai inversi warna badan panah dan titik pangkal'
);

export const PV_FGA_2_SVG = buildPvAnalogyPanel(
  drawPvPolyWing(44, 50, 3, 'left', PV_CRIMSON),
  drawPvPolyWing(148, 50, 4, 'right', PV_CRIMSON),
  drawPvPolyWing(268, 50, 5, 'right', PV_EMERALD),
  'Analogi figural penambahan satu sisi poligon disertai pencerminan horizontal penanda sayap kiri dan kanan'
);

export const PV_FGA_3_SVG = buildPvAnalogyPanel(
  drawPvNestedStyleSwap(44, 50, 'circle', 'diamond', false, true, PV_CRIMSON),
  drawPvNestedStyleSwap(148, 50, 'diamond', 'circle', true, false, PV_CRIMSON),
  drawPvNestedStyleSwap(268, 50, 'triangle', 'square', true, false, PV_BLUE),
  'Analogi figural pertukaran bentuk luar dan dalam serta pertukaran gaya garis solid dan putus-putus'
);

export const PV_FGA_4_SVG = buildPvAnalogyPanel(
  drawPvSplitHalf(44, 50, 'circle', 'whole', PV_BLUE),
  drawPvSplitHalf(148, 50, 'circle', 'splitV_L', PV_BLUE),
  drawPvSplitHalf(268, 50, 'square', 'whole', PV_CRIMSON),
  'Analogi figural pembelahan bangun utuh secara vertikal menjadi dua paruhan terpisah dengan inversi warna paruhan kanan dan pemecahan titik pusat menjadi dua titik celah'
);

export const PV_FGA_5_SVG = buildPvAnalogyPanel(
  drawPvQuadScaleRotate(44, 50, 'dome', 'TL', 'small', 0, PV_BLUE, 'BR'),
  drawPvQuadScaleRotate(148, 50, 'dome', 'TR', 'large', 90, PV_BLUE, 'BL'),
  drawPvQuadScaleRotate(268, 50, 'triangle', 'BR', 'small', 90, PV_EMERALD, 'TL'),
  'Analogi figural pergeseran kuadran satu langkah searah jarum jam disertai pembesaran skala dan rotasi 90 derajat searah jarum jam'
);

export const PV_FGA_6_SVG = buildPvAnalogyPanel(
  drawPvBracketDots(44, 50, 'right', 'top', 1, PV_BLUE),
  drawPvBracketDots(148, 50, 'left', 'top', 2, PV_BLUE),
  drawPvBracketDots(268, 50, 'left', 'top', 2, PV_EMERALD),
  'Analogi figural pencerminan horizontal bingkai berkait atas disertai penambahan satu titik merah di dalam rongga'
);

export const PV_FGA_7_SVG = buildPvAnalogyPanel(
  drawPvOverlapSwap(44, 50, 'circle', 'square', 'hatch', 'solid', 'left', PV_BLUE, 'pv-fg-a7-s1'),
  drawPvOverlapSwap(148, 50, 'circle', 'square', 'solid', 'hatch', 'right', PV_BLUE, 'pv-fg-a7-s2'),
  drawPvOverlapSwap(268, 50, 'diamond', 'circle', 'solid', 'hatch', 'right', PV_CRIMSON, 'pv-fg-a7-s3'),
  'Analogi figural dua bangun beririsan yang saling menukar gaya arsiran diagonal dan isi penuh sekaligus menukar urutan lapisan depan dan belakang',
  [
    buildPvHatchDef('pv-fg-a7-s1', PV_BLUE),
    buildPvHatchDef('pv-fg-a7-s2', PV_BLUE),
    buildPvHatchDef('pv-fg-a7-s3', PV_CRIMSON),
  ].join('')
);

export const PV_FGA_8_SVG = buildPvAnalogyPanel(
  drawPvPolyDoubleBar(44, 50, 5, false, 'vertical', PV_BLUE),
  drawPvPolyDoubleBar(148, 50, 4, true, 'horizontal', PV_CRIMSON),
  drawPvPolyDoubleBar(268, 50, 4, false, 'horizontal', PV_BLUE),
  'Analogi figural pengurangan satu sisi poligon, penggandaan bingkai konsentris, dan rotasi garis dalam 90 derajat beserta pergantian warna biru ke merah'
);

export const PV_FGA_9_SVG = buildPvAnalogyPanel(
  drawPvBarMerge(44, 50, 'parallelV', 'circle', PV_BLUE),
  drawPvBarMerge(148, 50, 'crossPlus', 'square', PV_CRIMSON),
  drawPvBarMerge(268, 50, 'parallelDiag', 'square', PV_CRIMSON),
  'Analogi figural penggabungan dua batang sejajar menjadi silang tegak lurus disertai pertukaran bentuk ujung lingkaran-persegi dan warna biru-merah'
);

export const PV_FGA_10_SVG = buildPvAnalogyPanel(
  drawPvGridComplement(44, 50, [true, false, false, false], PV_BLUE, 'circle'),
  drawPvGridComplement(148, 50, [true, true, true, false], PV_BLUE, 'diamond'),
  drawPvGridComplement(268, 50, [true, true, false, false], PV_EMERALD, 'diamond'),
  'Analogi figural komplemen petak 2x2 diikuti rotasi 90 derajat berlawanan arah jarum jam serta pertukaran simbol pusat lingkaran dan belah ketupat'
);

// --- 6 SERIAL FIGURAL STIMULI ---

export const PV_FGS_1_SVG = buildPvSerialPanel(
  [
    drawPvClockOrbit(45, 47, 0, 0),
    drawPvClockOrbit(132, 47, 45, 270),
    drawPvClockOrbit(219, 47, 90, 180),
    drawPvClockOrbit(306, 47, 135, 90),
  ],
  'Serial figural 4 langkah: panah biru dalam jam berputar 45 derajat searah jarum jam dan titik merah luar mengorbit 90 derajat berlawanan jarum jam'
);

export const PV_FGS_2_SVG = buildPvSerialPanel(
  [
    drawPvPolyRotBar(45, 47, 3, 0),
    drawPvPolyRotBar(132, 47, 4, 45),
    drawPvPolyRotBar(219, 47, 5, 90),
    drawPvPolyRotBar(306, 47, 6, 135),
  ],
  'Serial figural 4 langkah: jumlah sisi poligon naik dari 3 sampai 6 sedangkan batang merah bertitik biru di pusat berputar 45 derajat searah jarum jam'
);

export const PV_FGS_3_SVG = buildPvSerialPanel(
  [
    drawPvShiftHatchQuad(45, 47, 'TL', 'TR', 'pv-fg-s3-c1'),
    drawPvShiftHatchQuad(132, 47, 'BL', 'BR', 'pv-fg-s3-c2'),
    drawPvShiftHatchQuad(219, 47, 'BR', 'BL', 'pv-fg-s3-c3'),
    drawPvShiftHatchQuad(306, 47, 'TR', 'TL', 'pv-fg-s3-c4'),
  ],
  'Serial figural 4 langkah: kuadran berarsir berpindah berlawanan jarum jam dengan siklus warna biru-merah-hijau, sedangkan titik hitam berpindah searah jarum jam',
  [
    buildPvHatchDef('pv-fg-s3-c1', PV_BLUE),
    buildPvHatchDef('pv-fg-s3-c2', PV_CRIMSON),
    buildPvHatchDef('pv-fg-s3-c3', PV_EMERALD),
    buildPvHatchDef('pv-fg-s3-c4', PV_BLUE),
  ].join('')
);

export const PV_FGS_4_SVG = buildPvSerialPanel(
  [
    drawPvDotGridPointer(45, 47, 1, 'T'),
    drawPvDotGridPointer(132, 47, 3, 'R'),
    drawPvDotGridPointer(219, 47, 5, 'B'),
    drawPvDotGridPointer(306, 47, 7, 'L'),
  ],
  'Serial figural 4 langkah: jumlah titik biru dalam kisi bertambah dua tiap langkah (1, 3, 5, 7) sementara penanda segitiga merah tepi berputar 90 derajat searah jarum jam'
);

export const PV_FGS_5_SVG = buildPvSerialPanel(
  [
    drawPvBounceToggle(45, 47, 1, true, true),
    drawPvBounceToggle(132, 47, 2, false, false),
    drawPvBounceToggle(219, 47, 3, true, true),
    drawPvBounceToggle(306, 47, 2, false, false),
  ],
  'Serial figural 4 langkah: penanda merah memantul pada rel empat titik (2, 3, 4, 3) dengan isi penuh-kosong bergantian dan batang diagonal bawah berbalik arah'
);

export const PV_FGS_6_SVG = buildPvSerialPanel(
  [
    drawPvPendulumBars(45, 47, 'left', PV_EMERALD, 1),
    drawPvPendulumBars(132, 47, 'center', PV_BLUE, 2),
    drawPvPendulumBars(219, 47, 'right', PV_EMERALD, 3),
    drawPvPendulumBars(306, 47, 'center', PV_BLUE, 4),
  ],
  'Serial figural 4 langkah: bandul mengayun kiri-tengah-kanan-tengah dengan warna bola bergantian hijau-biru dan bilah penghitung atas bertambah satu per langkah'
);

// --- 4 KETIDAKSAMAAN FIGURAL STIMULI ---

export const PV_FGS_7_SVG = buildPvOddOneOutPanel(
  [
    drawPvOddChirality(45, 62, 'rot0'),
    drawPvOddChirality(132, 62, 'rot90'),
    drawPvOddChirality(219, 62, 'rot180'),
    drawPvOddChirality(306, 62, 'mirror90'),
    drawPvOddChirality(393, 62, 'rot270'),
  ],
  'Ketidaksamaan figural 5 kartu A sampai E: empat bentuk merupakan rotasi murni kunci asimetris bertitik merah, satu kartu dicerminkan'
);

export const PV_FGS_8_SVG = buildPvOddOneOutPanel(
  [
    drawPvOddPolyDots(45, 62, 'triangle', 3),
    drawPvOddPolyDots(132, 62, 'pentagon', 4),
    drawPvOddPolyDots(219, 62, 'square', 4),
    drawPvOddPolyDots(306, 62, 'hexagon', 6),
    drawPvOddPolyDots(393, 62, 'trapezoid', 4),
  ],
  'Ketidaksamaan figural 5 kartu A sampai E: empat poligon memuat titik biru tepat sebanyak jumlah sisinya, satu kartu tidak sesuai'
);

export const PV_FGS_9_SVG = buildPvOddOneOutPanel(
  [
    drawPvOddArrowVertex(45, 62, 'triUp', 0),
    drawPvOddArrowVertex(132, 62, 'diamond', 90),
    drawPvOddArrowVertex(219, 62, 'pentUp', 0),
    drawPvOddArrowVertex(306, 62, 'hexPointy', 180),
    drawPvOddArrowVertex(393, 62, 'squareFlat', 90),
  ],
  'Ketidaksamaan figural 5 kartu A sampai E: empat panah merah mengarah tepat ke titik sudut poligon, satu kartu mengarah ke tengah sisi datar'
);

export const PV_FGS_10_SVG = buildPvOddOneOutPanel(
  [
    drawPvOddSymmetry(45, 62, 'circle', 'vertical', [-11, -7], [11, -7]),
    drawPvOddSymmetry(132, 62, 'square', 'horizontal', [-9, -11], [-9, 11]),
    drawPvOddSymmetry(219, 62, 'square', 'vertical', [-11, -10], [11, 10]),
    drawPvOddSymmetry(306, 62, 'diamond', 'vertical', [-10, 4], [10, 4]),
    drawPvOddSymmetry(393, 62, 'hexagon', 'horizontal', [9, -10], [9, 10]),
  ],
  'Ketidaksamaan figural 5 kartu A sampai E: empat gambar memiliki dua titik merah simetris cermin terhadap garis sumbu biru, satu gambar tergeser silang asimetris'
);

// --- 10 PENALARAN MATRIKS 3x3 STIMULI ---

export const PV_FGM_1_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatLatin(49, 49, 'circle', 'empty', 'L'),
    drawPvMatLatin(135, 49, 'square', 'blue', 'C'),
    drawPvMatLatin(221, 49, 'triangle', 'emerald', 'R'),
    drawPvMatLatin(49, 135, 'square', 'emerald', 'R'),
    drawPvMatLatin(135, 135, 'triangle', 'empty', 'L'),
    drawPvMatLatin(221, 135, 'circle', 'blue', 'C'),
    drawPvMatLatin(49, 221, 'triangle', 'blue', 'C'),
    drawPvMatLatin(135, 221, 'circle', 'emerald', 'R'),
  ],
  'Matriks figural 3x3 Latin Square tiga atribut: bentuk lingkaran-persegi-segitiga, isi kosong-biru-hijau, dan titik merah kiri-tengah-kanan'
);

export const PV_FGM_2_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatHexXor(49, 49, [0, 1, 2, 'C']),
    drawPvMatHexXor(135, 49, [1, 2, 3, 4]),
    drawPvMatHexXor(221, 49, [0, 3, 4, 'C']),
    drawPvMatHexXor(49, 135, [0, 3, 5]),
    drawPvMatHexXor(135, 135, [0, 2, 5, 'C']),
    drawPvMatHexXor(221, 135, [2, 3, 'C']),
    drawPvMatHexXor(49, 221, [0, 1, 4, 5, 'C']),
    drawPvMatHexXor(135, 221, [1, 3, 4, 'C']),
  ],
  'Matriks figural 3x3 operasi XOR pada enam rusuk segienam dan berlian merah pusat: elemen sama di kolom 1 dan 2 saling menghapus'
);

export const PV_FGM_3_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatAddDual(49, 49, 1, 2),
    drawPvMatAddDual(135, 49, 2, 1),
    drawPvMatAddDual(221, 49, 3, 3),
    drawPvMatAddDual(49, 135, 2, 1),
    drawPvMatAddDual(135, 135, 3, 3),
    drawPvMatAddDual(221, 135, 5, 4),
    drawPvMatAddDual(49, 221, 1, 3),
    drawPvMatAddDual(135, 221, 3, 2),
  ],
  'Matriks figural 3x3 penjumlahan dua kanal independen: titik biru atas dan bilah merah bawah kolom 1 ditambah kolom 2 sama dengan kolom 3'
);

export const PV_FGM_4_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatRotSizeColor(49, 49, 0, 'small', PV_BLUE),
    drawPvMatRotSizeColor(135, 49, 45, 'small', PV_EMERALD),
    drawPvMatRotSizeColor(221, 49, 90, 'small', PV_CRIMSON),
    drawPvMatRotSizeColor(49, 135, 90, 'medium', PV_BLUE),
    drawPvMatRotSizeColor(135, 135, 135, 'medium', PV_EMERALD),
    drawPvMatRotSizeColor(221, 135, 180, 'medium', PV_CRIMSON),
    drawPvMatRotSizeColor(49, 221, 180, 'large', PV_BLUE),
    drawPvMatRotSizeColor(135, 221, 225, 'large', PV_EMERALD),
  ],
  'Matriks figural 3x3 rotasi jarum +45 derajat per kolom dan +90 derajat per baris disertai pembesaran inti per baris dan warna inti per kolom'
);

export const PV_FGM_5_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatCyclicNest(49, 49, 'circle', 'square', 'innerBlue'),
    drawPvMatCyclicNest(135, 49, 'square', 'diamond', 'outerBlue'),
    drawPvMatCyclicNest(221, 49, 'diamond', 'circle', 'innerRed'),
    drawPvMatCyclicNest(49, 135, 'square', 'diamond', 'outerBlue'),
    drawPvMatCyclicNest(135, 135, 'diamond', 'circle', 'innerRed'),
    drawPvMatCyclicNest(221, 135, 'circle', 'square', 'innerBlue'),
    drawPvMatCyclicNest(49, 221, 'diamond', 'circle', 'innerRed'),
    drawPvMatCyclicNest(135, 221, 'circle', 'square', 'innerBlue'),
  ],
  'Matriks figural 3x3 rantai pertukaran bentuk luar-dalam secara siklik dipadukan pola Latin Square tiga mode pewarnaan'
);

export const PV_FGM_6_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatQuadUnion(49, 49, ['hatch', 'empty', 'hatch', 'empty'], 'pv-fg-m6-c1'),
    drawPvMatQuadUnion(135, 49, ['empty', 'hatch', 'hatch', 'empty'], 'pv-fg-m6-c2'),
    drawPvMatQuadUnion(221, 49, ['hatch', 'hatch', 'solid', 'empty'], 'pv-fg-m6-c3'),
    drawPvMatQuadUnion(49, 135, ['hatch', 'hatch', 'empty', 'empty'], 'pv-fg-m6-c4'),
    drawPvMatQuadUnion(135, 135, ['hatch', 'empty', 'empty', 'hatch'], 'pv-fg-m6-c5'),
    drawPvMatQuadUnion(221, 135, ['solid', 'hatch', 'empty', 'hatch'], 'pv-fg-m6-c6'),
    drawPvMatQuadUnion(49, 221, ['empty', 'hatch', 'hatch', 'hatch'], 'pv-fg-m6-c7'),
    drawPvMatQuadUnion(135, 221, ['hatch', 'hatch', 'empty', 'hatch'], 'pv-fg-m6-c8'),
  ],
  'Matriks figural 3x3 operasi gabungan kuadran: petak tunggal tetap arsir hijau sedangkan petak tumpang tindih di kolom 1 dan 2 berubah merah penuh',
  ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']
    .map((k) => buildPvHatchDef(`pv-fg-m6-${k}`, PV_EMERALD))
    .join('')
);

export const PV_FGM_7_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatDiagProg(49, 49, 'triBlue', 0, 1),
    drawPvMatDiagProg(135, 49, 'domeGreen', 0, 1),
    drawPvMatDiagProg(221, 49, 'diamondRed', 0, 1),
    drawPvMatDiagProg(49, 135, 'lBlockInk', 0, 1),
    drawPvMatDiagProg(135, 135, 'triBlue', 90, 2),
    drawPvMatDiagProg(221, 135, 'domeGreen', 90, 2),
    drawPvMatDiagProg(49, 221, 'diamondRed', 0, 1),
    drawPvMatDiagProg(135, 221, 'lBlockInk', 90, 2),
  ],
  'Matriks figural 3x3 progresi diagonal utama: melangkah serong kanan bawah mempertahankan bentuk namun memutar +90 derajat searah jarum jam dan menambah satu titik merah'
);

export const PV_FGM_8_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatRaySub(49, 49, [0, 1, 2, 4, 6]),
    drawPvMatRaySub(135, 49, [1, 4]),
    drawPvMatRaySub(221, 49, [0, 2, 6]),
    drawPvMatRaySub(49, 135, [0, 2, 3, 4, 5, 7]),
    drawPvMatRaySub(135, 135, [0, 3, 5]),
    drawPvMatRaySub(221, 135, [2, 4, 7]),
    drawPvMatRaySub(49, 221, [0, 1, 3, 4, 5, 6, 7]),
    drawPvMatRaySub(135, 221, [0, 3, 5, 7]),
  ],
  'Matriks figural 3x3 pengurangan jari-jari kompas: segmen kolom 3 diperoleh dengan menghapus semua jari-jari kolom 2 dari kolom 1'
);

export const PV_FGM_9_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatDualAngleSum(49, 49, 45, 90),
    drawPvMatDualAngleSum(135, 49, 90, 180),
    drawPvMatDualAngleSum(221, 49, 135, 270),
    drawPvMatDualAngleSum(49, 135, 90, 45),
    drawPvMatDualAngleSum(135, 135, 135, 90),
    drawPvMatDualAngleSum(221, 135, 225, 135),
    drawPvMatDualAngleSum(49, 221, 135, 90),
    drawPvMatDualAngleSum(135, 221, 180, 135),
  ],
  'Matriks figural 3x3 penjumlahan sudut jarum ganda: sudut jarum biru dan jarum merah kolom 3 merupakan jumlah sudut kolom 1 dan kolom 2 modulo 360 derajat'
);

export const PV_FGM_10_SVG = buildPvMatrix3x3Panel(
  [
    drawPvMatRingParity(49, 49, 1, 1, PV_EMERALD),
    drawPvMatRingParity(135, 49, 2, 3, PV_CRIMSON),
    drawPvMatRingParity(221, 49, 3, 2, PV_CRIMSON),
    drawPvMatRingParity(49, 135, 2, 2, PV_EMERALD),
    drawPvMatRingParity(135, 135, 3, 1, PV_EMERALD),
    drawPvMatRingParity(221, 135, 1, 3, PV_EMERALD),
    drawPvMatRingParity(49, 221, 3, 3, PV_EMERALD),
    drawPvMatRingParity(135, 221, 1, 2, PV_CRIMSON),
  ],
  'Matriks figural 3x3 cincin konsentris dan paritas titik inti: jumlah cincin dan jumlah titik mengikuti Latin Square 1-2-3, warna titik hijau bila jumlahnya genap dan merah bila ganjil'
);
