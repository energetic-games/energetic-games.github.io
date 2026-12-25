import React from "react";
import { GameEntry, STUDIO } from "@/data/games";
import { PlayStoreIcon, SparklesIcon, ExternalLinkIcon } from "./Icons";

interface StoreActionButtonProps {
  game: GameEntry;
  size?: "sm" | "md" | "lg";
  className?: string;
  showDeveloperFallback?: boolean;
}

export function StoreActionButton({
  game,
  size = "md",
  className = "",
  showDeveloperFallback = false,
}: StoreActionButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "px-3.5 py-2 text-xs gap-1.5 rounded-xl"
      : size === "lg"
      ? "px-6 py-3.5 text-sm sm:text-base gap-2.5 rounded-2xl"
      : "px-4 py-2.5 text-sm gap-2 rounded-xl";

  if (game.playStoreUrl) {
    return (
      <a
        href={game.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center font-semibold text-slate-950 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 shadow-lg ${sizeClasses} ${className}`}
        style={{
          background: `linear-gradient(135deg, ${game.accent.primary}, ${game.accent.secondary})`,
          boxShadow: `0 10px 28px -8px rgba(${game.accent.primaryRgb}, 0.5)`,
        }}
      >
        <PlayStoreIcon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
        <span>Download on Google Play</span>
      </a>
    );
  }

  return (
    <div className={`inline-flex flex-wrap items-center gap-2.5 ${className}`}>
      <span
        className={`inline-flex items-center justify-center font-semibold border text-white/95 ${sizeClasses}`}
        style={{
          borderColor: `rgba(${game.accent.primaryRgb}, 0.45)`,
          backgroundColor: `rgba(${game.accent.primaryRgb}, 0.14)`,
        }}
      >
        <SparklesIcon
          className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"}
        />
        <span>Coming Soon on Google Play</span>
      </span>

      {showDeveloperFallback && (
        <a
          href={STUDIO.playStoreDeveloperUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center font-medium border border-slate-700/80 bg-slate-900/70 text-slate-200 hover:text-white hover:border-slate-500 transition ${sizeClasses}`}
        >
          <span>View Developer Store</span>
          <ExternalLinkIcon className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}
