/**
 * Brand-new, mathematically exact inline SVG figural primitives, stimulus panel builders,
 * and option card builders for SKD CPNS Sesi 5 (9 Soal TIU Figural: s5-tiu-27 .. s5-tiu-35).
 *
 * Reuses `wrapOptSvg` and `regularPolygonPoints` from `./figuralSvgBuilders` without modifying it.
 * Every SVG <pattern> uses a globally unique ID prefix (`s5-q28-...`) so multiple option cards
 * rendered simultaneously in the DOM never collide.
 */

import { regularPolygonPoints, wrapOptSvg } from './figuralSvgBuilders';

/* ============================================================================
 * STIMULUS PANEL WRAPPERS FOR SKD SESI 5
 * ============================================================================ */

export function buildS5AnalogyPanel(
  c1: string,
  c2: string,
  c3: string,
  aria: string,
  defs = ''
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  return `<svg viewBox="0 0 420 100" width="420" height="100" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">${defsTag}
    <rect x="6" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c1}
    <text x="96" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>
    <rect x="110" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c2}
    <text x="208" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#A62626">::</text>
    <rect x="230" y="12" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${c3}
    <text x="320" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#171A1F">:</text>
    <rect x="334" y="12" width="76" height="76" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="372" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

export function buildS5SerialPanel(
  cells: [string, string, string, string],
  aria: string
): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  const xs = [8, 95, 182, 269];
  const boxes = cells
    .map(
      (inner, idx) =>
        `<rect x="${xs[idx]}" y="10" width="74" height="74" rx="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${inner}`
    )
    .join('');
  return `<svg viewBox="0 0 440 96" width="440" height="96" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">
    ${boxes}
    <rect x="356" y="10" width="74" height="74" rx="5" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="393" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

export function buildS5Matrix3x3Panel(cells8: string[], aria: string): string {
  const safeAria = aria.replace(/"/g, '&quot;');
  return `<svg viewBox="0 0 270 270" width="270" height="270" role="img" aria-label="${safeAria}" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="6" width="258" height="258" rx="8" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="92" y1="6" x2="92" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="178" y1="6" x2="178" y2="264" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="6" y1="92" x2="264" y2="92" stroke="#B4AA99" stroke-width="1.5"/>
    <line x1="6" y1="178" x2="264" y2="178" stroke="#B4AA99" stroke-width="1.5"/>
    ${cells8.join('')}
    <rect x="186" y="186" width="70" height="70" rx="6" fill="#F2ECE1" stroke="#A62626" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="221" y="230" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="28" font-weight="700" fill="#A62626">?</text>
  </svg>`;
}

/* ============================================================================
 * HELPER GEOMETRY GENERATOR: STAR POLYGON POINTS
 * ============================================================================ */

function starPolygonPoints(
  points: number,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngleDeg = -90
): string {
  const coords: string[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const rad = ((startAngleDeg + (360 / total) * i) * Math.PI) / 180;
    coords.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return coords.join(' ');
}

/* ============================================================================
 * 1. S5-TIU-27 (ANALOGI 1): BINTANG / POLIGON BERSARANG + INVERSI TITIK
 * ============================================================================ */

export type NestedStarShape = 'star4' | 'star5' | 'pentagon' | 'hexagon';

function renderStarPolyShape(
  shape: NestedStarShape,
  cx: number,
  cy: number,
  radius: number,
  fill: string,
  strokeWidth: number
): string {
  let pts = '';
  if (shape === 'star4') {
    pts = starPolygonPoints(4, cx, cy, radius, radius * 0.54, -90);
  } else if (shape === 'star5') {
    pts = starPolygonPoints(5, cx, cy, radius, radius * 0.54, -90);
  } else if (shape === 'pentagon') {
    pts = regularPolygonPoints(5, cx, cy, radius, -90);
  } else {
    pts = regularPolygonPoints(6, cx, cy, radius, -90);
  }
  return `<polygon points="${pts}" fill="${fill}" stroke="#171A1F" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

