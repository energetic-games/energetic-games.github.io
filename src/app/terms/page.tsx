import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { GAMES, STUDIO, hasCloudAccount } from "@/data/games";
import { ArrowLeftIcon, MailIcon, ShieldIcon } from "@/components/Icons";

const EFFECTIVE_DATE = "December 25, 2026";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Official Terms of Service for all ${STUDIO.name} mobile games, including Tech Factory: Idle Tycoon, Image Puzzle - Hard Riddles, Multi Math, and Eleven Plus.`,
  keywords: [
    "EnergeticGames Terms of Service",
    "Energetic Games terms",
    "Tech Factory Terms of Service",
    "Image Puzzle Terms of Service",
    "Multi Math Terms of Service",
    "Eleven Plus Terms of Service",
    "mobile game terms of use",
  ],
  alternates: {
    canonical: "/terms/",
  },
  openGraph: {
    title: `Terms of Service | ${STUDIO.displayName}`,
    description: `Terms of Service governing use of mobile games and websites published by ${STUDIO.name}.`,
    url: `${STUDIO.siteUrl}/terms/`,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms of Service | ${STUDIO.displayName}`,
    description: `Terms of Service governing mobile games published by ${STUDIO.name}.`,
    images: ["/images/games/tech-factory/cover.jpeg"],
  },
};

