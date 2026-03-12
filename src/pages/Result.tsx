import { useState, useEffect } from "react";
import { Download, Share2, Copy, RefreshCcw, ChevronDown } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// ── Goal-specific plan data ──────────────────────────────────────────

const planData: Record<string, {
  title: string;
  goalLabel: string;
  calories: string;
  macros: { name: string; value: number; color: string }[];
  progress: { l: string; c: string; v: number; t: number }[];
  workoutDays: { day: string; title: string; tags: string[]; rest: boolean; exercises: { name: string; s: number; r: string; rest: string; note: string }[] }[];
  meals: { time: string; meal: string; items: string; cal: number; p: number; c: number; f: number }[];
  tips: { e: string; t: string; d: string }[];
}> = {
  // ── HYPERTROPHY ──
  muscle: {
    title: "Hypertrophy V2",
    goalLabel: "Goal: Muscle",
    calories: "3,250",
    macros: [
      { name: "Protein", value: 40, color: "#C8FF00" },
      { name: "Carbs", value: 35, color: "#38bdf8" },
      { name: "Fat", value: 25, color: "#fb923c" },
    ],
    progress: [
      { l: "Protein", c: "#C8FF00", v: 150, t: 180 },
      { l: "Carbs", c: "#38bdf8", v: 250, t: 300 },
      { l: "Fat", c: "#fb923c", v: 67, t: 80 },
    ],
    workoutDays: [
      { day: "Day 1", title: "Push (Chest, Shoulders, Triceps)", tags: ["CHEST", "TRIS"], rest: false, exercises: [
        { name: "Barbell Bench Press", s: 4, r: "8-10", rest: "90s", note: "RPE 8" },
        { name: "Overhead Press", s: 3, r: "10-12", rest: "90s", note: "Controlled eccentric" },
        { name: "Incline DB Press", s: 3, r: "10-12", rest: "60s", note: "Squeeze at top" },
        { name: "Tricep Pushdowns", s: 3, r: "15", rest: "60s", note: "To failure on last" },
      ]},
      { day: "Day 2", title: "Pull (Back, Biceps, Rear Delts)", tags: ["BACK", "BIS"], rest: false, exercises: [
        { name: "Barbell Rows", s: 4, r: "8-10", rest: "90s", note: "RPE 8" },
        { name: "Weighted Pull-Ups", s: 3, r: "6-8", rest: "120s", note: "Add weight progressively" },
        { name: "Cable Face Pulls", s: 3, r: "15", rest: "60s", note: "Pause at peak" },
        { name: "Barbell Curls", s: 3, r: "10-12", rest: "60s", note: "No swinging" },
      ]},
      { day: "Day 3", title: "Active Recovery", tags: [], rest: true, exercises: [] },
      { day: "Day 4", title: "Legs (Quads, Hams, Calves)", tags: ["LEGS", "CORE"], rest: false, exercises: [
        { name: "Barbell Squat", s: 4, r: "6-8", rest: "120s", note: "RPE 9" },
        { name: "Romanian Deadlift", s: 3, r: "10-12", rest: "90s", note: "Stretch hamstrings" },
        { name: "Leg Press", s: 3, r: "12-15", rest: "60s", note: "Full ROM" },
        { name: "Standing Calf Raises", s: 4, r: "15", rest: "45s", note: "Slow eccentric" },
      ]},
    ],
    meals: [
      { time: "08:00 AM", meal: "Breakfast", items: "Oats, Whey Protein, Blueberries", cal: 550, p: 40, c: 60, f: 15 },
      { time: "01:00 PM", meal: "Lunch", items: "Chicken Breast, White Rice, Broccoli", cal: 750, p: 55, c: 80, f: 10 },
      { time: "04:00 PM", meal: "Pre-Workout", items: "Rice Cakes, Peanut Butter", cal: 350, p: 10, c: 45, f: 12 },
      { time: "08:00 PM", meal: "Dinner", items: "Salmon, Sweet Potato, Asparagus", cal: 800, p: 45, c: 65, f: 30 },
    ],
    tips: [
      { e: "💧", t: "Hydration Optimization", d: "Aim for 3-4 liters of water daily. With your high protein intake, proper hydration is crucial for kidney function and muscle recovery." },
      { e: "💤", t: "Sleep Protocol", d: "Your intense push/pull split demands deep REM sleep. Keep your room dark, 65°F, and avoid blue light 90 minutes before bed." },
      { e: "⏱️", t: "Rest Periods Matter", d: "Do not rush the 90s rest periods on compound lifts. Your CNS needs that time to regenerate ATP for maximum force output." },
      { e: "🧠", t: "Mind-Muscle Connection", d: "During isolation movements (like tricep pushdowns), focus on squeezing the muscle at peak contraction rather than just moving the weight." },
      { e: "🔋", t: "Pre-Workout Timing", d: "Consume your pre-workout meal exactly 60-90 minutes before lifting to ensure glycogen stores are optimal without GI distress." },
    ],
  },

  // ── FAT LOSS ──
  fat: {
    title: "Fat Loss Shred",
    goalLabel: "Goal: Fat Loss",
    calories: "2,100",
    macros: [
      { name: "Protein", value: 45, color: "#C8FF00" },
      { name: "Carbs", value: 25, color: "#38bdf8" },
      { name: "Fat", value: 30, color: "#fb923c" },
    ],
    progress: [
      { l: "Protein", c: "#C8FF00", v: 170, t: 200 },
      { l: "Carbs", c: "#38bdf8", v: 100, t: 130 },
      { l: "Fat", c: "#fb923c", v: 55, t: 70 },
    ],
    workoutDays: [
      { day: "Day 1", title: "Full Body HIIT Circuit", tags: ["HIIT", "FULL BODY"], rest: false, exercises: [
        { name: "Kettlebell Swings", s: 4, r: "20", rest: "30s", note: "Explosive hips" },
        { name: "Burpees", s: 4, r: "12", rest: "30s", note: "Full extension" },
        { name: "Box Jumps", s: 3, r: "15", rest: "30s", note: "Soft landing" },
        { name: "Battle Ropes", s: 3, r: "30s", rest: "30s", note: "Max effort" },
      ]},
      { day: "Day 2", title: "Upper Body Strength + Cardio", tags: ["UPPER", "CARDIO"], rest: false, exercises: [
        { name: "Dumbbell Press", s: 4, r: "12-15", rest: "45s", note: "Moderate weight" },
        { name: "Superset: Rows + Push-Ups", s: 3, r: "12 each", rest: "30s", note: "No rest between pair" },
        { name: "Lateral Raises", s: 3, r: "15", rest: "30s", note: "Light & controlled" },
        { name: "Treadmill Incline Walk", s: 1, r: "15 min", rest: "—", note: "12% incline, 3.5 mph" },
      ]},
      { day: "Day 3", title: "Active Recovery & Mobility", tags: [], rest: true, exercises: [] },
      { day: "Day 4", title: "Lower Body + Core Burn", tags: ["LEGS", "CORE"], rest: false, exercises: [
        { name: "Goblet Squats", s: 4, r: "15", rest: "45s", note: "Pause at bottom" },
        { name: "Walking Lunges", s: 3, r: "12/leg", rest: "45s", note: "Long stride" },
        { name: "Mountain Climbers", s: 4, r: "30s", rest: "20s", note: "Sprint pace" },
        { name: "Plank Hold", s: 3, r: "45s", rest: "30s", note: "Squeeze glutes" },
      ]},
    ],
    meals: [
      { time: "07:30 AM", meal: "Breakfast", items: "Egg Whites, Spinach, 1 Slice Ezekiel Bread", cal: 320, p: 35, c: 20, f: 8 },
      { time: "12:30 PM", meal: "Lunch", items: "Grilled Turkey, Mixed Greens, Avocado", cal: 520, p: 45, c: 15, f: 25 },
      { time: "03:30 PM", meal: "Snack", items: "Greek Yogurt, Almonds, Cinnamon", cal: 280, p: 25, c: 12, f: 14 },
      { time: "07:00 PM", meal: "Dinner", items: "Grilled Cod, Zucchini Noodles, Olive Oil", cal: 480, p: 40, c: 12, f: 22 },
    ],
    tips: [
      { e: "🔥", t: "Caloric Deficit is King", d: "Fat loss is driven by a sustained caloric deficit. Your plan puts you ~500 kcal below maintenance — enough to lose 1 lb/week while preserving muscle." },
      { e: "🏃", t: "NEAT Matters More Than Cardio", d: "Non-exercise activity thermogenesis (walking, fidgeting, stairs) burns more cumulative calories than gym cardio. Aim for 10,000+ steps daily." },
      { e: "🥩", t: "Protein Sparing Effect", d: "Your 45% protein ratio is intentionally high. It preserves lean mass during a deficit and keeps you satiated longer than carbs or fat." },
      { e: "⏰", t: "Intermittent Fasting Option", d: "Consider a 16:8 eating window. Skipping breakfast can simplify adherence — but only if it doesn't increase binging later." },
      { e: "💧", t: "Water Before Meals", d: "Drink 500 ml of water 30 minutes before each meal. Studies show this reduces caloric intake by ~13% per meal." },
    ],
  },

  // ── ENDURANCE ──
  endurance: {
    title: "Endurance Engine",
    goalLabel: "Goal: Endurance",
    calories: "2,800",
    macros: [
      { name: "Protein", value: 25, color: "#C8FF00" },
      { name: "Carbs", value: 55, color: "#38bdf8" },
      { name: "Fat", value: 20, color: "#fb923c" },
    ],
    progress: [
      { l: "Protein", c: "#C8FF00", v: 120, t: 150 },
      { l: "Carbs", c: "#38bdf8", v: 340, t: 400 },
      { l: "Fat", c: "#fb923c", v: 50, t: 65 },
    ],
    workoutDays: [
      { day: "Day 1", title: "Tempo Run + Core Stability", tags: ["CARDIO", "CORE"], rest: false, exercises: [
        { name: "Tempo Run (Moderate Pace)", s: 1, r: "35 min", rest: "—", note: "Zone 3 HR" },
        { name: "Dead Bug", s: 3, r: "12/side", rest: "30s", note: "Slow & controlled" },
        { name: "Pallof Press", s: 3, r: "12/side", rest: "30s", note: "Anti-rotation focus" },
        { name: "Plank to Push-Up", s: 3, r: "10", rest: "45s", note: "Keep hips level" },
      ]},
      { day: "Day 2", title: "Cycling / Cross-Training", tags: ["BIKE", "LOW IMPACT"], rest: false, exercises: [
        { name: "Steady-State Cycling", s: 1, r: "45 min", rest: "—", note: "Zone 2 HR, 80+ RPM" },
        { name: "Single-Leg Glute Bridge", s: 3, r: "15/leg", rest: "30s", note: "Hip stability" },
        { name: "Calf Raises (Slow Eccentric)", s: 3, r: "20", rest: "30s", note: "3s lowering" },
        { name: "Foam Rolling", s: 1, r: "10 min", rest: "—", note: "Quads, IT band, calves" },
      ]},
      { day: "Day 3", title: "Active Recovery & Stretching", tags: [], rest: true, exercises: [] },
      { day: "Day 4", title: "Interval Training + Plyometrics", tags: ["HIIT", "PLYO"], rest: false, exercises: [
        { name: "400m Repeats", s: 6, r: "1 rep", rest: "90s", note: "85-90% effort" },
        { name: "Box Jumps", s: 3, r: "10", rest: "60s", note: "Explosive, step down" },
        { name: "Bounding Drills", s: 3, r: "30m", rest: "60s", note: "Max stride length" },
        { name: "Cool-Down Jog", s: 1, r: "10 min", rest: "—", note: "Easy pace, shake out" },
      ]},
    ],
    meals: [
      { time: "07:00 AM", meal: "Breakfast", items: "Banana Pancakes, Maple Syrup, Orange Juice", cal: 620, p: 20, c: 100, f: 12 },
      { time: "12:00 PM", meal: "Lunch", items: "Whole-Wheat Pasta, Lean Beef Bolognese, Side Salad", cal: 780, p: 40, c: 95, f: 18 },
      { time: "03:30 PM", meal: "Pre-Run Fuel", items: "Energy Bar, Dates, Electrolyte Drink", cal: 350, p: 8, c: 70, f: 5 },
      { time: "07:30 PM", meal: "Dinner", items: "Grilled Chicken, Brown Rice, Roasted Veggies", cal: 700, p: 45, c: 80, f: 15 },
    ],
    tips: [
      { e: "⛽", t: "Carb-Loading Strategy", d: "Your 55% carb ratio fuels glycogen stores for sustained effort. On long-run days, increase carbs by 20% the night before." },
      { e: "❤️", t: "Heart Rate Zone Training", d: "Spend 80% of training time in Zone 2 (easy/conversational pace). The remaining 20% should be high-intensity intervals for VO2max gains." },
      { e: "🧂", t: "Electrolyte Balance", d: "Endurance athletes lose significant sodium through sweat. Add electrolytes to water during sessions longer than 60 minutes." },
      { e: "🦵", t: "Don't Skip Strength Work", d: "Muscular endurance in legs and core prevents injury and improves running economy. Include 2 strength sessions per week minimum." },
      { e: "😴", t: "Recovery Between Sessions", d: "Your training volume is high. Prioritize 8+ hours of sleep and consider compression garments post-workout to reduce DOMS." },
    ],
  },
};

