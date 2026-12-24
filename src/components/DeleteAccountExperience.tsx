"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  GAMES,
  GameEntry,
  STUDIO,
  hasCloudAccount,
} from "@/data/games";
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  MailIcon,
  ShieldIcon,
} from "./Icons";

const DELETABLE_GAMES: GameEntry[] = GAMES.filter(hasCloudAccount);

function normalizeGameToken(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function getDeletableGameBySlug(slug: string): GameEntry | undefined {
  return DELETABLE_GAMES.find((game) => game.slug === slug);
}

function findDeletableGameFromQuery(raw: string): GameEntry | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  const lower = trimmed.toLowerCase();
  const normQuery = normalizeGameToken(trimmed);

  // 1. Exact lowercase or normalized match on slug, shortTitle, or title.
  const exactMatch = DELETABLE_GAMES.find(
    (game) =>
      game.slug.toLowerCase() === lower ||
      game.shortTitle.toLowerCase() === lower ||
      game.title.toLowerCase() === lower ||
      (normQuery.length > 0 &&
        (normalizeGameToken(game.slug) === normQuery ||
          normalizeGameToken(game.shortTitle) === normQuery ||
          normalizeGameToken(game.title) === normQuery))
  );
  if (exactMatch) return exactMatch;

  // 2. Partial normalized match (e.g. "Tech Factory" or "tech factory idle").
  if (normQuery.length >= 3) {
    return DELETABLE_GAMES.find((game) => {
      const normTitle = normalizeGameToken(game.title);
      const normShort = normalizeGameToken(game.shortTitle);
      return normTitle.includes(normQuery) || normQuery.includes(normShort);
    });
  }

  return undefined;
}

function getProviderOptions(game: GameEntry): string[] {
  const options: string[] = [];
  if (game.sdk.hasPlayGames) options.push("Google Play Games");
  if (game.sdk.hasFacebookLogin) options.push("Facebook Login");
  if (game.sdk.hasUnityCloudSave) options.push("Guest / Unity Cloud Save");
  options.push("Not Sure");
  return options;
}

