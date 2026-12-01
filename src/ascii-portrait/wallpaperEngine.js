import {
  R_HAIR, R_FACE, R_EYE_L, R_EYE_R, R_BINDI, R_HAND, R_BODY, R_PHONE,
  FALL_GLYPHS, LID_SKIN_RAMP, BUCKETS,
  clamp, smoothstep, smootherstep, buildPalettes,
} from './constants';
import { createSimulationState, computeWindState } from './simulationState';
import { createCamera, createEyeSystem, createCursorSystem } from './subsystems';
import { emitAmbientParticles, paintPortraitFrame } from './frameRenderer';

function buildConfig(DATA) {
  const COLS = DATA.cols;
  const ROWS = DATA.rows;
  const SRC_W = DATA.srcW;
  const SRC_H = DATA.srcH;
  const IS_INVERTED = Boolean(DATA.inverted);
  const IS_COLOR_MASK = DATA.theme === 'color-mask';
  const IS_BW_ENGRAVING = DATA.theme === 'bw-engraving';
  const IS_HUMAN_COLOR = DATA.theme === 'human-color';
  const IS_LIGHT_PAPER = IS_COLOR_MASK || IS_BW_ENGRAVING || IS_HUMAN_COLOR;
  const BG_COLOR = DATA.bgColor || (IS_LIGHT_PAPER ? '#fcfcfa' : '#000000');

  return {
    COLS, ROWS, SRC_W, SRC_H,
    CELL_W: SRC_W / COLS,
    CELL_H: SRC_H / ROWS,
    RAMP: DATA.ramp,
    RAMP_LEN: DATA.ramp.length,
    FACE_CX: DATA.faceCenter[0] * SRC_W,
    FACE_CY: DATA.faceCenter[1] * SRC_H,
    EYE_MID_X: ((DATA.eyes.left.cx + DATA.eyes.right.cx) * 0.5) * SRC_W,
    EYE_MID_Y: ((DATA.eyes.left.cy + DATA.eyes.right.cy) * 0.5) * SRC_H,
    UNIT: SRC_H / 576,
    IS_INVERTED, IS_COLOR_MASK, IS_BW_ENGRAVING, IS_HUMAN_COLOR, IS_LIGHT_PAPER,
    BG_COLOR,
    ACTIVE_X_MIN: typeof DATA.activeXMin === 'number' ? DATA.activeXMin : 280,
    ACTIVE_X_MAX: typeof DATA.activeXMax === 'number' ? DATA.activeXMax : SRC_W,
  };
}

function createDotPattern(ctx, cfg, DATA) {
  if (!(cfg.IS_BW_ENGRAVING || cfg.IS_HUMAN_COLOR) || !DATA.bgDotGrid) {
    return { bgDotPattern: null, dotTileW: 24, dotTileH: 32 };
  }
  const dotTile = document.createElement('canvas');
  dotTile.width = 24;
  dotTile.height = 32;
  const dCtx = dotTile.getContext('2d');
  dCtx.font = '700 28px "SF Mono", "Menlo", "Consolas", "Liberation Mono", "Courier New", monospace';
  dCtx.textAlign = 'center';
  dCtx.textBaseline = 'middle';
  dCtx.fillStyle = cfg.IS_HUMAN_COLOR ? 'rgba(60, 56, 52, 0.24)' : 'rgba(0, 0, 0, 0.34)';
  dCtx.fillText('.', 12, 16);
  return { bgDotPattern: ctx.createPattern(dotTile, 'repeat'), dotTileW: 24, dotTileH: 32 };
}

/**
 * Initialize and run the Living ASCII Portrait canvas animation.
 * Returns a cleanup/control handle with restart() and destroy().
 */
