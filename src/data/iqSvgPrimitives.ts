/**
 * Deterministic, dark-mode-safe SVG geometric primitives for LokaUji Real IQ Test
 * (Raven/Mensa 3x3 Progressive Matrices + CFIT 4-Subtest Visual Items).
 *
 * Every cell operates in canonical 0..100 x 0..100 coordinate space inside
 * a crisp high-contrast white paper tile so lines, hollow/solid/striped fills,
 * and spatial topology remain unambiguous in both Light and Dark Mode.
 */

export type IqShapeKind =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'cross'
  | 'star'
  | 'arrow'
  | 'lshape'
  | 'semicircle'
  | 'hourglass';

export type IqFillStyle = 'hollow' | 'solid' | 'striped' | 'accent';

const INK = '#0f172a';
const ACCENT = '#2563eb';
const ACCENT_SOFT = '#dbeafe';
const EMERALD = '#059669';
const EMERALD_BG = '#ecfdf5';
const ROSE = '#dc2626';

export const IQ_SVG_DEFS = `<defs>
  <pattern id="iqHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="7" height="7" fill="#ffffff"/>
    <line x1="0" y1="0" x2="0" y2="7" stroke="#334155" stroke-width="2.4"/>
  </pattern>
  <pattern id="iqHatchBlue" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="7" height="7" fill="#eff6ff"/>
    <line x1="0" y1="0" x2="0" y2="7" stroke="#2563eb" stroke-width="2.2"/>
  </pattern>
</defs>`;

function fillAttr(style: IqFillStyle): string {
  switch (style) {
    case 'solid':
      return INK;
    case 'striped':
      return 'url(#iqHatch)';
    case 'accent':
      return ACCENT;
    case 'hollow':
    default:
      return '#ffffff';
  }
}

function strokeAttr(style: IqFillStyle): string {
  return style === 'accent' ? '#1d4ed8' : INK;
}

function regularPolygonPoints(
  cx: number,
  cy: number,
  r: number,
  sides: number,
  startDeg = -90
): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const rad = ((startDeg + (360 * i) / sides) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function starPoints(cx: number, cy: number, outerR: number, innerR: number, points = 5): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = ((-90 + (180 * i) / points) * Math.PI) / 180;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** Draw a canonical geometric shape inside 0..100 cell space */
export function drawShape(
  kind: IqShapeKind,
  cx: number,
  cy: number,
  r: number,
  fillStyle: IqFillStyle = 'hollow',
  angleDeg = 0,
  strokeWidth = 2.8
): string {
  const fill = fillAttr(fillStyle);
  const stroke = strokeAttr(fillStyle);
  const tf = angleDeg ? ` transform="rotate(${angleDeg} ${cx} ${cy})"` : '';

  switch (kind) {
    case 'circle':
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${tf}/>`;
    case 'square':
      return `<rect x="${(cx - r * 0.86).toFixed(1)}" y="${(cy - r * 0.86).toFixed(1)}" width="${(r * 1.72).toFixed(1)}" height="${(r * 1.72).toFixed(1)}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${tf}/>`;
    case 'triangle':
      return `<polygon points="${regularPolygonPoints(cx, cy + r * 0.1, r * 1.05, 3, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${tf}/>`;
    case 'diamond':
      return `<polygon points="${cx},${cy - r} ${cx + r * 0.82},${cy} ${cx},${cy + r} ${cx - r * 0.82},${cy}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${tf}/>`;
    case 'pentagon':
      return `<polygon points="${regularPolygonPoints(cx, cy + r * 0.06, r, 5, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${tf}/>`;
    case 'hexagon':
      return `<polygon points="${regularPolygonPoints(cx, cy, r, 6, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${tf}/>`;
    case 'star':
      return `<polygon points="${starPoints(cx, cy + 1, r * 1.05, r * 0.46, 5)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.85}" stroke-linejoin="round"${tf}/>`;
    case 'cross': {
      const t = r * 0.34;
      const d = [
        `M ${cx - t} ${cy - r}`,
        `H ${cx + t} V ${cy - t} H ${cx + r} V ${cy + t}`,
        `H ${cx + t} V ${cy + r} H ${cx - t} V ${cy + t}`,
        `H ${cx - r} V ${cy - t} H ${cx - t} Z`,
      ].join(' ');
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.85}" stroke-linejoin="round"${tf}/>`;
    }
    case 'arrow': {
      // Upward-pointing bold arrow at angleDeg=0
      const d = [
        `M ${cx} ${cy - r}`,
        `L ${cx + r * 0.82} ${cy - r * 0.08}`,
        `H ${cx + r * 0.32} V ${cy + r}`,
        `H ${cx - r * 0.32} V ${cy - r * 0.08}`,
        `H ${cx - r * 0.82} Z`,
      ].join(' ');
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.85}" stroke-linejoin="round"${tf}/>`;
    }
    case 'lshape': {
      // Asymmetric L-chevron (great for rotation vs chirality/reflection)
      const d = [
        `M ${cx - r * 0.75} ${cy - r * 0.85}`,
        `H ${cx - r * 0.15} V ${cy + r * 0.25}`,
        `H ${cx + r * 0.82} V ${cy + r * 0.85}`,
        `H ${cx - r * 0.75} Z`,
      ].join(' ');
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.85}" stroke-linejoin="round"${tf}/>`;
    }
    case 'semicircle': {
      const d = `M ${cx - r} ${cy + r * 0.35} A ${r} ${r} 0 0 1 ${cx + r} ${cy + r * 0.35} Z`;
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"${tf}/>`;
    }
    case 'hourglass': {
      const d = `M ${cx - r * 0.8} ${cy - r * 0.85} H ${cx + r * 0.8} L ${cx} ${cy} L ${cx + r * 0.8} ${cy + r * 0.85} H ${cx - r * 0.8} L ${cx} ${cy} Z`;
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.85}" stroke-linejoin="round"${tf}/>`;
    }
  }
}

