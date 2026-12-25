import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  GAMES,
  STUDIO,
  getPrivacySummaryBadges,
  hasCloudAccount,
} from "@/data/games";
import {
  ArrowRightIcon,
  MailIcon,
  ShieldIcon,
  TrashIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Privacy Policy Hub",
  description: `Official privacy policies for all ${STUDIO.name} mobile games, detailing exact SDK usage, Unity LevelPlay and Unity Ads disclosures, and data deletion info.`,
  keywords: [
    "Energetic Games privacy policy",
    "EnergeticGames privacy",
    "Tech Factory privacy policy",
    "Image Puzzle privacy policy",
    "Multi Math privacy policy",
    "Eleven Plus privacy policy",
    "Android game privacy policy",
  ],
  alternates: {
    canonical: "/privacy/",
  },
  openGraph: {
    title: `Privacy Policy Hub | ${STUDIO.displayName}`,
    description: `Official privacy policies and SDK disclosures for all ${STUDIO.name} Android games.`,
    url: `${STUDIO.siteUrl}/privacy/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy Hub | ${STUDIO.displayName}`,
    description: `Official privacy policies and SDK disclosures for all ${STUDIO.name} Android games.`,
    images: ["/images/games/tech-factory/cover.jpeg"],
  },
};

export default function PrivacyHubPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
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
        name: "Privacy Policy Hub",
        item: `${STUDIO.siteUrl}/privacy/`,
      },
    ],
  };

  return (
    <div className="relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <ShieldIcon className="h-3.5 w-3.5" />
            <span>Studio Compliance Center</span>
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Privacy Policy Hub
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Every game published by <strong>{STUDIO.name}</strong> has its own
            dedicated privacy policy tailored strictly to the SDKs and services
            active in that title. Select any game below to review full data
            disclosures or request account/data deletion.
          </p>
        </div>

        {/* Game Policy Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {GAMES.map((game) => {
            const badges = getPrivacySummaryBadges(game);
            const cloud = hasCloudAccount(game);

            return (
              <article
                key={game.slug}
                className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${game.accent.primary}, ${game.accent.secondary})`,
                  }}
                />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <img
                      src={game.assets.icon}
                      alt={`${game.title} icon`}
                      className="h-14 w-14 shrink-0 rounded-2xl border border-slate-700/80 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="font-display text-xl font-bold text-white">
                        {game.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Developer: {STUDIO.name}
                        {game.packageId ? ` · ${game.packageId}` : ""}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Active Services &amp; Data Summary
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {badges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                        style={{
                          borderColor: `rgba(${game.accent.primaryRgb}, 0.35)`,
                          backgroundColor: `rgba(${game.accent.primaryRgb}, 0.1)`,
                          color: "#e2e8f0",
                        }}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Effective Date:{" "}
                    <span className="text-slate-200">
                      {game.sdk.effectiveDate}
                    </span>
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <Link
                      href={`/games/${game.slug}/privacy/`}
                      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                      style={{
                        background: `linear-gradient(135deg, ${game.accent.primary}, ${game.accent.secondary})`,
                      }}
                    >
                      <span>Read Policy</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>

                    {cloud && (
                      <Link
                        href={`/delete-account/?game=${game.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                      >
                        <TrashIcon className="h-4 w-4 text-slate-400" />
                        <span>Delete Account</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Contact Box */}
        <div className="glass-panel mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Privacy Questions or Verification Requests?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Reach our developer privacy contact directly anytime. We respond
              to data access and deletion requests within 14 days.
            </p>
          </div>
          <a
            href={`mailto:${STUDIO.email}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
          >
            <MailIcon className="h-4 w-4" />
            <span>{STUDIO.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
