import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

export interface HeartbeatLoaderProps {
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
  label?: string;
  showLabel?: boolean;
  className?: string;
}

const V_WIDTH = 56;
const V_HEIGHT = 56;
const MID_Y = 28;
const SWEEP_DURATION_MS = 400;
const ERASE_GAP = 10;

const SQUARE_WAVE: readonly Point[] = [
  { x: 0, y: MID_Y },
  { x: 10, y: MID_Y },
  { x: 15, y: MID_Y + 6 },
  { x: 22, y: MID_Y - 15 },
  { x: 28, y: MID_Y + 13 },
  { x: 33, y: MID_Y },
  { x: 40, y: MID_Y - 4 },
  { x: 45, y: MID_Y },
  { x: V_WIDTH, y: MID_Y },
];

const getYAtX = (vertices: readonly Point[], x: number): number => {
  if (x <= vertices[0].x) return vertices[0].y;
  if (x >= vertices[vertices.length - 1].x) return vertices[vertices.length - 1].y;
  for (let i = 0; i < vertices.length - 1; i++) {
    const v0 = vertices[i];
    const v1 = vertices[i + 1];
    if (x >= v0.x && x <= v1.x) {
      if (v0.x === v1.x) return v0.y;
      return v0.y + (v1.y - v0.y) * ((x - v0.x) / (v1.x - v0.x));
    }
  }
  return MID_Y;
};

const drawSegment = (
  ctx: CanvasRenderingContext2D,
  vertices: readonly Point[],
  fromX: number,
  toX: number,
  color: string,
  lineWidth: number,
  glow: boolean
): void => {
  if (toX <= fromX) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fromX, getYAtX(vertices, fromX));
  for (let i = 0; i < vertices.length; i++) {
    const v = vertices[i];
    if (v.x > fromX && v.x < toX) {
      ctx.lineTo(v.x, v.y);
    }
  }
  ctx.lineTo(toX, getYAtX(vertices, toX));
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (glow) {
    ctx.shadowColor = '#8CF9A9';
    ctx.shadowBlur = 5;
  }
  ctx.stroke();
  ctx.restore();
};

export const HeartbeatLoader: React.FC<HeartbeatLoaderProps> = ({
  size = 'md',
  tone = 'light',
  label = 'Cargando...',
  showLabel,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldShowLabel = showLabel ?? size === 'md';
  const isSmall = size === 'sm';
  const isDark = tone === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (
      !ctx ||
      typeof ctx.setTransform !== 'function' ||
      typeof ctx.save !== 'function' ||
      typeof ctx.stroke !== 'function' ||
      typeof ctx.arc !== 'function'
    ) {
      return;
    }

    const lineWidth = isSmall ? 3.2 : 2.5;
    const headRadius = isSmall ? 2.8 : 2.5;
    const railColor = isDark ? 'rgba(0, 135, 68, 0.3)' : 'rgba(0, 135, 68, 0.18)';
    const oldColor = isDark ? 'rgba(140, 249, 169, 0.3)' : 'rgba(0, 135, 68, 0.25)';
    const activeColor = isDark ? '#8CF9A9' : '#008744';
    const headColor = isDark ? '#FFFFFF' : '#00A859';

    const syncSize = () => {
      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.floor((rect.width || (isSmall ? 20 : 44)) * dpr));
      const targetH = Math.max(1, Math.floor((rect.height || (isSmall ? 20 : 44)) * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      syncSize();
      ctx.setTransform(canvas.width / V_WIDTH, 0, 0, canvas.height / V_HEIGHT, 0, 0);
      ctx.clearRect(0, 0, V_WIDTH, V_HEIGHT);
      drawSegment(ctx, SQUARE_WAVE, 0, V_WIDTH, activeColor, lineWidth, false);
      return;
    }

    let animationFrameId = 0;
    let startTime: number | null = null;

    const render = (now: number) => {
      if (startTime === null) startTime = now;
      const totalCycles = (now - startTime) / SWEEP_DURATION_MS;
      const pass = Math.floor(totalCycles);
      const progress = totalCycles - pass;
      const currentX = progress * V_WIDTH;

      syncSize();
      ctx.setTransform(canvas.width / V_WIDTH, 0, 0, canvas.height / V_HEIGHT, 0, 0);
      ctx.clearRect(0, 0, V_WIDTH, V_HEIGHT);

      ctx.save();
      ctx.strokeStyle = railColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, MID_Y);
      ctx.lineTo(V_WIDTH, MID_Y);
      ctx.stroke();
      ctx.restore();

      if (pass > 0) {
        const oldFromX = Math.min(V_WIDTH, currentX + ERASE_GAP);
        if (oldFromX < V_WIDTH) {
          drawSegment(ctx, SQUARE_WAVE, oldFromX, V_WIDTH, oldColor, lineWidth, false);
        }
      }

      drawSegment(ctx, SQUARE_WAVE, 0, currentX, activeColor, lineWidth, isDark);

      const activeY = getYAtX(SQUARE_WAVE, currentX);
      ctx.save();
      ctx.beginPath();
      ctx.arc(currentX, activeY, headRadius, 0, Math.PI * 2);
      ctx.fillStyle = headColor;
      ctx.fill();
      ctx.restore();

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [isSmall, isDark]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}
    >
      <div
        className={`${
          isSmall ? 'w-5 h-5' : 'w-11 h-11'
        } overflow-hidden select-none relative shrink-0`}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
      {shouldShowLabel && (
        <span
          className={`font-sans text-xs font-semibold ${
            isDark ? 'text-white/75' : 'text-[#0F172A]/65'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};
