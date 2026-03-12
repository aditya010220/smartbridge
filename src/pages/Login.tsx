import { useState } from "react";
import { ArrowLeft, Dumbbell, Target, Zap } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

export function Login({ onLogin }: { onLogin: () => void }) {
  const [isRegister, setIsRegister] = useState(false);
  
  // Login state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Register state
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerPassword !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    onLogin();
  };

  const fitnessGoals = [
    { id: "lose", label: "Lose Weight", icon: Zap },
    { id: "build", label: "Build Muscle", icon: Dumbbell },
    { id: "maintain", label: "Stay Fit", icon: Target },
  ];

  return (
    <div className="relative min-h-screen bg-dark flex items-center justify-center overflow-hidden">
      {/* Dramatic Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="text-[30vw] font-display font-black text-white/5 leading-none tracking-tighter mix-blend-overlay">
          {isRegister ? "JOIN" : "FIT"}
        </h1>
      </div>

      {/* Login Card */}
      {!isRegister && (
        <div className="relative w-full max-w-[500px] bg-dark-200 border-l-[4px] border-brand p-12 shadow-2xl z-10 mx-4 animate-fadeIn">
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-brand font-display font-black text-4xl tracking-tighter">FB</span>
              <span className="text-white font-display font-bold text-3xl tracking-tight">FitBuddy</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-400 font-mono text-xs uppercase tracking-widest">
              <span>Powered by Gemini AI</span>
              <span className="w-2 h-2 rounded-full animate-ping bg-brand" />
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="PASSWORD"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="group relative w-full bg-brand text-dark font-display font-bold text-lg py-4 uppercase tracking-wider overflow-hidden transition-transform active:scale-[0.98]"
            >
              <span className="relative z-10">Enter Arena</span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full bg-white/30 group-hover:animate-[shimmer_1.5s_infinite] skew-x-12" />
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-300" />
            </div>
            <div className="relative flex justify-center text-xs font-mono">
              <span className="bg-dark-200 px-4 text-gray-500 uppercase tracking-widest">Or</span>
            </div>
          </div>

          <button
            onClick={onLogin}
            className="mt-8 w-full bg-dark-300 hover:bg-dark-300/80 text-white font-body font-medium text-sm py-4 border border-dark-300 transition-colors flex items-center justify-center gap-3"
          >
            <FcGoogle size={18} />
            Continue with Google
          </button>

          <p 
            onClick={() => setIsRegister(true)}
            className="mt-10 text-center font-mono text-xs text-gray-500 hover:text-brand cursor-pointer transition-colors"
          >
            Don't have an account? <span className="text-brand">Start free →</span>
          </p>
        </div>
      )}

      {/* Register Card */}
      {isRegister && (
        <div className="relative w-full max-w-[520px] bg-dark-200 border-l-[4px] border-brand p-10 shadow-2xl z-10 mx-4 animate-fadeIn">
          {/* Back Button */}
          <button
            onClick={() => setIsRegister(false)}
            className="absolute top-6 left-6 text-gray-500 hover:text-brand transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="mb-8 text-center mt-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-brand font-display font-black text-3xl tracking-tighter">FB</span>
              <span className="text-white font-display font-bold text-2xl tracking-tight">FitBuddy</span>
            </div>
            <h2 className="text-white font-display font-bold text-xl mt-4">JOIN THE ARENA</h2>
            <p className="text-gray-500 font-mono text-xs mt-2 uppercase tracking-widest">
              Create your athlete profile
            </p>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            {/* Name Field */}
            <div>
              <input
                type="text"
                placeholder="FULL NAME"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                required
              />
            </div>

            {/* Password Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="password"
                  placeholder="PASSWORD"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="CONFIRM"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-dark-300 text-white font-mono text-sm px-4 py-4 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent transition-all border border-dark-300"
                  required
                />
              </div>
            </div>

            {/* Fitness Goal Selection */}
            <div className="pt-2">
              <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-3">
                What's your main goal?
              </p>
              <div className="grid grid-cols-3 gap-3">
                {fitnessGoals.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setFitnessGoal(goal.id)}
                    className={`p-4 border transition-all flex flex-col items-center gap-2 ${
                      fitnessGoal === goal.id
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-dark-300 bg-dark-300 text-gray-400 hover:border-gray-600"
                    }`}
                  >
                    <goal.icon size={24} />
                    <span className="font-mono text-xs uppercase tracking-wide">{goal.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group relative w-full bg-brand text-dark font-display font-bold text-lg py-4 uppercase tracking-wider overflow-hidden transition-transform active:scale-[0.98] mt-6"
            >
              <span className="relative z-10">Create Account</span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full bg-white/30 group-hover:animate-[shimmer_1.5s_infinite] skew-x-12" />
            </button>
          </form>

          {/* Terms */}
          <p className="mt-6 text-center font-mono text-xs text-gray-600">
            By signing up, you agree to our{" "}
            <span className="text-gray-400 hover:text-brand cursor-pointer transition-colors">Terms</span>
            {" & "}
            <span className="text-gray-400 hover:text-brand cursor-pointer transition-colors">Privacy Policy</span>
          </p>

          <p
            onClick={() => setIsRegister(false)}
            className="mt-6 text-center font-mono text-xs text-gray-500 hover:text-brand cursor-pointer transition-colors"
          >
            Already have an account? <span className="text-brand">Sign in →</span>
          </p>
        </div>
      )}
      
      {/* Global styles */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