/** 3x3 internal sub-grid with active cell indices (0..8 row-major) */
export function drawMiniGrid3x3(
  activeIndices: number[],
  marker: 'square' | 'circle' | 'cross' = 'square',
  fillColor = INK,
  accentIndices: number[] = []
): string {
  const parts: string[] = [];
  const start = 14;
  const size = 24;
  const activeSet = new Set(activeIndices);
  const accentSet = new Set(accentIndices);

  for (let idx = 0; idx < 9; idx++) {
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    const x = start + c * size;
    const y = start + r * size;
    const isAct = activeSet.has(idx);
    const isAcc = accentSet.has(idx);

    parts.push(
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${
        isAct && marker === 'square' ? (isAcc ? ACCENT : fillColor) : '#f8fafc'
      }" stroke="#cbd5e1" stroke-width="1.3"/>`
    );

    if (isAct && marker === 'circle') {
      parts.push(
        `<circle cx="${x + size / 2}" cy="${y + size / 2}" r="7.5" fill="${isAcc ? ACCENT : fillColor}"/>`
      );
    } else if (isAct && marker === 'cross') {
      const col = isAcc ? ACCENT : fillColor;
      parts.push(
        `<line x1="${x + 5}" y1="${y + 5}" x2="${x + size - 5}" y2="${y + size - 5}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>` +
          `<line x1="${x + size - 5}" y1="${y + 5}" x2="${x + 5}" y2="${y + size - 5}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`
      );
    }
  }

  parts.push(`<rect x="${start}" y="${start}" width="${size * 3}" height="${size * 3}" fill="none" stroke="${INK}" stroke-width="2.2"/>`);
  return parts.join('');
}

/**
 * 8-bit canonical segment lattice for true Raven APM UNION / XOR / AND operations.
 * Bit 0 (1):   Top edge        (18,18)-(82,18)
 * Bit 1 (2):   Right edge      (82,18)-(82,82)
 * Bit 2 (4):   Bottom edge     (18,82)-(82,82)
 * Bit 3 (8):   Left edge       (18,18)-(18,82)
 * Bit 4 (16):  Main diag       (18,18)-(82,82)
 * Bit 5 (32):  Anti diag       (82,18)-(18,82)
 * Bit 6 (64):  Horiz midline   (18,50)-(82,50)
 * Bit 7 (128): Vert midline    (50,18)-(50,82)
 */
const SEGMENT_COORDS: [number, number, number, number][] = [
  [18, 18, 82, 18],
  [82, 18, 82, 82],
  [18, 82, 82, 82],
  [18, 18, 18, 82],
  [18, 18, 82, 82],
  [82, 18, 18, 82],
  [18, 50, 82, 50],
  [50, 18, 50, 82],
];