export function drawNestedStarPoly(
  cx: number,
  cy: number,
  outerShape: NestedStarShape,
  innerShape: NestedStarShape,
  outerFilled: boolean,
  innerFilled: boolean,
  dotPos: 'inside' | 'outside'
): string {
  const outerFill = outerFilled ? '#0074D9' : '#FFFDF9';
  const innerFill = innerFilled ? '#0074D9' : '#FFFDF9';
  const outerEl = renderStarPolyShape(outerShape, cx, cy, 27, outerFill, 2);
  const innerEl = renderStarPolyShape(innerShape, cx, cy, 10.8, innerFill, 1.6);
  const dotEl =
    dotPos === 'inside'
      ? `<circle cx="${cx}" cy="${cy}" r="4.1" fill="#A62626" stroke="#FFFDF9" stroke-width="1.2"/>`
      : `<circle cx="${cx + 24}" cy="${cy - 24}" r="4.3" fill="#A62626" stroke="#171A1F" stroke-width="1.2"/>`;
  return `${outerEl}${innerEl}${dotEl}`;
}

export function optNestedStarPoly(
  outerShape: NestedStarShape,
  innerShape: NestedStarShape,
  outerFilled: boolean,
  innerFilled: boolean,
  dotPos: 'inside' | 'outside',
  label: string
): string {
  return wrapOptSvg(
    drawNestedStarPoly(42, 42, outerShape, innerShape, outerFilled, innerFilled, dotPos),
    label
  );
}

/* ============================================================================
 * 2. S5-TIU-28 (ANALOGI 2): REFLEKSI VERTIKAL KURVA BUSUR + GESER BILAH ARSIRAN
 * ============================================================================ */

export function buildHatchPatternDef(uid: string, strokeColor: string): string {
  return `<pattern id="${uid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${strokeColor}" stroke-width="2.2"/></pattern>`;
}

export function drawArcHatchBar(
  cx: number,
  cy: number,
  arcDir: 'up' | 'down',
  dotSide: 'left' | 'right',
  strokeColor: string,
  hatchSlot: 0 | 1 | 2,
  hatchUid: string
): string {
  // Upper zone: curved arch (dome 'up' or bowl 'down') with anchor bead on left/right tip
  const arcBaseY = arcDir === 'up' ? cy - 2 : cy - 18;
  const arcCtrlY = arcDir === 'up' ? cy - 30 : cy + 10;
  const xL = cx - 20;
  const xR = cx + 20;
  const dotX = dotSide === 'left' ? xL : xR;
  const arcPath = `<path d="M ${xL},${arcBaseY} Q ${cx},${arcCtrlY} ${xR},${arcBaseY}" fill="none" stroke="${strokeColor}" stroke-width="3.4" stroke-linecap="round"/>`;
  const midGuide = `<line x1="${cx - 24}" y1="${cy - 10}" x2="${cx + 24}" y2="${cy - 10}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 2"/>`;
  const tipDot = `<circle cx="${dotX}" cy="${arcBaseY}" r="4.6" fill="#171A1F"/>`;

  // Lower zone: 3-compartment strip (width 54 = 3 x 18, height 12) with 1 hatched slot
  const stripX = cx - 27;
  const stripY = cy + 14;
  const slotW = 18;
  const slotH = 12;
  const hatchX = stripX + hatchSlot * slotW;
  const strip = `
    <rect x="${stripX}" y="${stripY}" width="54" height="${slotH}" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.6"/>
    <rect x="${hatchX}" y="${stripY}" width="${slotW}" height="${slotH}" fill="url(#${hatchUid})" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="${stripX + slotW}" y1="${stripY}" x2="${stripX + slotW}" y2="${stripY + slotH}" stroke="#171A1F" stroke-width="1.4"/>
    <line x1="${stripX + slotW * 2}" y1="${stripY}" x2="${stripX + slotW * 2}" y2="${stripY + slotH}" stroke="#171A1F" stroke-width="1.4"/>
  `;
  return `${midGuide}${arcPath}${tipDot}${strip}`;
}

export function optArcHatchBar(
  arcDir: 'up' | 'down',
  dotSide: 'left' | 'right',
  strokeColor: string,
  hatchSlot: 0 | 1 | 2,
  hatchUid: string,
  label: string
): string {
  return wrapOptSvg(
    drawArcHatchBar(42, 42, arcDir, dotSide, strokeColor, hatchSlot, hatchUid),
    label,
    buildHatchPatternDef(hatchUid, strokeColor)
  );
}

/* ============================================================================
 * 3. S5-TIU-29 (ANALOGI 3): TRANSLASI DIAGONAL & ROTASI BLOK HURUF-L BERWARNA
 * ============================================================================ */

export type QuadrantCorner = 'TL' | 'TR' | 'BR' | 'BL';

