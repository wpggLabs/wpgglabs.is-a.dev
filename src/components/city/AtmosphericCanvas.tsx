"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAX_DPR, RAIN_BUDGET } from "@/config/city";
import { useScene } from "@/context/ScenePreferencesContext";
import { useSceneClock } from "@/hooks/useSceneClock";

/**
 * Rain and fog, on one canvas.
 *
 * It subscribes to the shared scene clock instead of owning a loop, caps the
 * device pixel ratio, scales the particle count to the viewport, and drops its
 * own frame rate if the machine can't keep up. If the 2D context is
 * unavailable the component degrades to a static CSS downpour rather than
 * leaving a dry city behind.
 */

interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
  drift: number;
  alpha: number;
}

interface Fog {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
}

/*
 * The simulation steps live outside the component on purpose: these functions
 * own the mutation of the particle arrays, keeping the React side to a ref that
 * is only ever read and handed over.
 */

function stepFog(
  blobs: Fog[],
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  width: number,
  seconds: number,
) {
  for (const blob of blobs) {
    blob.x += blob.speed * seconds;
    if (blob.x - blob.radius > width) blob.x = -blob.radius;
    ctx.globalAlpha = blob.alpha;
    ctx.drawImage(
      sprite,
      blob.x - blob.radius,
      blob.y - blob.radius / 2,
      blob.radius * 2,
      blob.radius,
    );
  }
  ctx.globalAlpha = 1;
}

function stepRain(
  drops: Drop[],
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seconds: number,
) {
  ctx.strokeStyle = "rgba(196,222,255,1)";
  ctx.lineWidth = 1;
  ctx.beginPath();

  for (const drop of drops) {
    drop.y += drop.speed * seconds;
    drop.x += drop.drift * seconds;

    if (drop.y > height) {
      drop.y = -drop.length;
      drop.x = Math.random() * width;
    }
    if (drop.x > width) drop.x = -2;

    ctx.globalAlpha = drop.alpha;
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - drop.drift * 0.05, drop.y + drop.length);
  }

  ctx.stroke();
  ctx.globalAlpha = 1;
}

/** One soft blob, drawn once and reused for every fog particle. */
function makeFogSprite(size: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(150,180,235,0.16)");
  gradient.addColorStop(0.55, "rgba(130,165,225,0.07)");
  gradient.addColorStop(1, "rgba(120,155,220,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

export function AtmosphericCanvas() {
  const { viewport, motion, visible } = useScene();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropsRef = useRef<Drop[]>([]);
  const fogRef = useRef<Fog[]>([]);
  const spriteRef = useRef<HTMLCanvasElement | null>(null);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const slowFrames = useRef(0);
  const [supported, setSupported] = useState(true);

  const active = motion !== "still" && visible;
  const budget = motion === "reduced" ? Math.round(RAIN_BUDGET[viewport] * 0.4) : RAIN_BUDGET[viewport];

  const seed = useCallback((width: number, height: number, count: number) => {
    dropsRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 6 + Math.random() * 16,
      speed: 320 + Math.random() * 640,
      drift: 18 + Math.random() * 34,
      alpha: 0.12 + Math.random() * 0.35,
    }));

    fogRef.current = Array.from({ length: viewport === "mobile" ? 3 : 7 }, () => ({
      x: Math.random() * width,
      y: height * (0.42 + Math.random() * 0.42),
      radius: width * (0.12 + Math.random() * 0.2),
      speed: 4 + Math.random() * 9,
      alpha: 0.5 + Math.random() * 0.5,
    }));
  }, [viewport]);

  // Size the backing store, capped so a 3× display doesn't cost 9× the pixels.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      setSupported(false);
      return;
    }

    spriteRef.current = makeFogSprite(256);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      seed(rect.width, rect.height, budget);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [budget, seed]);

  const draw = useCallback(
    (delta: number) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;

      const { w, h } = sizeRef.current;
      if (w === 0 || h === 0) return;

      // A run of long frames means we're too expensive — shed particles.
      if (delta > 34) {
        slowFrames.current += 1;
        if (slowFrames.current > 90 && dropsRef.current.length > 40) {
          dropsRef.current = dropsRef.current.slice(0, Math.round(dropsRef.current.length * 0.7));
          slowFrames.current = 0;
        }
      } else if (slowFrames.current > 0) {
        slowFrames.current -= 1;
      }

      const seconds = delta / 1000;
      context.clearRect(0, 0, w, h);

      // fog first, behind the rain
      const sprite = spriteRef.current;
      if (sprite) stepFog(fogRef.current, context, sprite, w, seconds);

      stepRain(dropsRef.current, context, w, h, seconds);
    },
    [],
  );

  useSceneClock(draw, active && supported);

  // A still frame is still a wet city: paint one pass when motion is off.
  useEffect(() => {
    if (!active && supported) draw(16);
  }, [active, supported, draw]);

  if (!supported) {
    return (
      <div
        className="layer"
        style={{
          zIndex: "var(--z-canvas)",
          opacity: 0.24,
          backgroundImage:
            "repeating-linear-gradient(102deg, rgba(196,222,255,0.5) 0 1px, transparent 1px 9px)",
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: "var(--z-canvas)" }}
      aria-hidden="true"
    />
  );
}
