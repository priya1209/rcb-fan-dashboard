import { AnxietyTracker } from "@/components/anxiety-tracker";
import { JerseyBuilder } from "@/components/jersey-builder";
import { featureHighlights, liveMatch, playerSpotlights, seasonPulse } from "@/lib/mock-data";

const pressureBars = [
  { label: "Chase Intensity", value: liveMatch.intensity },
  { label: "Pressure Index", value: liveMatch.pressureIndex },
  { label: "Crowd Intensity", value: Math.min(liveMatch.crowdPulse, 100) },
  { label: "Boundary Pressure", value: 84 },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="mesh-bg absolute inset-0 opacity-90" />
      <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(circle_at_top,rgba(186,27,58,0.45),transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur md:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-400/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-rose-100">
                Fan Analytics Studio
              </p>
              <h1 className="mt-6 font-[family-name:var(--font-display)] text-6xl uppercase leading-none text-white sm:text-7xl lg:text-8xl">
                Match Pulse.
                <br />
                Player Insight.
                <br />
                Fan Identity.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                A production-style RCB fan dashboard. Explore simulated match
                intelligence, pressure analytics, player performance cards, and a customizable jersey
                studio in one responsive experience.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {featureHighlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-amber-200/15 bg-amber-200/10 px-4 py-2 text-sm text-amber-50"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid min-w-full gap-4 sm:grid-cols-2 lg:min-w-[26rem]">
              <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Chase Progress</p>
                <p className="mt-4 text-5xl font-black text-white">{liveMatch.score}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                  <span>{liveMatch.overs} overs</span>
                  <span>{liveMatch.projection}</span>
                </div>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300"
                    style={{ width: `${(174 / liveMatch.target) * 100}%` }}
                  />
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Match Metrics</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-slate-400">Target</p>
                    <p className="mt-1 text-2xl font-semibold text-white">{liveMatch.target}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Required RR</p>
                    <p className="mt-1 text-2xl font-semibold text-white">{liveMatch.requiredRate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Win Probability</p>
                    <p className="mt-1 text-2xl font-semibold text-white">{liveMatch.winProbability}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Boundaries</p>
                    <p className="mt-1 text-2xl font-semibold text-white">{liveMatch.boundaries}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Match Overview</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    RCB vs {liveMatch.opponent} at {liveMatch.venue}
                  </h2>
                </div>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-sm text-emerald-100">
                  {liveMatch.updatedAt}
                </span>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {seasonPulse.map((item) => (
                  <div
                    key={item.label}
                    className="stat-card rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${item.accent}`} />
                    <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                    <p className="mt-2 text-3xl font-black text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Pressure Indicators</p>
              <div className="mt-5 space-y-4">
                {pressureBars.map((bar) => (
                  <div key={bar.label}>
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                      <span>{bar.label}</span>
                      <span>{bar.value}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#7f1325] via-[#ef4444] to-[#fbbf24]"
                        style={{ width: `${bar.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                <p className="font-semibold text-white">{liveMatch.toss}</p>
                <p className="mt-2">
                  Current partnership: <span className="text-amber-200">{liveMatch.partnership} runs</span>.
                  Estimated crowd intensity: <span className="text-rose-200">{liveMatch.crowdPulse} dB</span>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Player Performance</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Key contributors this innings</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {playerSpotlights.map((player) => (
              <article
                key={player.player}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{player.role}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{player.player}</h3>
                <p className="mt-3 text-4xl font-black text-amber-100">{player.stat}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{player.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <AnxietyTracker />
        <JerseyBuilder />

        <footer className="border-t border-white/10 pb-4 pt-8 text-center text-sm text-slate-400">
          <p className="font-medium text-slate-300">RCB Pulse Lab</p>
          <p className="mt-2 max-w-2xl mx-auto leading-6">
            Independent fan project. Match data is simulated for demonstration purposes and is not
            affiliated with Royal Challengers Bengaluru, BCCI, or IPL.
          </p>
        </footer>
      </div>
    </main>
  );
}