export function drawLBlockCell(
  cx: number,
  cy: number,
  corner: QuadrantCorner,
  angleDeg: 0 | 90 | 180 | 270,
  blockColor: string
): string {
  const half = 28;
  const offset = 14;
  const centerMap: Record<QuadrantCorner, [number, number]> = {
    TL: [cx - offset, cy - offset],
    TR: [cx + offset, cy - offset],
    BR: [cx + offset, cy + offset],
    BL: [cx - offset, cy + offset],
  };
  const [qx, qy] = centerMap[corner];
  // Asymmetric L-polyomino (3 unit cells of 8x8 centered around (0,0) -> spans [-8, +8])
  const lShape = `<path d="M -8,-8 H 0 V 0 H 8 V 8 H -8 Z" fill="${blockColor}" stroke="#171A1F" stroke-width="1.6" stroke-linejoin="round"/>`;
  return `
    <rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" fill="none" stroke="#CBD5E1" stroke-width="1.3"/>
    <line x1="${cx}" y1="${cy - half}" x2="${cx}" y2="${cy + half}" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="${cx - half}" y1="${cy}" x2="${cx + half}" y2="${cy}" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3 2"/>
    <g transform="translate(${qx},${qy}) rotate(${angleDeg})">${lShape}</g>
  `;
}

export function optLBlockCell(
  corner: QuadrantCorner,
  angleDeg: 0 | 90 | 180 | 270,
  blockColor: string,
  label: string
): string {
  return wrapOptSvg(drawLBlockCell(42, 42, corner, angleDeg, blockColor), label);
}

/* ============================================================================
 * 4. S5-TIU-30 (SERIAL 1): KOMPAS JARUM GANDA (+45° CW BIRU & -90° CCW MERAH)
 * ============================================================================ */

