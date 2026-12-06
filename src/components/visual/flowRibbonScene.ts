/**
 * Pure drawing code for the hero ribbon, kept apart from the React wrapper
 * so the scene can be rendered at any moment (tests, still frames).
 *
 * Why it looks the same at every moment: each ribbon's silhouette is one
 * travelling wave, and both ribbons travel at the same speed, so the pair
 * keeps its shape and only slides. What changes over time is the twist,
 * which runs along each ribbon like a strip turning on its axis.
 * Geometry is measured in the canvas's own units (wavelength from the
 * width, heights from the smaller side) so the composition holds on any
 * screen.
 */

export type Pointer = {
  /** canvas px */
  x: number;
  y: number;
  /** 0 = no pull, 1 = full pull; eased by the caller */
  strength: number;
};

export type SceneFrame = {
  /** seconds of motion so far (stops while paused, so nothing jumps) */
  time: number;
  /** seconds since the draw-in began; Infinity = draw-in finished */
  intro: number;
  pointer?: Pointer;
};

type Ribbon = {
  lines: number;
  /** vertical centre, share of the height */
  center: number;
  /** wave amplitude, share of the scale */
  amp: number;
  /** ribbon half-width, share of the scale */
  width: number;
  /** wave phase, radians */
  phase: number;
  /** twists per wavelength */
  twist: number;
  /** twist travel, radians per second */
  twistSpeed: number;
  alpha: number;
};

const RIBBONS: Ribbon[] = [
  { lines: 110, center: 0.55, amp: 0.15, width: 0.115, phase: 0, twist: 0.8, twistSpeed: 0.42, alpha: 0.55 },
  { lines: 64, center: 0.51, amp: 0.17, width: 0.07, phase: 1.4, twist: 1.15, twistSpeed: 0.3, alpha: 0.28 },
];

/** Wave travel shared by both ribbons, radians per second (~45 s a cycle). */
const WAVE_SPEED = 0.14;
const STEPS = 160;
const TAU = Math.PI * 2;

/** The site's ease-out, cubic-bezier(0.33, 1, 0.68, 1). */
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Eased progress of a step that starts at `delay` and lasts `duration`. */
const stage = (t: number, delay: number, duration: number) => easeOut(clamp01((t - delay) / duration));

/** Draw-in timings, seconds. The hero text is timed against these. */
export const INTRO = {
  grid: { delay: 0, duration: 1.2 },
  circle: { delay: 0.1, duration: 1.6 },
  ribbon: { delay: 0.25, duration: 1.9 },
} as const;
export const INTRO_END = INTRO.ribbon.delay + INTRO.ribbon.duration;

/** A calm, balanced moment, used for the still frame (reduced motion). */
export const REST_TIME = 6;

export function lineCountScale(width: number) {
  return width < 640 ? 0.6 : 1;
}