export default function TermsOfServicePage() {
  const primaryAccountGame = GAMES.find(hasCloudAccount);
  const deleteAccountHref = primaryAccountGame
    ? `/delete-account/?game=${primaryAccountGame.slug}`
    : "/delete-account/";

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
        name: "Terms of Service",
        item: `${STUDIO.siteUrl}/terms/`,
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

      <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 transition hover:text-white"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="font-medium text-slate-200">Terms of Service</span>
        </nav>

        {/* Header Card */}
        <header className="glass-panel overflow-hidden rounded-3xl">
          <div className="h-1.5 w-full bg-gradient-to-r from-cyan-400 to-amber-400" />
          <div className="p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <ShieldIcon className="h-3.5 w-3.5" />
              <span>Legal Agreement</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              These Terms of Service govern your access to and use of the
              mobile games, websites, and related services published by{" "}
              <strong>{STUDIO.name}</strong>.
            </p>

            <dl className="mt-6 grid gap-4 border-t border-slate-800/80 pt-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Developer
                </dt>
                <dd className="mt-1 font-medium text-white">{STUDIO.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Effective Date
                </dt>
                <dd className="mt-1 font-medium text-white">
                  {EFFECTIVE_DATE}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Support Contact
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${STUDIO.email}`}
                    className="font-medium text-cyan-300 hover:text-cyan-200"
                  >
                    {STUDIO.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-slate-800/80 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Covered Titles
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {GAMES.map((game) => (
                  <Link
                    key={game.slug}
                    href={`/games/${game.slug}/`}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    {game.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Body Sections */}
        <article className="mt-8 space-y-6 text-sm leading-relaxed text-slate-300">
          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              1. Acceptance of Terms &amp; Eligibility
            </h2>
            <p className="mt-3">
              By downloading, installing, accessing, or playing any game
              developed by <strong>{STUDIO.name}</strong> or visiting{" "}
              <Link
                href="/"
                className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                {STUDIO.siteUrl}
              </Link>
              , you agree to be bound by these Terms of Service and our{" "}
              <Link
                href="/privacy/"
                className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                Privacy Policy
              </Link>
              . If you are under 13 years old (or the minimum digital age in
              your region), you may only use our apps with the permission and
              supervision of a parent or legal guardian. If you do not agree to
              these Terms, please do not use our games or website.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              2. Limited License &amp; Acceptable Use
            </h2>
            <p className="mt-3">
              Subject to your compliance with these Terms,{" "}
              <strong>{STUDIO.name}</strong> grants you a personal,
              non-exclusive, non-transferable, revocable, limited license to
              download and play our games on compatible devices solely for your
              own non-commercial entertainment. You agree not to:
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
              <li>
                Copy, modify, distribute, sell, lease, or create derivative
                works based on our games or assets.
              </li>
              <li>
                Reverse engineer, decompile, disassemble, or attempt to extract
                source code from any game (except where strictly permitted by
                applicable law).
              </li>
              <li>
                Use cheats, exploits, automation software, bots, hacks, or
                unauthorized third-party tools to modify gameplay or manipulate
                progress.
              </li>
              <li>
                Interfere with game servers, cloud save services, advertising
                systems, or other players&apos; enjoyment of the software.
              </li>
            </ul>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              3. Accounts, Third-Party Sign-In &amp; Cloud Save
            </h2>
            <p className="mt-3">
              Offline titles such as{" "}
              <strong>Image Puzzle - Hard Riddles</strong>,{" "}
              <strong>Multi Math - Math Games</strong>, and{" "}
              <strong>Eleven Plus - Minus Plus Game</strong> do not require an
              account and store gameplay progress locally on your device.
              Uninstalling those apps or clearing device storage may permanently
              remove local progress.
            </p>
            <p className="mt-3">
              <strong>Tech Factory: Idle Tycoon</strong> offers optional sign-in
              via <strong>Google Play Games Services</strong> or{" "}
              <strong>Facebook Login</strong> connected to{" "}
              <strong>Unity Authentication &amp; Cloud Save</strong> to back up
              and synchronize your progress across devices. You are responsible
              for keeping your third-party account credentials secure. You may
              request permanent deletion of your account and cloud save data at
              any time without reinstalling the app via our{" "}
              <Link
                href={deleteAccountHref}
                className="font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                Account &amp; Data Deletion page
              </Link>
              .
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              4. In-App Purchases &amp; Virtual Items
            </h2>
            <p className="mt-3">
              Certain games may offer optional in-app purchases, upgrades, or
              virtual items (such as coins or unlocked content). All payments
              are processed exclusively by <strong>Google Play Billing</strong>;{" "}
              <strong>{STUDIO.name}</strong> does not collect or store your
              payment card details.
            </p>
            <p className="mt-3">
              Virtual currency and in-app items have{" "}
              <strong>no real-world monetary value</strong>, cannot be redeemed
              for cash, and may not be traded or transferred outside the game.
              Refund requests and billing disputes are governed by Google
              Play&apos;s refund policies.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              5. Advertising &amp; Third-Party Services
            </h2>
            <p className="mt-3">
              Free-to-play titles developed by <strong>{STUDIO.name}</strong>{" "}
              may display advertisements served by{" "}
              <strong>Unity LevelPlay (ironSource)</strong> and/or{" "}
              <strong>Unity Ads</strong> and their mediated demand partners.
              Some games also integrate Google Play Games Services, Meta /
              Facebook Login, or Unity Gaming Services. Your use of third-party
              services is subject to those providers&apos; own terms and privacy
              policies. For exact per-game SDK disclosures, please review our{" "}
              <Link
                href="/privacy/"
                className="font-medium text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
              >
                Privacy Policy Hub
              </Link>
              .
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              6. User-Selected Local Content
            </h2>
            <p className="mt-3">
              Where a game allows you to import images from your device gallery
              (such as custom photo puzzles in{" "}
              <strong>Image Puzzle - Hard Riddles</strong>), those images remain
              strictly on your device and are not uploaded to{" "}
              <strong>{STUDIO.name}</strong> servers. You confirm that you hold
              the right to use any photo you choose to load locally.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              7. Intellectual Property
            </h2>
            <p className="mt-3">
              All game code, artwork, 3D models, UI designs, sound effects,
              music, logos, branding, and website content are the intellectual
              property of <strong>{STUDIO.name}</strong> or its respective
              licensors and are protected by copyright, trademark, and other
              applicable laws. Nothing in these Terms grants you ownership of
              any studio intellectual property.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              8. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p className="mt-3">
              Our games and website are provided{" "}
              <strong>&ldquo;as is&rdquo;</strong> and{" "}
              <strong>&ldquo;as available&rdquo;</strong> without warranties of
              any kind, whether express or implied, including merchantability,
              fitness for a particular purpose, or uninterrupted, error-free
              operation.
            </p>
            <p className="mt-3">
              To the maximum extent permitted by law,{" "}
              <strong>{STUDIO.name}</strong> shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages,
              or any loss of data, virtual progress, profits, or device
              functionality arising out of or related to your use of our games
              or services.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              9. Changes, Suspension &amp; Termination
            </h2>
            <p className="mt-3">
              We may update, modify, pause, or discontinue any game feature,
              online service, or these Terms of Service at any time. We may
              suspend or terminate access if we reasonably believe a user has
              violated these Terms or engaged in abusive or fraudulent behavior.
              Updated Terms will be posted on this page with a revised Effective
              Date; continued use of our games constitutes acceptance of the
              updated Terms.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-white">
              10. Contact Information
            </h2>
            <p className="mt-3">
              If you have any questions about these Terms of Service, please
              contact us directly:
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <MailIcon className="h-5 w-5 text-cyan-300" />
              <div className="text-sm">
                <span className="text-slate-400">Developer Support: </span>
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