export function drawDualCompass(
  cx: number,
  cy: number,
  blueAngleDeg: number,
  redAngleDeg: number
): string {
  const r = 25;
  const ticks = Array.from({ length: 8 }, (_, idx) => {
    const rad = ((idx * 45 - 90) * Math.PI) / 180;
    const isCardinal = idx % 2 === 0;
    const rIn = isCardinal ? r - 4.5 : r - 2.8;
    const x1 = (cx + rIn * Math.cos(rad)).toFixed(1);
    const y1 = (cy + rIn * Math.sin(rad)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad)).toFixed(1);
    const y2 = (cy + r * Math.sin(rad)).toFixed(1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94A3B8" stroke-width="${isCardinal ? 1.8 : 1.1}"/>`;
  }).join('');

  // Long Blue Arrow (points up at 0 deg)
  const blueNeedle = `
    <g transform="translate(${cx},${cy}) rotate(${blueAngleDeg})">
      <line x1="0" y1="0" x2="0" y2="-16" stroke="#0074D9" stroke-width="3" stroke-linecap="round"/>
      <polygon points="0,-23 4.8,-14 -4.8,-14" fill="#0074D9"/>
    </g>
  `;

  // Short Red Pin-Needle with circular tip (points up at 0 deg)
  const redNeedle = `
    <g transform="translate(${cx},${cy}) rotate(${redAngleDeg})">
      <line x1="0" y1="0" x2="0" y2="-11" stroke="#A62626" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="0" cy="-13" r="4" fill="#A62626" stroke="#FFFDF9" stroke-width="1"/>
    </g>
  `;

  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    ${ticks}
    ${blueNeedle}
    ${redNeedle}
    <circle cx="${cx}" cy="${cy}" r="3.2" fill="#171A1F"/>
  `;
}

export function optDualCompass(
  blueAngleDeg: number,
  redAngleDeg: number,
  label: string
): string {
  return wrapOptSvg(drawDualCompass(42, 42, blueAngleDeg, redAngleDeg), label);
}

/* ============================================================================
 * 5. S5-TIU-31 (SERIAL 2): JALUR KELILING PAPAN 9 PETAK + FLIP ISI
 * ============================================================================ */

const PERIMETER_CELLS: [number, number][] = [
  [0, 0], // 0: TL
  [1, 0], // 1: TC
  [2, 0], // 2: TR
  [2, 1], // 3: MR
  [2, 2], // 4: BR
  [1, 2], // 5: BC
  [0, 2], // 6: BL
  [0, 1], // 7: ML
];

export function drawGridPerimeterWalk(
  cx: number,
  cy: number,
  sqIndex: number,
  triIndex: number,
  sqFilled: boolean
): string {
  const cell = 18;
  const startX = cx - 27;
  const startY = cy - 27;

  const centerOf = (idx: number): [number, number] => {
    const [col, row] = PERIMETER_CELLS[((idx % 8) + 8) % 8];
    return [startX + col * cell + cell / 2, startY + row * cell + cell / 2];
  };

  const [sx, sy] = centerOf(sqIndex);
  const [tx, ty] = centerOf(triIndex);

  const sqEl = sqFilled
    ? `<rect x="${sx - 5.5}" y="${sy - 5.5}" width="11" height="11" rx="1.2" fill="#0074D9" stroke="#171A1F" stroke-width="1.3"/>`
    : `<rect x="${sx - 5.5}" y="${sy - 5.5}" width="11" height="11" rx="1.2" fill="#FFFDF9" stroke="#0074D9" stroke-width="2.2"/>`;

  const triEl = `<polygon points="${tx},${ty - 6} ${tx + 6},${ty + 5} ${tx - 6},${ty + 5}" fill="#A62626" stroke="#171A1F" stroke-width="1.1"/>`;

  return `
    <rect x="${startX}" y="${startY}" width="54" height="54" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>
    <rect x="${startX + cell}" y="${startY + cell}" width="${cell}" height="${cell}" fill="#EFECE4"/>
    <line x1="${startX + cell}" y1="${startY}" x2="${startX + cell}" y2="${startY + 54}" stroke="#B4AA99" stroke-width="1.1"/>
    <line x1="${startX + cell * 2}" y1="${startY}" x2="${startX + cell * 2}" y2="${startY + 54}" stroke="#B4AA99" stroke-width="1.1"/>
    <line x1="${startX}" y1="${startY + cell}" x2="${startX + 54}" y2="${startY + cell}" stroke="#B4AA99" stroke-width="1.1"/>
    <line x1="${startX}" y1="${startY + cell * 2}" x2="${startX + 54}" y2="${startY + cell * 2}" stroke="#B4AA99" stroke-width="1.1"/>
    ${sqEl}
    ${triEl}
  `;
}

export function optGridPerimeterWalk(
  sqIndex: number,
  triIndex: number,
  sqFilled: boolean,
  label: string
): string {
  return wrapOptSvg(drawGridPerimeterWalk(42, 42, sqIndex, triIndex, sqFilled), label);
}

/* ============================================================================
 * 6. S5-TIU-32 (SERIAL 3): PENAMBAHAN KELOPAK SUDUT 1..5 + PENANDA WARNA
 * ============================================================================ */

export function drawPetalGrowth(
  cx: number,
  cy: number,
  petalCount: number,
  coloredSlot: number,
  accentColor: '#0074D9' | '#A62626'
): string {
  const guides = Array.from({ length: 6 }, (_, i) => {
    const angle = i * 60;
    return `<g transform="translate(${cx},${cy}) rotate(${angle})"><ellipse cx="0" cy="-16" rx="4.6" ry="8.5" fill="none" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="2 2"/></g>`;
  }).join('');

  const petals = Array.from({ length: petalCount }, (_, i) => {
    const angle = i * 60;
    const isHighlighted = i === coloredSlot;
    const fill = isHighlighted ? accentColor : '#FFFDF9';
    return `<g transform="translate(${cx},${cy}) rotate(${angle})"><ellipse cx="0" cy="-16" rx="5.1" ry="9.2" fill="${fill}" stroke="#171A1F" stroke-width="1.8"/></g>`;
  }).join('');

  return `
    ${guides}
    ${petals}
    <circle cx="${cx}" cy="${cy}" r="5.2" fill="${accentColor}" stroke="#171A1F" stroke-width="1.6"/>
  `;
}

export function optPetalGrowth(
  petalCount: number,
  coloredSlot: number,
  accentColor: '#0074D9' | '#A62626',
  label: string
): string {
  return wrapOptSvg(drawPetalGrowth(42, 42, petalCount, coloredSlot, accentColor), label);
}

/* ============================================================================
 * 7. S5-TIU-33 (MATRIKS 1): XOR GARIS ORTOGONAL, DIAGONAL & BERLIAN TENGAH
 * ============================================================================ */

export type OctaElement = 'H' | 'V' | 'D1' | 'D2' | 'BOX';

export function drawOctaXorCell(cx: number, cy: number, elems: OctaElement[]): string {
  const has = (e: OctaElement) => elems.includes(e);
  const parts: string[] = [];

  if (has('D1')) {
    parts.push(
      `<line x1="${cx - 19}" y1="${cy - 19}" x2="${cx + 19}" y2="${cy + 19}" stroke="#0074D9" stroke-width="3" stroke-linecap="round"/>`
    );
  }
  if (has('D2')) {
    parts.push(
      `<line x1="${cx + 19}" y1="${cy - 19}" x2="${cx - 19}" y2="${cy + 19}" stroke="#0074D9" stroke-width="3" stroke-linecap="round"/>`
    );
  }
  if (has('H')) {
    parts.push(
      `<line x1="${cx - 22}" y1="${cy}" x2="${cx + 22}" y2="${cy}" stroke="#171A1F" stroke-width="3" stroke-linecap="round"/>`
    );
  }
  if (has('V')) {
    parts.push(
      `<line x1="${cx}" y1="${cy - 22}" x2="${cx}" y2="${cy + 22}" stroke="#171A1F" stroke-width="3" stroke-linecap="round"/>`
    );
  }
  if (has('BOX')) {
    parts.push(
      `<polygon points="${cx},${cy - 9} ${cx + 9},${cy} ${cx},${cy + 9} ${cx - 9},${cy}" fill="#FFFDF9" stroke="#A62626" stroke-width="2.4"/>`
    );
  }

  return `
    <circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="#CBD5E1" stroke-width="1.3"/>
    ${parts.join('')}
  `;
}

export function optOctaXorCell(elems: OctaElement[], label: string): string {
  return wrapOptSvg(drawOctaXorCell(42, 42, elems), label);
}

/* ============================================================================
 * 8. S5-TIU-34 (MATRIKS 2): ROTASI PANAH PROGRESIF + PENJUMLAHAN TITIK KOLOM
 * ============================================================================ */

export function drawArrowBeadCell(
  cx: number,
  cy: number,
  arrowAngleDeg: number,
  beadCount: number
): string {
  const spacing = beadCount >= 6 ? 8.2 : 9.2;
  const startX = cx - ((beadCount - 1) * spacing) / 2;
  const beads = Array.from({ length: beadCount }, (_, i) => {
    const bx = (startX + i * spacing).toFixed(1);
    return `<rect x="${(Number(bx) - 3.2).toFixed(1)}" y="${cy + 16}" width="6.4" height="6.4" rx="1.2" fill="#A62626"/>`;
  }).join('');

  return `
    <circle cx="${cx}" cy="${cy - 7}" r="17" fill="#FFFDF9" stroke="#0074D9" stroke-width="2"/>
    <g transform="translate(${cx},${cy - 7}) rotate(${arrowAngleDeg})">
      <line x1="0" y1="10" x2="0" y2="-5" stroke="#171A1F" stroke-width="3" stroke-linecap="round"/>
      <polygon points="0,-13 6.2,-3 -6.2,-3" fill="#171A1F"/>
    </g>
    <line x1="${cx - 24}" y1="${cy + 19.2}" x2="${cx + 24}" y2="${cy + 19.2}" stroke="#CBD5E1" stroke-width="1.2"/>
    ${beads}
  `;
}

export function optArrowBeadCell(
  arrowAngleDeg: number,
  beadCount: number,
  label: string
): string {
  return wrapOptSvg(drawArrowBeadCell(42, 42, arrowAngleDeg, beadCount), label);
}

/* ============================================================================
 * 9. S5-TIU-35 (MATRIKS 3): LATIN SQUARE PERISAI / KAPSUL / OKTAGON x GARIS x WARNA
 * ============================================================================ */

export type EmblemFrame = 'shield' | 'capsule' | 'octagon';
export type EmblemLines = 'vertical' | 'horizontal' | 'cross';
export type EmblemColor = '#0074D9' | '#A62626' | '#1E7A4C';

export function drawEmblemMatrixCell(
  cx: number,
  cy: number,
  frame: EmblemFrame,
  lines: EmblemLines,
  color: EmblemColor
): string {
  let frameEl = '';
  if (frame === 'shield') {
    frameEl = `<path d="M ${cx - 20},${cy - 22} H ${cx + 20} V ${cy - 3} C ${cx + 20},${cy + 11} ${cx + 10},${cy + 20} ${cx},${cy + 24} C ${cx - 10},${cy + 20} ${cx - 20},${cy + 11} ${cx - 20},${cy - 3} Z" fill="#FFFDF9" stroke="${color}" stroke-width="2.6" stroke-linejoin="round"/>`;
  } else if (frame === 'capsule') {
    frameEl = `<rect x="${cx - 16}" y="${cy - 24}" width="32" height="48" rx="16" fill="#FFFDF9" stroke="${color}" stroke-width="2.6"/>`;
  } else {
    frameEl = `<polygon points="${regularPolygonPoints(8, cx, cy, 23, 22.5)}" fill="#FFFDF9" stroke="${color}" stroke-width="2.6" stroke-linejoin="round"/>`;
  }

  let lineEl = '';
  if (lines === 'vertical') {
    lineEl = `
      <line x1="${cx - 5.5}" y1="${cy - 12}" x2="${cx - 5.5}" y2="${cy + 12}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="${cx + 5.5}" y1="${cy - 12}" x2="${cx + 5.5}" y2="${cy + 12}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
    `;
  } else if (lines === 'horizontal') {
    lineEl = `
      <line x1="${cx - 10}" y1="${cy - 5.5}" x2="${cx + 10}" y2="${cy - 5.5}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="${cx - 10}" y1="${cy + 5.5}" x2="${cx + 10}" y2="${cy + 5.5}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
    `;
  } else {
    lineEl = `
      <line x1="${cx - 9}" y1="${cy - 9}" x2="${cx + 9}" y2="${cy + 9}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="${cx + 9}" y1="${cy - 9}" x2="${cx - 9}" y2="${cy + 9}" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>
    `;
  }

  return `${frameEl}${lineEl}`;
}

export function optEmblemMatrixCell(
  frame: EmblemFrame,
  lines: EmblemLines,
  color: EmblemColor,
  label: string
): string {
  return wrapOptSvg(drawEmblemMatrixCell(42, 42, frame, lines, color), label);
}

/* ============================================================================
 * PREBUILT 9 STIMULUS PANELS FOR SKD SESI 5 (s5-tiu-27 .. s5-tiu-35)
 * ============================================================================ */

export const S5_ANALOGY_1_SVG = buildS5AnalogyPanel(
  drawNestedStarPoly(44, 50, 'hexagon', 'star4', false, true, 'inside'),
  drawNestedStarPoly(148, 50, 'star4', 'hexagon', true, false, 'outside'),
  drawNestedStarPoly(268, 50, 'pentagon', 'star5', true, false, 'outside'),
  'Analogi figural bintang dan poligon bersarang: tukar bentuk luar-dalam, inversi warna isi, dan pindahkan titik merah antara pusat dalam dan sudut luar'
);

export const S5_ANALOGY_2_SVG = buildS5AnalogyPanel(
  drawArcHatchBar(44, 50, 'up', 'left', '#0074D9', 0, 's5-q28-stim-1'),
  drawArcHatchBar(148, 50, 'down', 'left', '#0074D9', 1, 's5-q28-stim-2'),
  drawArcHatchBar(268, 50, 'down', 'right', '#A62626', 1, 's5-q28-stim-3'),
  'Analogi figural refleksi vertikal kurva busur dan pergeseran satu petak ke kanan pada bilah arsiran diagonal',
  [
    buildHatchPatternDef('s5-q28-stim-1', '#0074D9'),
    buildHatchPatternDef('s5-q28-stim-2', '#0074D9'),
    buildHatchPatternDef('s5-q28-stim-3', '#A62626'),
  ].join('')
);

export const S5_ANALOGY_3_SVG = buildS5AnalogyPanel(
  drawLBlockCell(44, 50, 'TL', 0, '#0074D9'),
  drawLBlockCell(148, 50, 'BR', 90, '#A62626'),
  drawLBlockCell(268, 50, 'TR', 180, '#A62626'),
  'Analogi figural blok huruf-L berwarna: berpindah ke kuadran diagonal berlawanan, berputar 90 derajat searah jarum jam, dan bertukar warna biru-merah'
);

export const S5_SERIAL_1_SVG = buildS5SerialPanel(
  [
    drawDualCompass(45, 47, 0, 90),
    drawDualCompass(132, 47, 45, 0),
    drawDualCompass(219, 47, 90, 270),
    drawDualCompass(306, 47, 135, 180),
  ],
  'Serial figural 4 langkah kompas jarum ganda: panah biru panjang berputar 45 derajat searah jarum jam dan jarum merah pendek berputar 90 derajat berlawanan jarum jam'
);

export const S5_SERIAL_2_SVG = buildS5SerialPanel(
  [
    drawGridPerimeterWalk(45, 47, 0, 5, true),
    drawGridPerimeterWalk(132, 47, 2, 4, false),
    drawGridPerimeterWalk(219, 47, 4, 3, true),
    drawGridPerimeterWalk(306, 47, 6, 2, false),
  ],
  'Serial figural 4 langkah papan sembilan petak: persegi biru melangkah dua petak searah jarum jam dengan isi bergantian dan segitiga merah melangkah satu petak berlawanan jarum jam'
);

export const S5_SERIAL_3_SVG = buildS5SerialPanel(
  [
    drawPetalGrowth(45, 47, 1, 0, '#0074D9'),
    drawPetalGrowth(132, 47, 2, 1, '#A62626'),
    drawPetalGrowth(219, 47, 3, 2, '#0074D9'),
    drawPetalGrowth(306, 47, 4, 3, '#A62626'),
  ],
  'Serial figural 4 langkah pertumbuhan kelopak: jumlah kelopak bertambah dari 1 menjadi 4 searah jarum jam dengan warna penanda pada kelopak terbaru bergantian biru dan merah'
);

export const S5_MATRIX_1_SVG = buildS5Matrix3x3Panel(
  [
    drawOctaXorCell(49, 49, ['H', 'D1']),
    drawOctaXorCell(135, 49, ['H', 'V', 'D2']),
    drawOctaXorCell(221, 49, ['V', 'D1', 'D2']),
    drawOctaXorCell(49, 135, ['V', 'BOX']),
    drawOctaXorCell(135, 135, ['H', 'D1', 'BOX']),
    drawOctaXorCell(221, 135, ['H', 'V', 'D1']),
    drawOctaXorCell(49, 221, ['H', 'V', 'D1', 'BOX']),
    drawOctaXorCell(135, 221, ['V', 'D1', 'D2', 'BOX']),
  ],
  'Matriks figural 3x3 operasi XOR: garis ortogonal hitam, garis diagonal biru, dan belah ketupat merah yang muncul pada kedua sel saling meniadakan sedangkan yang tunggal dipertahankan'
);

export const S5_MATRIX_2_SVG = buildS5Matrix3x3Panel(
  [
    drawArrowBeadCell(49, 49, 0, 1),
    drawArrowBeadCell(135, 49, 45, 1),
    drawArrowBeadCell(221, 49, 90, 2),
    drawArrowBeadCell(49, 135, 90, 1),
    drawArrowBeadCell(135, 135, 135, 2),
    drawArrowBeadCell(221, 135, 180, 3),
    drawArrowBeadCell(49, 221, 180, 2),
    drawArrowBeadCell(135, 221, 225, 3),
  ],
  'Matriks figural 3x3 rotasi panah progresif 45 derajat searah jarum jam per kolom dan 90 derajat per baris disertai penjumlahan kotak merah sel pertama ditambah sel kedua sama dengan sel ketiga'
);

export const S5_MATRIX_3_SVG = buildS5Matrix3x3Panel(
  [
    drawEmblemMatrixCell(49, 49, 'shield', 'vertical', '#0074D9'),
    drawEmblemMatrixCell(135, 49, 'capsule', 'horizontal', '#A62626'),
    drawEmblemMatrixCell(221, 49, 'octagon', 'cross', '#1E7A4C'),
    drawEmblemMatrixCell(49, 135, 'capsule', 'cross', '#A62626'),
    drawEmblemMatrixCell(135, 135, 'octagon', 'vertical', '#1E7A4C'),
    drawEmblemMatrixCell(221, 135, 'shield', 'horizontal', '#0074D9'),
    drawEmblemMatrixCell(49, 221, 'octagon', 'horizontal', '#1E7A4C'),
    drawEmblemMatrixCell(135, 221, 'shield', 'cross', '#0074D9'),
  ],
  'Matriks figural 3x3 Latin Square tiga atribut: bingkai perisai, kapsul, dan oktagon; pola garis vertikal, horizontal, dan silang; serta warna biru, merah, dan hijau'
);
