/**
 * Lottie: a pen writing one line of script, lifting, and writing it again.
 * Hand-built (no After Effects): 200 × 120, 60 fps, a 2.4 s loop.
 * Colours are the theme's accent (#6C3CFF) and ink; Lottie cannot read CSS
 * variables, so if the accent changes, change ACCENT here too.
 */
const ACCENT = [108 / 255, 60 / 255, 255 / 255, 1];
const INK = [0.11, 0.11, 0.13, 1];
const RULE = [0.86, 0.86, 0.88, 1];

const FPS = 60;
const OP = 144; // loop length in frames
const WRITE_END = 96; // the line is complete
const ERASE_END = 132; // the line has faded off from its start

const ease = {i: {x: [0.45], y: [1]}, o: {x: [0.55], y: [0]}};
const easeXY = {i: {x: 0.45, y: 1}, o: {x: 0.55, y: 0}};
const still = (k: unknown) => ({a: 0, k});

const transform = {
  ty: 'tr', p: still([0, 0]), a: still([0, 0]), s: still([100, 100]), r: still(0), o: still(100),
};

// The written line: a loose script wave across the page.
const V = [[28, 78], [52, 66], [74, 84], [98, 64], [120, 82], [144, 66], [172, 76]];
const T = 9; // tangent length
const line = {
  c: false,
  v: V,
  i: V.map(() => [-T, 0]),
  o: V.map(() => [T, 0]),
};

// The pen tip follows the line: one keyframe per vertex while writing.
const penPath = V.map((p, n) => ({t: Math.round((WRITE_END / (V.length - 1)) * n), s: [p[0], p[1], 0], ...easeXY}));

const layerBase = {ddd: 0, sr: 1, ao: 0, ip: 0, op: OP, st: 0, bm: 0};

export const penWritingLottie = {
  v: '5.7.4', fr: FPS, ip: 0, op: OP, w: 200, h: 120, nm: 'Pen writing', ddd: 0, assets: [],
  layers: [
    // 1. The pen, on top. Anchor is its tip.
    {
      ...layerBase, ind: 1, ty: 4, nm: 'Pen',
      ks: {
        o: still(100),
        r: {a: 1, k: [
          {t: 0, s: [32], ...ease}, {t: 24, s: [26], ...ease}, {t: 48, s: [34], ...ease},
          {t: 72, s: [27], ...ease}, {t: WRITE_END, s: [32], ...ease}, {t: OP, s: [32]},
        ]},
        p: {a: 1, k: [
          ...penPath,
          {t: WRITE_END + 12, s: [176, 58, 0], ...easeXY}, // lift
          {t: ERASE_END, s: [30, 60, 0], ...easeXY}, // travel back, raised
          {t: OP, s: [28, 78, 0]}, // touch down
        ]},
        a: still([0, 0, 0]),
        s: still([100, 100, 100]),
      },
      shapes: [
        {ty: 'gr', nm: 'Body', it: [
          {ty: 'rc', d: 1, s: still([11, 46]), p: still([0, -30]), r: still(3)},
          {ty: 'fl', c: still(ACCENT), o: still(100), r: 1},
          transform,
        ]},
        {ty: 'gr', nm: 'Nib', it: [
          {ty: 'sh', ks: still({c: true, v: [[-5.5, -7], [5.5, -7], [0, 1]], i: [[0, 0], [0, 0], [0, 0]], o: [[0, 0], [0, 0], [0, 0]]})},
          {ty: 'fl', c: still(INK), o: still(100), r: 1},
          transform,
        ]},
      ],
    },
    // 2. The ink: drawn on with trim paths, then wiped from its start.
    {
      ...layerBase, ind: 2, ty: 4, nm: 'Ink',
      ks: {o: still(100), r: still(0), p: still([0, 0, 0]), a: still([0, 0, 0]), s: still([100, 100, 100])},
      shapes: [
        {ty: 'gr', nm: 'Line', it: [
          {ty: 'sh', ks: still(line)},
          {ty: 'st', c: still(INK), o: still(100), w: still(3.5), lc: 2, lj: 2},
          transform,
        ]},
        {ty: 'tm', nm: 'Write', m: 1, o: still(0),
          s: {a: 1, k: [{t: 0, s: [0], ...ease}, {t: WRITE_END + 6, s: [0], ...ease}, {t: ERASE_END, s: [100]}]},
          e: {a: 1, k: [{t: 0, s: [0], ...ease}, {t: WRITE_END, s: [100]}]},
        },
      ],
    },
    // 3. The page: two faint rules.
    {
      ...layerBase, ind: 3, ty: 4, nm: 'Rules',
      ks: {o: still(100), r: still(0), p: still([0, 0, 0]), a: still([0, 0, 0]), s: still([100, 100, 100])},
      shapes: [
        {ty: 'gr', nm: 'Rule 1', it: [
          {ty: 'sh', ks: still({c: false, v: [[20, 92], [180, 92]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]]})},
          {ty: 'st', c: still(RULE), o: still(100), w: still(1.5), lc: 2, lj: 2},
          transform,
        ]},
        {ty: 'gr', nm: 'Rule 2', it: [
          {ty: 'sh', ks: still({c: false, v: [[20, 106], [140, 106]], i: [[0, 0], [0, 0]], o: [[0, 0], [0, 0]]})},
          {ty: 'st', c: still(RULE), o: still(100), w: still(1.5), lc: 2, lj: 2},
          transform,
        ]},
      ],
    },
  ],
};

/** The frame shown when motion is reduced: the line written, pen at rest. */
export const PEN_STILL_FRAME = WRITE_END;
