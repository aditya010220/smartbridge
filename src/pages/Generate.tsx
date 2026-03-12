import { useState } from "react";
import { Zap, Brain, FlaskConical, Flame, Dumbbell, Activity, Check } from "lucide-react";

export function Generate({ onGenerate }: { onGenerate: (goal: string) => void }) {
  const [model, setModel] = useState("flash");
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("muscle");
  const [duration, setDuration] = useState("4W");
  const [days, setDays] = useState(["Mon", "Wed", "Fri", "Sat"]);

  const models = [
    { id: "flash", label: "gemini-2.0-flash", sub: "Fastest", icon: Zap },
    { id: "pro", label: "gemini-1.5-pro", sub: "Smartest", icon: Brain },
    { id: "thinking", label: "gemini-2.0-flash-thinking", sub: "Experimental", icon: FlaskConical },
  ];

  const goals = [
    { id: "fat", label: "Fat Loss", icon: Flame, color: "text-orange-500" },
    { id: "muscle", label: "Hypertrophy", icon: Dumbbell, color: "text-brand" },
    { id: "endurance", label: "Endurance", icon: Activity, color: "text-cyan-500" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto pb-32 relative min-h-screen">
      {/* Header */}
      <div className="mb-12">
        <h1 className="font-display font-bold text-5xl text-white uppercase tracking-tighter mb-2">
          Build Your Plan
        </h1>
        <p className="font-mono text-gray-500 uppercase tracking-widest text-sm mb-8">
          Describe your objective. Gemini executes.
        </p>

        <div className="flex gap-4 mb-12 flex-wrap">
          {models.map((m) => {
            const isActive = model === m.id;
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setModel(m.id)}
                className={`flex-1 p-4 border transition-all duration-300 flex items-center gap-4 min-w-[200px] ${
                  isActive
                    ? "border-brand bg-dark-200 shadow-[inset_0_0_20px_rgba(200,255,0,0.05)]"
                    : "border-dark-300 bg-dark hover:border-gray-600"
                }`}
              >
                <div className={`w-10 h-10 flex items-center justify-center border shrink-0 ${isActive ? "border-brand/50 text-brand shadow-[0_0_10px_rgba(200,255,0,0.3)]" : "border-dark-300 text-gray-500"}`}>
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <div className={`font-mono text-xs mb-1 uppercase tracking-widest ${isActive ? "text-brand" : "text-white"}`}>
                    {m.label}
                  </div>
                  <div className="font-body text-xs text-gray-500">{m.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Wizard */}
      <div className="flex gap-12 relative">
        {/* Left Track */}
        <div className="w-16 shrink-0 relative flex flex-col items-center gap-12 py-4">
          <div className="absolute top-4 bottom-4 w-[2px] bg-dark-300 border-l-[2px] border-dashed border-transparent" />
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center relative z-10 font-mono text-xs transition-colors ${
                step === s
                  ? "bg-brand border-brand text-dark shadow-[0_0_15px_rgba(200,255,0,0.4)]"
                  : step > s
                  ? "bg-dark-200 border-brand text-brand"
                  : "bg-dark border-dark-300 text-gray-600"
              }`}
            >
              {step > s ? <Check size={14} /> : s}
            </div>
          ))}
        </div>

        {/* Right Content */}
        <div className="flex-1 space-y-24">
          {/* Step 1: Goal */}
          <section className={step !== 1 ? "opacity-30 pointer-events-none grayscale" : "transition-opacity"}>
            <h2 className="font-display font-bold text-2xl text-white uppercase mb-6 flex items-center justify-between cursor-pointer" onClick={() => setStep(1)}>
              <span>Primary Objective</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {goals.map((g) => {
                const isActive = goal === g.id;
                const Icon = g.icon;
                return (
                  <button
                    key={g.id}
                    onClick={() => { setGoal(g.id); setStep(2); }}
                    className={`aspect-square flex flex-col items-center justify-center p-6 border transition-all group ${
                      isActive ? "border-brand bg-dark-200" : "border-dark-300 bg-dark hover:border-gray-600"
                    }`}
                  >
                    <Icon size={48} className={`mb-6 ${isActive ? g.color : "text-gray-600 group-hover:text-gray-400"}`} />
                    <span className={`font-display font-bold uppercase tracking-widest ${isActive ? "text-white" : "text-gray-500"}`}>{g.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Duration */}
          <section className={step !== 2 && step < 2 ? "hidden" : step !== 2 ? "opacity-30 pointer-events-none grayscale" : "transition-opacity"}>
            <h2 className="font-display font-bold text-2xl text-white uppercase mb-6 cursor-pointer" onClick={() => setStep(2)}>
              Phase Duration
            </h2>
            <div className="flex border border-dark-300 bg-dark p-2">
              {["1W", "2W", "4W", "8W"].map((d) => (
                <button
                  key={d}
                  onClick={() => { setDuration(d); setStep(3); }}
                  className={`flex-1 py-4 font-mono text-sm tracking-widest uppercase transition-colors ${
                    duration === d ? "bg-brand text-dark font-bold shadow-[0_0_10px_rgba(200,255,0,0.2)]" : "text-gray-500 hover:text-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </section>

          {/* Step 3: Stats */}
          <section className={step !== 3 && step < 3 ? "hidden" : step !== 3 ? "opacity-30 pointer-events-none grayscale" : "transition-opacity"}>
             <h2 className="font-display font-bold text-2xl text-white uppercase mb-6 flex items-center justify-between cursor-pointer" onClick={() => setStep(3)}>
              <span>Current Metrics</span>
              <button onClick={() => setStep(4)} className="text-brand text-sm font-mono hover:underline">Confirm &rarr;</button>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "WGT", val: "82", unit: "kg" },
                { label: "HGT", val: "185", unit: "cm" },
                { label: "AGE", val: "28", unit: "y" },
                { label: "BF%", val: "14", unit: "%" },
              ].map((s) => (
                <div key={s.label} className="bg-dark-200 border border-dark-300 p-4 flex flex-col gap-2 relative">
                  <span className="font-mono text-xs text-gray-500">{s.label}</span>
                  <div className="flex items-baseline gap-1">
                    <input type="text" defaultValue={s.val} className="w-16 bg-transparent border-b border-gray-600 focus:border-brand focus:outline-none font-mono text-2xl text-white pb-1" />
                    <span className="font-mono text-xs text-gray-600">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Step 4: Schedule */}
          <section className={step !== 4 && step < 4 ? "hidden" : step !== 4 ? "opacity-30 pointer-events-none grayscale" : "transition-opacity"}>
             <h2 className="font-display font-bold text-2xl text-white uppercase mb-6 flex items-center justify-between cursor-pointer" onClick={() => setStep(4)}>
              <span>Training Days</span>
              <button onClick={() => setStep(5)} className="text-brand text-sm font-mono hover:underline">Confirm &rarr;</button>
            </h2>
            <div className="flex flex-wrap gap-4">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
                const isActive = days.includes(day);
                return (
                  <button
                    key={day}
                    onClick={() => setDays(d => d.includes(day) ? d.filter(x => x !== day) : [...d, day])}
                    className={`w-20 h-20 flex items-center justify-center font-mono text-sm uppercase transition-all border ${
                      isActive ? "border-brand bg-brand/10 text-brand shadow-[inset_0_0_15px_rgba(200,255,0,0.1)]" : "border-dark-300 bg-dark text-gray-600 hover:border-gray-500"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 5: Custom */}
          <section className={step !== 5 && step < 5 ? "hidden" : "transition-opacity"}>
             <h2 className="font-display font-bold text-2xl text-white uppercase mb-6 cursor-pointer" onClick={() => setStep(5)}>
              Directives
            </h2>
            <textarea
              className="w-full h-32 bg-dark-200 border border-dark-300 text-white font-mono text-sm p-4 placeholder:text-gray-600 focus:outline-none focus:border-brand focus:shadow-[0_0_10px_rgba(200,255,0,0.1)] resize-none"
              placeholder="Any special requests? Injuries? Equipment limitations? Enter manual overrides here."
            />
          </section>

        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-16 right-0 bg-dark-200 border-t border-dark-300 p-6 flex items-center justify-between z-50">
        <div className="flex gap-4 items-center pl-8 overflow-hidden">
          {[
            { k: "GOAL", v: goal },
            { k: "DUR", v: duration },
            { k: "DAYS", v: days.length.toString() },
          ].map((c) => (
            <div key={c.k} className="flex items-center gap-2 bg-dark px-4 py-2 border border-dark-300">
              <span className="font-mono text-xs text-gray-500">{c.k}:</span>
              <span className="font-mono text-xs text-brand font-bold uppercase">{c.v}</span>
            </div>
          ))}
        </div>
        <div className="flex-1 max-w-md ml-8">
          <button
            onClick={() => onGenerate(goal)}
            className="w-full relative group bg-brand text-dark font-display font-bold text-xl py-5 uppercase tracking-widest overflow-hidden hover:scale-[1.02] transition-transform"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              ✦ Generate With Gemini
            </span>
            <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
            <div className="absolute inset-0 shadow-[0_0_40px_rgba(200,255,0,0.6)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none animate-pulse" />
          </button>
        </div>
      </div>
    </div>
  );
}
