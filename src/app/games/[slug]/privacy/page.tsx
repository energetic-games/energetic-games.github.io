import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  GAMES,
  STUDIO,
  getGameBySlug,
  getPrivacySummaryBadges,
  hasCloudAccount,
} from "@/data/games";
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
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
  if (!game) return { title: "Privacy Policy Not Found" };
  const canonicalUrl = `${STUDIO.siteUrl}/games/${game.slug}/privacy/`;
  return {
    title: `Privacy Policy — ${game.title}`,
    description: `Official privacy policy for ${game.title} developed by ${STUDIO.name}. Effective ${game.sdk.effectiveDate}. Review exact SDK usage and data practices.`,
    keywords: [
      `${game.title} privacy policy`,
      `${game.shortTitle} privacy policy`,
      STUDIO.name,
      STUDIO.displayName,
      ...(game.packageId ? [game.packageId] : []),
      "Android app privacy policy",
    ],
    alternates: {
      canonical: `/games/${game.slug}/privacy/`,
    },
    openGraph: {
      title: `Privacy Policy — ${game.title} | ${STUDIO.displayName}`,
      description: `Official privacy policy for ${game.title} by ${STUDIO.name}. Effective ${game.sdk.effectiveDate}.`,
      url: canonicalUrl,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `Privacy Policy — ${game.title}`,
      description: `Official privacy policy for ${game.title} by ${STUDIO.name}.`,
      images: [game.assets.hero],
    },
  };
}

