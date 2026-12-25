import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { GAMES, STUDIO, getFeaturedGame } from "@/data/games";
import { GamesShowcase } from "@/components/GamesShowcase";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothHeroBackdrop } from "@/components/SmoothHeroBackdrop";
import { StoreActionButton } from "@/components/StoreActionButton";
import {
  ArrowRightIcon,
  GamepadIcon,
  MailIcon,
  PlayStoreIcon,
  SparklesIcon,
  WifiOffIcon,
  YouTubeIcon,
  ZapIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: `${STUDIO.displayName} — Mobile Game Studio | Idle, Puzzle & Math Games`,
  description:
    "Play fast, smooth Android games by Energetic Games: Tech Factory: Idle Tycoon, Image Puzzle - Hard Riddles, Multi Math - Math Games, and Eleven Plus - Minus Plus Game.",
  keywords: [
    ...STUDIO.keywords,
    "Tech Factory Idle Tycoon",
    "Image Puzzle Hard Riddles",
    "Multi Math Math Games",
    "Eleven Plus Minus Plus Game",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${STUDIO.displayName} — Mobile Game Studio`,
    description:
      "Crafting fast, addictive Android games built for smooth performance — idle factory tycoon, offline picture puzzles, and rapid mental math challenges.",
    url: `${STUDIO.siteUrl}/`,
    images: [
      {
        url: "/images/games/tech-factory/cover.jpeg",
        width: 1280,
        height: 720,
        alt: "Tech Factory: Idle Tycoon flagship hero artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STUDIO.displayName} — Mobile Game Studio`,
    description:
      "Discover Tech Factory: Idle Tycoon, Image Puzzle, Multi Math, and Eleven Plus on Google Play.",
    images: ["/images/games/tech-factory/cover.jpeg"],
  },
};

export default function HomePage() {
  const featured = getFeaturedGame();
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${STUDIO.displayName} Mobile Games`,
    itemListElement: GAMES.map((game, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoGame",
        name: game.title,
        url: `${STUDIO.siteUrl}/games/${game.slug}/`,
        image: `${STUDIO.siteUrl}${game.assets.hero}`,
        genre: game.genre,
        operatingSystem: game.seo.operatingSystem,
        applicationCategory: game.seo.applicationCategory,
        description: game.seo.description,
      },
    })),
  };

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalogJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. Full-Width Background Flagship Hero */}
      <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-end overflow-hidden">
        <SmoothHeroBackdrop
          src={featured.assets.hero}
          alt={`${featured.title} flagship full-width hero artwork`}
          title={featured.title}
          primaryColor={featured.accent.primary}
          secondaryColor={featured.accent.secondary}
          primaryRgb={featured.accent.primaryRgb}
          secondaryRgb={featured.accent.secondaryRgb}
        />

        {/* Minimal High-Impact Overlay */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/45 bg-slate-950/55 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-md">
              <SparklesIcon className="h-3.5 w-3.5" />
              <span>Featured New Release</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
              {featured.title.split(":")[0]}:
              <span className="mt-1 block bg-gradient-to-r from-cyan-300 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                {featured.title.split(":")[1]?.trim()}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-lg">
              {featured.tagline}
            </p>

            {/* Hero CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <StoreActionButton
                game={featured}
                size="lg"
                showDeveloperFallback={false}
              />
              <Link
                href={`/games/${featured.slug}/`}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-slate-950/55 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-slate-900/75 sm:text-base"
              >
                <span>Explore Game</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Compact Bottom Studio Metrics Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-6">
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
              <div>
                <div className="font-display text-xl font-bold text-white sm:text-2xl">
                  {GAMES.length} Mobile Titles
                </div>
                <div className="text-xs text-slate-300/80">Studio Catalog</div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                  Play Store
                </div>
                <div className="text-xs text-slate-300/80">
                  Published Studio
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-amber-300 sm:text-2xl">
                  60 FPS
                </div>
                <div className="text-xs text-slate-300/80">
                  Smooth Performance
                </div>
              </div>
            </div>

            <a
              href="#games"
              aria-label="Scroll to all games"
              className="hidden items-center gap-2.5 text-xs font-medium text-white/75 transition hover:text-white md:inline-flex"
            >
              <span>Scroll to Games</span>
              <span className="flex h-7 w-[18px] items-start justify-center rounded-full border border-white/30 bg-slate-950/35 px-1 py-1">
                <span className="h-1.5 w-1 rounded-full bg-white animate-scroll-dot" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. All 4 Games Showcase Grid */}
      <ScrollReveal>
        <GamesShowcase />
      </ScrollReveal>

      {/* 3. Why Energetic Games Bento Section */}
      <section className="relative border-t border-slate-800/70 bg-slate-950/40 py-20">
        <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              Our Craft
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Players Choose {STUDIO.displayName}
            </h2>
            <p className="mt-3 text-base text-slate-400">{STUDIO.tagline}</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="glass-panel glass-panel-hover rounded-3xl p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-300">
                <ZapIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white">
                Performance-First Engineering
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Compact builds, crisp frame pacing, and instant launch times
                engineered to run smoothly across a wide range of Android
                phones.
              </p>
            </div>

            <div className="glass-panel glass-panel-hover rounded-3xl p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/15 text-amber-300">
                <GamepadIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white">
                Player-Friendly Design
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Clear controls, rewarding progression loops, and transparent
                privacy disclosures for every single title—built for quick
                breaks or long sessions.
              </p>
            </div>

            <div className="glass-panel glass-panel-hover rounded-3xl p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                <WifiOffIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white">
                Cloud &amp; Offline Accessibility
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Play puzzle and mental math titles 100% offline anytime—or sync
                your growing factory empire across devices with Unity Cloud
                Save.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. YouTube / Community & Support CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900 via-[#0E172A] to-slate-950 p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/15 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-rose-500/15 blur-[90px]"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
                  Community &amp; Support
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Follow New Launches &amp; Gameplay Updates
                </h2>
                <p className="mt-3 text-base text-slate-300">
                  Watch sneak peeks on our YouTube channel, browse the complete
                  Google Play Developer catalog, or reach our team directly for
                  player support and privacy requests.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={STUDIO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-900/40 transition hover:-translate-y-0.5 hover:bg-rose-500"
                >
                  <YouTubeIcon className="h-4 w-4" />
                  <span>YouTube Channel</span>
                </a>

                <a
                  href={STUDIO.playStoreDeveloperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-600 bg-slate-800/80 px-5 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-slate-800"
                >
                  <PlayStoreIcon className="h-4 w-4 text-cyan-300" />
                  <span>Google Play Store</span>
                </a>

                <a
                  href={`mailto:${STUDIO.email}`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-500 hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-amber-300" />
                  <span>{STUDIO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
