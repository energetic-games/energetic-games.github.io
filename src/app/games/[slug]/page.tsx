import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  GAMES,
  STUDIO,
  getGameBySlug,
  getOtherGames,
  hasCloudAccount,
} from "@/data/games";
import { GameArtwork } from "@/components/GameArtwork";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SmoothHeroBackdrop } from "@/components/SmoothHeroBackdrop";
import { StoreActionButton } from "@/components/StoreActionButton";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  MailIcon,
  ShieldIcon,
  TrashIcon,
} from "@/components/Icons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GAMES.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) {
    return { title: "Game Not Found" };
  }
  const canonicalUrl = `${STUDIO.siteUrl}/games/${game.slug}/`;
  return {
    title: game.seo.title,
    description: game.seo.description,
    keywords: game.seo.keywords,
    alternates: {
      canonical: `/games/${game.slug}/`,
    },
    openGraph: {
      title: `${game.seo.title} | ${STUDIO.displayName}`,
      description: game.seo.description,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: game.assets.hero,
          width: 1280,
          height: 720,
          alt: `${game.title} hero artwork`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${game.title} | ${STUDIO.displayName}`,
      description: game.seo.description,
      images: [game.assets.hero],
    },
  };
}

export default async function GameDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const otherGames = getOtherGames(game.slug);
  const cloudEnabled = hasCloudAccount(game);

  const gameJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name: game.title,
        url: `${STUDIO.siteUrl}/games/${game.slug}/`,
        description: game.seo.description,
        genre: game.genre,
        applicationCategory: game.seo.applicationCategory,
        operatingSystem: game.seo.operatingSystem,
        image: `${STUDIO.siteUrl}${game.assets.hero}`,
        thumbnailUrl: `${STUDIO.siteUrl}${game.assets.icon}`,
        author: {
          "@id": `${STUDIO.siteUrl}/#organization`,
        },
        publisher: {
          "@id": `${STUDIO.siteUrl}/#organization`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: game.playStoreUrl
            ? "https://schema.org/InStock"
            : "https://schema.org/PreOrder",
        },
        ...(game.playStoreUrl ? { downloadUrl: game.playStoreUrl } : {}),
        ...(game.packageId ? { identifier: game.packageId } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${STUDIO.siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Games",
            item: `${STUDIO.siteUrl}/#games`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: game.title,
            item: `${STUDIO.siteUrl}/games/${game.slug}/`,
          },
        ],
      },
    ],
  };

  // Put secondary feature visuals first in the gallery so the hero artwork isn't duplicated back-to-back.
  const orderedGallery = [
    ...game.assets.gallery.slice(1),
    game.assets.gallery[0],
  ].filter(Boolean);

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gameJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. Full-Width Edge-to-Edge Background Hero */}
      <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden">
        <SmoothHeroBackdrop
          src={game.assets.hero}
          alt={`${game.title} full-width hero artwork`}
          title={game.title}
          primaryColor={game.accent.primary}
          secondaryColor={game.accent.secondary}
          primaryRgb={game.accent.primaryRgb}
          secondaryRgb={game.accent.secondaryRgb}
        />

        {/* Subtle Top Breadcrumb */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 px-3.5 py-1.5 text-xs text-slate-300 backdrop-blur-md"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 transition hover:text-white"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
            <span className="text-slate-600">/</span>
            <Link href="/#games" className="transition hover:text-white">
              Games
            </Link>
            <span className="text-slate-600">/</span>
            <span className="font-medium text-white">{game.shortTitle}</span>
          </nav>
        </div>

        {/* Minimal Bottom-Anchored Foreground Overlay */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3.5">
              <img
                src={game.assets.icon}
                alt={`${game.title} app icon`}
                className="h-16 w-16 rounded-2xl border-2 border-white/25 bg-slate-950 object-cover shadow-2xl sm:h-20 sm:w-20"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-md"
                  style={{
                    borderColor: `rgba(${game.accent.primaryRgb}, 0.55)`,
                    backgroundColor: "rgba(8, 12, 22, 0.55)",
                    color: game.accent.primary,
                  }}
                >
                  {game.genre}
                </span>
                {game.status === "featured" && (
                  <span className="rounded-full border border-amber-400/50 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200 backdrop-blur-md">
                    New Release
                  </span>
                )}
              </div>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
              {game.title}
            </h1>

            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-slate-200/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-lg">
              {game.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <StoreActionButton
                game={game}
                size="lg"
                showDeveloperFallback={false}
              />
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-slate-950/50 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-slate-900/70 sm:text-base"
              >
                <span>Explore</span>
                <ChevronDownIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Bottom-Center Scroll Cue */}
        <a
          href="#showcase"
          aria-label="Scroll down to explore game"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-white/60 transition hover:text-white sm:flex"
        >
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 bg-slate-950/35 p-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1 rounded-full bg-white animate-scroll-dot" />
          </span>
        </a>
      </section>

      {/* 2. Compact Single-Bar Quick Specs Strip */}
      <div className="relative z-20 mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-panel grid grid-cols-2 divide-y divide-slate-800/80 rounded-2xl shadow-2xl shadow-black/40 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { label: "Genre", value: game.quickSpecs.genre },
              { label: "Platform", value: game.quickSpecs.platform },
              { label: "Play Mode", value: game.quickSpecs.playMode },
              { label: "Price", value: game.quickSpecs.price },
            ].map((item) => (
              <div key={item.label} className="px-5 py-4 text-center sm:text-left">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* 3. Visual-First Showcase Gallery & Highlights */}
      <section
        id="showcase"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20"
      >
        <ScrollReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {orderedGallery.map((item, index) => (
              <figure
                key={item.src}
                className={`group relative overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900 shadow-xl ${
                  index === 0 && orderedGallery.length % 2 === 1
                    ? "md:col-span-2 aspect-[16/9] md:aspect-[21/9]"
                    : "aspect-[16/10]"
                }`}
              >
                <GameArtwork
                  src={item.src}
                  alt={item.alt}
                  title={game.title}
                  primaryColor={game.accent.primary}
                  secondaryColor={game.accent.secondary}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm font-medium leading-snug text-slate-100 drop-shadow">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollReveal>

        {/* Concise Feature Highlights Grid */}
        <ScrollReveal delayMs={80} className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Highlights
            </h2>
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: `rgba(${game.accent.primaryRgb}, 0.4)`,
                backgroundColor: `rgba(${game.accent.primaryRgb}, 0.12)`,
                color: game.accent.primary,
              }}
            >
              {game.features.length} Core Features
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {game.features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: `rgba(${game.accent.primaryRgb}, 0.16)`,
                      color: game.accent.primary,
                    }}
                  >
                    {feature.tag}
                  </span>
                  <span className="font-display text-xs font-bold text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Streamlined How to Play Row */}
      <section
        id="how-to-play"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How to Play
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {game.howToPlay.map((item) => (
              <div
                key={item.step}
                className="glass-panel flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-slate-950"
                    style={{
                      background: `linear-gradient(135deg, ${game.accent.primary}, ${game.accent.secondary})`,
                    }}
                  >
                    {item.step}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Compact Legal & Support Bar */}
      <section
        id="legal"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div
            className={`grid gap-3 ${
              cloudEnabled ? "md:grid-cols-3" : "md:grid-cols-2"
            }`}
          >
            <Link
              href={`/games/${game.slug}/privacy/`}
              className="glass-panel glass-panel-hover flex items-center justify-between gap-4 rounded-2xl px-5 py-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                  <ShieldIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    Privacy Policy
                  </div>
                  <div className="text-xs text-slate-400">
                    SDK &amp; data disclosures
                  </div>
                </div>
              </div>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>

            {cloudEnabled && (
              <Link
                href={`/delete-account/?game=${game.slug}`}
                className="glass-panel glass-panel-hover flex items-center justify-between gap-4 rounded-2xl px-5 py-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
                    <TrashIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-display text-sm font-bold text-white">
                      <span>Data Deletion</span>
                      <span className="rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-200">
                        Cloud Account
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">
                      Delete account &amp; cloud saves
                    </div>
                  </div>
                </div>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            )}

            <a
              href={`mailto:${STUDIO.email}?subject=${encodeURIComponent(
                `Support Inquiry — ${game.title}`
              )}`}
              className="glass-panel glass-panel-hover flex items-center justify-between gap-4 rounded-2xl px-5 py-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-white">
                    Support
                  </div>
                  <div className="truncate text-xs text-slate-400">
                    {STUDIO.email}
                  </div>
                </div>
              </div>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-slate-400" />
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. More Games Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white">
              More Games
            </h2>
            <Link
              href="/#games"
              className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              All Games →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherGames.map((other) => (
              <Link
                key={other.slug}
                href={`/games/${other.slug}/`}
                className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-slate-600"
              >
                <GameArtwork
                  src={other.assets.cover}
                  alt={`${other.title} cover artwork`}
                  title={other.title}
                  primaryColor={other.accent.primary}
                  secondaryColor={other.accent.secondary}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
                  <img
                    src={other.assets.icon}
                    alt={`${other.title} icon`}
                    className="h-11 w-11 shrink-0 rounded-xl border border-white/20 object-cover shadow-lg"
                  />
                  <div className="min-w-0">
                    <p
                      className="text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: other.accent.primary }}
                    >
                      {other.category}
                    </p>
                    <h3 className="truncate font-display text-lg font-bold text-white">
                      {other.shortTitle}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