export default async function GamePrivacyPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const isCloudGame = hasCloudAccount(game);
  const summaryBadges = getPrivacySummaryBadges(game);
  const { sdk } = game;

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
      {
        "@type": "ListItem",
        position: 3,
        name: `${game.title} Privacy Policy`,
        item: `${STUDIO.siteUrl}/games/${game.slug}/privacy/`,
      },
    ],
  };

  const adProviderLabel =
    sdk.adProvider === "Unity LevelPlay"
      ? "Unity LevelPlay (ironSource)"
      : sdk.adProvider === "Unity Ads"
      ? "Unity Ads"
      : "";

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
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{ backgroundColor: `rgba(${game.accent.primaryRgb}, 0.16)` }}
      />

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link
            href="/privacy/"
            className="inline-flex items-center gap-1 transition hover:text-white"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Privacy Policy Hub</span>
          </Link>
          <span>/</span>
          <Link
            href={`/games/${game.slug}/`}
            className="transition hover:text-white"
          >
            {game.shortTitle}
          </Link>
          <span>/</span>
          <span className="font-medium text-slate-200">Privacy Policy</span>
        </nav>

        {/* Policy Header Card */}
        <header className="glass-panel overflow-hidden rounded-3xl">
          <div
            className="h-1.5 w-full"
            style={{
              background: `linear-gradient(90deg, ${game.accent.primary}, ${game.accent.secondary})`,
            }}
          />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start gap-4">
              <img
                src={game.assets.icon}
                alt={`${game.title} icon`}
                className="h-16 w-16 rounded-2xl border border-slate-700/80 object-cover"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <ShieldIcon className="h-3.5 w-3.5" />
                  <span>Privacy Policy</span>
                </span>
                <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Privacy Policy — {game.title}
                </h1>
              </div>
            </div>

            <dl className="mt-6 grid gap-3 border-t border-slate-800/80 pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  App Name
                </dt>
                <dd className="mt-1 font-medium text-white">{game.title}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Developer
                </dt>
                <dd className="mt-1 font-medium text-white">{STUDIO.name}</dd>
              </div>
              {game.packageId && (
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Package ID
                  </dt>
                  <dd className="mt-1 break-all font-mono text-xs text-slate-200">
                    {game.packageId}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Effective Date
                </dt>
                <dd className="mt-1 font-medium text-white">
                  {sdk.effectiveDate}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              {summaryBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Policy Body */}
        <article className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          {/* Introduction */}
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              1. Overview
            </h2>
            <p className="mt-3">
              This Privacy Policy explains how <strong>{STUDIO.name}</strong>{" "}
              (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) handles
              information when you download and play{" "}
              <strong>{game.title}</strong>
              {game.packageId ? ` (${game.packageId})` : ""}. By using the app,
              you agree to the practices described in this policy. This policy
              only lists the third-party services and SDKs that are active in{" "}
              <strong>{game.title}</strong>.
            </p>
          </section>

          {/* No Account / Offline Minimal Data Note */}
          {!isCloudGame && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                No Account Required &amp; Local Gameplay Data
              </h2>
              <p className="mt-3">
                <strong>{game.title}</strong> does{" "}
                <strong>not require account registration</strong> or third-party
                social login. Gameplay progress, settings, preferences, and high
                scores are stored <strong>locally on your device</strong>.{" "}
                {STUDIO.name} does not upload your gameplay progress or personal
                photos (if you select a local photo in-game) to our own servers.
                Uninstalling the app or clearing its storage on your device
                permanently removes your locally saved progress.
              </p>
            </section>
          )}

          {/* Google Play Games Services */}
          {sdk.hasPlayGames && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Google Play Games Services
              </h2>
              <p className="mt-3">
                If you choose to sign in using{" "}
                <strong>Google Play Games Services</strong>, Google may share a
                platform player identifier, display name/gamer tag, and
                authentication token so we can link your profile and restore
                your progress across Android devices. We do not receive your
                Google account password.
              </p>
              <p className="mt-3">
                Learn more in Google&apos;s Privacy Policy:{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                >
                  https://policies.google.com/privacy
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </p>
            </section>
          )}

          {/* Meta / Facebook Login */}
          {sdk.hasFacebookLogin && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Meta / Facebook Login
              </h2>
              <p className="mt-3">
                If you choose to sign in using{" "}
                <strong>Facebook Login</strong> (provided by Meta Platforms,
                Inc.), we receive a scoped Facebook user ID and authentication
                token (and basic profile info permitted during sign-in) solely to
                authenticate your account and synchronize your game progress. We
                never post to your timeline or access your private messages.
              </p>
              <p className="mt-3">
                You can revoke access anytime inside Facebook under{" "}
                <strong className="text-white">
                  Settings &amp; Privacy → Settings → Apps and Websites → Remove
                </strong>
                . Learn more in Meta&apos;s Privacy Policy:{" "}
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                >
                  https://www.facebook.com/privacy/policy/
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </p>
            </section>
          )}

          {/* Unity Gaming Services (Authentication & Cloud Save) */}
          {sdk.hasUnityCloudSave && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Unity Gaming Services (Authentication &amp; Cloud Save)
              </h2>
              <p className="mt-3">
                <strong>{game.title}</strong> uses{" "}
                <strong>Unity Authentication</strong> and{" "}
                <strong>Unity Cloud Save</strong> (operated by Unity
                Technologies) to assign a unique Player ID, link optional
                sign-in providers, and securely back up your gameplay data (such
                as factory progress, in-game currency, upgrades, unlocks, and
                settings) so you can continue playing across devices.
              </p>
              <p className="mt-3">
                Learn more in Unity&apos;s Privacy Policy:{" "}
                <a
                  href="https://unity.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                >
                  https://unity.com/legal/privacy-policy
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </p>
            </section>
          )}

          {/* Advertising (Unity LevelPlay / Unity Ads) */}
          {sdk.adProvider !== "None" && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Advertising ({adProviderLabel})
              </h2>
              <p className="mt-3">
                To keep <strong>{game.title}</strong> free to play, this app
                displays ads powered by <strong>{adProviderLabel}</strong>
                {sdk.mediatedAdNetworks.length > 0 ? (
                  <>
                    {" "}
                    along with the following mediated ad network(s):{" "}
                    <strong>{sdk.mediatedAdNetworks.join(", ")}</strong>
                  </>
                ) : null}
                .
              </p>
              <p className="mt-3">
                These advertising services may automatically collect and process
                technical and usage information including:
              </p>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
                <li>
                  Device and Advertising Identifiers (such as Android
                  Advertising ID / AAID or IDFA where applicable)
                </li>
                <li>IP address and approximate (coarse) location</li>
                <li>
                  Device specifications (model, operating system version, screen
                  resolution, language, and network type)
                </li>
                <li>
                  Ad interaction and diagnostic events (impressions, clicks,
                  video completions, and error logs)
                </li>
              </ul>
              <p className="mt-3">
                This data is used for ad delivery, frequency capping,
                performance measurement, analytics, and fraud prevention. Review
                Unity&apos;s Privacy Policy for full details:{" "}
                <a
                  href="https://unity.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                >
                  https://unity.com/legal/privacy-policy
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </p>
              <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
                <strong className="text-amber-200">
                  EEA, UK, Switzerland &amp; US Ad Consent Notice:
                </strong>{" "}
                Players located in the European Economic Area (EEA), the United
                Kingdom, Switzerland, and applicable U.S. states may be shown
                privacy and consent choices regarding personalized advertising
                and may also reset or limit ad personalization directly in their
                Android device privacy settings.
              </div>
            </section>
          )}

          {/* In-App Purchases */}
          {sdk.hasInAppPurchases && (
            <section className="glass-panel rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                In-App Purchases (Google Play Billing)
              </h2>
              <p className="mt-3">
                Optional in-app purchases in <strong>{game.title}</strong> are
                processed securely through <strong>Google Play Billing</strong>.{" "}
                <strong>{STUDIO.name}</strong> does not collect, process, or
                store your credit card numbers, banking credentials, or billing
                address. Purchase confirmations are used solely to deliver
                unlocked digital items or features.
              </p>
            </section>
          )}

          {/* Data Security & Retention */}
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              Data Security &amp; Retention
            </h2>
            <p className="mt-3">
              We rely on established industry-standard encryption and secure
              HTTPS transmission provided by our trusted platform partners to
              protect any processed data.{" "}
              {isCloudGame
                ? "Cloud save and account identifier data are retained only while your account remains active or until you request deletion. Once a deletion request is verified, permanent removal is completed within 14 days."
                : "Because this app does not store gameplay progress on developer servers, local gameplay data remains only on your device until you clear app storage or uninstall the app."}{" "}
              Note that no electronic storage or transmission method is 100%
              infallible, though we strive to apply commercially reasonable
              safeguards.
            </p>
          </section>

          {/* Children's Privacy */}
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              Children&apos;s Privacy
            </h2>
            <p className="mt-3">
              We do not knowingly collect personally identifiable information
              from children under the age of 13 (or the equivalent minimum age
              required by local law) without verifiable parental consent. If you
              are a parent or guardian and believe your child has provided
              personal information through <strong>{game.title}</strong>, please
              contact us at{" "}
              <a
                href={`mailto:${STUDIO.email}`}
                className="font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                {STUDIO.email}
              </a>{" "}
              so we can promptly investigate and delete the information.
            </p>
          </section>

          {/* Account & Data Deletion */}
          <section className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Account &amp; Data Deletion
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-rose-100/90">
                  {isCloudGame
                    ? `You can request permanent deletion of your ${game.title} account and all associated cloud save data at any time—without reinstalling or opening the app.`
                    : `Review how to clear local data for ${game.title} or send a privacy inquiry directly to our support team.`}
                </p>
              </div>
              {isCloudGame ? (
                <Link
                  href={`/delete-account/?game=${game.slug}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-400"
                >
                  <TrashIcon className="h-4 w-4" />
                  <span>Delete Account</span>
                </Link>
              ) : (
                <a
                  href={`mailto:${STUDIO.email}?subject=${encodeURIComponent(
                    `Privacy Inquiry — ${game.title}`
                  )}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500/30"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>Email Support</span>
                </a>
              )}
            </div>
          </section>

          {/* Changes & Contact */}
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              Policy Updates &amp; Contact Us
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy periodically when game features
              or SDK integrations change. Any updates will be published on this
              page with a revised Effective Date.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <MailIcon className="h-5 w-5 text-cyan-300" />
              <div className="text-sm">
                <span className="text-slate-400">Developer Contact: </span>
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="font-semibold text-white hover:text-cyan-300"
                >
                  {STUDIO.email}
                </a>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
