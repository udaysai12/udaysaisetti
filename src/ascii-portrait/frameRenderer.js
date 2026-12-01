import {
  R_HAIR, R_BODY, PHASE1_END, BUCKETS, DOT_COLORS, DOT_GROUPS, clamp, smoothstep,
} from './constants';

/**
 * Append Phase 1 intro falling glyphs and drifting stray hair particles.
 */
export function emitAmbientParticles({
  elapsed, wind, state, cfg, camera, pushDrawCell, fadeDotCnt,
}) {
  const { vw, vh, scale, offsetX: offX, offsetY: offY } = camera;
  const { SRC_H, UNIT, IS_HUMAN_COLOR, IS_COLOR_MASK } = cfg;

  if (elapsed < PHASE1_END + 0.35) {
    const dustFade = smoothstep(0.0, 0.45, elapsed) * (1 - smoothstep(PHASE1_END - 0.9, PHASE1_END + 0.2, elapsed));
    const frontierY = clamp((elapsed / (PHASE1_END - 0.25)) * SRC_H, 0, SRC_H);
    for (let k = 0; k < state.INTRO_PARTICLES; k++) {
      const p = state.introP[k];
      const py = ((p.y + elapsed * p.speed) % (SRC_H + 140 * UNIT)) - 70 * UNIT;
      const distAhead = py - frontierY;
      if (distAhead > 110 * UNIT || py < -30 * UNIT) continue;
      const lum = p.lum * dustFade * (1 - smoothstep(15 * UNIT, 110 * UNIT, distAhead));
      if (lum < 22) continue;
      const sx = offX + (p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp) * scale;
      const sy = offY + py * scale;
      if (sx < -20 || sx > vw + 20 || sy < -20 || sy > vh + 20) continue;
      const shadeIdx = clamp(Math.floor(((lum - 16) / 239) * (BUCKETS - 1)), 0, BUCKETS - 1);
      pushDrawCell(shadeIdx, p.glyphIdx, sx, sy);
    }
  }

  if (elapsed > 3.2 && state.strayParticles.length > 0) {
    const strayRamp = smoothstep(3.2, 6.2, elapsed);
    for (let k = 0; k < state.strayParticles.length; k++) {
      const sp = state.strayParticles[k];
      const hi = sp.homeIdx;
      if (elapsed < state.lockTime[hi]) continue;
      const cycle = ((elapsed + sp.phase) % sp.period) / sp.period;
      if (cycle > 0.68) continue;
      const p = cycle / 0.68;
      const arc = Math.sin(p * Math.PI);
      const arcSmooth = arc * arc;
      const px = state.baseX[hi] + sp.driftX * arcSmooth * wind.gust + Math.sin(p * Math.PI * 2 * sp.curlFreq + sp.phase) * 5.5 * arc * UNIT;
      const py = state.baseY[hi] + sp.driftY * arcSmooth + Math.cos(p * Math.PI * 2 + sp.phase) * 4.5 * arc * UNIT;
      const sx = offX + px * scale;
      const sy = offY + py * scale;
      if (sx < -20 || sx > vw + 20 || sy < -20 || sy > vh + 20) continue;
      const lum = (92 + 78 * arc) * strayRamp;
      if (lum < 22) continue;
      const shadeIdx = clamp(Math.floor(((lum - 16) / 239) * (BUCKETS - 1)), 0, BUCKETS - 1);
      pushDrawCell(IS_HUMAN_COLOR ? (R_HAIR * BUCKETS + shadeIdx) : shadeIdx, sp.glyphIdx, sx, sy);
      if (IS_COLOR_MASK) {
        state.fadeDotX[fadeDotCnt] = sx;
        state.fadeDotY[fadeDotCnt] = sy;
        state.fadeDotReg[fadeDotCnt] = R_HAIR;
        state.fadeDotAlp[fadeDotCnt] = arc * strayRamp;
        fadeDotCnt++;
      }
    }
  }

  return fadeDotCnt;
}

/**
 * Execute Pass 1 (background, optional halftone dots, ASCII glyphs) and Pass 2 (highlight bloom).
 */
