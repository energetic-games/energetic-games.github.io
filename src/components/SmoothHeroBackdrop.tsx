"use client";

import React, { useEffect, useRef } from "react";
import { GameArtwork } from "./GameArtwork";

interface SmoothHeroBackdropProps {
  src: string;
  alt: string;
  title: string;
  primaryColor: string;
  secondaryColor: string;
  primaryRgb: string;
  secondaryRgb: string;
}

export function SmoothHeroBackdrop({
  src,
  alt,
  title,
  primaryColor,
  secondaryColor,
  primaryRgb,
  secondaryRgb,
}: SmoothHeroBackdropProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const node = layerRef.current;
      if (!node) return;

      const scrollY = window.scrollY;
      const offset = Math.min(scrollY * 0.28, 180);
      const scale = 1.08 + Math.min(scrollY * 0.00018, 0.06);
      const opacity = Math.max(1 - scrollY / 950, 0.45);

      node.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
      node.style.opacity = `${opacity}`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Full-bleed parallax image layer */}
      <div
        ref={layerRef}
        className="absolute inset-0 will-change-transform"
        style={{
          transform: "translate3d(0, 0, 0) scale(1.08)",
        }}
      >
        <GameArtwork
          src={src}
          alt={alt}
          title={title}
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          loading="eager"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center"
        />
      </div>

      {/* Accent atmospheric top sheen */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 80% 45% at 50% 0%, rgba(${primaryRgb}, 0.22), transparent 70%), radial-gradient(ellipse 60% 45% at 90% 25%, rgba(${secondaryRgb}, 0.14), transparent 70%)`,
        }}
      />

      {/* Cinematic vignette scrims for sharp readability */}
      <div className="hero-vignette absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/50 to-[#080C16]/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080C16]/85 via-[#080C16]/35 to-transparent" />
    </div>
  );
}
