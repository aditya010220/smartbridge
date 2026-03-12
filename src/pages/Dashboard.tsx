import { useState } from "react";
import { RefreshCw, ArrowRight } from "lucide-react";

const aiInsights = [
  "Your heart rate recovery after sets has improved by 12% this week. This indicates increased cardiovascular efficiency. For today's push session, try reducing rest periods from 90s to 60s to capitalize on this adaptation.",
  "Your squat volume has increased 18% over the past 3 weeks while maintaining form. Consider adding a deload week next week to allow connective tissue recovery and prevent overtraining.",
  "Sleep data shows you averaged 6.2 hours this week — below the 7-9 hour optimal range. Poor sleep reduces testosterone by up to 15%. Prioritize sleep tonight for tomorrow's heavy leg session.",
  "You've been consistently hitting protein targets (avg 172g/day). However, your carb intake drops 30% on rest days. Keep carbs moderate on off-days to replenish glycogen for next-day performance.",
  "Your bench press has plateaued at 100kg for 2 weeks. Try incorporating pause reps (3s at chest) for 2 sessions to break through the sticking point and recruit more motor units.",
   "Your weekly training frequency has increased to 6 days without a full rest day. Schedule at least one complete recovery day to optimize CNS recovery and reduce injury risk.",
  "Your average RPE on compound lifts has stayed above 9 for 5 consecutive sessions. Introduce one moderate-intensity session (RPE 7-8) to manage fatigue while maintaining progress.",
  "Hydration levels appear inconsistent on high-volume days. Even a 2% drop in body weight from dehydration can reduce strength output. Aim for consistent electrolyte intake before long sessions."
];

export function Dashboard({ onViewProtocol }: { onViewProtocol?: () => void }) {
  const [insightIndex, setInsightIndex] = useState(0);

  const stats = [
    { label: "WORKOUTS THIS MONTH", value: "24", color: "border-brand" },
    { label: "ACTIVE MINUTES", value: "1,204", color: "border-orange-500" },
    { label: "CALORIES BURNED", value: "8,430", color: "border-cyan-500" },
    { label: "PERSONAL RECORDS", value: "03", color: "border-pink-500" },
  ];

  const week = [
    { day: "M", status: "done" },
    { day: "T", status: "done" },
    { day: "W", status: "rest" },
    { day: "T", status: "done" },
    { day: "F", status: "partial" },
    { day: "S", status: "future" },
    { day: "S", status: "future" },
  ];

  return (
    <div className="w-full space-y-8">
      {/* Top Row: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-dark-200 p-6 border-l-[3px] ${stat.color} flex flex-col justify-between relative overflow-hidden`}>
            <div>
              <div className="font-mono text-[52px] leading-none text-brand font-bold mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
            {/* Sparkline (Fake) */}
            <div className="mt-6 h-8 w-full flex items-end gap-1 opacity-50">
              {[4, 7, 3, 8, 5, 9, 6].map((h, j) => (
                <div key={j} className="flex-1 bg-white/20" style={{ height: `${h * 10}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Column (60%) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-dark-200 p-6 border border-dark-300">
            <h2 className="font-display font-bold text-2xl text-white uppercase mb-6">This Week</h2>
            
            {/* 7-Day Grid */}
            <div className="flex gap-2 mb-8">
              {week.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="font-mono text-xs text-gray-500">{day.day}</div>
                  <div className={`w-full aspect-square border ${
                    day.status === "done" ? "bg-brand border-brand shadow-[0_0_10px_rgba(200,255,0,0.2)]" :
                    day.status === "rest" ? "bg-dark border-dark-300" :
                    day.status === "partial" ? "bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(200,255,0,0.5)_5px,rgba(200,255,0,0.5)_10px)] border-brand" :
                    "bg-dark-300 border-dark-300"
                  }`} />
                </div>
              ))}
            </div>

            {/* Today's Workout */}
            <div className="bg-dark border border-dark-300 p-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-brand text-xs mb-1 uppercase tracking-widest">Today's Mission</div>
                <h3 className="font-display font-bold text-xl text-white uppercase mb-4">Push Day: Chest & Tris</h3>
                <div className="space-y-2 font-mono text-sm text-gray-400">
                  <div className="flex gap-4"><span className="text-white w-24">Bench Press</span><span>4 × 8-10</span></div>
                  <div className="flex gap-4"><span className="text-white w-24">OHP</span><span>3 × 10-12</span></div>
                  <div className="flex gap-4"><span className="text-white w-24">Tricep Ext</span><span>3 × 15</span></div>
                </div>
              </div>
              <div className="w-24 h-24 rounded-full border-4 border-dark-300 border-t-brand border-r-brand flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(200,255,0,0.1)]">
                <span className="font-mono font-bold text-xl text-white">65%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (40%) */}
        <div className="lg:col-span-2">
          <div className="bg-dark-200 border border-dark-300 p-6 h-full relative overflow-hidden group">
            {/* Gradient glow border effect */}
            <div className="absolute inset-0 border-2 border-transparent bg-[linear-gradient(to_bottom_right,rgba(200,255,0,0.2),transparent)] opacity-50 pointer-events-none" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="font-mono text-xs text-brand uppercase tracking-widest">AI Insight</span>
              </div>
              
              <p className="font-body text-lg text-white leading-relaxed flex-grow">
                "{aiInsights[insightIndex]}"
              </p>

              <button
                onClick={() => setInsightIndex((i) => (i + 1) % aiInsights.length)}
                className="flex items-center gap-2 text-brand font-mono text-xs uppercase tracking-widest hover:text-white transition-colors mt-6 w-max"
              >
                <RefreshCw size={14} />
                Regenerate Insight
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Plans Strip */}
      <div>
        <h2 className="font-display font-bold text-xl text-white uppercase mb-4">Recent Protocols</h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {[
            { name: "Hypertrophy V2", date: "OCT 12", val: 8, goal: "muscle" },
            { name: "Shred Prep", date: "SEP 28", val: 5, goal: "fat" },
            { name: "Strength Base", date: "SEP 01", val: 12, goal: "muscle" },
            { name: "Deload Week", date: "AUG 24", val: 3, goal: "endurance" },
          ].map((plan, i) => (
            <div
              key={i}
              onClick={() => onViewProtocol?.()}
              className="min-w-[280px] bg-dark-200 border border-dark-300 p-5 flex flex-col gap-4 group hover:border-brand transition-colors cursor-pointer shrink-0"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-display font-bold text-white uppercase">{plan.name}</h4>
                  <div className="font-mono text-xs text-gray-500">{plan.date}</div>
                </div>
                {/* Mini bar chart */}
                <div className="flex items-end gap-[2px] h-6 opacity-40 group-hover:opacity-100 transition-opacity">
                  {Array.from({length: 5}).map((_, j) => (
                    <div key={j} className="w-1 bg-brand" style={{ height: `${(Math.random() * 50) + 50}%` }} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 group-hover:text-brand transition-colors mt-2">
                View Protocol <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
