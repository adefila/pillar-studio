// Reeded-glass photo: the image is drawn as thin vertical flutes, each showing a slightly wider
// slice of the picture. A lens follows the pointer and bends the flutes. Same idea as the hero.
export function glassImage(cv: HTMLCanvasElement, host: HTMLElement = cv) {
  const src = cv.dataset.glass;
  if (!src) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = new Image();

  let W = 0, H = 0, dpr = 1, strip = 10;
  let mx = -1, tx = -1, power = reduce ? 0 : 1, target = 0;
  let raf = 0, visible = false, loaded = false;

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    W = r.width;
    H = r.height;
    if (!W || !H) return;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    strip = Math.max(8, Math.round(W / 34));
    draw(performance.now());
  };

  const draw = (t: number) => {
    if (!loaded) return;
    if (!W) {
      resize();
      if (!W) return;
    }
    mx += (tx - mx) * 0.14;
    power += (target - power) * 0.07;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);

    // Cover-fit mapping from canvas pixels to image pixels
    const k = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
    const sh = cv.height / k;
    const sx0 = (img.naturalWidth - cv.width / k) / 2;
    const sy0 = (img.naturalHeight - sh) / 2;

    for (let x = 0; x < W; x += strip) {
      const c = x + strip / 2;
      const d = (c - mx) / (W * 0.3);
      const lens = tx < 0 ? 0 : Math.exp(-d * d);
      const wave = Math.sin(c * 0.02 + t * 0.0008) * 3;
      const srcW = strip * (1.3 + lens * 1.8 * power);
      let sx = c - srcW / 2 + (lens * (mx - c) * 0.55 + wave) * power;
      sx = Math.max(0, Math.min(W - srcW, sx));
      ctx.drawImage(img, sx0 + (sx * dpr) / k, sy0, (srcW * dpr) / k, sh, x * dpr, 0, strip * dpr, cv.height);
    }
  };

  const loop = (t: number) => {
    draw(t);
    const settled = Math.abs(power - target) < 0.004 && target === 0;
    if (visible && !settled && !reduce) raf = requestAnimationFrame(loop);
    else raf = 0;
  };
  const kick = () => {
    if (!raf && !reduce) raf = requestAnimationFrame(loop);
  };

  img.onload = () => {
    loaded = true;
    resize();
    if (visible) kick();
  };
  img.src = src;

  new ResizeObserver(resize).observe(cv);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) {
      resize(); // size may have been zero when first observed
      // Intro: heavy distortion that settles
      if (!reduce) power = 1;
      kick();
    }
  }).observe(cv);

  host.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    tx = e.clientX - r.left;
    if (mx < 0) mx = tx;
    target = 1;
    kick();
  });
  host.addEventListener('pointerleave', () => {
    target = 0;
    tx = -1;
    kick();
  });
}