export function DeleteAccountExperience() {
  const defaultGame = DELETABLE_GAMES[0] ?? GAMES[0];

  const [selectedSlug, setSelectedSlug] = useState<string>(defaultGame.slug);
  const [signInMethod, setSignInMethod] = useState<string>(
    getProviderOptions(defaultGame)[0]
  );
  const [playerId, setPlayerId] = useState<string>("");
  const [linkedInfo, setLinkedInfo] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [customBody, setCustomBody] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [showIdTip, setShowIdTip] = useState<boolean>(false);

  // Support ?game=<slug|name> (plus ?name= / ?app=) and keep the address bar synced with ?game=<slug>.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const rawParam =
      params.get("game") ?? params.get("name") ?? params.get("app");

    if (rawParam) {
      const matched = findDeletableGameFromQuery(rawParam);
      if (matched) {
        setSelectedSlug(matched.slug);
        setSignInMethod(getProviderOptions(matched)[0]);
        return;
      }
    }

    if (!params.get("game")) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?game=${defaultGame.slug}`
      );
    }
  }, [defaultGame.slug]);

  const selectedGame = useMemo(
    () => getDeletableGameBySlug(selectedSlug) ?? defaultGame,
    [selectedSlug, defaultGame]
  );

  const providerOptions = useMemo(
    () => getProviderOptions(selectedGame),
    [selectedGame]
  );

  useEffect(() => {
    if (!providerOptions.includes(signInMethod)) {
      setSignInMethod(providerOptions[0]);
    }
  }, [providerOptions, signInMethod]);

  const cleanPlayerId = playerId.trim();
  const displayPlayerId = cleanPlayerId || "<YOUR_PLAYER_ID>";

  const emailSubject = `Data Deletion Request — ${selectedGame.title} (Player ID: ${displayPlayerId})`;

  const autoEmailBody = useMemo(() => {
    const lines = [
      `Hello ${STUDIO.name} Support Team,`,
      ``,
      `I would like to formally request the permanent deletion of my account and all associated data for the following game:`,
      ``,
      `Game Name: ${selectedGame.title}`,
      selectedGame.packageId ? `Package ID: ${selectedGame.packageId}` : null,
      `Developer: ${STUDIO.name}`,
      `Sign-In Method: ${signInMethod}`,
      `Player ID / Account ID: ${displayPlayerId}`,
      linkedInfo.trim() ? `Linked Email / In-Game Name: ${linkedInfo.trim()}` : null,
      notes.trim() ? `Additional Notes: ${notes.trim()}` : null,
      ``,
      `Please confirm by replying to this email once my account and any associated cloud data have been permanently deleted.`,
      ``,
      `Thank you.`,
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  }, [selectedGame, signInMethod, displayPlayerId, linkedInfo, notes]);

  const activeEmailBody = customBody ?? autoEmailBody;

  const fullClipboardTemplate = `To: ${STUDIO.email}\nSubject: ${emailSubject}\n\n${activeEmailBody}`;

  const validateBeforeAction = () => {
    if (!cleanPlayerId) {
      setErrorMsg(
        "Please enter your Player ID / Account ID so we can locate and permanently delete the right cloud save."
      );
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const handleOpenEmailClient = () => {
    if (!validateBeforeAction()) return;
    const mailtoUrl = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(activeEmailBody)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyTemplate = async () => {
    if (!validateBeforeAction()) return;
    try {
      await navigator.clipboard.writeText(fullClipboardTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = fullClipboardTemplate;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex items-center gap-3">
            <img
              src={selectedGame.assets.icon}
              alt={`${selectedGame.title} icon`}
              className="h-12 w-12 rounded-2xl border border-slate-700/80 object-cover"
            />
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Prepare Your Deletion Request
              </h2>
              <p className="text-xs text-slate-400">
                100% client-side generator · Sends directly to{" "}
                <span className="text-slate-200">{STUDIO.email}</span>
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {/* Game Dropdown (Login-Enabled Games Only) */}
            <div>
              <label
                htmlFor="delete-game-select"
                className="mb-1.5 block text-sm font-semibold text-slate-200"
              >
                Select Game
              </label>
              <select
                id="delete-game-select"
                value={selectedSlug}
                onChange={(event) => {
                  const nextSlug = event.target.value;
                  setSelectedSlug(nextSlug);
                  const nextGame =
                    getDeletableGameBySlug(nextSlug) ?? defaultGame;
                  setSignInMethod(getProviderOptions(nextGame)[0]);
                  setCustomBody(null);
                  setErrorMsg("");
                  if (typeof window !== "undefined") {
                    window.history.replaceState(
                      null,
                      "",
                      `${window.location.pathname}?game=${nextSlug}`
                    );
                  }
                }}
                className="w-full rounded-xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
              >
                {DELETABLE_GAMES.map((game) => (
                  <option key={game.slug} value={game.slug}>
                    {game.title}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-400">
                Only games with cloud login and saved accounts are listed here.
                Our offline games store progress locally on your device.
              </p>
            </div>

            {/* Sign-In Method Selector */}
            <div>
              <label
                htmlFor="delete-provider-select"
                className="mb-1.5 block text-sm font-semibold text-slate-200"
              >
                Sign-In Method
              </label>
              <select
                id="delete-provider-select"
                value={signInMethod}
                onChange={(event) => setSignInMethod(event.target.value)}
                className="w-full rounded-xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
              >
                {providerOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Player ID Input */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="delete-player-id"
                  className="text-sm font-semibold text-slate-200"
                >
                  Player ID / Account ID{" "}
                  <span className="text-rose-400">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowIdTip((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 transition hover:text-cyan-200"
                >
                  <span>How to find Player ID?</span>
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform ${
                      showIdTip ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              <input
                id="delete-player-id"
                type="text"
                value={playerId}
                onChange={(event) => {
                  setPlayerId(event.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="e.g. a1b2c3d4e5f6g7h8"
                required
                className="w-full rounded-xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
              />
              {showIdTip && (
                <div className="mt-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs leading-relaxed text-cyan-100">
                  Open <strong>{selectedGame.shortTitle}</strong> → tap the{" "}
                  <strong>Settings</strong> gear icon → locate your{" "}
                  <strong>Player ID</strong> and tap <strong>Copy</strong>. If
                  you already uninstalled the game, enter{" "}
                  <em>&ldquo;Uninstalled — see email/name below&rdquo;</em> and
                  share your linked account details so we can verify ownership.
                </div>
              )}
              {errorMsg && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-medium text-rose-400"
                >
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Linked Email / In-Game Name */}
            <div>
              <label
                htmlFor="delete-linked-info"
                className="mb-1.5 block text-sm font-semibold text-slate-200"
              >
                Linked Email / In-Game Name{" "}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="delete-linked-info"
                type="text"
                value={linkedInfo}
                onChange={(event) => setLinkedInfo(event.target.value)}
                placeholder="Helpful if you can't access your Player ID"
                className="w-full rounded-xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
              />
            </div>

            {/* Additional Notes */}
            <div>
              <label
                htmlFor="delete-notes"
                className="mb-1.5 block text-sm font-semibold text-slate-200"
              >
                Additional Notes{" "}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="delete-notes"
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Any extra context for our support team..."
                className="w-full resize-none rounded-xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={handleOpenEmailClient}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <MailIcon className="h-4 w-4" />
                <span>Open Email Client to Send Request</span>
              </button>

              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4" />
                    <span>Copy Email Template</span>
                  </>
                )}
              </button>
            </div>

            {copied && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-medium text-emerald-200"
              >
                Email recipient, subject, and body copied to your clipboard.
                Paste into Gmail or any mail app and hit send!
              </div>
            )}
          </div>
        </div>

        {/* Live Editable Email Preview */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="glass-panel flex-1 rounded-3xl p-6">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <h3 className="font-display text-base font-bold text-white">
                Live Email Preview
              </h3>
              <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                Ready to send
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  To
                </div>
                <div className="mt-0.5 font-mono text-cyan-300">
                  {STUDIO.email}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Subject
                </div>
                <div className="mt-0.5 break-words font-medium text-white">
                  {emailSubject}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="delete-email-body-preview"
                    className="text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                  >
                    Body (Editable)
                  </label>
                  <div className="flex items-center gap-2">
                    {customBody !== null && (
                      <>
                        <span className="rounded-full border border-amber-500/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                          Custom edited
                        </span>
                        <button
                          type="button"
                          onClick={() => setCustomBody(null)}
                          className="text-[11px] font-medium text-cyan-300 underline underline-offset-2 transition hover:text-cyan-200"
                        >
                          Reset to template
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <textarea
                  id="delete-email-body-preview"
                  rows={12}
                  value={activeEmailBody}
                  onChange={(event) => setCustomBody(event.target.value)}
                  className="mt-2 w-full resize-y rounded-lg border border-slate-800/90 bg-slate-900/60 p-3 font-sans text-xs leading-relaxed text-slate-200 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Facebook Revocation Tip */}
          {selectedGame.sdk.hasFacebookLogin && (
            <div className="rounded-2xl border border-blue-500/35 bg-blue-500/10 p-5 text-sm">
              <div className="flex items-start gap-3">
                <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <div>
                  <h4 className="font-display text-sm font-bold text-white">
                    Revoke Facebook Login Access
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-blue-100/85">
                    To unlink {selectedGame.title} from your Facebook account
                    directly: open Facebook →{" "}
                    <strong className="text-white">
                      Settings &amp; Privacy → Settings → Apps and Websites →
                      Remove
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