export function drawSegmentLattice(mask: number, strokeColor = INK, showAnchors = true): string {
  const parts: string[] = [];
  // Faint guide square for spatial alignment
  parts.push(
    `<rect x="18" y="18" width="64" height="64" fill="none" stroke="#e2e8f0" stroke-width="1.2" stroke-dasharray="3 3"/>`
  );
  for (let bit = 0; bit < 8; bit++) {
    if (mask & (1 << bit)) {
      const [x1, y1, x2, y2] = SEGMENT_COORDS[bit];
      parts.push(
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeColor}" stroke-width="4.2" stroke-linecap="round"/>`
      );
    }
  }
  if (showAnchors) {
    const anchors: [number, number][] = [
      [18, 18],
      [82, 18],
      [82, 82],
      [18, 82],
      [50, 50],
    ];
    for (const [ax, ay] of anchors) {
      parts.push(`<circle cx="${ax}" cy="${ay}" r="3.4" fill="${strokeColor}"/>`);
    }
  }
  return parts.join('');
}

/** 8-position radial dial (0=N, 1=NE, 2=E, 3=SE, 4=S, 5=SW, 6=W, 7=NW) */
export function drawClockDial(shortStep: number, longStep?: number): string {
  const parts: string[] = [];
  parts.push(`<circle cx="50" cy="50" r="36" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`);
  for (let i = 0; i < 8; i++) {
    const rad = ((-90 + i * 45) * Math.PI) / 180;
    const x1 = 50 + 30 * Math.cos(rad);
    const y1 = 50 + 30 * Math.sin(rad);
    const x2 = 50 + 36 * Math.cos(rad);
    const y2 = 50 + 36 * Math.sin(rad);
    parts.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#94a3b8" stroke-width="${i % 2 === 0 ? 2 : 1.2}"/>`
    );
  }
  if (longStep !== undefined) {
    const radL = ((-90 + ((longStep % 8) + 8) % 8 * 45) * Math.PI) / 180;
    const lx = 50 + 29 * Math.cos(radL);
    const ly = 50 + 29 * Math.sin(radL);
    parts.push(
      `<line x1="50" y1="50" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="${ACCENT}" stroke-width="3.2" stroke-linecap="round"/>`
    );
    parts.push(`<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.8" fill="${ACCENT}"/>`);
  }
  const radS = ((-90 + ((shortStep % 8) + 8) % 8 * 45) * Math.PI) / 180;
  const sx = 50 + 21 * Math.cos(radS);
  const sy = 50 + 21 * Math.sin(radS);
  parts.push(
    `<line x1="50" y1="50" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/>`
  );
  parts.push(`<circle cx="50" cy="50" r="4.5" fill="${INK}"/>`);
  return parts.join('');
}

/** Crisp dice/constellation dot count (1..9) */
export function drawDotConstellation(
  count: number,
  fillStyle: IqFillStyle = 'solid',
  dotRadius = 7.5
): string {
  const layouts: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [[30, 50], [70, 50]],
    3: [[26, 66], [50, 30], [74, 66]],
    4: [[30, 30], [70, 30], [30, 70], [70, 70]],
    5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]],
    6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]],
    7: [[26, 24], [74, 24], [26, 50], [50, 50], [74, 50], [26, 76], [74, 76]],
    8: [[24, 24], [50, 24], [76, 24], [24, 50], [76, 50], [24, 76], [50, 76], [76, 76]],
    9: [[24, 24], [50, 24], [76, 24], [24, 50], [50, 50], [76, 50], [24, 76], [50, 76], [76, 76]],
  };
  const coords = layouts[Math.max(1, Math.min(9, count))] ?? layouts[1];
  return coords
    .map(([x, y]) => drawShape('circle', x, y, dotRadius, fillStyle, 0, 2.2))
    .join('');
}