export function Result({ goal = "muscle", onRegenerate }: { goal?: string; onRegenerate: () => void }) {
  const plan = planData[goal] || planData.muscle;
  const [loading, setLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [tab, setTab] = useState("workout");
  const [expandedDay, setExpandedDay] = useState<number | null>(0);

  const steps = [
    "Analyzing your stats...",
    "Designing workout split...",
    "Calculating macros...",
    "Adding AI insights...",
  ];

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setLoadingStep((s) => {
          if (s >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => setLoading(false), 800);
            return s;
          }
          return s + 1;
        });
      }, 800);
      return () => clearInterval(interval);
    }
  }, [loading]);

  if (loading) {
    return (
      <div className="flex w-full h-full min-h-[80vh]">
        <div className="w-[35%] border-r border-dark-300 p-8 hidden md:block opacity-30 pointer-events-none grayscale">
          <div className="h-8 bg-dark-300 w-3/4 mb-4 rounded-sm animate-pulse" />
          <div className="h-4 bg-dark-300 w-1/2 mb-12 rounded-sm animate-pulse" />
          <div className="aspect-square bg-dark-300 w-48 rounded-full mx-auto mb-12 animate-pulse" />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
          <div className="w-16 h-16 border-4 border-dark-300 border-t-brand rounded-full animate-spin mb-8" />
          <div className="h-8 overflow-hidden relative w-64 text-center">
            {steps.map((text, i) => (
              <div
                key={i}
                className={`absolute inset-0 font-mono text-lg text-brand uppercase tracking-widest transition-transform duration-500 ease-out ${
                  i === loadingStep ? "translate-y-0 opacity-100" : i < loadingStep ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
                }`}
              >
                {text}
              </div>
            ))}
          </div>
          <div className="w-64 h-1 bg-dark-300 mt-8 overflow-hidden">
            <div className="h-full bg-brand transition-all duration-[2400ms] ease-linear shadow-[0_0_10px_rgba(200,255,0,0.5)]" style={{ width: `${((loadingStep + 1) / steps.length) * 100}%` }} />
          </div>
          <div className="mt-16 flex items-center gap-2 font-mono text-xs text-gray-500 uppercase tracking-widest">
            <span>Powered by Gemini 2.0 Flash</span>
            <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full h-[calc(100vh-80px)] overflow-hidden bg-dark">
      {/* Left Panel */}
      <div className="w-[35%] shrink-0 border-r border-dark-300 flex flex-col h-full bg-dark-200">
        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
          <div className="mb-8">
            <h1 className="font-display font-bold text-3xl text-white uppercase tracking-tight mb-2">{plan.title}</h1>
            <div className="flex flex-wrap gap-2">
              <span className="bg-brand text-dark px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">{plan.goalLabel}</span>
              <span className="bg-dark-300 text-gray-300 border border-dark-300 px-2 py-1 font-mono text-[10px] uppercase tracking-wider">Level: Int</span>
              <span className="bg-dark-300 text-gray-300 border border-dark-300 px-2 py-1 font-mono text-[10px] uppercase tracking-wider">Oct 14, 2023</span>
              <span className="bg-[rgba(200,255,0,0.1)] text-brand border border-brand/20 px-2 py-1 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-brand" /> Gemini 2.0 Flash
              </span>
            </div>
          </div>

          <div className="mb-12 border-y border-dark-300 py-8">
            <div className="text-center mb-6">
              <div className="font-mono text-[64px] font-bold text-brand leading-none tracking-tighter shadow-brand">
                {plan.calories}
              </div>
              <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-2">Daily Calorie Target</div>
            </div>

            <div className="h-48 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={plan.macros}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {plan.macros.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-mono text-sm text-gray-400 uppercase tracking-widest">Split</span>
              </div>
            </div>
            
            <div className="flex justify-between mt-4">
              {plan.macros.map(m => (
                <div key={m.name} className="text-center">
                  <div className="flex items-center gap-1 justify-center mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                    <span className="font-mono text-xs text-gray-400 uppercase">{m.name}</span>
                  </div>
                  <div className="font-mono text-lg text-white">{m.value}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-8">
            <button className="flex flex-col items-center justify-center p-4 bg-dark border border-dark-300 hover:border-brand hover:text-brand transition-colors text-gray-400 group">
              <Download size={20} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-widest">PDF</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-dark border border-dark-300 hover:border-brand hover:text-brand transition-colors text-gray-400 group">
              <Copy size={20} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-widest">Copy</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-dark border border-dark-300 hover:border-brand hover:text-brand transition-colors text-gray-400 group">
              <Share2 size={20} className="mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-widest">Share</span>
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-dark-300 bg-dark-200">
          <button
            onClick={onRegenerate}
            className="w-full flex items-center justify-center gap-2 p-4 bg-dark border border-dark-300 text-white font-mono text-xs uppercase tracking-widest hover:bg-dark-300 transition-colors"
          >
            <RefreshCcw size={14} className="text-brand" />
            Regenerate Plan
          </button>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col h-full bg-dark relative">
        <div className="flex border-b border-dark-300 sticky top-0 bg-dark z-20 shrink-0 px-8 pt-8">
          {[
            { id: "workout", label: "Workout Plan" },
            { id: "nutrition", label: "Nutrition" },
            { id: "tips", label: "AI Tips" },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`pb-4 px-6 font-display font-bold text-lg uppercase tracking-wider relative transition-colors ${
                tab === t.id ? "text-brand" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t.label}
              {tab === t.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand shadow-[0_-5px_15px_rgba(200,255,0,0.3)]" />
              )}
            </button>
          ))}
        </div>

        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar relative">
          {tab === "workout" && (
            <div className="space-y-4">
              {plan.workoutDays.map((d, i) => (
                <div key={i} className={`border ${expandedDay === i ? "border-brand bg-dark-200" : "border-dark-300 bg-dark"}`}>
                  <button
                    onClick={() => setExpandedDay(expandedDay === i ? null : i)}
                    className="w-full p-6 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-6 text-left">
                      <div className={`font-mono font-bold text-xl ${expandedDay === i ? "text-brand" : "text-gray-500 group-hover:text-gray-300"}`}>
                        {d.day}
                      </div>
                      <div>
                        <div className="font-display font-bold text-lg text-white uppercase">{d.title}</div>
                        {!d.rest && (
                          <div className="flex gap-2 mt-2">
                            {d.tags.map(tag => (
                              <span key={tag} className="bg-brand/10 text-brand border border-brand/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <ChevronDown size={24} className={`text-gray-500 transition-transform ${expandedDay === i ? "rotate-180 text-brand" : ""}`} />
                  </button>
                  
                  {expandedDay === i && !d.rest && (
                    <div className="p-6 pt-0 border-t border-dark-300/50 mt-4 bg-dark-200">
                      <table className="w-full text-left font-mono text-sm">
                        <thead>
                          <tr className="text-gray-500 text-xs uppercase tracking-widest border-b border-dark-300">
                            <th className="py-4 font-normal">Exercise</th>
                            <th className="py-4 font-normal text-center">Sets</th>
                            <th className="py-4 font-normal text-center">Reps</th>
                            <th className="py-4 font-normal text-center">Rest</th>
                            <th className="py-4 font-normal text-right">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="text-gray-300 divide-y divide-dark-300">
                          {d.exercises.map((ex, j) => (
                            <tr key={j} className="hover:bg-dark-300/30 transition-colors">
                              <td className="py-4 text-white font-medium">{ex.name}</td>
                              <td className="py-4 text-center">{ex.s}</td>
                              <td className="py-4 text-center">{ex.r}</td>
                              <td className="py-4 text-center text-brand">{ex.rest}</td>
                              <td className="py-4 text-right text-xs text-gray-500">{ex.note}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {expandedDay === i && d.rest && (
                    <div className="p-12 border-t border-dark-300/50 text-center bg-dark-200 flex flex-col items-center justify-center gap-4">
                      <span className="text-5xl grayscale opacity-50">🧘</span>
                      <p className="font-mono text-gray-400 text-sm max-w-sm">
                        Central nervous system recovery. Keep movement light. Go for a walk or do 15 minutes of dynamic stretching.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "nutrition" && (
            <div className="flex gap-12 max-w-4xl mx-auto py-8">
              {/* Timeline */}
              <div className="w-[60%] relative pl-8 border-l-2 border-dark-300 space-y-12">
                {plan.meals.map((m, i) => (
                  <div key={i} className="relative bg-dark-200 border border-dark-300 p-6 shadow-xl before:absolute before:w-4 before:h-4 before:rounded-full before:bg-brand before:-left-[43px] before:top-8 before:border-4 before:border-dark">
                    <div className="font-mono text-xs text-brand uppercase tracking-widest mb-1">{m.time}</div>
                    <h3 className="font-display font-bold text-xl text-white uppercase mb-2">{m.meal}</h3>
                    <p className="font-body text-sm text-gray-400 mb-6">{m.items}</p>
                    
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-dark-300">
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-lg text-white">{m.cal}</span>
                        <span className="font-mono text-[10px] text-gray-500 uppercase">kcal</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-lg text-brand">{m.p}g</span>
                        <span className="font-mono text-[10px] text-gray-500 uppercase">Pro</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-lg text-[#38bdf8]">{m.c}g</span>
                        <span className="font-mono text-[10px] text-gray-500 uppercase">Carb</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-lg text-[#fb923c]">{m.f}g</span>
                        <span className="font-mono text-[10px] text-gray-500 uppercase">Fat</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress Summary */}
              <div className="flex-1 space-y-8 sticky top-8 self-start">
                <div className="bg-dark-200 border border-dark-300 p-6">
                  <h4 className="font-display font-bold text-white uppercase mb-6 border-b border-dark-300 pb-2">Daily Progress</h4>
                  <div className="space-y-6">
                    {plan.progress.map((p) => (
                      <div key={p.l}>
                        <div className="flex justify-between mb-2">
                          <span className="font-mono text-xs uppercase tracking-widest text-gray-400">{p.l}</span>
                          <span className="font-mono text-xs text-white">{p.v} / {p.t}g</span>
                        </div>
                        <div className="h-2 w-full bg-dark-300 overflow-hidden">
                          <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${(p.v/p.t)*100}%`, backgroundColor: p.c }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "tips" && (
            <div className="max-w-3xl mx-auto space-y-4 py-8">
              {plan.tips.map((tip, i) => (
                <div key={i} className="bg-dark-200 border-l-[3px] border-dark-300 hover:border-brand p-6 flex gap-6 transition-colors group">
                  <div className="text-3xl shrink-0 grayscale group-hover:grayscale-0 transition-all">{tip.e}</div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-white uppercase mb-2">{tip.t}</h4>
                    <p className="font-body text-gray-400 leading-relaxed">{tip.d}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
