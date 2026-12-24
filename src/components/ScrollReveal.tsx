"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<"visible" | "hidden" | "revealed">("visible");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    // Leave above-the-fold sections visible immediately so there is never a mount flash.
    if (rect.top < window.innerHeight * 0.94) return;

    setRevealState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealState("revealed");
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    observer.observe(node);

    // Safety fallback so content never stays hidden on unusual scroll containers.
    const fallbackTimer = window.setTimeout(() => {
      setRevealState("revealed");
      observer.disconnect();
    }, 2400);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const stateClass =
    revealState === "hidden"
      ? "translate-y-5 opacity-0"
      : revealState === "revealed"
      ? "translate-y-0 opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      : "translate-y-0 opacity-100";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: revealState === "revealed" ? `${delayMs}ms` : "0ms",
      }}
      className={`transform ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}
