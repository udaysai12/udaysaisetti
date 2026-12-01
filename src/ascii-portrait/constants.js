export const R_HAIR = 1;
export const R_FACE = 2;
export const R_EYE_L = 3;
export const R_EYE_R = 4;
export const R_BINDI = 5;
export const R_HAND = 6;
export const R_BODY = 7;
export const R_PHONE = 8;

export const FALL_GLYPHS = ['.', ':', ',', ';', '-', '~', '+', '*', '!', '?'];
export const LID_SKIN_RAMP = [4, 6, 7, 8, 9, 12, 13, 14, 15];

export const PHASE1_END = 5.0;
export const REVEAL_END = 7.0;
export const ZOOM_END = 10.4;

export const BUCKETS = 16;

export const DOT_COLORS = {
  [R_HAIR]: 'rgb(40,140,255)',
  [R_FACE]: 'rgb(255,200,80)',
  [R_EYE_L]: 'rgb(80,255,110)',
  [R_EYE_R]: 'rgb(80,255,110)',
  [R_BINDI]: 'rgb(255,40,80)',
  [R_HAND]: 'rgb(230,110,255)',
  [R_BODY]: 'rgb(170,170,170)',
};

export const DOT_GROUPS = [R_HAIR, R_FACE, R_EYE_L, R_HAND, R_BODY];

export function hash01(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function smootherstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerpRgbCss(c0, c1, t) {
  const k = t < 0 ? 0 : t > 1 ? 1 : t;
  const r = Math.round(c0[0] + (c1[0] - c0[0]) * k);
  const g = Math.round(c0[1] + (c1[1] - c0[1]) * k);
  const b = Math.round(c0[2] + (c1[2] - c0[2]) * k);
  return `rgb(${r},${g},${b})`;
}

/**
 * Build monochrome and per-region human-color shade palettes.
 */
export function buildPalettes(flags) {
  const { IS_BW_ENGRAVING, IS_HUMAN_COLOR, IS_COLOR_MASK } = flags;
  const palette = new Array(BUCKETS);
  for (let i = 0; i < BUCKETS; i++) {
    const t = i / (BUCKETS - 1);
    if (IS_BW_ENGRAVING || IS_HUMAN_COLOR) {
      const g = Math.round(125 - t * 125);
      palette[i] = `rgb(${g},${g},${g})`;
    } else if (IS_COLOR_MASK) {
      const g = Math.round(205 - t * 199);
      palette[i] = `rgb(${g},${g},${Math.min(255, g + 2)})`;
    } else {
      const v = Math.round(32 + t * 223);
      const r = Math.min(255, Math.round(v * (0.97 + 0.03 * t)));
      const g = Math.min(255, Math.round(v * (0.985 + 0.015 * t)));
      const b = Math.min(255, Math.round(v + (t > 0.65 ? (t - 0.65) * 10 : 0)));
      palette[i] = `rgb(${r},${g},${b})`;
    }
  }

  const totalBuckets = IS_HUMAN_COLOR ? 9 * BUCKETS : BUCKETS;
  const humanPalette = new Array(totalBuckets);
  if (IS_HUMAN_COLOR) {
    for (let reg = 0; reg < 9; reg++) {
      for (let i = 0; i < BUCKETS; i++) {
        const t = i / (BUCKETS - 1);
        let col;
        if (reg === R_FACE || reg === R_HAND) {
          if (t < 0.35) col = lerpRgbCss([204, 134, 92], [168, 102, 66], t / 0.35);
          else if (t < 0.72) col = lerpRgbCss([168, 102, 66], [82, 46, 30], (t - 0.35) / 0.37);
          else col = lerpRgbCss([82, 46, 30], [22, 14, 12], (t - 0.72) / 0.28);
        } else if (reg === R_BODY) {
          if (t < 0.5) col = lerpRgbCss([52, 92, 168], [28, 62, 138], t / 0.5);
          else col = lerpRgbCss([28, 62, 138], [14, 34, 88], (t - 0.5) / 0.5);
        } else if (reg === R_HAIR) {
          col = lerpRgbCss([62, 46, 38], [14, 10, 10], t);
        } else if (reg === R_EYE_L || reg === R_EYE_R) {
          col = lerpRgbCss([145, 96, 68], [12, 8, 8], t);
        } else if (reg === R_PHONE) {
          col = lerpRgbCss([118, 124, 134], [24, 28, 34], t);
        } else {
          col = palette[i];
        }
        humanPalette[reg * BUCKETS + i] = col;
      }
    }
  }

  return { PALETTE: palette, HUMAN_PALETTE: humanPalette, TOTAL_BUCKETS: totalBuckets };
}
