import {
  REVEAL_END, ZOOM_END, clamp, smoothstep, smootherstep,
} from './constants';

/**
 * Responsive viewport or container camera with Phase 2 cinematic zoom.
 */
export function createCamera(DATA, cfg, canvas, glowCanvas, container) {
  const { SRC_W, SRC_H, ACTIVE_X_MIN, ACTIVE_X_MAX, FACE_CX, FACE_CY, UNIT, IS_LIGHT_PAPER, IS_INVERTED } = cfg;

  function getSize() {
    if (container) {
      const rect = container.getBoundingClientRect();
      return {
        w: Math.max(1, Math.round(container.clientWidth || rect.width)),
        h: Math.max(1, Math.round(container.clientHeight || rect.height)),
      };
    }
    const vv = window.visualViewport;
    return {
      w: Math.max(1, Math.round(vv ? vv.width : window.innerWidth)),
      h: Math.max(1, Math.round(vv ? vv.height : window.innerHeight)),
    };
  }

  return {
    vw: 1,
    vh: 1,
    dpr: 1,
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    baseScale: 1,
    baseOffsetX: 0,
    baseOffsetY: 0,
    zoomProgress: 0,

    resize() {
      const vp = getSize();
      this.vw = vp.w;
      this.vh = vp.h;
      this.dpr = Math.min(window.devicePixelRatio || 1, this.vw < 768 ? 3 : 2);

      canvas.width = Math.round(this.vw * this.dpr);
      canvas.height = Math.round(this.vh * this.dpr);
      canvas.style.width = this.vw + 'px';
      canvas.style.height = this.vh + 'px';

      glowCanvas.width = Math.max(1, Math.round(this.vw * 0.28));
      glowCanvas.height = Math.max(1, Math.round(this.vh * 0.28));

      const aspect = this.vw / Math.max(1, this.vh);
      if (SRC_W / SRC_H < 1.25) {
        const activeSpanW = Math.max(1, ACTIVE_X_MAX - ACTIVE_X_MIN);
        const fitW = (this.vw * (aspect < 0.85 ? 0.98 : 0.94)) / activeSpanW;
        const fitH = (this.vh * (aspect < 0.85 ? 0.90 : 1.0)) / SRC_H;
        this.baseScale = Math.min(fitH, fitW);
        const activeCenterX = (ACTIVE_X_MIN + ACTIVE_X_MAX) * 0.5;
        this.baseOffsetX = this.vw * 0.5 - activeCenterX * this.baseScale;
        this.baseOffsetY = aspect < 0.95
          ? Math.max(0, (this.vh - SRC_H * this.baseScale) * 0.52)
          : this.vh - SRC_H * this.baseScale;
      } else if (aspect >= 1.28) {
        const sH = this.vh / SRC_H;
        const sW = this.vw / SRC_W;
        this.baseScale = Math.max(sH, sW);
        const activeWidth = (SRC_W - 285) * this.baseScale;
        if (activeWidth > this.vw * 0.96) {
          this.baseScale = (this.vw * 0.96) / (SRC_W - 285);
        }
        this.baseOffsetX = this.vw - SRC_W * this.baseScale;
        this.baseOffsetY = this.vh - SRC_H * this.baseScale;
      } else {
        this.baseScale = Math.min(this.vw / (SRC_W - 270), this.vh / SRC_H);
        this.baseOffsetX = this.vw - SRC_W * this.baseScale;
        this.baseOffsetY = (this.vh - SRC_H * this.baseScale) * 0.5;
      }
    },

    update(elapsed) {
      const zp = smootherstep(REVEAL_END, ZOOM_END, elapsed);
      this.zoomProgress = zp;
      const aspect = this.vw / Math.max(1, this.vh);
      const isNarrow = aspect < 0.85;

      const desiredCloseHeight = isNarrow
        ? SRC_H * 0.62
        : (DATA.closeBox && DATA.closeBox.height) ? DATA.closeBox.height : 325 * UNIT;
      const desiredCloseWidth = isNarrow
        ? SRC_W * 0.58
        : (DATA.closeBox && DATA.closeBox.width) ? DATA.closeBox.width : 465 * UNIT;
      const closeScale = Math.min(this.vh / desiredCloseHeight, this.vw / desiredCloseWidth);
      const targetScale = Math.max(this.baseScale * 1.48, Math.min(this.baseScale * 2.18, closeScale));

      const postZoom = smoothstep(ZOOM_END, ZOOM_END + 2.5, elapsed);
      const breathZoom = postZoom * (Math.sin((elapsed - ZOOM_END) * 0.34) * 0.022);
      const breathPanX = postZoom * (Math.sin((elapsed - ZOOM_END) * 0.23) * 4.5 * UNIT);
      const breathPanY = postZoom * (Math.cos((elapsed - ZOOM_END) * 0.29) * 3.0 * UNIT);

      const useLegacyOffset = !IS_LIGHT_PAPER && !IS_INVERTED;
      const focusX = FACE_CX + (useLegacyOffset ? -14 * UNIT : 0) + breathPanX;
      const focusY = FACE_CY + (useLegacyOffset ? 6 * UNIT : 0) + breathPanY;

      const curScale = this.baseScale + (targetScale - this.baseScale) * zp;
      const finalScale = curScale * (1 + breathZoom);
      const closeOffsetX = this.vw * (useLegacyOffset ? 0.515 : 0.50) - focusX * finalScale;
      const closeOffsetY = this.vh * (isNarrow ? 0.47 : 0.495) - focusY * finalScale;

      this.scale = finalScale;
      this.offsetX = this.baseOffsetX + (closeOffsetX - this.baseOffsetX) * zp;
      this.offsetY = this.baseOffsetY + (closeOffsetY - this.baseOffsetY) * zp;
    },

    screenToPortraitX(sx) {
      return (sx - this.offsetX) / this.scale;
    },

    screenToPortraitY(sy) {
      return (sy - this.offsetY) / this.scale;
    },
  };
}

