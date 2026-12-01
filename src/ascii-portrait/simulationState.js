import {
  R_EYE_L, R_EYE_R, R_HAIR, PHASE1_END, hash01, clamp,
} from './constants';

/**
 * Allocate typed cell arrays, materialization schedules, draw buckets, and particles.
 */
export function createSimulationState(DATA, cfg) {
  const { CELL_W, CELL_H, ROWS, UNIT, FACE_CX, ACTIVE_X_MIN, ACTIVE_X_MAX, TOTAL_BUCKETS } = cfg;
  const rawCells = DATA.cells;
  const N = rawCells.length;

  const baseX = new Float32Array(N);
  const baseY = new Float32Array(N);
  const baseIdx = new Uint8Array(N);
  const baseLum = new Uint8Array(N);
  const regionArr = new Uint8Array(N);
  const hairWeight = new Float32Array(N);
  const hairStrand = new Uint8Array(N);
  const hairZone = new Uint8Array(N);
  const eyeU = new Float32Array(N);
  const eyeV = new Float32Array(N);
  const isHairEdge = new Uint8Array(N);

  const seedA = new Float32Array(N);
  const seedB = new Float32Array(N);
  const seedC = new Float32Array(N);

  const spawnTime = new Float32Array(N);
  const lockTime = new Float32Array(N);
  const fallStartY = new Float32Array(N);
  const fallDriftX = new Float32Array(N);
  const floatHold = new Float32Array(N);

  const curOffX = new Float32Array(N);
  const curOffY = new Float32Array(N);
  const curVelX = new Float32Array(N);
  const curVelY = new Float32Array(N);
  const hairEdgeIndices = [];

  for (let i = 0; i < N; i++) {
    const cell = rawCells[i];
    const [col, row, idx, lum, reg, hwRaw, hs, hz, uOrEdge, vInt] = cell;

    baseX[i] = (col + 0.5) * CELL_W;
    baseY[i] = (row + 0.5) * CELL_H;
    baseIdx[i] = idx;
    baseLum[i] = lum;
    regionArr[i] = reg;
    hairWeight[i] = hwRaw / 100;
    hairStrand[i] = hs;
    hairZone[i] = hz;

    if (reg === R_EYE_L || reg === R_EYE_R) {
      eyeU[i] = uOrEdge / 100;
      eyeV[i] = vInt / 100;
    } else if (reg === R_HAIR && uOrEdge === 1) {
      isHairEdge[i] = 1;
      hairEdgeIndices.push(i);
    }

    const r1 = hash01(i * 1.13 + row * 7.3 + col * 3.1);
    const r2 = hash01(i * 2.71 + col * 11.9 + row * 1.7);
    const r3 = hash01(i * 4.37 + row * 5.9 + col * 13.3);
    seedA[i] = r1;
    seedB[i] = r2;
    seedC[i] = r3;

    const rowFrac = row / (ROWS - 1);
    const colWave = Math.sin(col * 0.075 + row * 0.04) * 0.14 + (r1 - 0.5) * 0.24;
    const targetT = 0.58 + rowFrac * 4.05 + colWave;
    const fallDur = 0.58 + r2 * 0.68;

    lockTime[i] = clamp(targetT, 0.35, PHASE1_END - 0.06);
    spawnTime[i] = Math.max(0.02, lockTime[i] - fallDur);
    fallStartY[i] = -(115 + r3 * 225 + (1 - rowFrac) * 55) * UNIT;
    fallDriftX[i] = (r1 - 0.5) * 56 * UNIT;
    floatHold[i] = r3 > 0.76 ? (0.14 + (r3 - 0.76) * 0.72) : 0;
  }

  const MAX_DRAW = N + 256;
  const bHead = new Int32Array(TOTAL_BUCKETS);
  const bNext = new Int32Array(MAX_DRAW);
  const bChar = new Uint8Array(MAX_DRAW);
  const bX = new Float32Array(MAX_DRAW);
  const bY = new Float32Array(MAX_DRAW);

  const dotX = Array.from({ length: 8 }, () => new Float32Array(N));
  const dotY = Array.from({ length: 8 }, () => new Float32Array(N));
  const dotCnt = new Int32Array(8);
  const fadeDotX = new Float32Array(N);
  const fadeDotY = new Float32Array(N);
  const fadeDotReg = new Uint8Array(N);
  const fadeDotAlp = new Float32Array(N);

  const glowChar = new Uint8Array(N);
  const glowX = new Float32Array(N);
  const glowY = new Float32Array(N);
  const glowAlpha = new Float32Array(N);

  const INTRO_PARTICLES = 135;
  const introP = Array.from({ length: INTRO_PARTICLES }, (_, k) => ({
    x: ACTIVE_X_MIN + hash01(k * 9.1) * Math.max(10, ACTIVE_X_MAX - ACTIVE_X_MIN),
    y: -hash01(k * 5.7) * 380 * UNIT,
    speed: (90 + hash01(k * 3.3) * 155) * UNIT,
    swayAmp: (3 + hash01(k * 7.9) * 8) * UNIT,
    swayFreq: 1.2 + hash01(k * 2.1) * 1.8,
    phase: hash01(k * 13.7) * Math.PI * 2,
    glyphIdx: 1 + Math.floor(hash01(k * 17.3) * 5),
    lum: 75 + Math.floor(hash01(k * 19.1) * 115),
  }));

  const STRAY_COUNT = 54;
  const strayParticles = [];
  if (hairEdgeIndices.length > 0) {
    for (let k = 0; k < STRAY_COUNT; k++) {
      const homeIdx = hairEdgeIndices[Math.floor(hash01(k * 11.7 + 3.1) * hairEdgeIndices.length)];
      strayParticles.push({
        homeIdx,
        phase: hash01(k * 6.3 + 1.9) * 14.0,
        period: 4.8 + hash01(k * 8.9) * 4.4,
        driftX: (baseX[homeIdx] < FACE_CX ? -1 : 1) * (16 + hash01(k * 4.7) * 38) * UNIT,
        driftY: (-8 + hash01(k * 15.1) * 34) * UNIT,
        curlFreq: 1.4 + hash01(k * 3.9) * 1.6,
        glyphIdx: 1 + Math.floor(hash01(k * 19.3) * 6),
      });
    }
  }

  return {
    N, MAX_DRAW,
    baseX, baseY, baseIdx, baseLum, regionArr, hairWeight, hairStrand, hairZone,
    eyeU, eyeV, seedA, seedB, seedC,
    spawnTime, lockTime, fallStartY, fallDriftX, floatHold,
    curOffX, curOffY, curVelX, curVelY,
    bHead, bNext, bChar, bX, bY,
    dotX, dotY, dotCnt, fadeDotX, fadeDotY, fadeDotReg, fadeDotAlp,
    glowChar, glowX, glowY, glowAlpha,
    INTRO_PARTICLES, introP, strayParticles,
  };
}

export function computeWindState(t) {
  const gust = 0.72
    + 0.28 * Math.sin(t * 0.41)
    + 0.18 * Math.sin(t * 0.73 + 1.4)
    + 0.12 * Math.cos(t * 0.19 - 0.8);
  const crossDraft = Math.sin(t * 0.33 + 0.6) * 0.55 + Math.cos(t * 0.58) * 0.3;
  return { gust, crossDraft };
}
