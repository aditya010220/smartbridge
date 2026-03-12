import { useState, useMemo } from "react";
import { Dumbbell, Utensils, ArrowRight, ArrowLeft, Clock, Flame, TrendingUp, CheckCircle2, ChevronDown } from "lucide-react";

const FILTERS = ["All", "Workouts", "Nutrition", "Last 7 Days", "Last 30 Days"] as const;
type Filter = (typeof FILTERS)[number];
type Sort = "newest" | "oldest" | "score";

function parseDate(d: string) {
  return new Date(d.replace(",", ""));
}

interface PlanDetail {
  id: number;
  type: string;
  name: string;
  date: string;
  tags: string[];
  score: number;
  summary: string;
  totalHours: number;
  totalSessions: number;
  caloriesBurned: number;
  avgSessionMin: number;
  progress: { week: string; completion: number }[];
  weeklyDays: { day: string; status: "done" | "rest" | "missed" }[];
  workouts: { day: string; title: string; exercises: { name: string; sets: number; reps: string; weight: string }[] }[];
  diet: { meal: string; time: string; items: string; cal: number; protein: number; carbs: number; fat: number }[];
}

const planDetails: PlanDetail[] = [
  {
    id: 1, type: "workout", name: "Hypertrophy V2", date: "OCT 14, 2023",
    tags: ["MUSCLE", "INT", "4W"], score: 94,
    summary: "4-week hypertrophy program focused on progressive overload with a Push/Pull/Legs split. Achieved 94% compliance with consistent strength gains across all compound lifts.",
    totalHours: 32, totalSessions: 16, caloriesBurned: 9600, avgSessionMin: 72,
    progress: [
      { week: "Week 1", completion: 100 },
      { week: "Week 2", completion: 92 },
      { week: "Week 3", completion: 88 },
      { week: "Week 4", completion: 96 },
    ],
    weeklyDays: [
      { day: "Mon", status: "done" }, { day: "Tue", status: "done" }, { day: "Wed", status: "rest" },
      { day: "Thu", status: "done" }, { day: "Fri", status: "done" }, { day: "Sat", status: "rest" }, { day: "Sun", status: "missed" },
    ],
    workouts: [
      { day: "Day 1 — Push", title: "Chest, Shoulders, Triceps", exercises: [
        { name: "Barbell Bench Press", sets: 4, reps: "8-10", weight: "85 kg" },
        { name: "Overhead Press", sets: 3, reps: "10-12", weight: "50 kg" },
        { name: "Incline DB Press", sets: 3, reps: "10-12", weight: "30 kg" },
        { name: "Tricep Pushdowns", sets: 3, reps: "15", weight: "25 kg" },
      ]},
      { day: "Day 2 — Pull", title: "Back, Biceps, Rear Delts", exercises: [
        { name: "Barbell Rows", sets: 4, reps: "8-10", weight: "80 kg" },
        { name: "Weighted Pull-Ups", sets: 3, reps: "6-8", weight: "+15 kg" },
        { name: "Cable Face Pulls", sets: 3, reps: "15", weight: "20 kg" },
        { name: "Barbell Curls", sets: 3, reps: "10-12", weight: "30 kg" },
      ]},
      { day: "Day 3 — Legs", title: "Quads, Hams, Calves", exercises: [
        { name: "Barbell Squat", sets: 4, reps: "6-8", weight: "100 kg" },
        { name: "Romanian Deadlift", sets: 3, reps: "10-12", weight: "80 kg" },
        { name: "Leg Press", sets: 3, reps: "12-15", weight: "180 kg" },
        { name: "Standing Calf Raises", sets: 4, reps: "15", weight: "60 kg" },
      ]},
    ],
    diet: [
      { meal: "Breakfast", time: "08:00 AM", items: "Oats, Whey Protein, Blueberries", cal: 550, protein: 40, carbs: 60, fat: 15 },
      { meal: "Lunch", time: "01:00 PM", items: "Chicken Breast, White Rice, Broccoli", cal: 750, protein: 55, carbs: 80, fat: 10 },
      { meal: "Pre-Workout", time: "04:00 PM", items: "Rice Cakes, Peanut Butter", cal: 350, protein: 10, carbs: 45, fat: 12 },
      { meal: "Dinner", time: "08:00 PM", items: "Salmon, Sweet Potato, Asparagus", cal: 800, protein: 45, carbs: 65, fat: 30 },
    ],
  },
  {
    id: 2, type: "nutrition", name: "Shred Prep Macros", date: "SEP 28, 2023",
    tags: ["FAT LOSS", "ADV", "8W"], score: 88,
    summary: "8-week aggressive fat loss phase with HIIT circuits and a caloric deficit of ~500 kcal. Lost 4.2 kg while preserving lean mass. Protein kept high at 45% of total intake.",
    totalHours: 28, totalSessions: 24, caloriesBurned: 14400, avgSessionMin: 55,
    progress: [
      { week: "Week 1-2", completion: 95 },
      { week: "Week 3-4", completion: 90 },
      { week: "Week 5-6", completion: 82 },
      { week: "Week 7-8", completion: 85 },
    ],
    weeklyDays: [
      { day: "Mon", status: "done" }, { day: "Tue", status: "rest" }, { day: "Wed", status: "done" },
      { day: "Thu", status: "done" }, { day: "Fri", status: "rest" }, { day: "Sat", status: "done" }, { day: "Sun", status: "missed" },
    ],
    workouts: [
      { day: "Day 1 — HIIT Circuit", title: "Full Body Burn", exercises: [
        { name: "Kettlebell Swings", sets: 4, reps: "20", weight: "16 kg" },
        { name: "Burpees", sets: 4, reps: "12", weight: "BW" },
        { name: "Box Jumps", sets: 3, reps: "15", weight: "BW" },
        { name: "Battle Ropes", sets: 3, reps: "30s", weight: "—" },
      ]},
      { day: "Day 2 — Upper + Cardio", title: "Strength & Conditioning", exercises: [
        { name: "Dumbbell Press", sets: 4, reps: "12-15", weight: "22 kg" },
        { name: "Superset: Rows + Push-Ups", sets: 3, reps: "12 each", weight: "20 kg / BW" },
        { name: "Lateral Raises", sets: 3, reps: "15", weight: "8 kg" },
        { name: "Treadmill Incline Walk", sets: 1, reps: "15 min", weight: "12% incline" },
      ]},
      { day: "Day 3 — Lower + Core", title: "Legs & Abs Burn", exercises: [
        { name: "Goblet Squats", sets: 4, reps: "15", weight: "24 kg" },
        { name: "Walking Lunges", sets: 3, reps: "12/leg", weight: "14 kg" },
        { name: "Mountain Climbers", sets: 4, reps: "30s", weight: "BW" },
        { name: "Plank Hold", sets: 3, reps: "45s", weight: "BW" },
      ]},
    ],
    diet: [
      { meal: "Breakfast", time: "07:30 AM", items: "Egg Whites, Spinach, 1 Slice Ezekiel Bread", cal: 320, protein: 35, carbs: 20, fat: 8 },
      { meal: "Lunch", time: "12:30 PM", items: "Grilled Turkey, Mixed Greens, Avocado", cal: 520, protein: 45, carbs: 15, fat: 25 },
      { meal: "Snack", time: "03:30 PM", items: "Greek Yogurt, Almonds, Cinnamon", cal: 280, protein: 25, carbs: 12, fat: 14 },
      { meal: "Dinner", time: "07:00 PM", items: "Grilled Cod, Zucchini Noodles, Olive Oil", cal: 480, protein: 40, carbs: 12, fat: 22 },
    ],
  },
  {
    id: 3, type: "workout", name: "Strength Base", date: "SEP 01, 2023",
    tags: ["STRENGTH", "BEG", "12W"], score: 91,
    summary: "12-week foundational strength program built around the big 3 (squat, bench, deadlift). Increased 1RM across all lifts by an average of 15%. Perfect for building a strength base.",
    totalHours: 48, totalSessions: 36, caloriesBurned: 18000, avgSessionMin: 80,
    progress: [
      { week: "Week 1-3", completion: 100 },
      { week: "Week 4-6", completion: 95 },
      { week: "Week 7-9", completion: 88 },
      { week: "Week 10-12", completion: 92 },
    ],
    weeklyDays: [
      { day: "Mon", status: "done" }, { day: "Tue", status: "rest" }, { day: "Wed", status: "done" },
      { day: "Thu", status: "rest" }, { day: "Fri", status: "done" }, { day: "Sat", status: "rest" }, { day: "Sun", status: "rest" },
    ],
    workouts: [
      { day: "Day 1 — Squat Focus", title: "Lower Body Strength", exercises: [
        { name: "Back Squat", sets: 5, reps: "5", weight: "110 kg" },
        { name: "Front Squat", sets: 3, reps: "6", weight: "80 kg" },
        { name: "Leg Curl", sets: 3, reps: "10", weight: "45 kg" },
        { name: "Ab Wheel Rollout", sets: 3, reps: "12", weight: "BW" },
      ]},
      { day: "Day 2 — Bench Focus", title: "Upper Body Strength", exercises: [
        { name: "Barbell Bench Press", sets: 5, reps: "5", weight: "90 kg" },
        { name: "Close-Grip Bench", sets: 3, reps: "8", weight: "70 kg" },
        { name: "Barbell Rows", sets: 4, reps: "6", weight: "85 kg" },
        { name: "Dumbbell Shoulder Press", sets: 3, reps: "8", weight: "28 kg" },
      ]},
      { day: "Day 3 — Deadlift Focus", title: "Posterior Chain", exercises: [
        { name: "Conventional Deadlift", sets: 5, reps: "3", weight: "140 kg" },
        { name: "Deficit Deadlift", sets: 3, reps: "5", weight: "110 kg" },
        { name: "Weighted Pull-Ups", sets: 4, reps: "6", weight: "+20 kg" },
        { name: "Farmer's Walk", sets: 3, reps: "40m", weight: "50 kg/hand" },
      ]},
    ],
    diet: [
      { meal: "Breakfast", time: "07:00 AM", items: "Whole Eggs, Toast, Avocado, Orange Juice", cal: 650, protein: 35, carbs: 55, fat: 30 },
      { meal: "Lunch", time: "12:00 PM", items: "Beef Steak, Mashed Potatoes, Green Beans", cal: 850, protein: 60, carbs: 70, fat: 28 },
      { meal: "Pre-Workout", time: "03:30 PM", items: "Banana, Whey Shake, Honey", cal: 400, protein: 30, carbs: 60, fat: 5 },
      { meal: "Dinner", time: "07:30 PM", items: "Grilled Chicken, Brown Rice, Mixed Veggies", cal: 700, protein: 50, carbs: 75, fat: 15 },
    ],
  },
  {
    id: 4, type: "workout", name: "Deload Week", date: "AUG 24, 2023",
    tags: ["RECOVERY", "INT", "1W"], score: 85,
    summary: "1-week active recovery / deload protocol. Reduced training volume by 50% and intensity by 30% to allow CNS and joint recovery after a hard 12-week strength block.",
    totalHours: 6, totalSessions: 4, caloriesBurned: 1800, avgSessionMin: 45,
    progress: [
      { week: "Day 1", completion: 100 },
      { week: "Day 2", completion: 100 },
      { week: "Day 3", completion: 90 },
      { week: "Day 4", completion: 80 },
    ],
    weeklyDays: [
      { day: "Mon", status: "done" }, { day: "Tue", status: "rest" }, { day: "Wed", status: "done" },
      { day: "Thu", status: "rest" }, { day: "Fri", status: "done" }, { day: "Sat", status: "done" }, { day: "Sun", status: "rest" },
    ],
    workouts: [
      { day: "Day 1 — Light Upper", title: "Recovery Upper Body", exercises: [
        { name: "DB Bench Press (Light)", sets: 2, reps: "12", weight: "18 kg" },
        { name: "Cable Rows", sets: 2, reps: "15", weight: "30 kg" },
        { name: "Band Pull-Aparts", sets: 3, reps: "20", weight: "Light band" },
        { name: "Face Pulls", sets: 2, reps: "15", weight: "15 kg" },
      ]},
      { day: "Day 2 — Light Lower", title: "Recovery Lower Body", exercises: [
        { name: "Goblet Squat (Light)", sets: 2, reps: "12", weight: "16 kg" },
        { name: "Leg Press (Light)", sets: 2, reps: "15", weight: "90 kg" },
        { name: "Glute Bridge", sets: 3, reps: "15", weight: "BW" },
        { name: "Calf Raises", sets: 2, reps: "20", weight: "BW" },
      ]},
      { day: "Day 3 — Mobility", title: "Stretching & Foam Rolling", exercises: [
        { name: "Foam Roll Full Body", sets: 1, reps: "15 min", weight: "—" },
        { name: "Hip 90/90 Stretch", sets: 2, reps: "60s/side", weight: "—" },
        { name: "Thoracic Spine Ext.", sets: 2, reps: "10", weight: "—" },
        { name: "Yoga Flow", sets: 1, reps: "20 min", weight: "—" },
      ]},
    ],
    diet: [
      { meal: "Breakfast", time: "08:30 AM", items: "Greek Yogurt, Granola, Mixed Berries", cal: 450, protein: 30, carbs: 50, fat: 12 },
      { meal: "Lunch", time: "01:00 PM", items: "Turkey Wrap, Hummus, Veggies", cal: 550, protein: 35, carbs: 45, fat: 18 },
      { meal: "Snack", time: "04:00 PM", items: "Apple, Almond Butter", cal: 250, protein: 6, carbs: 30, fat: 14 },
      { meal: "Dinner", time: "07:00 PM", items: "Baked Chicken, Quinoa, Roasted Veggies", cal: 600, protein: 45, carbs: 55, fat: 14 },
    ],
  },
];