/** Draw repeated small shapes cleanly arranged */
export function drawShapeMulti(
  kind: IqShapeKind,
  count: number,
  fillStyle: IqFillStyle = 'hollow',
  angleDeg = 0
): string {
  const clamped = Math.max(1, Math.min(4, count));
  if (clamped === 1) {
    return drawShape(kind, 50, 50, 26, fillStyle, angleDeg, 2.8);
  }
  if (clamped === 2) {
    return (
      drawShape(kind, 31, 50, 17, fillStyle, angleDeg, 2.4) +
      drawShape(kind, 69, 50, 17, fillStyle, angleDeg, 2.4)
    );
  }
  if (clamped === 3) {
    return (
      drawShape(kind, 50, 28, 14.5, fillStyle, angleDeg, 2.2) +
      drawShape(kind, 29, 66, 14.5, fillStyle, angleDeg, 2.2) +
      drawShape(kind, 71, 66, 14.5, fillStyle, angleDeg, 2.2)
    );
  }
  return (
    drawShape(kind, 31, 31, 14, fillStyle, angleDeg, 2.2) +
    drawShape(kind, 69, 31, 14, fillStyle, angleDeg, 2.2) +
    drawShape(kind, 31, 69, 14, fillStyle, angleDeg, 2.2) +
    drawShape(kind, 69, 69, 14, fillStyle, angleDeg, 2.2)
  );
}

/** Draw nested/concentric shapes (outer + inner) */
export function drawNested(
  outer: IqShapeKind,
  outerFill: IqFillStyle,
  inner: IqShapeKind,
  innerFill: IqFillStyle,
  outerAngle = 0,
  innerAngle = 0
): string {
  return (
    drawShape(outer, 50, 50, 34, outerFill, outerAngle, 2.8) +
    drawShape(inner, 50, 50, 14, innerFill, innerAngle, 2.3)
  );
}

/** Draw central shape with orbiting satellite dot at 8 compass points (0=N..7=NW) */
export function drawOrbitSatellite(
  centerKind: IqShapeKind,
  centerFill: IqFillStyle,
  orbitPos: number,
  satFill: IqFillStyle = 'accent',
  secondOrbitPos?: number
): string {
  const parts: string[] = [];
  parts.push(`<circle cx="50" cy="50" r="35" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="3 3"/>`);
  parts.push(drawShape(centerKind, 50, 50, 18, centerFill, 0, 2.5));
  const rad1 = ((-90 + (((orbitPos % 8) + 8) % 8) * 45) * Math.PI) / 180;
  parts.push(
    drawShape('circle', Number((50 + 35 * Math.cos(rad1)).toFixed(1)), Number((50 + 35 * Math.sin(rad1)).toFixed(1)), 7, satFill, 0, 2)
  );
  if (secondOrbitPos !== undefined) {
    const rad2 = ((-90 + (((secondOrbitPos % 8) + 8) % 8) * 45) * Math.PI) / 180;
    parts.push(
      drawShape('square', Number((50 + 35 * Math.cos(rad2)).toFixed(1)), Number((50 + 35 * Math.sin(rad2)).toFixed(1)), 6.5, 'solid', 0, 2)
    );
  }
  return parts.join('');
}

/** Draw parallel lines or bars (1..5) */
export function drawBars(
  count: number,
  orientation: 'h' | 'v' | 'd1' | 'd2' = 'v',
  color = INK
): string {
  const n = Math.max(1, Math.min(6, count));
  const parts: string[] = [];
  const span = 56;
  const step = n === 1 ? 0 : span / (n - 1);
  const start = n === 1 ? 50 : 22;

  for (let i = 0; i < n; i++) {
    const p = start + i * step;
    if (orientation === 'v') {
      parts.push(`<line x1="${p.toFixed(1)}" y1="20" x2="${p.toFixed(1)}" y2="80" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`);
    } else if (orientation === 'h') {
      parts.push(`<line x1="20" y1="${p.toFixed(1)}" x2="80" y2="${p.toFixed(1)}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`);
    } else if (orientation === 'd1') {
      const offset = (i - (n - 1) / 2) * 14;
      parts.push(`<line x1="${(24 + offset).toFixed(1)}" y1="76" x2="${(76 + offset).toFixed(1)}" y2="24" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>`);
    } else {
      const offset = (i - (n - 1) / 2) * 14;
      parts.push(`<line x1="${(24 + offset).toFixed(1)}" y1="24" x2="${(76 + offset).toFixed(1)}" y2="76" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>`);
    }
  }
  return parts.join('');
}

