import { useEffect, useRef } from 'react';
import { drawScene, INTRO_END, REST_TIME, type Pointer } from './flowRibbonScene';

/**
 * Monochrome "ribbon" of fine lines that slowly twists, over faint
 * construction lines (a circle and a grid). Drawn on a 2D canvas: no 3D
 * library. The drawing lives in flowRibbonScene.ts; this wrapper runs it.
 *
 * - On load the grid and circle are drafted in and the ribbon draws itself
 *   from left to right, timed with the hero text.
 * - Frames are paced evenly (about 60 fps) from a clock that only runs while
 *   the ribbon is on screen, so it never jumps after a hidden tab.
 * - With a mouse, the ribbon leans gently towards the pointer.
 * - Reduced motion: one still frame, no draw-in.
 */

const MIN_FRAME_MS = 1000 / 60 - 2;
const MAX_STEP_S = 1 / 20;

export function FlowRibbon({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let intro = 0;
    let visible = true;

    const pointer: Pointer = { x: 0, y: 0, strength: 0 };
    const target = { x: 0, y: 0, active: false };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (reduceMotion) {
        drawScene(ctx!, width, height, { time: REST_TIME, intro: Infinity });
        return;
      }
      drawScene(ctx!, width, height, { time, intro, pointer });
    }

    function step(dt: number) {
      time += dt;
      if (intro < INTRO_END) intro += dt;
      // follow the pointer with a soft, frame-rate independent lag
      const follow = 1 - Math.exp(-dt * 2.5);
      const fade = 1 - Math.exp(-dt * (target.active ? 1.6 : 0.9));
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;
      pointer.strength += ((target.active ? 1 : 0) - pointer.strength) * fade;
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (last && now - last < MIN_FRAME_MS) return;
      const dt = last ? Math.min((now - last) / 1000, MAX_STEP_S) : 0;
      last = now;
      step(dt);
      draw();
    }

    function restart() {
      cancelAnimationFrame(frame);
      last = 0; // the clock resumes where it stopped
      if (reduceMotion) {
        draw();
        return;
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
      else draw();
    }

    function onPointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = y >= 0 && y <= rect.height && event.clientX >= 0 && event.clientX <= window.innerWidth;
      if (inside && !target.active && pointer.strength < 0.01) {
        // start the follow from where the pointer enters, not from a corner
        pointer.x = x;
        pointer.y = y;
      }
      target.x = x;
      target.y = y;
      target.active = inside;
    }

    function onPointerLeave() {
      target.active = false;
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

    if (finePointer && !reduceMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', restart);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} aria-hidden />;
}
