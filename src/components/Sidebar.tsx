import { useState, useEffect } from "react";
import { LayoutDashboard, User, Wand2, FileText, History, Zap, LogOut } from "lucide-react";

function readProfileName(): { initials: string; firstName: string } {
  try {
    const raw = localStorage.getItem("fitbuddy_profile");
    if (raw) {
      const data = JSON.parse(raw);
      const full: string = data.fullName || "Athreya";
      const parts = full.trim().split(/\s+/);
      return {
        initials: parts.map((w: string) => w[0]).join("").slice(0, 2).toUpperCase(),
        firstName: parts[0],
      };
    }
  } catch {}
  return { initials: "AT", firstName: "Athreya" };
}

export function Sidebar({ currentView, setView, onLogout }: { currentView: string, setView: (v: string) => void, onLogout?: () => void }) {
  const [profile, setProfile] = useState(readProfileName);

  // Re-read localStorage whenever the user navigates to a different view
  useEffect(() => {
    setProfile(readProfileName());
  }, [currentView]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: User },
    { id: "generate", label: "Generate", icon: Wand2 },
    { id: "result", label: "Results", icon: FileText },
    { id: "history", label: "History", icon: History },
  ];

  return (
    <div className="fixed top-0 left-0 h-screen w-[64px] hover:w-[220px] bg-dark-200 border-r border-dark-300 transition-all duration-300 flex flex-col justify-between group overflow-hidden z-50">
      <div>
        {/* Logo */}
        <div className="h-20 flex items-center px-4 mb-4">
          <div className="text-brand font-display font-bold text-2xl tracking-tighter shrink-0 flex items-center gap-3 w-full">
            <span>FB</span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">FitBuddy</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 px-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`relative flex items-center h-12 px-3 rounded-none group/btn transition-colors overflow-hidden whitespace-nowrap ${
                  isActive ? "bg-dark-300 text-brand" : "text-gray-400 hover:text-white hover:bg-dark-300"
                }`}
              >
                {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand" />}
                <item.icon size={20} className="shrink-0" />
                <span className="ml-4 font-body font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Area */}
      <div className="p-3 mb-4 flex flex-col gap-4">
        {/* AI Badge */}
        <div className="flex items-center h-10 px-2 bg-dark-300/50 rounded-lg overflow-hidden whitespace-nowrap border border-dark-300">
          <Zap size={16} className="text-brand shrink-0 animate-pulse" />
          <span className="ml-3 text-xs font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
            Gemini AI Ready
          </span>
        </div>
        
        {/* User */}
        <div className="flex items-center px-2 overflow-hidden whitespace-nowrap">
          <div className="w-8 h-8 rounded-full border border-brand/50 bg-dark-300 shrink-0 flex items-center justify-center">
            <span className="text-xs font-bold text-brand font-display">{profile.initials}</span>
          </div>
          <div className="ml-3 flex flex-col opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-sm font-bold font-body">{profile.firstName}</span>
            <span className="text-xs text-gray-500 font-mono">PRO</span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="flex items-center h-10 px-2 rounded-none text-gray-400 hover:text-red-500 hover:bg-dark-300 transition-colors overflow-hidden whitespace-nowrap group/logout"
        >
          <LogOut size={18} className="shrink-0" />
          <span className="ml-3 text-sm font-body font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Logout
          </span>
        </button>
      </div>
    </div>
  );
}
