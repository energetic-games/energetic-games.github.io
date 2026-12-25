import React from "react";
import Link from "next/link";
import { GAMES, STUDIO, hasCloudAccount } from "@/data/games";
import { MailIcon, PlayStoreIcon, YouTubeIcon } from "./Icons";

export function Footer() {
  const primaryAccountGame = GAMES.find(hasCloudAccount);
  const deleteAccountHref = primaryAccountGame
    ? `/delete-account/?game=${primaryAccountGame.slug}`
    : "/delete-account/";

  return (
    <footer className="border-t border-slate-800/80 bg-[#050810]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Studio column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={STUDIO.logo}
                alt={`${STUDIO.displayName} logo`}
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-lg font-bold text-white">
                {STUDIO.displayName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {STUDIO.tagline}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={STUDIO.playStoreDeveloperUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EnergeticGames on Google Play"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
              >
                <PlayStoreIcon className="h-4 w-4" />
              </a>
              <a
                href={STUDIO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EnergeticGames on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-rose-500/50 hover:text-rose-400"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${STUDIO.email}`}
                aria-label="Email EnergeticGames Support"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-amber-500/50 hover:text-amber-300"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Games column */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Games
            </h3>
            <ul className="mt-4 space-y-2.5">
              {GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/games/${game.slug}/`}
                    className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: game.accent.primary }}
                    />
                    <span>{game.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance column */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Privacy & Compliance
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacy/"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Privacy Policy Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/terms/"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href={deleteAccountHref}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Account & Data Deletion
                </Link>
              </li>
              {GAMES.map((game) => (
                <li key={`${game.slug}-privacy`}>
                  <Link
                    href={`/games/${game.slug}/privacy/`}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {game.shortTitle} Privacy Policy
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Support column */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Connect & Support
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={STUDIO.playStoreDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition hover:text-cyan-300"
                >
                  Google Play Developer Store
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition hover:text-rose-300"
                >
                  YouTube (@energeticGames)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  {STUDIO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026{" "}
            <span className="font-medium text-slate-300">{STUDIO.name}</span>.
            All rights reserved.
          </p>
          <p>
            Built for smooth mobile performance · Official Developer Hub
          </p>
        </div>
      </div>
    </footer>
  );
}
