"use client";

import { useMemo, useState } from "react";

const jerseyThemes = [
  {
    id: "legacy",
    label: "Legacy Red",
    bodyClass: "from-[#5f0014] via-[#a10d25] to-[#0c0c0d]",
    trimClass: "bg-[#d4af37]",
    stripeClass: "from-[#f5c04f]/80 via-[#fff2b7]/30 to-transparent",
  },
  {
    id: "night",
    label: "Night Charge",
    bodyClass: "from-[#1f1f21] via-[#841126] to-[#140708]",
    trimClass: "bg-[#ef4444]",
    stripeClass: "from-[#f87171]/80 via-[#fca5a5]/30 to-transparent",
  },
  {
    id: "royal",
    label: "Royal Gold",
    bodyClass: "from-[#36110f] via-[#9f4b14] to-[#120d0a]",
    trimClass: "bg-[#fde68a]",
    stripeClass: "from-[#fde68a]/80 via-[#fef3c7]/35 to-transparent",
  },
];

const sponsorOptions = ["Qatar Airways", "Bold Diaries", "Fan Edition", "Matchday Custom"];
const sleevePatterns = ["Classic Fade", "Diagonal Stripe", "Pulse Ring"];

export function JerseyBuilder() {
  const [fanName, setFanName] = useState("KOHLI");
  const [jerseyNumber, setJerseyNumber] = useState(18);
  const [themeId, setThemeId] = useState(jerseyThemes[0].id);
  const [sponsor, setSponsor] = useState(sponsorOptions[0]);
  const [pattern, setPattern] = useState(sleevePatterns[0]);
  const [glowLevel, setGlowLevel] = useState(72);

  const theme = useMemo(
    () => jerseyThemes.find((item) => item.id === themeId) ?? jerseyThemes[0],
    [themeId],
  );

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/75">Jersey Studio</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Build your matchday jersey</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Customize name, number, theme, sponsor placement, and accent styling. Preview updates in
            real time as you edit.
          </p>
        </div>
        <div className="rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm text-amber-100">
          Accent intensity: <span className="font-semibold">{glowLevel}%</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Player name</span>
            <input
              value={fanName}
              maxLength={14}
              onChange={(event) => setFanName(event.target.value.toUpperCase() || "RCB FAN")}
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-amber-300/60"
              placeholder="Enter player name"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Kit number</span>
            <input
              value={jerseyNumber}
              min={1}
              max={999}
              onChange={(event) => setJerseyNumber(Number(event.target.value))}
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-amber-300/60"
              type="number"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Kit theme</span>
            <select
              value={themeId}
              onChange={(event) => setThemeId(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-amber-300/60"
            >
              {jerseyThemes.map((themeOption) => (
                <option key={themeOption.id} value={themeOption.id}>
                  {themeOption.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Front sponsor</span>
            <select
              value={sponsor}
              onChange={(event) => setSponsor(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-amber-300/60"
            >
              {sponsorOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="text-sm font-medium text-slate-200">Sleeve design</span>
            <div className="grid gap-3 sm:grid-cols-3">
              {sleevePatterns.map((option) => {
                const active = option === pattern;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPattern(option)}
                    className={`rounded-2xl border px-4 py-3 text-sm transition ${
                      active
                        ? "border-amber-300/70 bg-amber-300/15 text-amber-50"
                        : "border-white/10 bg-black/20 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </label>

          <label className="space-y-2 sm:col-span-2">
            <span className="flex items-center justify-between text-sm font-medium text-slate-200">
              Accent intensity
              <span className="text-amber-200">{glowLevel}%</span>
            </span>
            <input
              type="range"
              min={20}
              max={100}
              value={glowLevel}
              onChange={(event) => setGlowLevel(Number(event.target.value))}
              className="w-full accent-amber-300"
            />
          </label>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-400">
            <span>Live Preview</span>
            <span>{theme.label}</span>
          </div>

          <div className="mt-6 flex flex-col items-center gap-6">
            <div
              className="relative w-full max-w-sm overflow-hidden rounded-[2.4rem] border border-white/10 bg-white/[0.02] p-4"
              style={{
                boxShadow: `0 0 ${glowLevel / 2}px rgba(255, 214, 102, ${glowLevel / 180})`,
              }}
            >
              <div
                className={`relative mx-auto aspect-[0.85] w-full max-w-[17rem] overflow-hidden bg-gradient-to-b ${theme.bodyClass}`}
                style={{
                  clipPath:
                    "polygon(23% 0%, 39% 0%, 46% 8%, 54% 8%, 61% 0%, 77% 0%, 100% 22%, 89% 39%, 89% 100%, 11% 100%, 11% 39%, 0% 22%)",
                }}
              >
                <div className={`absolute inset-x-[28%] top-0 h-8 rounded-b-full ${theme.trimClass}`} />
                <div className={`absolute inset-y-0 right-0 w-2/3 bg-gradient-to-bl ${theme.stripeClass}`} />
                <div className="absolute inset-x-[18%] top-[21%] rounded-full border border-white/15 bg-black/25 px-3 py-2 text-center text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-amber-50">
                  {sponsor}
                </div>
                <div className="absolute inset-x-0 top-[35%] text-center">
                  <p className="text-xs uppercase tracking-[0.45em] text-white/70">{pattern}</p>
                  <p className="mt-3 text-3xl font-black tracking-[0.35em] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.18)]">
                    {fanName || "RCB FAN"}
                  </p>
                </div>
                <div className="absolute inset-x-0 bottom-[15%] text-center text-[5rem] font-black leading-none text-white/95 drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
                  {jerseyNumber}
                </div>
              </div>
            </div>

            <div className="grid w-full gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Theme</p>
                <p className="mt-2 text-lg font-semibold text-white">{theme.label}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sleeve</p>
                <p className="mt-2 text-lg font-semibold text-white">{pattern}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Accent</p>
                <p className="mt-2 text-lg font-semibold text-white">{glowLevel}/100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