export function drawScene(ctx: CanvasRenderingContext2D, width: number, height: number, frame: SceneFrame) {
  const { time, intro, pointer } = frame;
  const scale = Math.min(height, width * 1.1);
  const wavelength = width * 1.35;
  const lineScale = lineCountScale(width);
  const compact = width < 640;
  // Wide screens: the ribbon runs through the circle's centre. Phones: it
  // sits lower, under the text, where the screen is free.
  const lift = compact ? 0 : 0.07;

  const reveal = stage(intro, INTRO.ribbon.delay, INTRO.ribbon.duration);
  const opening = 0.35 + 0.65 * reveal; // the ribbon opens up as it draws in
  const breathe = 1 + 0.08 * Math.sin(time * 0.27); // slow, small

  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'source-over';
  ctx.lineWidth = 0.7;

  for (const r of RIBBONS) {
    const lines = Math.round(r.lines * lineScale);
    const centre = new Float32Array(STEPS + 1);
    const spread = new Float32Array(STEPS + 1);
    const xs = new Float32Array(STEPS + 1);

    for (let i = 0; i <= STEPS; i++) {
      const u = i / STEPS;
      const x = (u * 1.16 - 0.08) * width;
      const p = (x / wavelength) * TAU;
      // fixed envelope: the ribbon swells in the middle, thins at the ends
      const envelope = 0.55 + 0.45 * Math.sin(Math.PI * clamp01(u * 1.1 - 0.05));
      let y =
        (r.center - lift) * height +
        scale * r.amp * envelope * breathe * Math.sin(p - time * WAVE_SPEED + r.phase) +
        scale * 0.018 * Math.sin(p * 1.8 - time * WAVE_SPEED * 1.8 + r.phase * 1.7);

      if (pointer && pointer.strength > 0.001) {
        const reach = Math.exp(-(((x - pointer.x) / (width * 0.22)) ** 2));
        const pull = Math.max(-0.12 * height, Math.min(0.12 * height, pointer.y - y));
        y += pull * 0.3 * reach * pointer.strength;
      }

      const twist = Math.cos(p * r.twist - time * r.twistSpeed + r.phase * 1.3);
      xs[i] = x;
      centre[i] = y;
      spread[i] = scale * r.width * envelope * opening * 2 * twist;
    }

    for (let l = 0; l < lines; l++) {
      const k = l / (lines - 1) - 0.5; // -0.5 … 0.5 across the ribbon
      const edge = Math.abs(k) * 2; // 0 centre … 1 edge
      ctx.beginPath();
      ctx.moveTo(xs[0], centre[0] + k * spread[0]);
      for (let i = 1; i <= STEPS; i++) ctx.lineTo(xs[i], centre[i] + k * spread[i]);
      // edges catch the light, the middle stays thin and dark
      ctx.strokeStyle = `rgba(255,255,255,${((0.07 + 0.6 * edge ** 4) * r.alpha) / Math.sqrt(lineScale)})`;
      ctx.stroke();
    }
  }

  // Draw-in: erase the ribbon ahead of a soft leading edge.
  if (reveal < 1) {
    const front = (-0.1 + 1.3 * reveal) * width;
    const soft = width * 0.22;
    ctx.globalCompositeOperation = 'destination-out';
    const mask = ctx.createLinearGradient(front - soft, 0, front, 0);
    mask.addColorStop(0, 'rgba(0,0,0,0)');
    mask.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = mask;
    ctx.fillRect(front - soft, 0, width - front + soft, height);
  }

  // Construction lines sit behind the ribbon.
  ctx.globalCompositeOperation = 'destination-over';
  drawConstruction(ctx, width, height, intro);

  // Fade the left edge out so the text stays clean, whatever the page colour.
  // Eased stops, so the ribbon fades in without a visible starting line.
  const fadeEnd = width * (compact ? 0.35 : 0.45);
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, 0, fadeEnd, 0);
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const s = 1 - t;
    fade.addColorStop(t, `rgba(0,0,0,${s * s * (3 - 2 * s)})`); // smoothstep
  }
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, fadeEnd, height);
  ctx.globalCompositeOperation = 'source-over';
}

/** Faint grid and circle, drafted in on load: lines grow, the circle sweeps. */
function drawConstruction(ctx: CanvasRenderingContext2D, width: number, height: number, intro: number) {
  const grid = stage(intro, INTRO.grid.delay, INTRO.grid.duration);
  const circle = stage(intro, INTRO.circle.delay, INTRO.circle.duration);
  ctx.lineWidth = 1;

  if (grid > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.beginPath();
    for (const x of [0.3, 0.82]) {
      const px = Math.round(width * x) + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height * grid);
    }
    const py = Math.round(height * 0.42) + 0.5;
    ctx.moveTo(width, py);
    ctx.lineTo(width * (1 - grid), py);
    ctx.stroke();
  }

  if (circle > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    const start = -Math.PI / 2;
    ctx.arc(width * 0.6, height * 0.46, Math.min(width, height) * 0.38, start, start + TAU * circle);
    ctx.stroke();
  }
}