export function startWallpaper(DATA, canvas, options = {}) {
  if (!DATA || !DATA.cells || !canvas) {
    return { restart: () => {}, destroy: () => {} };
  }

  const {
    container = null,
    managePageBg = false,
    listenOnWindow = !container,
    exposeGlobal = !container,
  } = options;

  const cfg = buildConfig(DATA);
  const palettes = buildPalettes(cfg);
  cfg.TOTAL_BUCKETS = palettes.TOTAL_BUCKETS;

  const prevHtmlBg = managePageBg ? document.documentElement.style.backgroundColor : '';
  const prevBodyBg = managePageBg ? document.body.style.backgroundColor : '';
  if (managePageBg && cfg.IS_LIGHT_PAPER) {
    document.documentElement.style.backgroundColor = cfg.BG_COLOR;
    document.body.style.backgroundColor = cfg.BG_COLOR;
  }
  if (cfg.IS_LIGHT_PAPER) {
    canvas.style.backgroundColor = cfg.BG_COLOR;
  }

  const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
  const glowCanvas = document.createElement('canvas');
  const glowCtx = glowCanvas.getContext('2d', { alpha: true });
  const { bgDotPattern, dotTileW, dotTileH } = createDotPattern(ctx, cfg, DATA);

  const state = createSimulationState(DATA, cfg);
  const camera = createCamera(DATA, cfg, canvas, glowCanvas, container);
  const eyeSystem = createEyeSystem(cfg, state);
  const cursor = createCursorSystem(cfg.UNIT, camera);

  let bPoolCnt = 0;
  let fadeDotCnt = 0;
  let glowCnt = 0;
  let rafId = 0;
  let destroyed = false;

  function pushDrawCell(bucketId, ch, sx, sy) {
    if (bPoolCnt >= state.MAX_DRAW) return;
    const id = bPoolCnt++;
    state.bChar[id] = ch;
    state.bX[id] = sx;
    state.bY[id] = sy;
    state.bNext[id] = state.bHead[bucketId];
    state.bHead[bucketId] = id;
  }

  let startTime = performance.now();
  let lastTime = startTime;
  let manualElapsed = null;

  function renderFrame(now) {
    if (destroyed) return;

    const dt = clamp((now - lastTime) * 0.001, 0.001, 0.05);
    lastTime = now;
    const elapsed = manualElapsed !== null ? manualElapsed : (now - startTime) * 0.001;

    camera.update(elapsed);
    cursor.update(dt);
    eyeSystem.update(dt, elapsed, cursor);

    const wind = computeWindState(elapsed);
    const hairFlowStrength = smoothstep(0.6, 5.4, elapsed);
    const liveRamp = smoothstep(3.8, 6.2, elapsed);
    const breathPhase = elapsed * 1.15;
    const { UNIT, RAMP_LEN } = cfg;
    const { IS_LIGHT_PAPER, IS_COLOR_MASK, IS_BW_ENGRAVING, IS_HUMAN_COLOR } = cfg;

    const bodyBreathY = Math.sin(breathPhase) * 0.72 * liveRamp * UNIT;
    const handBreathY = Math.sin(breathPhase - 0.35) * 0.44 * liveRamp * UNIT;
    const faceBreathY = Math.sin(breathPhase - 0.55) * 0.28 * liveRamp * UNIT;
    const faceBreathX = Math.sin(elapsed * 0.42) * 0.16 * liveRamp * UNIT;

    state.bHead.fill(-1);
    bPoolCnt = 0;
    state.dotCnt.fill(0);
    fadeDotCnt = 0;
    glowCnt = 0;

    const { vw, vh, scale, offsetX: offX, offsetY: offY } = camera;
    const interactRamp = smoothstep(2.5, 5.2, elapsed);
    const curRadius = 96 * UNIT;
    const curRadiusSq = curRadius * curRadius;
    const springK = 28.0;
    const damping = Math.exp(-dt * 7.8);

    for (let i = 0; i < state.N; i++) {
      const tSpawn = state.spawnTime[i];
      if (elapsed < tSpawn) continue;

      const reg = state.regionArr[i];
      const bx = state.baseX[i];
      const by = state.baseY[i];
      const tLock = state.lockTime[i];
      let px = bx;
      let py = by;
      let lum = state.baseLum[i];
      let charIdx = state.baseIdx[i];
      let dotReg = reg === R_EYE_R ? R_EYE_L : reg;
      let extraGlow = 0;
      let matAlpha = 1.0;

      if (elapsed < tLock) {
        const p = clamp((elapsed - tSpawn) / (tLock - tSpawn), 0, 1);
        const hold = state.floatHold[i];
        if (hold > 0 && p > 1 - hold) {
          const hp = (p - (1 - hold)) / hold;
          const hoverEase = 1 - smootherstep(0, 1, hp);
          px += Math.sin(elapsed * 9.5 + state.seedA[i] * 20) * 3.8 * hoverEase * UNIT;
          py += (Math.cos(elapsed * 7.5 + state.seedB[i] * 20) * 3.2 * hoverEase - 5.5 * hoverEase) * UNIT;
          matAlpha = 0.72 + 0.28 * hp;
        } else {
          const fp = hold > 0 ? p / (1 - hold) : p;
          const inv = 1 - fp;
          const fallEase = inv * inv * inv;
          py += state.fallStartY[i] * fallEase;
          px += state.fallDriftX[i] * fallEase + Math.sin(fp * Math.PI * 2 + state.seedA[i] * 6.28) * 5.0 * inv * UNIT;
          matAlpha = smoothstep(0.0, 0.22, fp) * (0.45 + 0.55 * fp);
        }
        if (p < 0.82) {
          const gStep = Math.floor(elapsed * 14 + state.seedB[i] * 10) % FALL_GLYPHS.length;
          charIdx = Math.min(RAMP_LEN - 1, Math.max(1, Math.round(1 + (gStep / FALL_GLYPHS.length) * Math.max(2, charIdx))));
        }
        lum = (IS_LIGHT_PAPER ? Math.max(lum, 95) : Math.max(lum, 150)) * matAlpha;
      } else {
        const sinceLock = elapsed - tLock;
        if (sinceLock < 0.42) {
          const gleam = 1 - sinceLock / 0.42;
          const g2 = gleam * gleam;
          if (!IS_LIGHT_PAPER) lum = Math.min(255, lum + g2 * 65);
          extraGlow += g2 * 0.45;
        }
      }

      if (reg === R_HAIR) {
        const hw = state.hairWeight[i] * hairFlowStrength;
        const hs = state.hairStrand[i];
        const hz = state.hairZone[i];
        const strandPhase = hs * 0.78 + state.seedA[i] * 0.35;
        const ny = by / UNIT;
        let waveX = 0;
        let waveY = 0;
        let waveCrest = 0;

        if (hz === 0) {
          const w1 = Math.sin(ny * 0.022 - elapsed * 1.45 + strandPhase);
          waveX = w1 * 3.6 * hw * wind.gust;
          waveY = Math.cos(ny * 0.022 - elapsed * 1.45 + strandPhase) * 1.2 * hw;
          waveCrest = w1;
        } else if (hz === 1) {
          const w1 = Math.sin(ny * 0.0175 - elapsed * 1.85 + strandPhase);
          const w2 = Math.sin(ny * 0.036 - elapsed * 2.95 + strandPhase * 1.65);
          const w3 = Math.sin(ny * 0.0105 - elapsed * 1.02 + hs * 0.42);
          waveX = (w1 * 9.8 + w2 * 3.6 + w3 * 5.8 * wind.gust + wind.crossDraft * 3.2) * hw;
          waveY = (Math.cos(ny * 0.0175 - elapsed * 1.85 + strandPhase) * 2.5 + w2 * 1.1) * hw;
          waveCrest = 0.65 * w1 + 0.35 * w2;
        } else if (hz === 2) {
          const w1 = Math.sin(ny * 0.0195 - elapsed * 1.62 + strandPhase + 1.9);
          const w2 = Math.sin(ny * 0.039 - elapsed * 2.68 + strandPhase * 1.4);
          waveX = (w1 * 7.2 + w2 * 2.9 + wind.crossDraft * 2.4) * hw * wind.gust;
          waveY = Math.cos(ny * 0.0195 - elapsed * 1.62 + strandPhase + 1.9) * 2.1 * hw;
          waveCrest = 0.65 * w1 + 0.35 * w2;
        } else {
          const dirSign = hz === 3 ? -1 : 1;
          const w1 = Math.sin(ny * 0.027 - elapsed * 2.28 + strandPhase * 1.25 + dirSign * 0.9);
          const w2 = Math.cos(ny * 0.048 - elapsed * 3.35 + state.seedB[i] * 6.28);
          waveX = (w1 * 6.6 + w2 * 2.6) * hw * wind.gust;
          waveY = Math.cos(ny * 0.027 - elapsed * 2.28 + strandPhase) * 2.4 * hw;
          waveCrest = 0.6 * w1 + 0.4 * w2;
        }

        px += waveX * UNIT;
        py += waveY * UNIT;
        if (elapsed >= tLock && charIdx > 0) {
          lum = clamp(lum + waveCrest * 26 * hw, 28, 255);
          charIdx = clamp(charIdx + Math.round(waveCrest * 1.65 * hw), 1, RAMP_LEN - 1);
          if (waveCrest > 0.62 && lum > 155) extraGlow += (waveCrest - 0.62) * 0.45 * hw;
        }
      } else if (reg === R_EYE_L || reg === R_EYE_R) {
        px += faceBreathX;
        py += faceBreathY;
        if (elapsed >= tLock) {
          const res = eyeSystem.evaluateEyeCell(i, lum);
          lum = res.lum;
          if ((IS_COLOR_MASK || IS_HUMAN_COLOR) && (res.isLidSkin || res.isLidEdge)) {
            dotReg = R_FACE;
          }
          if (lum < 12) {
            charIdx = (IS_BW_ENGRAVING || IS_HUMAN_COLOR) ? 1 : 0;
          } else if (res.isLidSkin) {
            const lidStep = clamp(Math.floor(((lum - 48) / 172) * (LID_SKIN_RAMP.length - 1)), 0, LID_SKIN_RAMP.length - 1);
            charIdx = IS_COLOR_MASK ? 0 : (IS_BW_ENGRAVING || IS_HUMAN_COLOR) ? 1 : LID_SKIN_RAMP[lidStep];
          } else {
            charIdx = clamp(Math.floor(Math.pow(lum / 255, IS_LIGHT_PAPER ? 0.88 : 0.92) * (RAMP_LEN - 1)), 1, RAMP_LEN - 1);
          }
          extraGlow += res.shimmer * 0.78;
        }
      } else if (reg === R_FACE || reg === R_BINDI) {
        px += faceBreathX;
        py += faceBreathY;
      } else if (reg === R_HAND || reg === R_PHONE) {
        px += faceBreathX * 0.55;
        py += handBreathY;
      } else if (reg === R_BODY) {
        py += bodyBreathY;
      }

      if (elapsed >= tLock && charIdx > 0 && reg !== R_BINDI && reg !== R_EYE_L && reg !== R_EYE_R) {
        const flicker = Math.sin(elapsed * (1.8 + state.seedA[i] * 2.9) + state.seedB[i] * 62.8);
        const hiWeight = lum > 155 ? 1.0 : 0.42;
        lum = clamp(lum + flicker * 11 * hiWeight, 22, 255);
        if (state.seedC[i] > 0.86 && lum > 135 && flicker > 0.82) {
          charIdx = clamp(charIdx + (state.seedA[i] > 0.5 ? 1 : -1), 1, RAMP_LEN - 1);
        }
      }

      let forceX = 0;
      let forceY = 0;
      let rippleGlint = 0;
      if (interactRamp > 0.01 && elapsed >= tLock) {
        const resp = reg === R_HAIR ? 1.72 : (reg === R_EYE_L || reg === R_EYE_R || reg === R_BINDI) ? 0.24 : reg === R_FACE ? 0.42 : 0.92;
        if (cursor.active) {
          const dx = px - cursor.px;
          const dy = py - cursor.py;
          const d2 = dx * dx + dy * dy;
          if (d2 < curRadiusSq && d2 > 0.001) {
            const dist = Math.sqrt(d2);
            const falloff = 1 - dist / curRadius;
            const smoothF = falloff * falloff * (3 - 2 * falloff);
            const nx = dx / dist;
            const ny = dy / dist;
            const push = 310 * smoothF * resp * interactRamp * UNIT;
            forceX += nx * push - ny * push * 0.16;
            forceY += ny * push + nx * push * 0.16;
            if (reg === R_HAIR && cursor.speed > 12 * UNIT) {
              const drag = smoothF * 0.52 * state.hairWeight[i] * interactRamp;
              forceX += cursor.vx * drag;
              forceY += cursor.vy * drag;
            }
            rippleGlint += smoothF * 28 * resp;
          }
        }
        for (let r = 0; r < cursor.ripples.length; r++) {
          const rp = cursor.ripples[r];
          const dx = px - rp.x;
          const dy = py - rp.y;
          const dist = Math.hypot(dx, dy);
          const band = Math.abs(dist - rp.radius);
          const bandW = 26 * UNIT;
          if (band < bandW && dist > 1) {
            const wave = Math.cos((band / bandW) * Math.PI * 0.5);
            const env = (1 - rp.age / rp.life) * rp.strength * wave * wave;
            const rPush = 240 * env * resp * interactRamp * UNIT;
            forceX += (dx / dist) * rPush;
            forceY += (dy / dist) * rPush;
            rippleGlint += env * 34;
          }
        }
      }

      let vx = (state.curVelX[i] + (forceX - state.curOffX[i] * springK) * dt) * damping;
      let vy = (state.curVelY[i] + (forceY - state.curOffY[i] * springK) * dt) * damping;
      let ox = state.curOffX[i] + vx * dt;
      let oy = state.curOffY[i] + vy * dt;
      const maxDisp = (reg === R_HAIR ? 34 : (reg === R_FACE || reg === R_EYE_L || reg === R_EYE_R || reg === R_BINDI) ? 7.5 : 20) * UNIT;
      const dMag = Math.hypot(ox, oy);
      if (dMag > maxDisp) {
        const s = maxDisp / dMag;
        ox *= s;
        oy *= s;
      }
      state.curVelX[i] = vx;
      state.curVelY[i] = vy;
      state.curOffX[i] = ox;
      state.curOffY[i] = oy;
      px += ox;
      py += oy;

      if (rippleGlint > 0.5 && charIdx > 0 && !IS_LIGHT_PAPER) {
        lum = clamp(lum + rippleGlint, 0, 255);
        extraGlow += Math.min(0.45, rippleGlint / 90);
      }

      const sx = offX + px * scale;
      const sy = offY + py * scale;
      if (sx < -24 || sx > vw + 24 || sy < -24 || sy > vh + 24) continue;

      if (IS_COLOR_MASK) {
        if (matAlpha < 0.88) {
          state.fadeDotX[fadeDotCnt] = sx;
          state.fadeDotY[fadeDotCnt] = sy;
          state.fadeDotReg[fadeDotCnt] = dotReg;
          state.fadeDotAlp[fadeDotCnt] = matAlpha;
          fadeDotCnt++;
        } else {
          const dpos = state.dotCnt[dotReg]++;
          state.dotX[dotReg][dpos] = sx;
          state.dotY[dotReg][dpos] = sy;
        }
      }

      if (charIdx <= 0 || lum < 12) continue;
      const shadeIdx = clamp(Math.floor(((lum - 12) / 243) * (BUCKETS - 1)), 0, BUCKETS - 1);
      pushDrawCell(IS_HUMAN_COLOR ? (dotReg * BUCKETS + shadeIdx) : shadeIdx, charIdx, sx, sy);

      if (!IS_LIGHT_PAPER && (lum > 186 || extraGlow > 0.14)) {
        state.glowChar[glowCnt] = charIdx;
        state.glowX[glowCnt] = sx;
        state.glowY[glowCnt] = sy;
        state.glowAlpha[glowCnt] = clamp(((lum - 180) / 75) * 0.55 + extraGlow, 0.1, 1.0);
        glowCnt++;
      }
    }

    fadeDotCnt = emitAmbientParticles({
      elapsed, wind, state, cfg, camera, pushDrawCell, fadeDotCnt,
    });

    paintPortraitFrame({
      ctx, glowCanvas, glowCtx, bgDotPattern, dotTileW, dotTileH,
      state, cfg, camera, palettes, fadeDotCnt, glowCnt,
    });

    rafId = requestAnimationFrame(renderFrame);
  }

  const pointerTarget = listenOnWindow ? window : canvas;
  const toLocal = (clientX, clientY) => {
    const r = canvas.getBoundingClientRect();
    return [clientX - r.left, clientY - r.top];
  };
  const onPointerMove = (e) => {
    const [lx, ly] = toLocal(e.clientX, e.clientY);
    cursor.onMove(lx, ly);
  };
  const onPointerDown = (e) => {
    const [lx, ly] = toLocal(e.clientX, e.clientY);
    cursor.spawnClickRipple(lx, ly);
  };
  const onPointerUp = (e) => {
    if (e.pointerType === 'touch') cursor.onLeave();
  };
  const onPointerLeave = () => cursor.onLeave();
  const onResize = () => camera.resize();
  const onOrient = () => setTimeout(() => { if (!destroyed) camera.resize(); }, 120);

  pointerTarget.addEventListener('pointermove', onPointerMove, { passive: true });
  pointerTarget.addEventListener('pointerdown', onPointerDown, { passive: true });
  pointerTarget.addEventListener('pointerup', onPointerUp, { passive: true });
  pointerTarget.addEventListener('pointercancel', onPointerLeave, { passive: true });
  pointerTarget.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onPointerLeave, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onOrient);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);

  let resizeObserver = null;
  if (container && 'ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => camera.resize());
    resizeObserver.observe(container);
  }

  camera.resize();

  if (exposeGlobal) {
    window.__WALLPAPER__ = {
      setElapsed(t) { manualElapsed = t; },
      clearElapsed() { manualElapsed = null; startTime = performance.now(); },
      setBlink(b) { eyeSystem.forcedBlink = b; },
      setCursor(x, y) { const [lx, ly] = toLocal(x, y); cursor.onMove(lx, ly); },
      clearCursor() { cursor.onLeave(); },
      getStats() {
        return {
          cells: state.N,
          scale: camera.scale,
          zoomProgress: camera.zoomProgress,
          blink: eyeSystem.blink,
          gazeX: eyeSystem.gazeX,
          gazeY: eyeSystem.gazeY,
        };
      },
    };
  }

  rafId = requestAnimationFrame(renderFrame);

  return {
    restart() {
      manualElapsed = null;
      startTime = performance.now();
      lastTime = startTime;
      state.curOffX.fill(0);
      state.curOffY.fill(0);
      state.curVelX.fill(0);
      state.curVelY.fill(0);
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(rafId);
      pointerTarget.removeEventListener('pointermove', onPointerMove);
      pointerTarget.removeEventListener('pointerdown', onPointerDown);
      pointerTarget.removeEventListener('pointerup', onPointerUp);
      pointerTarget.removeEventListener('pointercancel', onPointerLeave);
      pointerTarget.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrient);
      if (window.visualViewport) window.visualViewport.removeEventListener('resize', onResize);
      if (resizeObserver) resizeObserver.disconnect();
      if (exposeGlobal && window.__WALLPAPER__) delete window.__WALLPAPER__;
      if (managePageBg && cfg.IS_LIGHT_PAPER) {
        document.documentElement.style.backgroundColor = prevHtmlBg;
        document.body.style.backgroundColor = prevBodyBg;
      }
    },
  };
}
