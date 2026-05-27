"use client";

import { useEffect, useMemo, useState } from "react";

import { liveFeed, pressureMoments, type AnxietyPoint } from "@/lib/mock-data";

const chartHeight = 180;
const chartWidth = 640;

function getTone(anxiety: number) {
  if (anxiety >= 85) {
    return {
      label: "Critical",
      stroke: "#fb7185",
      fill: "rgba(251, 113, 133, 0.16)",
      text: "text-rose-200",
      badge: "border-rose-400/30 bg-rose-400/15",
    };
  }

  if (anxiety >= 55) {
    return {
      label: "Elevated",
      stroke: "#fbbf24",
      fill: "rgba(251, 191, 36, 0.16)",
      text: "text-amber-200",
      badge: "border-amber-300/30 bg-amber-300/15",
    };
  }

  return {
    label: "Stable",
    stroke: "#34d399",
    fill: "rgba(52, 211, 153, 0.16)",
    text: "text-emerald-200",
    badge: "border-emerald-300/30 bg-emerald-300/15",
  };
}

function buildPath(points: AnxietyPoint[]) {
  return points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * chartWidth;
      const y = chartHeight - (point.anxiety / 100) * chartHeight;

      return `${x},${y}`;
    })
    .join(" ");
}

export function AnxietyTracker() {
  const [activeIndex, setActiveIndex] = useState(pressureMoments.length - 2);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % pressureMoments.length);
    }, 3500);

    return () => window.clearInterval(intervalId);
  }, []);

  const activePoint = pressureMoments[activeIndex];
  const tone = getTone(activePoint.anxiety);
  const graphPoints = useMemo(() => buildPath(pressureMoments), []);
  const activeX = (activeIndex / (pressureMoments.length - 1)) * chartWidth;
  const activeY = chartHeight - (activePoint.anxiety / 100) * chartHeight;

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/75">Pressure Analytics</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Track match intensity over by over</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Visualize how pressure shifts through key phases of the chase. Color states reflect
            simulated fan tension levels across the innings.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${tone.badge} ${tone.text}`}>
          <span className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_20px_currentColor]" />
          {tone.label}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-4">
          <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
            <span>Pressure Timeline</span>
            <span>{activePoint.score}</span>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-white/5 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`} className="w-full">
              {[25, 50, 75].map((value) => {
                const y = chartHeight - (value / 100) * chartHeight;

                return (
                  <line
                    key={value}
                    x1="0"
                    y1={y}
                    x2={chartWidth}
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="6 8"
                  />
                );
              })}

              <polyline
                points={`${graphPoints} ${chartWidth},${chartHeight} 0,${chartHeight}`}
                fill={tone.fill}
              />
              <polyline
                points={graphPoints}
                fill="none"
                stroke={tone.stroke}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {pressureMoments.map((point, index) => {
                const x = (index / (pressureMoments.length - 1)) * chartWidth;
                const y = chartHeight - (point.anxiety / 100) * chartHeight;
                const isActive = index === activeIndex;

                return (
                  <g key={point.over}>
                    <circle cx={x} cy={y} r={isActive ? 8 : 5} fill={isActive ? tone.stroke : "#f8fafc"} />
                    {isActive ? (
                      <>
                        <circle
                          cx={x}
                          cy={y}
                          r="16"
                          fill="none"
                          stroke={tone.stroke}
                          strokeOpacity="0.35"
                          strokeWidth="2"
                        />
                        <text
                          x={Math.max(12, Math.min(chartWidth - 120, activeX - 48))}
                          y={Math.max(24, activeY - 18)}
                          fill="#f8fafc"
                          fontSize="12"
                          fontWeight="700"
                        >
                          Over {point.over}: {point.anxiety}%
                        </text>
                      </>
                    ) : null}
                  </g>
                );
              })}

              {pressureMoments.map((point, index) => {
                const x = (index / (pressureMoments.length - 1)) * chartWidth;

                return (
                  <text
                    key={`${point.over}-label`}
                    x={x}
                    y={chartHeight + 22}
                    textAnchor={index === 0 ? "start" : index === pressureMoments.length - 1 ? "end" : "middle"}
                    fill="rgba(226,232,240,0.75)"
                    fontSize="11"
                  >
                    {point.over} ov
                  </text>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {pressureMoments.map((point, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={`${point.over}-${point.score}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-2xl border p-3 text-left transition ${
                    active
                      ? "border-white/30 bg-white/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Over {point.over}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{point.score}</p>
                  <p className="mt-1 text-sm text-slate-300">{point.moment}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Active Phase</p>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className={`text-4xl font-black ${tone.text}`}>{activePoint.anxiety}%</p>
                <p className="mt-2 text-sm text-slate-300">{activePoint.moment}</p>
              </div>
              <div className="h-28 w-6 overflow-hidden rounded-full bg-white/10">
                <div
                  className="w-full rounded-full transition-all duration-500"
                  style={{
                    height: `${activePoint.anxiety}%`,
                    marginTop: `${100 - activePoint.anxiety}%`,
                    background: `linear-gradient(180deg, ${tone.stroke}, rgba(255,255,255,0.15))`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Ball-by-Ball Feed</p>
            <ul className="mt-4 space-y-3">
              {liveFeed.map((item) => (
                <li key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
