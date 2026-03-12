import { useState, useEffect } from "react";

const STORAGE_KEY = "fitbuddy_profile";

interface ProfileData {
  fullName: string;
  age: string;
  gender: string;
  weight: string;
  height: string;
  goal: string;
  activity: string;
  diet: string;
  injuries: string;
  equipment: string[];
}

const defaults: ProfileData = {
  fullName: "Athreya Maurya",
  age: "28",
  gender: "Male",
  weight: "82",
  height: "185",
  goal: "Hypertrophy (Muscle Gain)",
  activity: "Moderate",
  diet: "Standard",
  injuries: "",
  equipment: ["barbell", "dumbbells", "kettlebell"],
};

function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return defaults;
}

export function Profile() {
  const [profile, setProfile] = useState<ProfileData>(loadProfile);
  const [power, setPower] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPower(85), 300);
    return () => clearTimeout(timer);
  }, []);

  const update = <K extends keyof ProfileData>(key: K, value: ProfileData[K]) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const toggleEq = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      equipment: prev.equipment.includes(id)
        ? prev.equipment.filter((x) => x !== id)
        : [...prev.equipment, id],
    }));
    setSaved(false);
  };

  const saveProfile = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const equipmentList = [
    { id: "barbell", icon: "🏋️", label: "Barbell" },
    { id: "dumbbells", icon: "💪", label: "Dumbbells" },
    { id: "cables", icon: "🔗", label: "Cables" },
    { id: "mat", icon: "🧘", label: "Yoga Mat" },
    { id: "kettlebell", icon: "💣", label: "Kettlebell" },
    { id: "pullup", icon: "🧗", label: "Pull-up" },
    { id: "bands", icon: "🪢", label: "Bands" },
    { id: "machine", icon: "⚙️", label: "Machines" },
  ];

  const initials = profile.fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "AT";

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="bg-dark-200 border-l-[4px] border-brand p-8 mb-8 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-6 z-10">
          <div className="w-20 h-20 rounded-full border-[3px] border-brand bg-dark flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(200,255,0,0.2)]">
            <span className="text-2xl font-display font-bold text-white">{initials}</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl tracking-tight text-white mb-1">{profile.fullName.split(" ")[0] || "Athlete"}</h1>
            <div className="flex items-center gap-3 text-sm">
              <span className="bg-brand text-dark px-2 py-0.5 font-bold uppercase tracking-wider text-xs">
                Intermediate Athlete
              </span>
              <span className="text-gray-500 font-mono text-xs">Joined 2026</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 z-10">
          {[
            { label: "AGE", val: profile.age },
            { label: "WGT", val: `${profile.weight}kg` },
            { label: "HGT", val: `${profile.height}cm` },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark p-3 border border-dark-300 min-w-[80px] text-center">
              <div className="text-gray-500 font-mono text-[10px] tracking-widest uppercase mb-1">{stat.label}</div>
              <div className="text-brand font-mono font-bold text-lg">{stat.val}</div>
            </div>
          ))}
        </div>

        {/* Diagonal slashing background */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[linear-gradient(-45deg,transparent_25%,rgba(255,255,255,0.02)_25%,rgba(255,255,255,0.02)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.02)_75%,rgba(255,255,255,0.02)_100%)] bg-[length:20px_20px] opacity-50" />
      </div>

      {/* Power Bar */}
      <div className="mb-10">
        <div className="flex justify-between items-end mb-2">
          <span className="font-display font-bold text-sm tracking-wider uppercase text-white">Profile Power</span>
          <span className="font-mono text-brand text-sm">{power}%</span>
        </div>
        <div className="h-2 w-full bg-dark-200 overflow-hidden">
          <div
            className="h-full bg-brand transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(200,255,0,0.5)]"
            style={{ width: `${power}%` }}
          />
        </div>
      </div>

      {/* Two Column Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Left Column */}
        <div className="space-y-6">
          <h2 className="font-display font-bold text-xl text-white uppercase border-b border-dark-300 pb-2">
            Personal Intel
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Full Name</label>
              <input type="text" value={profile.fullName} onChange={(e) => update("fullName", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300" />
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Age</label>
              <input type="number" value={profile.age} onChange={(e) => update("age", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300" />
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Gender</label>
              <select value={profile.gender} onChange={(e) => update("gender", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300 appearance-none">
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Weight (kg)</label>
              <input type="number" value={profile.weight} onChange={(e) => update("weight", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300" />
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Height (cm)</label>
              <input type="number" value={profile.height} onChange={(e) => update("height", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300" />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <h2 className="font-display font-bold text-xl text-white uppercase border-b border-dark-300 pb-2">
            Combat Specs
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Primary Goal</label>
              <select value={profile.goal} onChange={(e) => update("goal", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300 appearance-none">
                <option>Hypertrophy (Muscle Gain)</option>
                <option>Strength</option>
                <option>Fat Loss</option>
                <option>Endurance</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Activity Level</label>
                <select value={profile.activity} onChange={(e) => update("activity", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300 appearance-none">
                  <option>Moderate</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Diet Type</label>
                <select value={profile.diet} onChange={(e) => update("diet", e.target.value)} className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300 appearance-none">
                  <option>Standard</option>
                  <option>Keto</option>
                  <option>Vegan</option>
                  <option>Paleo</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block font-mono text-xs text-gray-500 mb-2 uppercase tracking-wider">Injuries / Limits</label>
              <input type="text" value={profile.injuries} onChange={(e) => update("injuries", e.target.value)} placeholder="e.g. Bad right knee, shoulder impingement..." className="w-full bg-dark-200 text-white font-mono text-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-brand border border-dark-300" />
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Picker */}
      <div className="mb-12">
        <h2 className="font-display font-bold text-xl text-white uppercase border-b border-dark-300 pb-2 mb-6">
          Arsenal Available
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4">
          {equipmentList.map((eq) => {
            const isActive = profile.equipment.includes(eq.id);
            return (
              <button
                key={eq.id}
                onClick={() => toggleEq(eq.id)}
                className={`relative flex flex-col items-center justify-center p-4 h-24 border transition-all ${
                  isActive
                    ? "bg-dark-200 border-brand shadow-[inset_0_0_10px_rgba(200,255,0,0.1)]"
                    : "bg-dark-200 border-dark-300 hover:border-gray-500 opacity-50"
                }`}
              >
                <span className="text-2xl mb-2 grayscale">{eq.icon}</span>
                <span className={`text-[10px] font-mono uppercase tracking-widest ${isActive ? "text-brand" : "text-gray-500"}`}>
                  {eq.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button onClick={saveProfile} className="w-full bg-brand text-dark font-display font-bold text-xl py-6 uppercase tracking-[0.2em] hover:bg-brand/90 transition-colors">
        {saved ? "✓ Profile Saved!" : "Save Profile"}
      </button>
    </div>
  );
}
