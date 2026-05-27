export type AnxietyPoint = {
  over: number;
  score: string;
  anxiety: number;
  moment: string;
};

export const liveMatch = {
  opponent: "CSK",
  venue: "M. Chinnaswamy Stadium",
  target: 198,
  score: "174/5",
  overs: "18.2",
  requiredRate: 14.18,
  winProbability: 42,
  intensity: 86,
  pressureIndex: 91,
  crowdPulse: 118,
  boundaries: 19,
  partnership: 44,
  toss: "RCB won the toss and elected to chase",
  projection: "24 runs required from 10 balls",
  updatedAt: "Live · updated 12s ago",
};

export const seasonPulse = [
  { label: "Wins", value: "8", accent: "from-emerald-400/70 to-emerald-200/30" },
  { label: "Net Run Rate", value: "+0.62", accent: "from-sky-400/70 to-sky-200/30" },
  { label: "Powerplay Run Rate", value: "10.4", accent: "from-amber-300/70 to-orange-200/30" },
  { label: "Death Overs Strike Rate", value: "196", accent: "from-pink-400/70 to-rose-200/30" },
];

export const playerSpotlights = [
  {
    player: "Virat Kohli",
    role: "Top-order anchor",
    stat: "78* (42)",
    detail: "8 fours, 3 sixes. 67% control rating in high-pressure phases.",
  },
  {
    player: "Rajat Patidar",
    role: "Middle-order finisher",
    stat: "34 (18)",
    detail: "Strike rate 188.9 with 14 scoring opportunities created.",
  },
  {
    player: "Yash Dayal",
    role: "Death overs bowler",
    stat: "2/26",
    detail: "71% yorker accuracy with an economy of 8.66 in this spell.",
  },
];

export const pressureMoments: AnxietyPoint[] = [
  { over: 2, score: "18/1", anxiety: 32, moment: "Early wicket, but the powerplay intent remains intact." },
  { over: 5, score: "52/1", anxiety: 24, moment: "Strong powerplay momentum keeps pressure low." },
  { over: 9, score: "79/3", anxiety: 68, moment: "Back-to-back wickets increase chase uncertainty." },
  { over: 12, score: "112/3", anxiety: 47, moment: "Partnership rebuild stabilizes the required rate." },
  { over: 16, score: "145/5", anxiety: 88, moment: "Run rate climbs as the target enters closing range." },
  { over: 18, score: "169/5", anxiety: 94, moment: "Match enters a high-intensity finish with two overs left." },
  { over: 20, score: "198/5?", anxiety: 55, moment: "Final-over scenario with a win still within reach." },
];

export const liveFeed = [
  "18.2 · Kohli drives a slower ball through mid-wicket for four.",
  "18.1 · Yorker dug out for two. Required rate remains above 12.",
  "17.6 · Patidar finds the boundary over point to reduce pressure.",
  "17.4 · DRS review upheld. RCB retain all three reviews.",
];

export const featureHighlights = [
  "Simulated live match feed",
  "Pressure analytics dashboard",
  "Custom jersey studio",
];