/** Quadrant pie/square with bitmask of 4 quadrants: 1=TL, 2=TR, 4=BR, 8=BL */
export function drawQuadrants(
  mask: number,
  mode: 'square' | 'circle' = 'square',
  fillColor = INK,
  accentMask = 0
): string {
  const parts: string[] = [];
  if (mode === 'square') {
    const rects: [number, number, number][] = [
      [18, 18, 1],
      [50, 18, 2],
      [50, 50, 4],
      [18, 50, 8],
    ];
    for (const [x, y, bit] of rects) {
      const filled = (mask & bit) !== 0;
      const isAcc = (accentMask & bit) !== 0;
      parts.push(
        `<rect x="${x}" y="${y}" width="32" height="32" fill="${
          filled ? (isAcc ? ACCENT : fillColor) : '#ffffff'
        }" stroke="${INK}" stroke-width="2.2"/>`
      );
    }
  } else {
    parts.push(`<circle cx="50" cy="50" r="34" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`);
    const slices: [string, number][] = [
      ['M 50 50 L 16 50 A 34 34 0 0 1 50 16 Z', 1], // TL
      ['M 50 50 L 50 16 A 34 34 0 0 1 84 50 Z', 2], // TR
      ['M 50 50 L 84 50 A 34 34 0 0 1 50 84 Z', 4], // BR
      ['M 50 50 L 50 84 A 34 34 0 0 1 16 50 Z', 8], // BL
    ];
    for (const [d, bit] of slices) {
      if (mask & bit) {
        const isAcc = (accentMask & bit) !== 0;
        parts.push(`<path d="${d}" fill="${isAcc ? ACCENT : fillColor}" stroke="${INK}" stroke-width="1.8"/>`);
      }
    }
    parts.push(`<line x1="16" y1="50" x2="84" y2="50" stroke="${INK}" stroke-width="2"/>`);
    parts.push(`<line x1="50" y1="16" x2="50" y2="84" stroke="${INK}" stroke-width="2"/>`);
  }
  return parts.join('');
}

/** Wrap a single 0..100 cell graphic into a standalone option SVG tile */
export function wrapOptionTile(cellContent: string, highlightEmerald = false): string {
  const bg = highlightEmerald ? EMERALD_BG : '#ffffff';
  const border = highlightEmerald ? EMERALD : '#cbd5e1';
  const sw = highlightEmerald ? 2.6 : 1.6;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Opsi pola visual">${IQ_SVG_DEFS}<rect x="2" y="2" width="96" height="96" rx="10" fill="${bg}" stroke="${border}" stroke-width="${sw}"/>${cellContent}</svg>`;
}

/**
 * Wrap 8 cell contents (row-major 0..7) into a crisp Raven 3x3 Matrix SVG.
 * If solvedCell is provided, renders the completed solution in cell (3,3) highlighted in emerald.
 */
export function renderMatrix3x3(cells: string[], solvedCell?: string): string {
  const cellSize = 96;
  const gap = 9;
  const pad = 10;
  const total = pad * 2 + cellSize * 3 + gap * 2; // 326
  const parts: string[] = [
    `<svg viewBox="0 0 ${total} ${total}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Matriks progresif 3 kali 3">`,
    IQ_SVG_DEFS,
    `<rect x="1" y="1" width="${total - 2}" height="${total - 2}" rx="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6"/>`,
  ];

  for (let idx = 0; idx < 9; idx++) {
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    const x = pad + c * (cellSize + gap);
    const y = pad + r * (cellSize + gap);

    if (idx < 8) {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`
      );
      parts.push(
        `<g transform="translate(${x} ${y}) scale(${(cellSize / 100).toFixed(4)})">${cells[idx]}</g>`
      );
    } else if (solvedCell) {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="9" fill="${EMERALD_BG}" stroke="${EMERALD}" stroke-width="3"/>`
      );
      parts.push(
        `<g transform="translate(${x} ${y}) scale(${(cellSize / 100).toFixed(4)})">${solvedCell}</g>`
      );
      parts.push(
        `<circle cx="${x + cellSize - 11}" cy="${y + 11}" r="8" fill="${EMERALD}"/>` +
          `<path d="M ${x + cellSize - 14.5} ${y + 11} L ${x + cellSize - 12} ${y + 13.5} L ${x + cellSize - 7.5} ${y + 8.5}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
      );
    } else {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="9" fill="${ACCENT_SOFT}" stroke="${ACCENT}" stroke-width="2.2" stroke-dasharray="6 4"/>`
      );
      parts.push(
        `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 13}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800" fill="${ACCENT}">?</text>`
      );
    }
  }

  parts.push('</svg>');
  return parts.join('');
}

