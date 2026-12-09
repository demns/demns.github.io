import { CONFIG } from './config.js';

/**
 * Snow is seasonal: it falls from December 1 to January 6 (Epiphany).
 * @param {Date} [date]
 */
export function isSnowSeason(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

/**
 * Gentle snowfall on a fixed full-screen canvas behind the page.
 * Does nothing when the visitor prefers reduced motion.
 * @param {HTMLCanvasElement} canvas
 */
export function startSnow(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lightScheme = window.matchMedia('(prefers-color-scheme: light)');
  let flakes = [];
  let width = 0;
  let height = 0;
  let frame = null;

  function makeFlake(anywhere) {
    const r = Math.random() * 2 + 0.8;
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -r * 2,
      r,
      speed: CONFIG.SNOW_SPEED * (0.4 + r / 2.8),
      phase: Math.random() * Math.PI * 2,
      sway: Math.random() * 0.4 + 0.1,
      alpha: Math.random() * 0.5 + 0.35
    };
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.min(CONFIG.SNOW_MAX_FLAKES, Math.round((width * height) / CONFIG.SNOW_AREA_PER_FLAKE));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    // white flakes vanish on the light background, so use a cool grey there
    const rgb = lightScheme.matches ? '148, 163, 184' : '255, 255, 255';

    for (const f of flakes) {
      f.phase += 0.01;
      f.y += f.speed;
      f.x += Math.sin(f.phase) * f.sway;
      if (f.y > height + f.r) Object.assign(f, makeFlake(false));
      if (f.x < -f.r) f.x = width + f.r;
      if (f.x > width + f.r) f.x = -f.r;

      ctx.fillStyle = `rgba(${rgb}, ${f.alpha})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    frame = requestAnimationFrame(draw);
  }

  function start() {
    if (frame !== null) return;
    resize();
    draw();
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    ctx.clearRect(0, 0, width, height);
  }

  window.addEventListener('resize', () => frame !== null && resize());
  reducedMotion.addEventListener('change', () => (reducedMotion.matches ? stop() : start()));

  if (!reducedMotion.matches) start();
}
