import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { GAMES, STUDIO, hasCloudAccount } from "@/data/games";
import { DeleteAccountExperience } from "@/components/DeleteAccountExperience";
import { ShieldIcon, TrashIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Account & Data Deletion",
  description: `Request permanent account and cloud data deletion for ${STUDIO.name} login-enabled games (Tech Factory: Idle Tycoon) without reinstalling the app.`,
  keywords: [
    "EnergeticGames account deletion",
    "Tech Factory delete account",
    "delete game data",
    "Unity Cloud Save deletion",
    "Google Play Games data deletion",
    "Facebook Login data deletion",
  ],
  alternates: {
    canonical: "/delete-account/",
  },
  openGraph: {
    title: `Account & Data Deletion | ${STUDIO.displayName}`,
    description: `Official account and cloud data deletion instructions for ${STUDIO.name} games.`,
    url: `${STUDIO.siteUrl}/delete-account/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Account & Data Deletion | ${STUDIO.displayName}`,
    description: `Request permanent deletion of account and cloud save data for ${STUDIO.name} games.`,
    images: ["/images/games/tech-factory/cover.jpeg"],
  },
};

export default function DeleteAccountPage() {
  const cloudGames = GAMES.filter(hasCloudAccount);
  const cloudGameTitles = cloudGames.map((game) => game.title).join(", ");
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
        name: "Account & Data Deletion",
        item: `${STUDIO.siteUrl}/delete-account/`,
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
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
            <TrashIcon className="h-3.5 w-3.5" />
            <span>Developer: {STUDIO.name}</span>
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Account &amp; Data Deletion
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Official account and cloud data deletion page for{" "}
            <strong>{STUDIO.name}</strong>. Currently,{" "}
            <strong>{cloudGameTitles}</strong>{" "}
            {cloudGames.length === 1 ? "is our only game" : "are our games"}{" "}
            with account login and cloud saves. You can request permanent
            deletion <strong>without reinstalling or opening the app</strong>.
          </p>
        </div>

        {/* Interactive Client-Side Request Builder */}
        <div className="mt-10">
          <DeleteAccountExperience />
        </div>

        {/* Static Compliance Information (always present in raw HTML for crawlers) */}
        <section className="mt-12 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Deletion Policy &amp; Compliance Details
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Request Without Reinstalling
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Players can request permanent account and cloud data deletion
                directly from this web page{" "}
                <strong>without reinstalling or opening the app</strong>. Simply
                email{" "}
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="font-medium text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                >
                  {STUDIO.email}
                </a>{" "}
                with the game title, sign-in method, and your Player ID (or
                linked email/in-game name if the app is already uninstalled).
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                Deletion Timeline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Once we verify your request, permanent deletion of your account
                links and associated cloud gameplay data is completed within{" "}
                <strong>14 days</strong>. We reply directly to your request
                email to confirm completion.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                What Data Is Deleted
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300">
                <li>
                  Linked <strong>Google Play Games</strong>,{" "}
                  <strong>Facebook Login</strong>, and{" "}
                  <strong>Unity Authentication</strong> account identifiers.
                </li>
                <li>
                  All <strong>Unity Cloud Save</strong> gameplay data (including
                  factories, currency, upgrades, progression, and player
                  settings).
                </li>
                <li>
                  For offline-only games without cloud accounts, uninstalling
                  the app or clearing Android app storage removes all local
                  gameplay data immediately.
                </li>
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                What Data May Be Retained
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <strong>Zero gameplay data</strong> is retained by{" "}
                <strong>{STUDIO.name}</strong> after deletion is completed.
                Third-party platform providers such as Google Play or Meta may
                independently retain transaction, billing, or security logs as
                required by law and their respective privacy policies.
              </p>
            </div>
          </div>

          {/* Static Facebook Revocation Guide */}
          <div className="rounded-3xl border border-blue-500/35 bg-blue-500/10 p-6">
            <div className="flex items-start gap-3">
              <ShieldIcon className="mt-0.5 h-6 w-6 shrink-0 text-blue-400" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Removing Facebook Login Permissions (For Games Using Facebook)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                  If you signed into a {STUDIO.name} game (such as{" "}
                  <strong>Tech Factory: Idle Tycoon</strong>) with Facebook
                  Login, you can also revoke app permissions directly inside
                  Facebook at any time:
                </p>
                <p className="mt-2 inline-flex rounded-xl border border-blue-400/30 bg-slate-950/60 px-4 py-2 text-sm font-semibold text-white">
                  Settings &amp; Privacy → Settings → Apps and Websites → Remove
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 text-sm text-slate-400">
            Looking for a specific game policy? Visit the{" "}
            <Link
              href="/privacy/"
              className="font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
            >
              Privacy Policy Hub
            </Link>
            .
          </div>
        </section>
      </div>
    </div>
  );
}
