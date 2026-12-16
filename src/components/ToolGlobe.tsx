import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import earthImage from '../assets/images/tools_globe_earth.webp';
import earthMap from '../assets/images/tools_globe_earth_map.webp';
import type { SkillItem } from '../data/portfolio';
import { createEarthRenderer, type EarthRenderer } from '../utils/earthRenderer';
import { SkillIcon } from './SkillIcon';

// Radians per frame (~60fps) the globe turns on its own
const AUTO_SPIN = 0.0035;
// How far a drag turns the globe, in radians per pixel
const DRAG_SPEED = 0.006;
// Tilt limits so the globe can't be flipped upside down
const MAX_TILT = 1.1;
// Earth diameter as a share of the stage (matches the h/w-[56%] classes)
const EARTH_SCALE = 0.56;

interface Point {
  x: number;
  y: number;
  z: number;
}

/** Evenly spread n points over a unit sphere (Fibonacci lattice). */
function spherePoints(n: number): Point[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
  });
}

interface ToolGlobeProps {
  skills: SkillItem[];
  areaLabel: (skill: SkillItem) => string;
  dragHint: string;
}

/**
 * Every tool orbiting an Earth: icons sit on a sphere around the globe image, the front half in
 * front of it and the back half behind it. Spins on its own, can be dragged, pauses on hover.
 */
export function ToolGlobe({ skills, areaLabel, dragHint }: ToolGlobeProps) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const earthRef = useRef<EarthRenderer | null>(null);
  const isInView = useInView(stageRef);
  const isNear = useInView(stageRef, { once: true, margin: '400px' });
  const [size, setSize] = useState(520);
  const [activeTool, setActiveTool] = useState<SkillItem | null>(null);
  const [earthReady, setEarthReady] = useState(false);

  const points = useMemo(() => spherePoints(skills.length), [skills.length]);
  const rotation = useRef({ x: -0.35, y: 0 });
  const velocity = useRef({ x: 0, y: AUTO_SPIN });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const paused = useRef(false);
  paused.current = activeTool !== null;

  // The stage is square and fluid; positions are computed in pixels from its current size
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect.width));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Fetch the world map once the section is close, then swap the still picture for the live globe.
  // Without WebGL the still picture simply stays.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!isNear || !canvas) return;
    let cancelled = false;
    let renderer: EarthRenderer | null = null;
    const map = new Image();
    map.src = earthMap;
    map
      .decode()
      .then(() => {
        if (cancelled) return;
        renderer = createEarthRenderer(canvas, map);
        if (!renderer) return;
        earthRef.current = renderer;
        setEarthReady(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      earthRef.current = null;
      renderer?.dispose();
    };
  }, [isNear]);

  useEffect(() => {
    const autoSpin = shouldReduceMotion ? 0 : AUTO_SPIN;
    const orbit = size * 0.42;
    const center = size / 2;

    const canvas = canvasRef.current;
    if (canvas) {
      const pixels = Math.round(size * EARTH_SCALE * Math.min(window.devicePixelRatio || 1, 2));
      canvas.width = pixels;
      canvas.height = pixels;
    }

    const layout = () => {
      const { x: rx, y: ry } = rotation.current;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      points.forEach((p, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        // Turn around the vertical axis, then tilt around the horizontal one
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 = far back, 1 = nearest
        const scale = 0.55 + 0.55 * depth;
        el.style.transform = `translate3d(${center + x1 * orbit}px, ${center + y2 * orbit}px, 0) translate(-50%, -50%) scale(${scale})`;
        el.style.opacity = String(0.18 + 0.82 * depth);
        // Front half draws above the Earth (z-index 10), back half below it
        el.style.zIndex = String(z2 > 0 ? 20 + Math.round(depth * 20) : Math.round(depth * 9));
        el.style.pointerEvents = z2 > -0.15 ? 'auto' : 'none';
      });
      earthRef.current?.draw(rx, ry);
    };

    layout();
    if (!isInView) return;

    let frame = 0;
    const tick = () => {
      if (!drag.current) {
        const v = velocity.current;
        // Ease back toward the gentle auto-spin after a fling; hold still while a tool is hovered
        v.y += (autoSpin - v.y) * 0.03;
        v.x *= 0.94;
        if (!paused.current) {
          rotation.current.y += v.y;
          rotation.current.x = Math.max(-MAX_TILT, Math.min(MAX_TILT, rotation.current.x + v.x));
        }
      }
      layout();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, points, size, shouldReduceMotion, earthReady]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = { x: event.clientX, y: event.clientY };
    rotation.current.y += dx * DRAG_SPEED;
    rotation.current.x = Math.max(-MAX_TILT, Math.min(MAX_TILT, rotation.current.x - dy * DRAG_SPEED));
    // Keep the fling going after release
    velocity.current = { x: -dy * DRAG_SPEED * 0.6, y: dx * DRAG_SPEED * 0.6 };
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        // Vertical swipes still scroll the page on touch screens; horizontal ones spin the globe
        className="relative aspect-square w-full max-w-[560px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        {/* Soft atmosphere glow behind the Earth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.28)_0%,rgba(56,189,248,0.1)_45%,transparent_70%)] blur-xl"
        />
        <img
          src={earthImage}
          alt=""
          draggable={false}
          loading="lazy"
          decoding="async"
          className={`pointer-events-none absolute left-1/2 top-1/2 z-10 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-[0_20px_40px_rgba(14,116,144,0.35)] transition-opacity duration-700 ${
            earthReady ? 'opacity-0' : 'opacity-100'
          }`}
        />
        {/* Live, spinning Earth drawn with WebGL; turns with the icons and follows drags */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 z-10 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_20px_40px_rgba(14,116,144,0.35)] transition-opacity duration-700 ${
            earthReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <ul className="absolute inset-0 left-0 top-0">
          {skills.map((skill, i) => (
            <li key={skill.id}>
              <button
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                aria-label={`${skill.name}, ${areaLabel(skill)}`}
                onMouseEnter={() => setActiveTool(skill)}
                onMouseLeave={() => setActiveTool(null)}
                onFocus={() => setActiveTool(skill)}
                onBlur={() => setActiveTool(null)}
                onClick={() => setActiveTool(skill)}
                className={`absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border bg-surface shadow-[0_6px_16px_rgba(0,0,0,0.12)] will-change-transform sm:h-11 sm:w-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  activeTool?.id === skill.id ? 'border-ink' : 'border-line'
                }`}
              >
                <SkillIcon skillId={skill.id} isActive className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Name of the hovered tool, or how to use the globe */}
      <p aria-live="polite" className="mt-4 min-h-[36px] text-center">
        {activeTool ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm shadow-sm">
            <span className="font-display font-medium text-ink">{activeTool.name}</span>
            <span className="text-muted">· {areaLabel(activeTool)}</span>
          </span>
        ) : (
          <span className="text-sm text-muted">{dragHint}</span>
        )}
      </p>
    </div>
  );
}