export function History({ onGenerateClick }: { onGenerateClick: () => void }) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("newest");
  const [selectedPlan, setSelectedPlan] = useState<PlanDetail | null>(null);
  const [detailTab, setDetailTab] = useState<"workout" | "diet" | "progress">("workout");
  const [expandedWorkout, setExpandedWorkout] = useState<number | null>(0);

  const plans = planDetails;

  const filtered = useMemo(() => {
    const now = new Date();
    let result = plans.filter((p) => {
      if (activeFilter === "Workouts") return p.type === "workout";
      if (activeFilter === "Nutrition") return p.type === "nutrition";
      if (activeFilter === "Last 7 Days") {
        const diff = (now.getTime() - parseDate(p.date).getTime()) / 86400000;
        return diff <= 7;
      }
      if (activeFilter === "Last 30 Days") {
        const diff = (now.getTime() - parseDate(p.date).getTime()) / 86400000;
        return diff <= 30;
      }
      return true;
    });

    result.sort((a, b) => {
      if (sort === "newest") return parseDate(b.date).getTime() - parseDate(a.date).getTime();
      if (sort === "oldest") return parseDate(a.date).getTime() - parseDate(b.date).getTime();
      return b.score - a.score;
    });

    return result;
  }, [activeFilter, sort]);

  if (plans.length === 0) {
    return (
      <div className="w-full h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="font-display font-black text-[40vw] text-white/[0.02] leading-none tracking-tighter">0</span>
        </div>
        <div className="relative z-10 text-center">
          <p className="font-mono text-gray-500 uppercase tracking-widest mb-8">No plans yet. Time to get to work.</p>
          <button onClick={onGenerateClick} className="bg-brand text-dark font-display font-bold text-xl px-12 py-5 uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-4 group">
            Generate First Plan <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  // ── DETAIL VIEW ──
  if (selectedPlan) {
    const p = selectedPlan;
    const totalDietCal = p.diet.reduce((s, m) => s + m.cal, 0);

    return (
      <div className="w-full max-w-6xl mx-auto pb-24">
        {/* Back Button */}
        <button
          onClick={() => setSelectedPlan(null)}
          className="flex items-center gap-2 text-gray-400 hover:text-brand font-mono text-xs uppercase tracking-widest mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to History
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-black text-5xl text-white uppercase tracking-tighter mb-3">{p.name}</h1>
          <div className="flex flex-wrap gap-2 mb-4">
            {p.tags.map((t) => (
              <span key={t} className="bg-dark-300 border border-dark-300 px-2 py-1 font-mono text-[10px] text-gray-300 uppercase tracking-widest">{t}</span>
            ))}
            <span className="bg-brand/10 text-brand border border-brand/20 px-2 py-1 font-mono text-[10px] uppercase tracking-widest">{p.date}</span>
          </div>
          <p className="font-body text-gray-400 leading-relaxed max-w-3xl">{p.summary}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Clock, label: "Total Hours", value: `${p.totalHours}h`, color: "border-brand" },
            { icon: CheckCircle2, label: "Sessions Done", value: p.totalSessions.toString(), color: "border-cyan-500" },
            { icon: Flame, label: "Calories Burned", value: p.caloriesBurned.toLocaleString(), color: "border-orange-500" },
            { icon: TrendingUp, label: "Avg Session", value: `${p.avgSessionMin} min`, color: "border-pink-500" },
          ].map((s, i) => (
            <div key={i} className={`bg-dark-200 p-5 border-l-[3px] ${s.color}`}>
              <s.icon size={20} className="text-gray-500 mb-3" />
              <div className="font-mono text-3xl font-bold text-brand leading-none mb-1">{s.value}</div>
              <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Weekly Adherence */}
        <div className="bg-dark-200 border border-dark-300 p-6 mb-10">
          <h3 className="font-display font-bold text-lg text-white uppercase mb-4">Weekly Adherence</h3>
          <div className="flex gap-3">
            {p.weeklyDays.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="font-mono text-xs text-gray-500">{d.day}</div>
                <div className={`w-full aspect-square border flex items-center justify-center ${
                  d.status === "done" ? "bg-brand border-brand shadow-[0_0_10px_rgba(200,255,0,0.2)]" :
                  d.status === "rest" ? "bg-dark border-dark-300" :
                  "bg-red-500/20 border-red-500/50"
                }`}>
                  {d.status === "done" && <CheckCircle2 size={16} className="text-dark" />}
                  {d.status === "missed" && <span className="text-red-400 font-mono text-xs">✗</span>}
                </div>
                <div className="font-mono text-[10px] text-gray-600 uppercase">
                  {d.status === "done" ? "Done" : d.status === "rest" ? "Rest" : "Missed"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-dark-300 mb-8">
          {([
            { id: "workout" as const, label: "Workouts" },
            { id: "diet" as const, label: "Diet Plan" },
            { id: "progress" as const, label: "Progress" },
          ]).map((t) => (
            <button
              key={t.id}
              onClick={() => setDetailTab(t.id)}
              className={`pb-4 px-6 font-display font-bold text-lg uppercase tracking-wider relative transition-colors ${
                detailTab === t.id ? "text-brand" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t.label}
              {detailTab === t.id && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-brand shadow-[0_-5px_15px_rgba(200,255,0,0.3)]" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {detailTab === "workout" && (
          <div className="space-y-4">
            {p.workouts.map((w, i) => (
              <div key={i} className={`border ${expandedWorkout === i ? "border-brand bg-dark-200" : "border-dark-300 bg-dark"}`}>
                <button
                  onClick={() => setExpandedWorkout(expandedWorkout === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between group"
                >
                  <div className="text-left">
                    <div className="font-display font-bold text-lg text-white uppercase">{w.day}</div>
                    <div className="font-mono text-xs text-gray-500 mt-1">{w.title}</div>
                  </div>
                  <ChevronDown size={24} className={`text-gray-500 transition-transform ${expandedWorkout === i ? "rotate-180 text-brand" : ""}`} />
                </button>
                {expandedWorkout === i && (
                  <div className="p-6 pt-0 border-t border-dark-300/50 bg-dark-200">
                    <table className="w-full text-left font-mono text-sm">
                      <thead>
                        <tr className="text-gray-500 text-xs uppercase tracking-widest border-b border-dark-300">
                          <th className="py-4 font-normal">Exercise</th>
                          <th className="py-4 font-normal text-center">Sets</th>
                          <th className="py-4 font-normal text-center">Reps</th>
                          <th className="py-4 font-normal text-right">Weight</th>
                        </tr>
                      </thead>
                      <tbody className="text-gray-300 divide-y divide-dark-300">
                        {w.exercises.map((ex, j) => (
                          <tr key={j} className="hover:bg-dark-300/30 transition-colors">
                            <td className="py-4 text-white font-medium">{ex.name}</td>
                            <td className="py-4 text-center">{ex.sets}</td>
                            <td className="py-4 text-center">{ex.reps}</td>
                            <td className="py-4 text-right text-brand">{ex.weight}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {detailTab === "diet" && (
          <div className="space-y-6">
            <div className="bg-dark-200 border border-dark-300 p-6 flex items-center gap-8 mb-2">
              <div>
                <div className="font-mono text-4xl font-bold text-brand leading-none">{totalDietCal.toLocaleString()}</div>
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">Total Daily Calories</div>
              </div>
              <div className="flex gap-6 ml-auto">
                <div className="text-center">
                  <div className="font-mono text-lg text-[#C8FF00]">{p.diet.reduce((s, m) => s + m.protein, 0)}g</div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase">Protein</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-lg text-[#38bdf8]">{p.diet.reduce((s, m) => s + m.carbs, 0)}g</div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase">Carbs</div>
                </div>
                <div className="text-center">
                  <div className="font-mono text-lg text-[#fb923c]">{p.diet.reduce((s, m) => s + m.fat, 0)}g</div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase">Fat</div>
                </div>
              </div>
            </div>

            <div className="relative pl-8 border-l-2 border-dark-300 space-y-8">
              {p.diet.map((m, i) => (
                <div key={i} className="relative bg-dark-200 border border-dark-300 p-6 before:absolute before:w-4 before:h-4 before:rounded-full before:bg-brand before:-left-[43px] before:top-8 before:border-4 before:border-dark">
                  <div className="font-mono text-xs text-brand uppercase tracking-widest mb-1">{m.time}</div>
                  <h4 className="font-display font-bold text-xl text-white uppercase mb-2">{m.meal}</h4>
                  <p className="font-body text-sm text-gray-400 mb-4">{m.items}</p>
                  <div className="flex gap-4 pt-3 border-t border-dark-300">
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-lg text-white">{m.cal}</span>
                      <span className="font-mono text-[10px] text-gray-500 uppercase">kcal</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-lg text-[#C8FF00]">{m.protein}g</span>
                      <span className="font-mono text-[10px] text-gray-500 uppercase">Pro</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-lg text-[#38bdf8]">{m.carbs}g</span>
                      <span className="font-mono text-[10px] text-gray-500 uppercase">Carb</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-lg text-[#fb923c]">{m.fat}g</span>
                      <span className="font-mono text-[10px] text-gray-500 uppercase">Fat</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {detailTab === "progress" && (
          <div className="space-y-6">
            <div className="bg-dark-200 border border-dark-300 p-6">
              <h3 className="font-display font-bold text-lg text-white uppercase mb-6">Completion by Phase</h3>
              <div className="space-y-5">
                {p.progress.map((pr, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="font-mono text-xs text-gray-400 uppercase tracking-widest">{pr.week}</span>
                      <span className="font-mono text-xs text-brand">{pr.completion}%</span>
                    </div>
                    <div className="h-3 w-full bg-dark-300 overflow-hidden">
                      <div
                        className="h-full bg-brand transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(200,255,0,0.3)]"
                        style={{ width: `${pr.completion}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-200 border border-dark-300 p-6">
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-2">AI Score</div>
                <div className="font-mono text-6xl font-bold text-brand leading-none mb-2">{p.score}</div>
                <div className="font-mono text-xs text-gray-500">out of 100</div>
                <div className="mt-4 h-2 bg-dark-300 overflow-hidden">
                  <div className="h-full bg-brand" style={{ width: `${p.score}%` }} />
                </div>
              </div>
              <div className="bg-dark-200 border border-dark-300 p-6">
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-2">Time Invested</div>
                <div className="font-mono text-6xl font-bold text-white leading-none mb-2">{p.totalHours}<span className="text-2xl text-gray-500">h</span></div>
                <div className="font-mono text-xs text-gray-500">across {p.totalSessions} sessions</div>
                <div className="mt-4 font-mono text-sm text-gray-400">
                  Avg: <span className="text-brand">{p.avgSessionMin} min</span> per session
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      {/* Header */}
      <div className="mb-12 flex items-baseline gap-6">
        <h1 className="font-display font-black text-6xl text-white uppercase tracking-tighter -ml-1">Your History</h1>
        <div className="bg-brand text-dark px-3 py-1 rounded-full font-mono text-xs font-bold uppercase tracking-wider">
          {plans.length} Plans Generated
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex justify-between items-center mb-8 border-b border-dark-300 pb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-widest border transition-colors whitespace-nowrap ${
                activeFilter === f ? "border-brand bg-brand/10 text-brand" : "border-dark-300 bg-dark text-gray-500 hover:text-white hover:border-gray-500"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="bg-dark-200 border border-dark-300 text-white font-mono text-xs uppercase tracking-widest px-4 py-2 focus:outline-none focus:border-brand shrink-0"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="score">Highest Rated</option>
        </select>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-mono text-gray-500 uppercase tracking-widest">No plans match this filter.</p>
          </div>
        )}
        {filtered.map((p) => (
          <div key={p.id} onClick={() => { setSelectedPlan(p); setDetailTab("workout"); setExpandedWorkout(0); }} className="group relative bg-dark-200 border border-dark-300 p-6 flex items-center justify-between cursor-pointer overflow-hidden transition-colors hover:border-dark-300/80 hover:bg-dark-300/20">
            {/* Hover Flash Border */}
            <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-brand scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-300 ease-out" />
            
            <div className="flex items-center gap-8">
              <div className={`w-14 h-14 flex items-center justify-center border shrink-0 ${
                p.type === "workout" ? "border-orange-500/30 text-orange-500 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.1)]" : "border-green-500/30 text-green-500 bg-green-500/10 shadow-[0_0_15px_rgba(34,197,94,0.1)]"
              }`}>
                {p.type === "workout" ? <Dumbbell size={24} /> : <Utensils size={24} />}
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl text-white uppercase tracking-tight mb-2 group-hover:text-brand transition-colors">{p.name}</h3>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-gray-500">{p.date}</span>
                  <div className="flex gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="bg-dark border border-dark-300 px-2 py-0.5 font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-12">
              <div className="text-right">
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">AI Score</div>
                <div className="font-mono text-4xl font-bold text-brand leading-none">{p.score}</div>
              </div>
              <ArrowRight size={24} className="text-gray-600 group-hover:text-brand group-hover:translate-x-2 transition-all duration-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
