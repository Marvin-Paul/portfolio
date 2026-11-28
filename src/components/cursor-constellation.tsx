"use client";

import { useEffect, useRef } from "react";

type CursorConstellationProps = {
  selector?: string;
  maxDistance?: number;
  words?: readonly string[];
  wordCount?: number;
};

export function CursorConstellation({
  selector = ".node-word",
  maxDistance = 450,
  words = [],
  wordCount = 28,
}: CursorConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches;
    if (reduceMotion || coarsePointer) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let mouseX = -1;
    let mouseY = -1;
    let active = false;
    const activeEls = new Set<HTMLElement>();

    let wordEls: HTMLSpanElement[] = [];
    const wordLayerId = "constellation-word-layer";

    const pickWords = (count: number) => {
      if (!words.length) return [] as string[];
      const pool = [...words];
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, Math.min(count, pool.length));
    };

    const placeWords = () => {
      const existing = document.getElementById(wordLayerId);
      if (existing) existing.remove();
      wordEls = [];
      if (!words.length) return;
      const layer = document.createElement("div");
      layer.id = wordLayerId;
      layer.setAttribute("aria-hidden", "true");
      layer.style.position = "fixed";
      layer.style.inset = "0";
      layer.style.pointerEvents = "none";
      layer.style.zIndex = "0";
      layer.style.overflow = "hidden";
      document.body.appendChild(layer);

      const chosen = pickWords(wordCount);
      const padding = 24;
      for (const word of chosen) {
        const el = document.createElement("span");
        el.className = "node-word constellation-word";
        el.textContent = word;
        el.style.position = "absolute";
        el.style.left = `${padding + Math.random() * Math.max(120, width - padding * 2)}px`;
        el.style.top = `${padding + Math.random() * Math.max(120, height - padding * 2)}px`;
        el.style.fontSize = `${10 + Math.floor(Math.random() * 4)}px`;
        el.style.letterSpacing = "0.28em";
        el.style.textTransform = "uppercase";
        el.style.fontFamily = "var(--font-oswald), ui-monospace, monospace";
        el.style.whiteSpace = "nowrap";
        layer.appendChild(el);
        wordEls.push(el);
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      placeWords();
    };

    const clearActive = () => {
      for (const el of activeEls) el.classList.remove("active");
      activeEls.clear();
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      active = true;
    };

    const onOut = (e: MouseEvent) => {
      // mouseout fires when leaving to a child; only clear when truly leaving window
      if (!e.relatedTarget) {
        active = false;
        mouseX = -1;
        mouseY = -1;
        clearActive();
        ctx.clearRect(0, 0, width, height);
      }
    };

    const onBlur = () => {
      active = false;
      clearActive();
      ctx.clearRect(0, 0, width, height);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (active) {
        const targets = Array.from(document.querySelectorAll<HTMLElement>(selector));
        const nextActive = new Set<HTMLElement>();

        for (const el of targets) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const tx = r.left + r.width / 2;
          const ty = r.top + r.height / 2;
          const dx = tx - mouseX;
          const dy = ty - mouseY;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDistance) continue;

          const opacity = Math.max(0, Math.min(1, 1 - dist / maxDistance));
          ctx.beginPath();
          ctx.moveTo(mouseX, mouseY);
          ctx.lineTo(tx, ty);
          ctx.strokeStyle = `rgba(170, 170, 170, ${opacity * 0.7})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          nextActive.add(el);
          if (!activeEls.has(el)) el.classList.add("active");
        }

        for (const el of activeEls) {
          if (!nextActive.has(el)) el.classList.remove("active");
        }
        activeEls.clear();
        for (const el of nextActive) activeEls.add(el);

        // cursor node
        ctx.save();
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.shadowColor = "rgba(255,255,255,0.9)";
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.restore();
      } else {
        if (activeEls.size) clearActive();
      }

      raf = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseout", onOut);
    window.addEventListener("blur", onBlur);
    document.addEventListener("mouseleave", onBlur);
    raf = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("mouseleave", onBlur);
      clearActive();
      document.getElementById(wordLayerId)?.remove();
      ctx.clearRect(0, 0, width, height);
    };
  }, [selector, maxDistance, words, wordCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
