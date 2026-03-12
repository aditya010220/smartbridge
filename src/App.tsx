import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Profile } from "./pages/Profile";
import { Generate } from "./pages/Generate";
import { Result } from "./pages/Result";
import { History } from "./pages/History";

export function App() {
  const [currentView, setCurrentView] = useState("login");
  const [selectedGoal, setSelectedGoal] = useState("muscle");

  if (currentView === "login") {
    return <Login onLogin={() => setCurrentView("dashboard")} />;
  }

  return (
    <div className="flex min-h-screen bg-dark text-white font-body selection:bg-brand selection:text-dark">
      {/* Sidebar */}
      <Sidebar currentView={currentView} setView={setCurrentView} onLogout={() => setCurrentView("login")} />

      {/* Main Content Area */}
      <main className="flex-1 ml-[64px] min-h-screen overflow-x-hidden">
        <div className="p-10 min-h-full max-w-[1600px] mx-auto">
          {currentView === "dashboard" && <Dashboard onViewProtocol={() => setCurrentView("history")} />}
          {currentView === "profile" && <Profile />}
          {currentView === "generate" && <Generate onGenerate={(goal) => { setSelectedGoal(goal); setCurrentView("result"); }} />}
          {currentView === "result" && <Result goal={selectedGoal} onRegenerate={() => setCurrentView("generate")} />}
          {currentView === "history" && <History onGenerateClick={() => setCurrentView("generate")} />}
        </div>
      </main>
    </div>
  );
}
