/**
 * Zero-dependency reactive backdrop:
 * - Procedural monochrome/slate film grain (rendered once to an offscreen tile)
 * - 88 uniquely rotated 4-point star sparkles across 5 parallax depth layers
 * - Gentle continuous autonomous drift even when idle + dimmed resting brightness
 * - Cursor proximity boost & tight cobalt glow aura (GPU translate3d)
 * - Dual-scroller velocity boost (.center-stage on >=1280px, window on <1280px)
 */
const STAR_COUNT = 88;
const STAR_PALETTE = ["229, 233, 240", "147, 197, 253", "96, 165, 250", "203, 213, 225"] as const;

interface Star {
  nx: number;
  ny: number;
  depth: number;
  size: number;
  flare: number;
  angle: number;
  spin: number;
  vx: number;
  vy: number;
  twinklePhase: number;
  twinkleRate: number;
  twinkle: number;
  baseAlpha: number;
  rgb: string;
  isSparkle: boolean;
}

function buildGrainDataUrl(): string | null {
  const tile = document.createElement("canvas");
  tile.width = 128;
  tile.height = 128;
  const gctx = tile.getContext("2d");
  if (!gctx) return null;

  const img = gctx.createImageData(128, 128);
  const { data } = img;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.random() * 255;
    data[i] = Math.round(v * 0.76);
    data[i + 1] = Math.round(v * 0.88);
    data[i + 2] = Math.round(v);
    data[i + 3] = v > 135 ? 34 : 12;
  }
  gctx.putImageData(img, 0, 0);
  return tile.toDataURL("image/png");
}

function createStars(): Star[] {
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const depth = 0.35 + (i % 5) * 0.22;
    const isSparkle = i % 3 === 0;
    return {
      nx: Math.random(),
      ny: Math.random(),
      depth,
      size: isSparkle ? 0.85 + Math.random() * 0.7 : 0.5 + Math.random() * 0.65,
      flare: isSparkle ? 3.2 + Math.random() * 4.5 : 1.6 + Math.random() * 2.1,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.14,
      vx: (0.0028 + Math.random() * 0.0038) * (Math.random() > 0.25 ? 1 : -0.6) * depth,
      vy: -(0.0036 + Math.random() * 0.0046) * depth,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleRate: 0.8 + Math.random() * 1.1,
      twinkle: 1,
      baseAlpha: 0.09 + depth * 0.1,
      rgb: STAR_PALETTE[i % STAR_PALETTE.length],
      isSparkle,
    };
  });
}

function drawRotatedStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  star: Star,
  boost: number
) {
  const alpha = Math.min(0.58, star.baseAlpha * star.twinkle + boost * 0.36);
  const flare = star.flare * (1 + boost * 0.32);
  const core = star.size * (1 + boost * 0.28);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(star.angle);

  if (star.isSparkle || boost > 0.15) {
    const haloR = flare * 1.45;
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, haloR);
    grad.addColorStop(0, `rgba(${star.rgb}, ${(alpha * 0.42).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${star.rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, haloR, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = `rgba(${star.rgb}, ${alpha.toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(0, -flare);
  ctx.quadraticCurveTo(core * 0.35, -core * 0.35, flare * 0.78, 0);
  ctx.quadraticCurveTo(core * 0.35, core * 0.35, 0, flare);
  ctx.quadraticCurveTo(-core * 0.35, core * 0.35, -flare * 0.78, 0);
  ctx.quadraticCurveTo(-core * 0.35, -core * 0.35, 0, -flare);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha + 0.12).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(0, 0, core * 0.52, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function initAmbientBackdrop(): () => void {
  const canvas = document.getElementById("ambient-starfield") as HTMLCanvasElement | null;
  const grainEl = document.getElementById("ambient-grain");
  const cursorOrb = document.getElementById("ambient-cursor-orb");
  const centerStage = document.querySelector<HTMLElement>(".center-stage");

  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  if (grainEl) {
    const url = buildGrainDataUrl();
    if (url) grainEl.style.backgroundImage = `url(${url})`;
  }

  const stars = createStars();
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = {
    x: window.innerWidth * 0.55,
    y: window.innerHeight * 0.35,
    tx: window.innerWidth * 0.55,
    ty: window.innerHeight * 0.35,
    active: false,
  };

  let cw = 0;
  let ch = 0;
  let rafId = 0;
  let prevNow = performance.now();
  let lastScrollTotal = (centerStage?.scrollTop ?? 0) + window.scrollY;
  let scrollVelocity = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cw = Math.max(1, window.innerWidth);
    ch = Math.max(1, window.innerHeight);
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const renderStatic = () => {
    ctx.clearRect(0, 0, cw, ch);
    for (const s of stars) {
      s.twinkle = 0.85;
      drawRotatedStar(ctx, s.nx * cw, s.ny * ch, s, 0);
    }
  };

  const renderFrame = (now: number) => {
    if (document.hidden || motionQuery.matches) {
      rafId = 0;
      if (motionQuery.matches) renderStatic();
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) * 0.001));
    prevNow = now;
    const t = now * 0.001;

    pointer.x += (pointer.tx - pointer.x) * 0.085;
    pointer.y += (pointer.ty - pointer.y) * 0.085;
    scrollVelocity *= 0.92;

    if (cursorOrb) {
      cursorOrb.style.transform = `translate3d(${pointer.x.toFixed(1)}px, ${pointer.y.toFixed(1)}px, 0)`;
    }

    ctx.clearRect(0, 0, cw, ch);
    for (const s of stars) {
      s.nx = (s.nx + s.vx * dt + 1) % 1;
      s.ny = (s.ny + s.vy * dt - scrollVelocity * s.depth * 0.00055 + 1) % 1;
      s.angle += s.spin * dt + scrollVelocity * 0.0007 * s.depth;
      s.twinkle = 0.72 + 0.28 * Math.sin(t * s.twinkleRate + s.twinklePhase);

      const px = s.nx * cw;
      const py = s.ny * ch;
      let boost = 0;
      if (pointer.active) {
        const dist = Math.hypot(px - pointer.x, py - pointer.y);
        if (dist < 180) boost = 1 - dist / 180;
      }

      drawRotatedStar(ctx, px, py, s, boost);
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.tx = event.clientX;
    pointer.ty = event.clientY;
    pointer.active = true;
  };

  const onScroll = () => {
    const total = (centerStage?.scrollTop ?? 0) + window.scrollY;
    const delta = total - lastScrollTotal;
    lastScrollTotal = total;
    scrollVelocity = Math.max(-42, Math.min(42, scrollVelocity + delta * 0.4));
  };

  const onVisibilityOrMotionChange = () => {
    if (motionQuery.matches) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      renderStatic();
    } else if (!document.hidden && !rafId) {
      prevNow = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  centerStage?.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityOrMotionChange);
  motionQuery.addEventListener("change", onVisibilityOrMotionChange);

  if (motionQuery.matches) {
    renderStatic();
  } else {
    rafId = requestAnimationFrame(renderFrame);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    centerStage?.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibilityOrMotionChange);
    motionQuery.removeEventListener("change", onVisibilityOrMotionChange);
  };
}