export function paintPortraitFrame({
  ctx, glowCanvas, glowCtx, bgDotPattern, dotTileW, dotTileH,
  state, cfg, camera, palettes, fadeDotCnt, glowCnt,
}) {
  const { vw, vh, dpr, scale, offsetX: offX, offsetY: offY } = camera;
  const {
    CELL_W, CELL_H, RAMP, BG_COLOR, IS_LIGHT_PAPER, IS_COLOR_MASK,
    IS_BW_ENGRAVING, IS_HUMAN_COLOR, TOTAL_BUCKETS,
  } = cfg;
  const { PALETTE, HUMAN_PALETTE } = palettes;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = BG_COLOR;
  ctx.fillRect(0, 0, vw, vh);

  if (bgDotPattern && 'setTransform' in bgDotPattern) {
    bgDotPattern.setTransform(new DOMMatrix().translate(offX, offY).scale((CELL_W * scale) / dotTileW, (CELL_H * scale) / dotTileH));
    ctx.fillStyle = bgDotPattern;
    ctx.fillRect(0, 0, vw, vh);
  }

  if (IS_COLOR_MASK) {
    const dotW = Math.max(1.5, CELL_W * scale * 0.45);
    const dotH = Math.max(1.5, CELL_H * scale * 0.43);
    const dotOx = -CELL_W * scale * 0.46;
    const dotOy = -CELL_H * scale * 0.44;
    for (let g = 0; g < DOT_GROUPS.length; g++) {
      const regId = DOT_GROUPS[g];
      const cnt = state.dotCnt[regId];
      if (cnt === 0) continue;
      ctx.fillStyle = DOT_COLORS[regId];
      const xs = state.dotX[regId];
      const ys = state.dotY[regId];
      for (let j = 0; j < cnt; j++) ctx.fillRect(xs[j] + dotOx, ys[j] + dotOy, dotW, dotH);
    }
    for (let j = 0; j < fadeDotCnt; j++) {
      ctx.globalAlpha = state.fadeDotAlp[j];
      ctx.fillStyle = DOT_COLORS[state.fadeDotReg[j]] || DOT_COLORS[R_BODY];
      ctx.fillRect(state.fadeDotX[j] + dotOx, state.fadeDotY[j] + dotOy, dotW, dotH);
    }
    if (fadeDotCnt > 0) ctx.globalAlpha = 1.0;
  }

  const minFont = Math.max(2.2, 4.5 / dpr);
  const fontSize = Math.max(minFont, CELL_H * scale * (IS_COLOR_MASK ? 1.18 : (IS_BW_ENGRAVING || IS_HUMAN_COLOR) ? 1.15 : 1.13));
  ctx.font = `${IS_LIGHT_PAPER ? '700' : '500'} ${fontSize.toFixed(2)}px "SF Mono", "Menlo", "Consolas", "Liberation Mono", "Courier New", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const charOx = IS_COLOR_MASK ? CELL_W * scale * 0.10 : 0;
  const pal = IS_HUMAN_COLOR ? HUMAN_PALETTE : PALETTE;

  for (let b = 0; b < TOTAL_BUCKETS; b++) {
    let ptr = state.bHead[b];
    if (ptr === -1) continue;
    ctx.fillStyle = pal[b];
    while (ptr !== -1) {
      ctx.fillText(RAMP[state.bChar[ptr]], state.bX[ptr] + charOx, state.bY[ptr]);
      ptr = state.bNext[ptr];
    }
  }

  if (!IS_LIGHT_PAPER && glowCnt > 0) {
    const gw = glowCanvas.width;
    const gh = glowCanvas.height;
    const gsx = gw / vw;
    const gsy = gh / vh;
    glowCtx.clearRect(0, 0, gw, gh);
    glowCtx.font = `600 ${Math.max(2.5, fontSize * gsy * 1.18).toFixed(2)}px "SF Mono", "Menlo", "Consolas", monospace`;
    glowCtx.textAlign = 'center';
    glowCtx.textBaseline = 'middle';
    glowCtx.fillStyle = 'rgba(236, 244, 255, 0.85)';
    for (let j = 0; j < glowCnt; j++) {
      if (state.glowAlpha[j] > 0.22) glowCtx.fillText(RAMP[state.glowChar[j]], state.glowX[j] * gsx, state.glowY[j] * gsy);
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.28;
    if ('filter' in ctx) ctx.filter = 'blur(3.5px)';
    ctx.drawImage(glowCanvas, 0, 0, vw, vh);
    ctx.restore();
  }
}
