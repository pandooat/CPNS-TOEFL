/**
 * Composable, mathematically exact inline SVG builders for TIU Figural option cards (84x84)
 * and 3x3 Matrix / Analogy / Serial stimulus panels.
 * Every SVG uses unique pattern IDs when hatching is applied so multiple option cards
 * rendered simultaneously in the DOM never collide.
 */

export function wrapOptSvg(inner: string, ariaLabel: string, defs = ''): string {
  const safeLabel = ariaLabel.replace(/"/g, '&quot;');
  const defsTag = defs ? `<defs>${defs}</defs>` : '';
  return `<svg viewBox="0 0 84 84" width="84" height="84" role="img" aria-label="${safeLabel}" xmlns="http://www.w3.org/2000/svg">${defsTag}<rect x="4" y="4" width="76" height="76" rx="6" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.8"/>${inner}</svg>`;
}

/** Polygon vertex generator centered at (cx, cy) with radius r */
export function regularPolygonPoints(
  sides: number,
  cx: number,
  cy: number,
  r: number,
  startAngleDeg = -90
): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i += 1) {
    const rad = ((startAngleDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/* ---------------- TIU 2026 EXPANSION OPTION CARD BUILDERS ---------------- */

// Q16: Big arrow/circle outer + small circle/arrow inner
export function optArrowCircleSwap(params: {
  outer: 'arrow' | 'circle';
  outerFill: string;
  innerFill: string;
  arrowAngleDeg: number;
  label: string;
}): string {
  const { outer, outerFill, innerFill, arrowAngleDeg, label } = params;
  if (outer === 'arrow') {
    return wrapOptSvg(
      `<g transform="rotate(${arrowAngleDeg} 42 42)">
        <polygon points="42,14 68,44 54,44 54,68 30,68 30,44 16,44" fill="${outerFill}" stroke="#171A1F" stroke-width="2"/>
      </g>
      <circle cx="42" cy="42" r="9.5" fill="${innerFill}" stroke="#171A1F" stroke-width="1.8"/>`,
      label
    );
  }
  return wrapOptSvg(
    `<circle cx="42" cy="42" r="27" fill="${outerFill}" stroke="#171A1F" stroke-width="2"/>
    <g transform="rotate(${arrowAngleDeg} 42 42)">
      <polygon points="42,27 53,45 46,45 46,56 38,56 38,45 31,45" fill="${innerFill}" stroke="#171A1F" stroke-width="1.5"/>
    </g>`,
    label
  );
}

// Q17: Polygon (4, 6, 7 sides) + colored dot in corner
export function optPolyCornerDot(
  sides: number,
  corner: 'TL' | 'TR' | 'BL' | 'BR',
  dotColor: string,
  label: string
): string {
  const dots = { TL: [18, 18], TR: [66, 18], BL: [18, 66], BR: [66, 66] };
  const [dx, dy] = dots[corner];
  const pts =
    sides === 4
      ? '22,22 62,22 62,62 22,62'
      : regularPolygonPoints(sides, 42, 42, 23, sides === 6 ? -30 : -90);
  return wrapOptSvg(
    `<polygon points="${pts}" fill="none" stroke="#171A1F" stroke-width="2.4"/>
     <circle cx="${dx}" cy="${dy}" r="6" fill="${dotColor}"/>`,
    label
  );
}

// Q18: Split diamond triangles
export function optSplitDiamond(
  mode: 'inward_red_left' | 'inward_red_right' | 'outward_red_left' | 'as_is' | 'vertical_stack',
  label: string
): string {
  if (mode === 'inward_red_left') {
    return wrapOptSvg(
      `<polygon points="15,18 40,42 15,66" fill="#A62626" stroke="#171A1F" stroke-width="2"/>
       <polygon points="69,18 44,42 69,66" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>`,
      label
    );
  }
  if (mode === 'inward_red_right') {
    return wrapOptSvg(
      `<polygon points="15,18 40,42 15,66" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
       <polygon points="69,18 44,42 69,66" fill="#A62626" stroke="#171A1F" stroke-width="2"/>`,
      label
    );
  }
  if (mode === 'outward_red_left') {
    return wrapOptSvg(
      `<polygon points="38,18 14,42 38,66" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
       <polygon points="46,18 70,42 46,66" fill="#A62626" stroke="#171A1F" stroke-width="2"/>`,
      label
    );
  }
  if (mode === 'as_is') {
    return wrapOptSvg(
      `<polygon points="38,18 14,42 38,66" fill="#A62626" stroke="#171A1F" stroke-width="2"/>
       <polygon points="46,18 70,42 46,66" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>`,
      label
    );
  }
  return wrapOptSvg(
    `<polygon points="20,40 42,16 64,40" fill="#A62626" stroke="#171A1F" stroke-width="2"/>
     <polygon points="20,44 42,68 64,44" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>`,
    label
  );
}

// Q19: Circle/Square frame (solid/dashed) + rotated red arrow
export function optFrameArrow(
  frame: 'circle' | 'square',
  dashed: boolean,
  angleDeg: number,
  label: string
): string {
  const dashAttr = dashed ? ' stroke-dasharray="6 4"' : '';
  const frameEl =
    frame === 'circle'
      ? `<circle cx="42" cy="42" r="26" fill="none" stroke="#171A1F" stroke-width="2.2"${dashAttr}/>`
      : `<rect x="16" y="16" width="52" height="52" rx="4" fill="none" stroke="#171A1F" stroke-width="2.2"${dashAttr}/>`;
  return wrapOptSvg(
    `${frameEl}
     <g transform="rotate(${angleDeg} 42 42)">
       <line x1="42" y1="56" x2="42" y2="30" stroke="#A62626" stroke-width="3.2"/>
       <polygon points="42,21 49,33 35,33" fill="#A62626"/>
     </g>`,
    label
  );
}

// Q20: 2x2 Quadrant with 2 shapes
type QuadPos = 'TL' | 'TR' | 'BR' | 'BL';
const QUAD_CENTERS: Record<QuadPos, [number, number]> = {
  TL: [23, 23],
  TR: [61, 23],
  BR: [61, 61],
  BL: [23, 61],
};

function drawMiniShape(
  shape: 'circle' | 'diamond' | 'square' | 'triangle',
  cx: number,
  cy: number,
  fill: string
): string {
  if (shape === 'circle') return `<circle cx="${cx}" cy="${cy}" r="9" fill="${fill}"/>`;
  if (shape === 'square') return `<rect x="${cx - 8}" y="${cy - 8}" width="16" height="16" fill="${fill}"/>`;
  if (shape === 'diamond') {
    return `<polygon points="${cx},${cy - 10} ${cx + 10},${cy} ${cx},${cy + 10} ${cx - 10},${cy}" fill="${fill}"/>`;
  }
  return `<polygon points="${cx},${cy - 9} ${cx + 9},${cy + 8} ${cx - 9},${cy + 8}" fill="${fill}"/>`;
}

export function optQuadrantPair(
  a: { shape: 'circle' | 'diamond' | 'square' | 'triangle'; pos: QuadPos; fill: string },
  b: { shape: 'circle' | 'diamond' | 'square' | 'triangle'; pos: QuadPos; fill: string },
  label: string
): string {
  const [ax, ay] = QUAD_CENTERS[a.pos];
  const [bx, by] = QUAD_CENTERS[b.pos];
  return wrapOptSvg(
    `<line x1="42" y1="4" x2="42" y2="80" stroke="#B4AA99" stroke-width="1.2"/>
     <line x1="4" y1="42" x2="80" y2="42" stroke="#B4AA99" stroke-width="1.2"/>
     ${drawMiniShape(a.shape, ax, ay, a.fill)}
     ${drawMiniShape(b.shape, bx, by, b.fill)}`,
    label
  );
}

// Q21: Dual-orbit arrow + corner blue dot
export function optDualOrbit(arrowAngleDeg: number, dotCorner: QuadPos, label: string): string {
  const cornerPts: Record<QuadPos, [number, number]> = {
    TL: [16, 16],
    TR: [68, 16],
    BR: [68, 68],
    BL: [16, 68],
  };
  const [dx, dy] = cornerPts[dotCorner];
  return wrapOptSvg(
    `<circle cx="42" cy="42" r="23" fill="none" stroke="#D5DCE4" stroke-width="1.3"/>
     <g transform="rotate(${arrowAngleDeg} 42 42)">
       <line x1="42" y1="42" x2="42" y2="23" stroke="#A62626" stroke-width="3"/>
       <polygon points="42,14 48,25 36,25" fill="#A62626"/>
     </g>
     <circle cx="${dx}" cy="${dy}" r="5.5" fill="#0074D9"/>`,
    label
  );
}

// Q22: 3x3 grid with blue dot and black square (solid or hollow; supports meeting in same cell!)
export function optGrid3x3Pair(
  blue: [number, number],
  black: [number, number],
  blackFilled: boolean,
  label: string
): string {
  const cellCenter = (c: number) => 18 + c * 24;
  const bx = cellCenter(blue[0]);
  const by = cellCenter(blue[1]);
  const kx = cellCenter(black[0]);
  const ky = cellCenter(black[1]);
  const sameCell = blue[0] === black[0] && blue[1] === black[1];
  const blackEl = blackFilled
    ? `<rect x="${kx - 7}" y="${ky - 7}" width="14" height="14" fill="#171A1F"/>`
    : `<rect x="${kx - 7}" y="${ky - 7}" width="14" height="14" fill="none" stroke="#171A1F" stroke-width="2.2"/>`;
  const blueEl = sameCell
    ? `<circle cx="${bx}" cy="${by}" r="5" fill="#0074D9" stroke="#FFFDF9" stroke-width="1.5"/>`
    : `<circle cx="${bx}" cy="${by}" r="7" fill="#0074D9"/>`;
  return wrapOptSvg(
    `<rect x="6" y="6" width="72" height="72" fill="none" stroke="#171A1F" stroke-width="1.5"/>
     <line x1="30" y1="6" x2="30" y2="78" stroke="#CBD5E1" stroke-width="1"/>
     <line x1="54" y1="6" x2="54" y2="78" stroke="#CBD5E1" stroke-width="1"/>
     <line x1="6" y1="30" x2="78" y2="30" stroke="#CBD5E1" stroke-width="1"/>
     <line x1="6" y1="54" x2="78" y2="54" stroke="#CBD5E1" stroke-width="1"/>
     ${blackEl}${blueEl}`,
    label
  );
}

// Q23: Dial needle with red tip
export function optDialNeedle(angleDeg: number, label: string): string {
  return wrapOptSvg(
    `<circle cx="42" cy="42" r="27" fill="none" stroke="#171A1F" stroke-width="2"/>
     <g transform="rotate(${angleDeg} 42 42)">
       <line x1="42" y1="42" x2="42" y2="18" stroke="#171A1F" stroke-width="3"/>
       <circle cx="42" cy="18" r="5" fill="#A62626"/>
     </g>
     <circle cx="42" cy="42" r="3" fill="#171A1F"/>`,
    label
  );
}

// Q24: Quarter sector + bottom dots
export function optSectorDots(
  sector: 'TL' | 'TR' | 'BR' | 'BL',
  dotCount: number,
  label: string
): string {
  const sectorPaths: Record<'TL' | 'TR' | 'BR' | 'BL', string> = {
    TL: 'M42,36 L22,36 A20,20 0 0,1 42,16 Z',
    TR: 'M42,36 L42,16 A20,20 0 0,1 62,36 Z',
    BR: 'M42,36 L62,36 A20,20 0 0,1 42,56 Z',
    BL: 'M42,36 L42,56 A20,20 0 0,1 22,36 Z',
  };
  const spacing = dotCount >= 6 ? 10.5 : 11.5;
  const startX = 42 - ((dotCount - 1) * spacing) / 2;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    const x = (startX + i * spacing).toFixed(1);
    return `<circle cx="${x}" cy="68" r="3.4" fill="#171A1F"/>`;
  }).join('');
  return wrapOptSvg(
    `<circle cx="42" cy="36" r="20" fill="none" stroke="#171A1F" stroke-width="1.8"/>
     <path d="${sectorPaths[sector]}" fill="#0074D9" stroke="#171A1F" stroke-width="1.4"/>
     <line x1="22" y1="36" x2="62" y2="36" stroke="#171A1F" stroke-width="1.2"/>
     <line x1="42" y1="16" x2="42" y2="56" stroke="#171A1F" stroke-width="1.2"/>
     ${dots}`,
    label
  );
}

// Q25: Pendulum bar + triangle
export function optPendulumBar(
  barPos: 'L' | 'C' | 'R',
  triSide: 'L' | 'R',
  triUp: boolean,
  triFilled: boolean,
  label: string
): string {
  const bx = barPos === 'L' ? 16 : barPos === 'C' ? 37 : 58;
  const tx = triSide === 'L' ? 24 : 58;
  const pts = triUp
    ? `${tx},28 ${tx + 12},54 ${tx - 12},54`
    : `${tx},54 ${tx + 12},28 ${tx - 12},28`;
  const fill = triFilled ? '#A62626' : '#FFFDF9';
  const stroke = triFilled ? '#171A1F' : '#A62626';
  return wrapOptSvg(
    `<rect x="${bx}" y="14" width="10" height="56" rx="2" fill="#0074D9"/>
     <polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
    label
  );
}

// Q26: Matrix 1 Latin Square option cell
export function optLatinSquareCell(
  shape: 'circle' | 'square' | 'triangle',
  fillMode: 'empty' | 'hatch' | 'solid',
  dotPos: 'top' | 'center' | 'bottom',
  uid: string,
  label: string
): string {
  const defs =
    fillMode === 'hatch'
      ? `<pattern id="${uid}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#0074D9" stroke-width="2.2"/></pattern>`
      : '';
  const fillAttr =
    fillMode === 'empty' ? '#FFFDF9' : fillMode === 'solid' ? '#0074D9' : `url(#${uid})`;
  let shapeEl = '';
  if (shape === 'circle') {
    shapeEl = `<circle cx="42" cy="44" r="21" fill="${fillAttr}" stroke="#171A1F" stroke-width="2.4"/>`;
  } else if (shape === 'square') {
    shapeEl = `<rect x="21" y="23" width="42" height="42" fill="${fillAttr}" stroke="#171A1F" stroke-width="2.4"/>`;
  } else {
    shapeEl = `<polygon points="42,22 65,64 19,64" fill="${fillAttr}" stroke="#171A1F" stroke-width="2.4"/>`;
  }
  const dy = dotPos === 'top' ? 14 : dotPos === 'center' ? 44 : 73;
  return wrapOptSvg(`${shapeEl}<circle cx="42" cy="${dy}" r="4.8" fill="#A62626"/>`, label, defs);
}

// Q27: Matrix 2 XOR Segments option cell
export function optXorSegments(
  segs: ('T' | 'B' | 'L' | 'R' | 'D1' | 'D2')[],
  label: string
): string {
  const map: Record<string, string> = {
    T: '<line x1="18" y1="18" x2="66" y2="18" stroke="#171A1F" stroke-width="3.4" stroke-linecap="round"/>',
    B: '<line x1="18" y1="66" x2="66" y2="66" stroke="#171A1F" stroke-width="3.4" stroke-linecap="round"/>',
    L: '<line x1="18" y1="18" x2="18" y2="66" stroke="#171A1F" stroke-width="3.4" stroke-linecap="round"/>',
    R: '<line x1="66" y1="18" x2="66" y2="66" stroke="#171A1F" stroke-width="3.4" stroke-linecap="round"/>',
    D1: '<line x1="18" y1="18" x2="66" y2="66" stroke="#0074D9" stroke-width="3.4" stroke-linecap="round"/>',
    D2: '<line x1="66" y1="18" x2="18" y2="66" stroke="#0074D9" stroke-width="3.4" stroke-linecap="round"/>',
  };
  return wrapOptSvg(
    `<rect x="18" y="18" width="48" height="48" fill="none" stroke="#E2E8F0" stroke-width="1.2"/>
     ${segs.map((s) => map[s]).join('')}`,
    label
  );
}

// Q28: Matrix 3 Red arrow + N blue dots
export function optArrowDots(arrowAngleDeg: number, dotCount: number, label: string): string {
  const dots: string[] = [];
  if (dotCount <= 3) {
    const startX = 42 - ((dotCount - 1) * 14) / 2;
    for (let i = 0; i < dotCount; i += 1) {
      dots.push(`<circle cx="${(startX + i * 14).toFixed(1)}" cy="67" r="4.2" fill="#0074D9"/>`);
    }
  } else {
    const row1 = Math.ceil(dotCount / 2);
    const row2 = dotCount - row1;
    const s1 = 42 - ((row1 - 1) * 13) / 2;
    const s2 = 42 - ((row2 - 1) * 13) / 2;
    for (let i = 0; i < row1; i += 1) {
      dots.push(`<circle cx="${(s1 + i * 13).toFixed(1)}" cy="61" r="3.8" fill="#0074D9"/>`);
    }
    for (let i = 0; i < row2; i += 1) {
      dots.push(`<circle cx="${(s2 + i * 13).toFixed(1)}" cy="72" r="3.8" fill="#0074D9"/>`);
    }
  }
  return wrapOptSvg(
    `<g transform="translate(42,32) rotate(${arrowAngleDeg})">
       <line x1="0" y1="12" x2="0" y2="-10" stroke="#A62626" stroke-width="3.2"/>
       <polygon points="0,-19 7,-7 -7,-7" fill="#A62626"/>
     </g>
     ${dots.join('')}`,
    label
  );
}

// Q29: Matrix 4 L-bracket + colored frame + anchor dot
export function optLBracketCell(
  angleDeg: number,
  color: string,
  borderStyle: 'dashed' | 'single' | 'double',
  dotFilled: boolean,
  label: string
): string {
  const frame =
    borderStyle === 'double'
      ? `<rect x="13" y="13" width="58" height="58" rx="4" fill="none" stroke="${color}" stroke-width="2"/>
         <rect x="18" y="18" width="48" height="48" rx="2" fill="none" stroke="${color}" stroke-width="1.3"/>`
      : borderStyle === 'dashed'
        ? `<rect x="14" y="14" width="56" height="56" rx="4" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="5 3"/>`
        : `<rect x="14" y="14" width="56" height="56" rx="4" fill="none" stroke="${color}" stroke-width="2.2"/>`;
  const dot = dotFilled
    ? `<circle cx="29" cy="54" r="5" fill="#171A1F"/>`
    : `<circle cx="29" cy="54" r="5" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>`;
  return wrapOptSvg(
    `${frame}
     <g transform="rotate(${angleDeg} 42 42)">
       <path d="M29,28 H55 V54" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="square"/>
       ${dot}
     </g>`,
    label
  );
}

// Q30: Matrix 5 Blue circle + Red triangle inside 2x2 box
export function optMatrix5Quad(bluePos: QuadPos, redPos: QuadPos, label: string): string {
  const centers: Record<QuadPos, [number, number]> = {
    TL: [29, 29],
    TR: [55, 29],
    BR: [55, 55],
    BL: [29, 55],
  };
  const [bx, by] = centers[bluePos];
  const [rx, ry] = centers[redPos];
  return wrapOptSvg(
    `<rect x="16" y="16" width="52" height="52" fill="none" stroke="#171A1F" stroke-width="1.6"/>
     <line x1="42" y1="16" x2="42" y2="68" stroke="#CBD5E1"/>
     <line x1="16" y1="42" x2="68" y2="42" stroke="#CBD5E1"/>
     <circle cx="${bx}" cy="${by}" r="7.5" fill="#0074D9"/>
     <polygon points="${rx},${ry - 7} ${rx + 8},${ry + 7} ${rx - 8},${ry + 7}" fill="#A62626"/>`,
    label
  );
}

/* ---------------- SKD SESI 4 NEW FIGURAL PRIMITIVES (9 QUESTIONS) ---------------- */

// S4-TIU-27 (Analogi 1): Concentric rings + radial spokes (solid<->hollow, spokes +2, rotate 45°)
export function drawSpokeWheel(
  cx: number,
  cy: number,
  spokes: number,
  angleDeg: number,
  centerFilled: boolean,
  ringColor: string
): string {
  const lines = Array.from({ length: spokes }, (_, i) => {
    const a = ((angleDeg + (360 / spokes) * i) * Math.PI) / 180;
    const x2 = (cx + 24 * Math.cos(a)).toFixed(1);
    const y2 = (cy + 24 * Math.sin(a)).toFixed(1);
    return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#171A1F" stroke-width="2.2"/>`;
  }).join('');
  return `<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${ringColor}" stroke-width="2.4"/>
    ${lines}
    <circle cx="${cx}" cy="${cy}" r="7.5" fill="${centerFilled ? ringColor : '#FFFDF9'}" stroke="#171A1F" stroke-width="1.8"/>`;
}

// S4-TIU-28 (Analogi 2): Vertical 2-shape stack inverted + color swap + outer frame swap
export function drawStackedBadge(
  cx: number,
  cy: number,
  outer: 'diamond' | 'circle' | 'square',
  topShape: 'circle' | 'square' | 'triangle',
  topFill: string,
  botShape: 'circle' | 'square' | 'triangle',
  botFill: string
): string {
  const outerEl =
    outer === 'circle'
      ? `<circle cx="${cx}" cy="${cy}" r="28" fill="none" stroke="#171A1F" stroke-width="2"/>`
      : outer === 'diamond'
        ? `<polygon points="${cx},${cy - 29} ${cx + 29},${cy} ${cx},${cy + 29} ${cx - 29},${cy}" fill="none" stroke="#171A1F" stroke-width="2"/>`
        : `<rect x="${cx - 26}" y="${cy - 26}" width="52" height="52" fill="none" stroke="#171A1F" stroke-width="2"/>`;
  const mini = (s: 'circle' | 'square' | 'triangle', y: number, f: string) =>
    s === 'circle'
      ? `<circle cx="${cx}" cy="${y}" r="7.5" fill="${f}" stroke="#171A1F" stroke-width="1.4"/>`
      : s === 'square'
        ? `<rect x="${cx - 7}" y="${y - 7}" width="14" height="14" fill="${f}" stroke="#171A1F" stroke-width="1.4"/>`
        : `<polygon points="${cx},${y - 8} ${cx + 8},${y + 7} ${cx - 8},${y + 7}" fill="${f}" stroke="#171A1F" stroke-width="1.4"/>`;
  return `${outerEl}${mini(topShape, cy - 11, topFill)}${mini(botShape, cy + 11, botFill)}`;
}

// S4-TIU-29 (Analogi 3): Pie complement (1/4 -> 3/4) + rotate 90° CCW + dot flips across
export function drawPieComplement(
  cx: number,
  cy: number,
  quartersShaded: 1 | 3,
  angleDeg: number,
  fillColor: string,
  dotOutside: boolean
): string {
  const r = 22;
  const pathD =
    quartersShaded === 1
      ? `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 0,1 ${cx + r},${cy} Z`
      : `M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 1,1 ${cx},${cy - r} Z`;
  const dotEl = dotOutside
    ? `<circle cx="${cx + 15}" cy="${cy - 15}" r="4.2" fill="#171A1F"/>`
    : `<circle cx="${cx - 9}" cy="${cy + 9}" r="4.2" fill="#FFFDF9" stroke="#171A1F" stroke-width="1.6"/>`;
  return `<g transform="rotate(${angleDeg} ${cx} ${cy})">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <path d="${pathD}" fill="${fillColor}" stroke="#171A1F" stroke-width="1.6"/>
    ${dotEl}
  </g>`;
}

// S4-TIU-30 (Serial 1): Outer orbit dot (+90° CW) + inner polygon sides (3->4->5->6->3) + alternating fill
export function drawPolyOrbit(
  cx: number,
  cy: number,
  sides: number,
  filled: boolean,
  dotPos: 'T' | 'R' | 'B' | 'L'
): string {
  const pts = regularPolygonPoints(sides, cx, cy, 15, sides === 4 ? 45 : -90);
  const posMap: Record<'T' | 'R' | 'B' | 'L', [number, number]> = {
    T: [cx, cy - 26],
    R: [cx + 26, cy],
    B: [cx, cy + 26],
    L: [cx - 26, cy],
  };
  const [dx, dy] = posMap[dotPos];
  return `<rect x="${cx - 26}" y="${cy - 26}" width="52" height="52" fill="none" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3 3"/>
    <polygon points="${pts}" fill="${filled ? '#0074D9' : '#FFFDF9'}" stroke="#171A1F" stroke-width="2"/>
    <circle cx="${dx}" cy="${dy}" r="5" fill="#A62626"/>`;
}

// S4-TIU-31 (Serial 2): Domino tile rotating +90° CW with top dots +1 and bottom dots -1
export function drawDominoCell(
  cx: number,
  cy: number,
  angleDeg: number,
  topDots: number,
  botDots: number
): string {
  const dotGrid = (count: number, offsetY: number, color: string) => {
    const map: Record<number, [number, number][]> = {
      1: [[0, 0]],
      2: [[-6, -5], [6, 5]],
      3: [[-7, -5], [0, 0], [7, 5]],
      4: [[-6, -5], [6, -5], [-6, 5], [6, 5]],
      5: [[-6, -5], [6, -5], [0, 0], [-6, 5], [6, 5]],
    };
    return (map[count] ?? [])
      .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + offsetY + dy}" r="2.8" fill="${color}"/>`)
      .join('');
  };
  return `<g transform="rotate(${angleDeg} ${cx} ${cy})">
    <rect x="${cx - 15}" y="${cy - 25}" width="30" height="50" rx="4" fill="#FFFDF9" stroke="#171A1F" stroke-width="2"/>
    <line x1="${cx - 15}" y1="${cy}" x2="${cx + 15}" y2="${cy}" stroke="#171A1F" stroke-width="1.8"/>
    ${dotGrid(topDots, -12.5, '#0074D9')}
    ${dotGrid(botDots, 12.5, '#A62626')}
  </g>`;
}

// S4-TIU-32 (Serial 3): Diagonal bar flipping (\ <-> /) + corner flag moving CCW + count of inner bars 1..5
export function drawDiagBars(
  cx: number,
  cy: number,
  diagSlash: boolean,
  flagCorner: QuadPos,
  barCount: number
): string {
  const cornerPts: Record<QuadPos, [number, number]> = {
    TL: [cx - 22, cy - 22],
    TR: [cx + 22, cy - 22],
    BR: [cx + 22, cy + 22],
    BL: [cx - 22, cy + 22],
  };
  const [fx, fy] = cornerPts[flagCorner];
  const diagEl = diagSlash
    ? `<line x1="${cx - 18}" y1="${cy + 18}" x2="${cx + 18}" y2="${cy - 18}" stroke="#0074D9" stroke-width="3.2" stroke-linecap="round"/>`
    : `<line x1="${cx - 18}" y1="${cy - 18}" x2="${cx + 18}" y2="${cy + 18}" stroke="#0074D9" stroke-width="3.2" stroke-linecap="round"/>`;
  const spacing = 6.5;
  const startX = cx - ((barCount - 1) * spacing) / 2;
  const ticks = Array.from({ length: barCount }, (_, i) => {
    const tx = (startX + i * spacing).toFixed(1);
    return `<line x1="${tx}" y1="${cy + 23}" x2="${tx}" y2="${cy + 30}" stroke="#171A1F" stroke-width="2.2"/>`;
  }).join('');
  return `${diagEl}
    <rect x="${fx - 5}" y="${fy - 5}" width="10" height="10" fill="#A62626"/>
    ${ticks}`;
}

// S4-TIU-33 (Matrix 1): Union (OR) of 4 radial arms (N, E, S, W) + overlap turns blue->red
export function drawCrossArms(
  cx: number,
  cy: number,
  arms: Partial<Record<'N' | 'E' | 'S' | 'W', string>>
): string {
  const segs: string[] = [];
  if (arms.N) segs.push(`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 22}" stroke="${arms.N}" stroke-width="4" stroke-linecap="round"/>`);
  if (arms.E) segs.push(`<line x1="${cx}" y1="${cy}" x2="${cx + 22}" y2="${cy}" stroke="${arms.E}" stroke-width="4" stroke-linecap="round"/>`);
  if (arms.S) segs.push(`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + 22}" stroke="${arms.S}" stroke-width="4" stroke-linecap="round"/>`);
  if (arms.W) segs.push(`<line x1="${cx}" y1="${cy}" x2="${cx - 22}" y2="${cy}" stroke="${arms.W}" stroke-width="4" stroke-linecap="round"/>`);
  return `<circle cx="${cx}" cy="${cy}" r="23" fill="none" stroke="#E2E8F0" stroke-width="1.2"/>
    ${segs.join('')}
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="#171A1F"/>`;
}

// S4-TIU-34 (Matrix 2): Latin Square {Diamond, Hexagon, Plus} x {1, 2, 3 inner dots} x {Black, Blue, Red}
export function drawGeoBadgeCell(
  cx: number,
  cy: number,
  shape: 'diamond' | 'hexagon' | 'plus',
  strokeColor: string,
  dotCount: 1 | 2 | 3
): string {
  let shapeEl = '';
  if (shape === 'diamond') {
    shapeEl = `<polygon points="${cx},${cy - 24} ${cx + 24},${cy} ${cx},${cy + 24} ${cx - 24},${cy}" fill="#FFFDF9" stroke="${strokeColor}" stroke-width="2.6"/>`;
  } else if (shape === 'hexagon') {
    shapeEl = `<polygon points="${regularPolygonPoints(6, cx, cy, 23, 0)}" fill="#FFFDF9" stroke="${strokeColor}" stroke-width="2.6"/>`;
  } else {
    shapeEl = `<path d="M${cx - 8},${cy - 22} H${cx + 8} V${cy - 8} H${cx + 22} V${cy + 8} H${cx + 8} V${cy + 22} H${cx - 8} V${cy + 8} H${cx - 22} V${cy - 8} H${cx - 8} Z" fill="#FFFDF9" stroke="${strokeColor}" stroke-width="2.4"/>`;
  }
  const spacing = 9;
  const startX = cx - ((dotCount - 1) * spacing) / 2;
  const dots = Array.from({ length: dotCount }, (_, i) => {
    return `<circle cx="${(startX + i * spacing).toFixed(1)}" cy="${cy}" r="3.1" fill="${strokeColor}"/>`;
  }).join('');
  return `${shapeEl}${dots}`;
}

// S4-TIU-35 (Matrix 3): Subtraction of horizontal bars (C1 - C2 = C3) + Triangle rotation (+90° CW per col & row)
export function drawTriBarsCell(
  cx: number,
  cy: number,
  triAngleDeg: number,
  bars: number
): string {
  const barEls = Array.from({ length: bars }, (_, i) => {
    const y = cy + 12 + i * 5.5;
    return `<line x1="${cx - 16}" y1="${y}" x2="${cx + 16}" y2="${y}" stroke="#0074D9" stroke-width="2.6" stroke-linecap="round"/>`;
  }).join('');
  return `<g transform="translate(${cx},${cy - 9}) rotate(${triAngleDeg})">
      <polygon points="0,-13 13,11 -13,11" fill="#A62626" stroke="#171A1F" stroke-width="1.6"/>
    </g>
    ${barEls}`;
}

/* ---------------- LEGACY SESI 1-3 FIGURAL OPTION CARD BUILDERS (12 QUESTIONS) ---------------- */

type CornerQuad = 'TL' | 'TR' | 'BL' | 'BR';

const LEGACY_QUAD_CENTERS: Record<CornerQuad, [number, number]> = {
  TL: [23, 23],
  TR: [61, 23],
  BL: [23, 61],
  BR: [61, 61],
};

// S1 tiu-5: 2x2 grid with red circle & black triangle
export function optLegacyTiu5(circlePos: CornerQuad, triPos: CornerQuad, label: string): string {
  const [cx, cy] = LEGACY_QUAD_CENTERS[circlePos];
  const [tx, ty] = LEGACY_QUAD_CENTERS[triPos];
  const sameCell = circlePos === triPos;
  const cX = sameCell ? cx - 6 : cx;
  const tX = sameCell ? tx + 6 : tx;
  return wrapOptSvg(
    `<line x1="42" y1="4" x2="42" y2="80" stroke="#D8D2C5" stroke-width="1.2"/>
     <line x1="4" y1="42" x2="80" y2="42" stroke="#D8D2C5" stroke-width="1.2"/>
     <circle cx="${cX}" cy="${cy}" r="8" fill="#A62626"/>
     <polygon points="${tX},${ty - 8} ${tX + 8},${ty + 8} ${tX - 8},${ty + 8}" fill="#171A1F"/>`,
    label
  );
}

// S1 tiu-12: Odd-one-out asymmetric F flag with red dot
export function optLegacyOddF(mode: 'rot0' | 'rot90' | 'rot180' | 'rot270' | 'mirror', label: string): string {
  const glyph = `<path d="M27,65 V23 H57 M27,43 H43" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square"/>
    <circle cx="59" cy="23" r="5.5" fill="#A62626"/>`;
  let transform = '';
  if (mode === 'rot90') transform = 'rotate(90 42 42)';
  else if (mode === 'rot180') transform = 'rotate(180 42 42)';
  else if (mode === 'rot270') transform = 'rotate(270 42 42)';
  else if (mode === 'mirror') transform = 'translate(84,0) scale(-1,1)';
  return wrapOptSvg(transform ? `<g transform="${transform}">${glyph}</g>` : glyph, label);
}

// S1 tiu-34 & tiu-35: Single geometric shape (triangle, square, pentagon, circle) with red/black/empty fill
export function optLegacyShapeFill(
  shape: 'triangle' | 'square' | 'pentagon' | 'circle',
  fillMode: 'red' | 'black' | 'empty',
  label: string
): string {
  const fill = fillMode === 'red' ? '#A62626' : fillMode === 'black' ? '#171A1F' : 'none';
  const sw = fillMode === 'empty' ? '2.6' : '2';
  let el = '';
  if (shape === 'circle') {
    el = `<circle cx="42" cy="42" r="22" fill="${fill}" stroke="#171A1F" stroke-width="${sw}"/>`;
  } else if (shape === 'square') {
    el = `<rect x="20" y="20" width="44" height="44" fill="${fill}" stroke="#171A1F" stroke-width="${sw}"/>`;
  } else if (shape === 'triangle') {
    el = `<polygon points="42,18 66,64 18,64" fill="${fill}" stroke="#171A1F" stroke-width="${sw}"/>`;
  } else {
    el = `<polygon points="${regularPolygonPoints(5, 42, 43, 24, -90)}" fill="${fill}" stroke="#171A1F" stroke-width="${sw}"/>`;
  }
  return wrapOptSvg(el, label);
}

// S2 s2-tiu-32: Center rotating red arrow + corner black square on 2x2 grid
export function optLegacyArrowCorner(
  arrowDeg: 0 | 90 | 180 | 270,
  squareCorner: CornerQuad,
  label: string
): string {
  const sqPos: Record<CornerQuad, [number, number]> = {
    TL: [11, 11],
    TR: [60, 11],
    BL: [11, 60],
    BR: [60, 60],
  };
  const [sx, sy] = sqPos[squareCorner];
  return wrapOptSvg(
    `<line x1="42" y1="4" x2="42" y2="80" stroke="#D8D2C5" stroke-width="1.1"/>
     <line x1="4" y1="42" x2="80" y2="42" stroke="#D8D2C5" stroke-width="1.1"/>
     <g transform="rotate(${arrowDeg} 42 42)">
       <line x1="42" y1="42" x2="42" y2="23" stroke="#A62626" stroke-width="3.6" stroke-linecap="round"/>
       <polygon points="42,12 49,24 35,24" fill="#A62626"/>
     </g>
     <rect x="${sx}" y="${sy}" width="13" height="13" fill="#171A1F"/>`,
    label
  );
}

// S2 s2-tiu-33: Nested outer/inner shape swap
export function optLegacyNestedSwap(
  outerShape: 'triangle' | 'square' | 'circle',
  outerFill: 'red' | 'empty',
  innerShape: 'square' | 'triangle' | 'diamond',
  innerFill: 'white' | 'red',
  label: string
): string {
  const oFill = outerFill === 'red' ? '#A62626' : 'none';
  const iFill = innerFill === 'red' ? '#A62626' : '#FFFDF9';
  let outerEl = '';
  if (outerShape === 'triangle') {
    outerEl = `<polygon points="42,12 72,68 12,68" fill="${oFill}" stroke="#171A1F" stroke-width="2.2"/>`;
  } else if (outerShape === 'square') {
    outerEl = `<rect x="14" y="14" width="56" height="56" fill="${oFill}" stroke="#171A1F" stroke-width="2.2"/>`;
  } else {
    outerEl = `<circle cx="42" cy="42" r="28" fill="${oFill}" stroke="#171A1F" stroke-width="2.2"/>`;
  }

  const cy = outerShape === 'triangle' ? 49 : 42;
  let innerEl = '';
  if (innerShape === 'square') {
    innerEl = `<rect x="33" y="${cy - 9}" width="18" height="18" fill="${iFill}" stroke="#171A1F" stroke-width="1.8"/>`;
  } else if (innerShape === 'triangle') {
    innerEl = `<polygon points="42,${cy - 11} 53,${cy + 9} 31,${cy + 9}" fill="${iFill}" stroke="#171A1F" stroke-width="1.8"/>`;
  } else {
    innerEl = `<polygon points="42,${cy - 11} 53,${cy} 42,${cy + 11} 31,${cy}" fill="${iFill}" stroke="#171A1F" stroke-width="1.8"/>`;
  }
  return wrapOptSvg(`${outerEl}${innerEl}`, label);
}

// S2 s2-tiu-34: Odd-one-out asymmetric P with red dot on stem base
export function optLegacyOddP(mode: 'rot0' | 'rot90' | 'rot180' | 'rot270' | 'mirror', label: string): string {
  const glyph = `<path d="M27,63 V21 H47 A11,11 0 0,1 47,43 H27" fill="none" stroke="#171A1F" stroke-width="5.5" stroke-linecap="square" stroke-linejoin="round"/>
    <circle cx="27" cy="63" r="5.5" fill="#A62626"/>`;
  let transform = '';
  if (mode === 'rot90') transform = 'rotate(90 42 42)';
  else if (mode === 'rot180') transform = 'rotate(180 42 42)';
  else if (mode === 'rot270') transform = 'rotate(270 42 42)';
  else if (mode === 'mirror') transform = 'translate(84,0) scale(-1,1)';
  return wrapOptSvg(transform ? `<g transform="${transform}">${glyph}</g>` : glyph, label);
}

// S2 s2-tiu-35: Shape (triangle/square) + frame style (solid/dashed/cream_red) + 2 or 3 red dots
export function optLegacyMatrixDotsFrame(
  shape: 'triangle' | 'square',
  style: 'solid_black' | 'dashed_black' | 'cream_red',
  dots: 2 | 3,
  label: string
): string {
  const fill = style === 'cream_red' ? '#F2ECE1' : 'none';
  const stroke = style === 'cream_red' ? '#A62626' : '#171A1F';
  const dash = style === 'dashed_black' ? ' stroke-dasharray="5 3"' : '';
  const shapeEl =
    shape === 'triangle'
      ? `<polygon points="42,15 70,66 14,66" fill="${fill}" stroke="${stroke}" stroke-width="2.4"${dash}/>`
      : `<rect x="17" y="17" width="50" height="50" fill="${fill}" stroke="${stroke}" stroke-width="2.4"${dash}/>`;

  let dotEls = '';
  if (shape === 'triangle') {
    dotEls =
      dots === 2
        ? `<circle cx="34" cy="54" r="4.2" fill="#A62626"/><circle cx="50" cy="54" r="4.2" fill="#A62626"/>`
        : `<circle cx="42" cy="40" r="4.2" fill="#A62626"/><circle cx="33" cy="55" r="4.2" fill="#A62626"/><circle cx="51" cy="55" r="4.2" fill="#A62626"/>`;
  } else {
    dotEls =
      dots === 2
        ? `<circle cx="33" cy="42" r="4.2" fill="#A62626"/><circle cx="51" cy="42" r="4.2" fill="#A62626"/>`
        : `<circle cx="42" cy="34" r="4.2" fill="#A62626"/><circle cx="33" cy="50" r="4.2" fill="#A62626"/><circle cx="51" cy="50" r="4.2" fill="#A62626"/>`;
  }
  return wrapOptSvg(`${shapeEl}${dotEls}`, label);
}

// S3 s3-tiu-32: 3x3 grid with red circle & black square
export function optLegacyGrid3x3DotSquare(
  circleCell: [number, number],
  squareCell: [number, number],
  label: string
): string {
  const cellCenter = (c: number) => 12 + c * 20 + 10;
  const cx = cellCenter(circleCell[0]);
  const cy = cellCenter(circleCell[1]);
  const sx = cellCenter(squareCell[0]) - 6;
  const sy = cellCenter(squareCell[1]) - 6;
  return wrapOptSvg(
    `<rect x="12" y="12" width="60" height="60" fill="none" stroke="#171A1F" stroke-width="1.6"/>
     <line x1="32" y1="12" x2="32" y2="72" stroke="#B4AA99" stroke-width="1.1"/>
     <line x1="52" y1="12" x2="52" y2="72" stroke="#B4AA99" stroke-width="1.1"/>
     <line x1="12" y1="32" x2="72" y2="32" stroke="#B4AA99" stroke-width="1.1"/>
     <line x1="12" y1="52" x2="72" y2="52" stroke="#B4AA99" stroke-width="1.1"/>
     <circle cx="${cx}" cy="${cy}" r="6.8" fill="#A62626"/>
     <rect x="${sx}" y="${sy}" width="12" height="12" fill="#171A1F"/>`,
    label
  );
}

// S3 s3-tiu-33: Mirror flip + scale swap (square & horizontal arrow)
export function optLegacyMirrorScale(params: {
  squarePos: CornerQuad;
  squareBig: boolean;
  squareColor: string;
  arrowPos: CornerQuad;
  arrowBig: boolean;
  arrowDir: 'left' | 'right';
  arrowColor: string;
  label: string;
}): string {
  const { squarePos, squareBig, squareColor, arrowPos, arrowBig, arrowDir, arrowColor, label } = params;
  const sqSize = squareBig ? 26 : 14;
  const [sqCx, sqCy] = LEGACY_QUAD_CENTERS[squarePos];
  const [arCx, arCy] = LEGACY_QUAD_CENTERS[arrowPos];
  const sqEl = `<rect x="${(sqCx - sqSize / 2).toFixed(1)}" y="${(sqCy - sqSize / 2).toFixed(1)}" width="${sqSize}" height="${sqSize}" fill="${squareColor}"/>`;

  const arrowBase = arrowBig
    ? `<polygon points="-18,-5 2,-5 2,-13 18,0 2,13 2,5 -18,5" fill="${arrowColor}"/>`
    : `<polygon points="-12,-3.5 1,-3.5 1,-8.5 12,0 1,8.5 1,3.5 -12,3.5" fill="${arrowColor}"/>`;
  const arrowTransform =
    arrowDir === 'left'
      ? `translate(${arCx},${arCy}) scale(-1,1)`
      : `translate(${arCx},${arCy})`;
  return wrapOptSvg(`${sqEl}<g transform="${arrowTransform}">${arrowBase}</g>`, label);
}

// S3 s3-tiu-34: Odd-one-out asymmetric R with red dot on leg
export function optLegacyOddR(mode: 'rot0' | 'rot90' | 'rot180' | 'rot270' | 'mirror', label: string): string {
  const glyph = `<path d="M27,63 V21 H44 C56,21 56,42 44,42 H27 M41,42 L56,62" fill="none" stroke="#171A1F" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="58" cy="62" r="5" fill="#A62626"/>`;
  let transform = '';
  if (mode === 'rot90') transform = 'rotate(90 42 42)';
  else if (mode === 'rot180') transform = 'rotate(180 42 42)';
  else if (mode === 'rot270') transform = 'rotate(270 42 42)';
  else if (mode === 'mirror') transform = 'translate(84,0) scale(-1,1)';
  return wrapOptSvg(transform ? `<g transform="${transform}">${glyph}</g>` : glyph, label);
}

// S3 s3-tiu-35: 2x2 sub-grid with 1 or 2 red circles
export function optLegacyGrid2x2Dots(positions: CornerQuad[], label: string): string {
  const coords: Record<CornerQuad, [number, number]> = {
    TL: [28, 28],
    TR: [56, 28],
    BL: [28, 56],
    BR: [56, 56],
  };
  const circles = positions
    .map((p) => `<circle cx="${coords[p][0]}" cy="${coords[p][1]}" r="7.5" fill="#A62626"/>`)
    .join('');
  return wrapOptSvg(
    `<rect x="14" y="14" width="56" height="56" rx="3" fill="#F2ECE1" stroke="#B4AA99" stroke-width="1.4"/>
     <line x1="42" y1="14" x2="42" y2="70" stroke="#B4AA99" stroke-width="1.1"/>
     <line x1="14" y1="42" x2="70" y2="42" stroke="#B4AA99" stroke-width="1.1"/>
     ${circles}`,
    label
  );
}
