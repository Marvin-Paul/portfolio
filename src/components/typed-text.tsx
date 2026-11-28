"use client";

import { useEffect, useRef, useState } from "react";

type TypedTextProps = {
  text: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4" | "div" | "li" | "a";
  className?: string;
  speed?: number;
  delay?: number;
  startOnView?: boolean;
  showCursor?: boolean;
  loop?: boolean;
  loopDelay?: number;
};

export function TypedText({
  text,
  as: Tag = "span",
  className = "",
  speed = 38,
  delay = 0,
  startOnView = true,
  showCursor = true,
  loop = true,
  loopDelay = 2600,
}: TypedTextProps) {
  const effectiveLoop = loop && text.length <= 140;
  const ref = useRef<HTMLElement>(null);
  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  const [inView, setInView] = useState(!startOnView);
  const [count, setCount] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!startOnView) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    let restart: ReturnType<typeof setTimeout> | undefined;
    const timer = setTimeout(() => {
      setCount(0);
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          if (interval) clearInterval(interval);
          if (effectiveLoop) {
            restart = setTimeout(() => {
              setCount(0);
              setCycle((c) => c + 1);
            }, loopDelay);
          }
        }
      }, speed);
    }, cycle === 0 ? delay : 0);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
      if (restart) clearTimeout(restart);
    };
  }, [inView, reduceMotion, text, speed, delay, effectiveLoop, loopDelay, cycle]);

  const effectiveCount = !inView
    ? 0
    : reduceMotion
      ? text.length
      : Math.min(count, text.length);
  const done = effectiveCount >= text.length;
  const cursor = showCursor && inView && (!done || effectiveLoop);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, effectiveCount)}</span>
      {cursor ? (
        <span aria-hidden="true" className="typing-cursor">
          |
        </span>
      ) : null}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
