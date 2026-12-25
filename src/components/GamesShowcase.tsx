"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GAMES, GameCategory, hasCloudAccount } from "@/data/games";
import { GameArtwork } from "./GameArtwork";
import { StoreActionButton } from "./StoreActionButton";
import { ArrowRightIcon, ShieldIcon } from "./Icons";

type FilterOption = "All" | GameCategory;

const FILTERS: { value: FilterOption; label: string }[] = [
  { value: "All", label: "All Games" },
  { value: "Simulation", label: "Simulation" },
  { value: "Puzzle", label: "Puzzle" },
  { value: "Educational", label: "Educational" },
];

export function GamesShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredGames =
    activeFilter === "All"
      ? GAMES
      : GAMES.filter((game) => game.category === activeFilter);

  return (
    <section
      id="games"
      className="relative mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Studio Catalog
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Mobile Games
          </h2>
          <p className="mt-2 max-w-2xl text-base text-slate-400">
            Every title is crafted for crisp responsiveness, fast load times,
            and clean play sessions—explore full game guides, privacy policies,
            and direct Play Store links.
          </p>
        </div>

        {/* Genre Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter games by genre"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/70 p-1.5"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredGames.map((game) => (
          <article
            key={game.slug}
            className="glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-3xl"
          >
            {/* Accent Top Glow Line */}
            <div
              className="h-1 w-full opacity-90"
              style={{
                background: `linear-gradient(90deg, ${game.accent.primary}, ${game.accent.secondary})`,
              }}
            />

            {/* Cover Artwork */}
            <Link
              href={`/games/${game.slug}/`}
              className="relative block aspect-[16/10] w-full overflow-hidden"
            >
              <GameArtwork
                src={game.assets.cover}
                alt={`${game.title} cover artwork`}
                title={game.title}
                primaryColor={game.accent.primary}
                secondaryColor={game.accent.secondary}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1426] via-[#0D1426]/20 to-transparent" />

              {/* Genre & Status Pills */}
              <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md"
                  style={{
                    borderColor: `rgba(${game.accent.primaryRgb}, 0.5)`,
                    backgroundColor: "rgba(8, 12, 22, 0.72)",
                    color: game.accent.primary,
                  }}
                >
                  {game.genre}
                </span>
                {game.status === "featured" && (
                  <span className="inline-flex items-center rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md">
                    Featured Release
                  </span>
                )}
              </div>

              {/* Game Icon Badge */}
              <div className="absolute bottom-4 left-4 flex items-end gap-3">
                <img
                  src={game.assets.icon}
                  alt={`${game.title} icon`}
                  className="h-14 w-14 rounded-2xl border-2 border-white/20 bg-slate-900 object-cover shadow-2xl"
                />
              </div>
            </Link>

            {/* Card Content */}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold text-white transition group-hover:text-cyan-200">
                <Link href={`/games/${game.slug}/`}>{game.title}</Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {game.tagline}
              </p>

              {/* Spec Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {game.specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <StoreActionButton game={game} size="sm" />
                  <Link
                    href={`/games/${game.slug}/`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-800/70 px-4 py-2 text-xs font-semibold text-white transition hover:border-slate-500 hover:bg-slate-700/80"
                  >
                    <span>Explore Game</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                  <Link
                    href={`/games/${game.slug}/privacy/`}
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <ShieldIcon className="h-3.5 w-3.5" />
                    <span>Privacy Policy</span>
                  </Link>
                  {hasCloudAccount(game) ? (
                    <Link
                      href={`/delete-account/?game=${game.slug}`}
                      className="transition hover:text-slate-200"
                    >
                      Data Deletion
                    </Link>
                  ) : (
                    <span className="text-slate-500">Offline · Local Data</span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
