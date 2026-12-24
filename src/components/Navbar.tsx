"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GAMES, STUDIO } from "@/data/games";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  YouTubeIcon,
} from "./Icons";

export function Navbar() {
  const pathname = usePathname();
  const [gamesOpen, setGamesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGamesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setGamesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href) ?? false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080C16]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Studio Brand */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <img
            src={STUDIO.logo}
            alt={`${STUDIO.displayName} logo`}
            className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white transition group-hover:text-cyan-300">
            {STUDIO.displayName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              isActive("/")
                ? "bg-slate-800/80 text-white"
                : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Games Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setGamesOpen((open) => !open)}
              aria-expanded={gamesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                isActive("/games/") && !pathname?.includes("/privacy")
                  ? "bg-slate-800/80 text-white"
                  : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
              }`}
            >
              <span>Games</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform duration-200 ${
                  gamesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {gamesOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B1222]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl"
              >
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Our Mobile Titles
                </div>
                {GAMES.map((game) => (
                  <Link
                    key={game.slug}
                    href={`/games/${game.slug}/`}
                    role="menuitem"
                    onClick={() => setGamesOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-slate-800/80"
                  >
                    <img
                      src={game.assets.icon}
                      alt={`${game.title} icon`}
                      className="h-10 w-10 rounded-xl border border-slate-700/80 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-white">
                          {game.shortTitle}
                        </span>
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: game.accent.primary }}
                        />
                        {game.status === "featured" && (
                          <span className="rounded-full bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                            New
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-slate-400">
                        {game.genre}
                      </p>
                    </div>
                  </Link>
                ))}
                <div className="mt-1 border-t border-slate-800 pt-1">
                  <Link
                    href="/#games"
                    onClick={() => setGamesOpen(false)}
                    className="block rounded-xl px-3 py-2 text-center text-xs font-medium text-cyan-300 transition hover:bg-slate-800/70"
                  >
                    View All Games →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/privacy/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              isActive("/privacy")
                ? "bg-slate-800/80 text-white"
                : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
            }`}
          >
            Privacy Policies
          </Link>

          <a
            href={STUDIO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/50 hover:text-rose-300"
          >
            <YouTubeIcon className="h-4 w-4 text-rose-500" />
            <span>YouTube</span>
          </a>
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/games/tech-factory/"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Play Tech Factory
          </Link>
        </div>

        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 p-2 text-slate-200 transition hover:border-slate-500 hover:text-white lg:hidden"
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/90 bg-[#080C16]/98 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <div className="space-y-1">
            <Link
              href="/"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              Home
            </Link>
            <div className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Games
            </div>
            <div className="space-y-1">
              {GAMES.map((game) => (
                <Link
                  key={game.slug}
                  href={`/games/${game.slug}/`}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-slate-800/70"
                >
                  <img
                    src={game.assets.icon}
                    alt={`${game.title} icon`}
                    className="h-8 w-8 rounded-lg border border-slate-700/70 object-cover"
                  />
                  <span className="flex-1 font-medium">{game.shortTitle}</span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: game.accent.primary }}
                  />
                </Link>
              ))}
            </div>
            <div className="my-2 border-t border-slate-800" />
            <Link
              href="/privacy/"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              Privacy Policies
            </Link>
            <a
              href={STUDIO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
            >
              <YouTubeIcon className="h-4 w-4 text-rose-500" />
              <span>YouTube Channel</span>
            </a>
            <div className="pt-3">
              <Link
                href="/games/tech-factory/"
                className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg"
              >
                Play Tech Factory
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