/**
 * Natural irregular blinking, idle saccades, and cursor-following gaze system.
 */
export function createEyeSystem(cfg, state) {
  const { EYE_MID_X, EYE_MID_Y, UNIT, IS_LIGHT_PAPER, IS_INVERTED } = cfg;
  const { eyeU, eyeV, seedA } = state;

  return {
    blink: 0,
    blinkState: 'idle',
    blinkTimer: 0,
    nextBlinkIn: 6.25,
    doubleBlinkPending: false,
    forcedBlink: null,
    gazeX: 0,
    gazeY: 0,
    targetGazeX: 0,
    targetGazeY: 0,
    idleSaccadeTimer: 2.2,
    idleTargetX: 0,
    idleTargetY: 0,
    shimmerPulse: 0,

    update(dt, elapsed, cursor) {
      if (this.forcedBlink !== null) {
        this.blink = this.forcedBlink;
      } else if (elapsed > 4.6) {
        if (this.blinkState === 'idle') {
          this.nextBlinkIn -= dt;
          if (this.nextBlinkIn <= 0) {
            this.blinkState = 'closing';
            this.blinkTimer = 0;
          }
        } else if (this.blinkState === 'closing') {
          this.blinkTimer += dt;
          const p = clamp(this.blinkTimer / 0.078, 0, 1);
          this.blink = p * p * (2.2 - 1.2 * p);
          if (p >= 1) {
            this.blink = 1;
            this.blinkState = 'hold';
            this.blinkTimer = 0;
          }
        } else if (this.blinkState === 'hold') {
          this.blinkTimer += dt;
          this.blink = 1;
          if (this.blinkTimer >= 0.036) {
            this.blinkState = 'opening';
            this.blinkTimer = 0;
          }
        } else if (this.blinkState === 'opening') {
          this.blinkTimer += dt;
          const p = clamp(this.blinkTimer / 0.145, 0, 1);
          const inv = 1 - p;
          this.blink = inv * inv * inv;
          if (p >= 1) {
            this.blink = 0;
            this.blinkState = 'idle';
            if (this.doubleBlinkPending) {
              this.doubleBlinkPending = false;
              this.nextBlinkIn = 0.19 + Math.random() * 0.11;
            } else {
              this.nextBlinkIn = 2.7 + Math.random() * 3.7;
              this.doubleBlinkPending = Math.random() < 0.17;
            }
          }
        }
      }

      this.idleSaccadeTimer -= dt;
      if (this.idleSaccadeTimer <= 0) {
        this.idleSaccadeTimer = 2.2 + Math.random() * 3.6;
        this.idleTargetX = (Math.random() - 0.5) * 0.14;
        this.idleTargetY = (Math.random() - 0.5) * 0.08;
      }

      const cursorActiveWeight = cursor.active ? clamp(1 - cursor.idleTime / 4.5, 0, 1) : 0;
      if (cursorActiveWeight > 0.02 && elapsed > 4.2) {
        const dx = cursor.px - EYE_MID_X;
        const dy = cursor.py - EYE_MID_Y;
        const cx = Math.atan(dx / (155 * UNIT)) * (2 / Math.PI) * 0.27;
        const cy = Math.atan(dy / (135 * UNIT)) * (2 / Math.PI) * 0.17;
        this.targetGazeX = cx * cursorActiveWeight + this.idleTargetX * (1 - cursorActiveWeight);
        this.targetGazeY = cy * cursorActiveWeight + this.idleTargetY * (1 - cursorActiveWeight);
      } else {
        this.targetGazeX = this.idleTargetX;
        this.targetGazeY = this.idleTargetY;
      }

      const lerpRate = 1 - Math.exp(-dt * 5.8);
      this.gazeX += (this.targetGazeX - this.gazeX) * lerpRate;
      this.gazeY += (this.targetGazeY - this.gazeY) * lerpRate;
      this.shimmerPulse = 0.5 + 0.5 * Math.sin(elapsed * 2.15) * Math.cos(elapsed * 0.87 + 0.5);
    },

    evaluateEyeCell(i, origLum) {
      const u = eyeU[i];
      const v = eyeV[i];
      const b = this.blink;
      const lidTop = -1.06 + b * 1.76;
      const lidBot = 1.06 - b * 0.18;

      const dome = Math.cos(u * 1.25) * 34 + Math.sin((v + 0.55) * 1.25) * 24;
      const creaseShadow = smoothstep(-0.35, -1.0, v) * 36;
      const microTex = (seedA[i] - 0.5) * 14;
      const lidSkinLum = IS_LIGHT_PAPER
        ? clamp(18 + microTex * 0.7, 12, 34)
        : IS_INVERTED
          ? clamp(44 + dome * 0.35 - creaseShadow * 0.25 + microTex * 0.7, 22, 68)
          : clamp(154 + dome - creaseShadow + microTex, 68, 212);

      if (v < lidTop - 0.19) {
        return { lum: lidSkinLum, shimmer: 0, isLidSkin: true };
      }

      if (b > 0.05 && v <= lidTop + 0.18) {
        const edgeDist = Math.abs(v - lidTop) / 0.185;
        const lashLum = IS_LIGHT_PAPER
          ? (235 - edgeDist * edgeDist * 95)
          : IS_INVERTED
            ? (185 - edgeDist * edgeDist * 65)
            : (8 + edgeDist * edgeDist * 42);
        return { lum: lashLum, shimmer: 0, isLidSkin: false, isLidEdge: true };
      }

      if (b > 0.18 && v > lidBot) {
        const botLum = IS_LIGHT_PAPER
          ? clamp(lidSkinLum * 0.9, 12, 32)
          : IS_INVERTED
            ? clamp(lidSkinLum * 0.90, 20, 60)
            : clamp(lidSkinLum * 0.90, 58, 185);
        return { lum: botLum, shimmer: 0, isLidSkin: true };
      }

      let lum = origLum;
      const gx = this.gazeX;
      const gy = this.gazeY;
      const dRest = Math.hypot((u + 0.05) / 0.42, (v + 0.04) / 0.66);
      const dNew = Math.hypot((u - (-0.05 + gx)) / 0.42, (v - (-0.04 + gy)) / 0.66);
      const deltaIris = (1 - smoothstep(0.55, 1.15, dNew)) - (1 - smoothstep(0.55, 1.15, dRest));

      if (IS_LIGHT_PAPER || IS_INVERTED) {
        lum += deltaIris * 135;
        if (deltaIris < -0.08) lum = Math.min(lum, 55);
      } else {
        lum -= deltaIris * 128;
        if (deltaIris < -0.08) lum = Math.max(lum, 138 + (-deltaIris) * 58);
      }

      const dCatch = Math.hypot((u - (-0.05 + gx + 0.18)) / 0.25, (v - (-0.04 + gy - 0.22)) / 0.36);
      const catchAmt = (1 - smoothstep(0.0, 1.0, dCatch)) * (1 - b);
      const shimmerStrength = catchAmt * (0.72 + 0.28 * this.shimmerPulse);

      if (IS_LIGHT_PAPER) lum -= catchAmt * (84 + 28 * this.shimmerPulse);
      else lum += catchAmt * (64 + 28 * this.shimmerPulse);

      if (b > 0.05) {
        const shadowNearLid = 1 - smoothstep(0.18, 0.56, v - lidTop);
        lum *= (1 - shadowNearLid * 0.35 * b);
      }

      return { lum: clamp(lum, 0, 255), shimmer: shimmerStrength, isLidSkin: false };
    },
  };
}