/**
 * Wrap 4 sequential frames into a horizontal CFIT Series strip: [1] -> [2] -> [3] -> [4] -> [?]
 * When solvedFrame is provided, renders Frame 5 highlighted in emerald for visual explanation.
 */
export function renderSeriesStrip(frames: string[], solvedFrame?: string): string {
  const cellSize = 88;
  const arrowGap = 20;
  const padX = 12;
  const padY = 14;
  const totalW = padX * 2 + cellSize * 5 + arrowGap * 4; // 544
  const totalH = padY * 2 + cellSize; // 116

  const parts: string[] = [
    `<svg viewBox="0 0 ${totalW} ${totalH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Deret gambar progresif">`,
    IQ_SVG_DEFS,
    `<rect x="1" y="1" width="${totalW - 2}" height="${totalH - 2}" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5"/>`,
  ];

  for (let i = 0; i < 5; i++) {
    const x = padX + i * (cellSize + arrowGap);
    const y = padY;

    if (i < 4) {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`
      );
      parts.push(
        `<g transform="translate(${x} ${y}) scale(${(cellSize / 100).toFixed(4)})">${frames[i]}</g>`
      );
      // Small step number badge
      parts.push(
        `<text x="${x + 7}" y="${y + 13}" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#94a3b8">${i + 1}</text>`
      );
    } else if (solvedFrame) {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="8" fill="${EMERALD_BG}" stroke="${EMERALD}" stroke-width="2.8"/>`
      );
      parts.push(
        `<g transform="translate(${x} ${y}) scale(${(cellSize / 100).toFixed(4)})">${solvedFrame}</g>`
      );
      parts.push(
        `<circle cx="${x + cellSize - 10}" cy="${y + 10}" r="7.5" fill="${EMERALD}"/>` +
          `<path d="M ${x + cellSize - 13} ${y + 10} L ${x + cellSize - 10.8} ${y + 12.2} L ${x + cellSize - 7} ${y + 7.8}" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
      );
    } else {
      parts.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="8" fill="${ACCENT_SOFT}" stroke="${ACCENT}" stroke-width="2.2" stroke-dasharray="5 4"/>`
      );
      parts.push(
        `<text x="${x + cellSize / 2}" y="${y + cellSize / 2 + 12}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="34" font-weight="800" fill="${ACCENT}">?</text>`
      );
    }

    if (i < 4) {
      const ax1 = x + cellSize + 4;
      const ax2 = x + cellSize + arrowGap - 4;
      const ay = y + cellSize / 2;
      parts.push(
        `<line x1="${ax1}" y1="${ay}" x2="${ax2 - 3}" y2="${ay}" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>` +
          `<polygon points="${ax2},${ay} ${ax2 - 5},${ay - 4} ${ax2 - 5},${ay + 4}" fill="#64748b"/>`
      );
    }
  }

  parts.push('</svg>');
  return parts.join('');
}

/** Helper to draw a CFIT Topology reference/option card with geometric regions and optional target dot(s) */
export function wrapTopologyTile(
  shapesMarkup: string,
  dots?: { x: number; y: number; color?: 'red' | 'emerald' }[],
  highlightEmerald = false
): string {
  const dotMarkup = (dots ?? [])
    .map((d) => {
      const col = d.color === 'emerald' ? EMERALD : ROSE;
      const ring = d.color === 'emerald' ? 'rgba(5,150,105,0.28)' : 'rgba(220,38,38,0.24)';
      return (
        `<circle cx="${d.x}" cy="${d.y}" r="8.5" fill="${ring}"/>` +
        `<circle cx="${d.x}" cy="${d.y}" r="4.5" fill="${col}" stroke="#ffffff" stroke-width="1.4"/>`
      );
    })
    .join('');

  return wrapOptionTile(`${shapesMarkup}${dotMarkup}`, highlightEmerald);
}
