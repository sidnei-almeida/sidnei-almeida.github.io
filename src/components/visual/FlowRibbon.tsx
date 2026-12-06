import { useEffect, useRef } from 'react';

/**
 * Monochrome "ribbon" of fine lines that slowly twists, over faint
 * construction lines (a circle and a grid). Drawn on a 2D canvas: no 3D
 * library. Runs at ~30 fps, pauses off screen and in hidden tabs, and draws
 * a single still frame when the visitor prefers reduced motion.
 */

type Ribbon = {
  lines: number;
  /** vertical centre, as a share of the height */
  center: number;
  /** wave amplitude, share of the height */
  amp: number;
  /** ribbon half-width, share of the height */
  width: number;
  /** waves across the width */
  freq: number;
  /** twists across the width */
  twist: number;
  phase: number;
  speed: number;
  alpha: number;
};

const RIBBONS: Ribbon[] = [
  { lines: 110, center: 0.56, amp: 0.16, width: 0.2, freq: 0.75, twist: 1.1, phase: 0.2, speed: 0.035, alpha: 0.5 },
  { lines: 70, center: 0.5, amp: 0.22, width: 0.12, freq: 0.55, twist: 1.6, phase: 2.1, speed: 0.025, alpha: 0.3 },
];

const STEPS = 150;
const FRAME_MS = 1000 / 30;

export function FlowRibbon({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;
    const start = performance.now();

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawConstruction() {
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = 'rgba(255,255,255,0.07)';
      // grid lines
      for (const x of [0.3, 0.82]) {
        ctx!.beginPath();
        ctx!.moveTo(Math.round(width * x) + 0.5, 0);
        ctx!.lineTo(Math.round(width * x) + 0.5, height);
        ctx!.stroke();
      }
      ctx!.beginPath();
      ctx!.moveTo(0, Math.round(height * 0.42) + 0.5);
      ctx!.lineTo(width, Math.round(height * 0.42) + 0.5);
      ctx!.stroke();
      // circle
      ctx!.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx!.beginPath();
      ctx!.arc(width * 0.6, height * 0.46, Math.min(width, height) * 0.38, 0, Math.PI * 2);
      ctx!.stroke();
    }

    function drawRibbon(r: Ribbon, time: number) {
      const shift = r.phase + time * r.speed;
      for (let l = 0; l < r.lines; l++) {
        const k = l / (r.lines - 1) - 0.5; // -0.5 … 0.5 across the ribbon
        const edge = Math.abs(k) * 2; // 0 centre … 1 edge
        ctx!.beginPath();
        for (let i = 0; i <= STEPS; i++) {
          const t = i / STEPS;
          const x = (t * 1.2 - 0.1) * width;
          const wave = Math.sin(Math.PI * 2 * (r.freq * t + shift));
          const twist = Math.cos(Math.PI * (r.twist * t + shift * 1.3));
          const spread = r.width * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(Math.PI * (t + shift))));
          const y = (r.center + r.amp * wave + k * spread * 2 * twist) * height;
          if (i === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        // edges catch the light, the middle stays thin and dark
        ctx!.strokeStyle = `rgba(255,255,255,${(0.07 + 0.6 * edge ** 4) * r.alpha})`;
        ctx!.stroke();
      }
    }

    function draw(now: number) {
      const time = reduceMotion ? 0 : (now - start) / 1000;
      ctx!.clearRect(0, 0, width, height);
      drawConstruction();
      ctx!.lineWidth = 0.7;
      for (const ribbon of RIBBONS) drawRibbon(ribbon, time);
      // fade the left edge into the page so the text stays clean
      const fade = ctx!.createLinearGradient(0, 0, width * 0.35, 0);
      fade.addColorStop(0, 'rgba(10,10,10,1)');
      fade.addColorStop(1, 'rgba(10,10,10,0)');
      ctx!.fillStyle = fade;
      ctx!.fillRect(0, 0, width * 0.35, height);
    }

    function loop(now: number) {
      if (now - last >= FRAME_MS) {
        last = now;
        draw(now);
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    }

    function restart() {
      cancelAnimationFrame(frame);
      if (reduceMotion) {
        draw(performance.now());
        return;
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    }

    resize();
    restart();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      restart();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', restart);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', restart);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden />;
}
