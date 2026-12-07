"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight React Bits–inspired contour Threads canvas.
 * Renders subtle horizontal wave lines behind the top fold and pauses
 * automatically when offscreen or under prefers-reduced-motion.
 */
export function AmbientThreads() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isVisible = true;
    let rafId = 0;
    let time = 0;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getStrokeColor() {
      const isDark = document.documentElement.classList.contains("dark");
      return isDark ? "rgba(245, 245, 244, 0.085)" : "rgba(24, 24, 24, 0.065)";
    }

    function drawFrame() {
      if (!canvas || !ctx) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      const lineCount = 14;
      const stroke = getStrokeColor();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;

      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const baseY = height * (0.18 + progress * 0.68);
        const amplitude = 10 + Math.sin(progress * Math.PI) * 14;
        const freq = 0.0042 + progress * 0.0018;
        const phase = time * (0.45 + progress * 0.15) + i * 0.55;

        ctx.beginPath();
        const step = 16;
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(1, width);
          const distFromPointer = Math.abs(normX - pointer.x);
          const pointerInfluence =
            Math.max(0, 1 - distFromPointer * 2.4) * (pointer.y - 0.5) * 28;

          const y =
            baseY +
            Math.sin(x * freq + phase) * amplitude +
            Math.cos(x * freq * 0.5 - phase * 0.7) * (amplitude * 0.4) +
            pointerInfluence * Math.sin(progress * Math.PI);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    }

    function tick() {
      if (!isVisible || reduceMotion) return;
      time += 0.012;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    }

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointer.targetX = (e.clientX - rect.left) / rect.width;
        pointer.targetY = (e.clientY - rect.top) / rect.height;
      }
    }

    function onMotionChange(e: MediaQueryListEvent) {
      reduceMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      drawFrame();
      if (!reduceMotion && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        window.cancelAnimationFrame(rafId);
        if (isVisible && !reduceMotion) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );

    const themeObserver = new MutationObserver(() => {
      if (reduceMotion) drawFrame();
    });

    resize();
    drawFrame();
    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    observer.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_60%,transparent_100%)]"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
