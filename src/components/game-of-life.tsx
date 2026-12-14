import { useEffect, useRef } from "react";

/** Delay before the first cells appear, in ms. */
const START_DELAY_MS = 3000;
/** Size of one cell, in CSS pixels. */
const CELL_SIZE = 14;
/** Gap between cells, in CSS pixels. */
const CELL_GAP = 2;
/** Time between generations, in ms. */
const STEP_MS = 140;
/** Share of cells that start alive. */
const SEED_DENSITY = 0.22;
/** Opacity of a fully alive cell, kept low so the hero text stays readable. */
const MAX_ALPHA = 0.28;
/** How fast cells fade in and out (share of the remaining gap per frame). */
const FADE_SPEED = 0.12;

/**
 * Conway's Game of Life drawn as a soft background on a canvas.
 * Cells start appearing START_DELAY_MS after mount. When the board settles
 * into a still life or a short loop, a few new cells are sprinkled in so
 * the animation keeps going.
 */
export function GameOfLife() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const color =
      getComputedStyle(container).getPropertyValue("--sunset").trim() || "oklch(0.71 0.19 52)";

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cells = new Uint8Array(0);
    let next = new Uint8Array(0);
    let alpha = new Float32Array(0);
    let started = false;
    const recentHashes: number[] = [];

    const seed = (density: number) => {
      for (let i = 0; i < cells.length; i++) {
        if (Math.random() < density) cells[i] = 1;
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const newCols = Math.max(1, Math.ceil(width / CELL_SIZE));
      const newRows = Math.max(1, Math.ceil(height / CELL_SIZE));
      if (newCols === cols && newRows === rows) return;

      // Keep whatever overlaps between the old and new grid.
      const newCells = new Uint8Array(newCols * newRows);
      const newAlpha = new Float32Array(newCols * newRows);
      for (let y = 0; y < Math.min(rows, newRows); y++) {
        for (let x = 0; x < Math.min(cols, newCols); x++) {
          newCells[y * newCols + x] = cells[y * cols + x]!;
          newAlpha[y * newCols + x] = alpha[y * cols + x]!;
        }
      }
      cols = newCols;
      rows = newRows;
      cells = newCells;
      alpha = newAlpha;
      next = new Uint8Array(cols * rows);
      if (started && prefersReducedMotion) draw(true);
    };

    const step = () => {
      let hash = 0;
      for (let y = 0; y < rows; y++) {
        const up = ((y - 1 + rows) % rows) * cols;
        const mid = y * cols;
        const down = ((y + 1) % rows) * cols;
        for (let x = 0; x < cols; x++) {
          const left = (x - 1 + cols) % cols;
          const right = (x + 1) % cols;
          const n =
            cells[up + left]! +
            cells[up + x]! +
            cells[up + right]! +
            cells[mid + left]! +
            cells[mid + right]! +
            cells[down + left]! +
            cells[down + x]! +
            cells[down + right]!;
          const alive = cells[mid + x]!;
          const v = n === 3 || (alive && n === 2) ? 1 : 0;
          next[mid + x] = v;
          if (v) hash = (hash * 31 + mid + x) | 0;
        }
      }
      [cells, next] = [next, cells];

      // Still lifes and blinkers repeat within a couple of generations.
      if (recentHashes.includes(hash)) {
        seed(0.04);
        recentHashes.length = 0;
      } else {
        recentHashes.push(hash);
        if (recentHashes.length > 6) recentHashes.shift();
      }
    };

    const draw = (instant = false) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      const size = CELL_SIZE - CELL_GAP;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const target = cells[i] ? 1 : 0;
          alpha[i] = instant ? target : alpha[i]! + (target - alpha[i]!) * FADE_SPEED;
          if (alpha[i] < 0.01) continue;
          ctx.globalAlpha = alpha[i] * MAX_ALPHA;
          ctx.beginPath();
          ctx.roundRect(x * CELL_SIZE, y * CELL_SIZE, size, size, 3);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let visible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersectionObserver.observe(container);

    let rafId = 0;
    let lastStep = 0;
    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (now - lastStep >= STEP_MS) {
        lastStep = now;
        step();
      }
      draw();
    };

    const startTimer = window.setTimeout(() => {
      started = true;
      seed(SEED_DENSITY);
      if (prefersReducedMotion) {
        // One still frame, no animation.
        draw(true);
      } else {
        lastStep = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }, START_DELAY_MS);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