/**
 * Pointer repulsion and concentric ripple wave generator.
 */
export function createCursorSystem(UNIT, camera) {
  const MAX_RIPPLES = 8;
  const ripples = [];

  return {
    ripples,
    sx: -9999,
    sy: -9999,
    px: -9999,
    py: -9999,
    prevPx: -9999,
    prevPy: -9999,
    vx: 0,
    vy: 0,
    speed: 0,
    active: false,
    idleTime: 10,
    rippleCooldown: 0,

    onMove(localX, localY) {
      this.sx = localX;
      this.sy = localY;
      this.active = true;
      this.idleTime = 0;
    },

    onLeave() {
      this.active = false;
      this.vx = 0;
      this.vy = 0;
      this.speed = 0;
    },

    spawnClickRipple(localX, localY) {
      this.onMove(localX, localY);
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x: camera.screenToPortraitX(localX),
        y: camera.screenToPortraitY(localY),
        radius: 8 * UNIT,
        maxRadius: 155 * UNIT,
        strength: 1.0,
        age: 0,
        life: 1.1,
      });
    },

    update(dt) {
      this.idleTime += dt;
      this.rippleCooldown = Math.max(0, this.rippleCooldown - dt);

      if (this.active) {
        const newPx = camera.screenToPortraitX(this.sx);
        const newPy = camera.screenToPortraitY(this.sy);
        if (this.prevPx < -5000) {
          this.prevPx = newPx;
          this.prevPy = newPy;
        }
        const rawVx = (newPx - this.prevPx) / Math.max(dt, 0.008);
        const rawVy = (newPy - this.prevPy) / Math.max(dt, 0.008);
        const damp = 1 - Math.exp(-dt * 12);
        this.vx += (clamp(rawVx, -900, 900) - this.vx) * damp;
        this.vy += (clamp(rawVy, -900, 900) - this.vy) * damp;
        this.speed = Math.hypot(this.vx, this.vy);
        this.px = newPx;
        this.py = newPy;
        this.prevPx = newPx;
        this.prevPy = newPy;

        if (this.speed > 55 && this.rippleCooldown <= 0) {
          if (ripples.length >= MAX_RIPPLES) ripples.shift();
          ripples.push({
            x: newPx,
            y: newPy,
            radius: 10 * UNIT,
            maxRadius: (95 + Math.min(85, (this.speed / UNIT) * 0.14)) * UNIT,
            strength: Math.min(1.0, 0.35 + (this.speed / UNIT) / 480),
            age: 0,
            life: 0.95,
          });
          this.rippleCooldown = 0.11;
        }
      } else {
        const decay = Math.exp(-dt * 7);
        this.vx *= decay;
        this.vy *= decay;
        this.speed *= decay;
        this.prevPx = -9999;
        this.prevPy = -9999;
      }

      for (let r = ripples.length - 1; r >= 0; r--) {
        const rp = ripples[r];
        rp.age += dt;
        const p = rp.age / rp.life;
        if (p >= 1) {
          ripples.splice(r, 1);
        } else {
          rp.radius = 10 * UNIT + (rp.maxRadius - 10 * UNIT) * (1 - (1 - p) * (1 - p));
        }
      }
    },
  };
}
