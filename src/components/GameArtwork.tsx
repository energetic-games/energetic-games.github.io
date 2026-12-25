"use client";

import React, { useState } from "react";

interface GameArtworkProps {
  src: string;
  alt: string;
  title: string;
  primaryColor: string;
  secondaryColor: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
}

export function GameArtwork({
  src,
  alt,
  title,
  primaryColor,
  secondaryColor,
  className = "",
  imgClassName = "w-full h-full object-cover",
  loading = "lazy",
}: GameArtworkProps) {
  const [hasError, setHasError] = useState(false);

  const initials = title
    .split(/[\s:-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden studio-grid-bg ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 22% 25%, ${primaryColor}55, transparent 58%), radial-gradient(circle at 80% 75%, ${secondaryColor}45, transparent 60%), linear-gradient(135deg, #0b1222 0%, #111b33 100%)`,
        }}
      >
        <div
          className="relative flex items-center justify-center rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-3 shadow-2xl backdrop-blur"
          style={{
            boxShadow: `0 0 40px ${primaryColor}33`,
          }}
        >
          <span className="font-display text-2xl font-bold tracking-wider text-white">
            {initials || "EG"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${primaryColor}22 0%, #0f172a 55%, ${secondaryColor}22 100%)`,
      }}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={imgClassName}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
