import React, { useState } from "react";
import { Lock, User, AlertCircle, Eye, EyeOff, Radio, Newspaper } from "lucide-react";

interface AdminLoginProps {
  onLoginSuccess: (token: string) => void;
  onNavigate: (page: string) => void;
}

export default function AdminLogin({ onLoginSuccess, onNavigate }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("अवैध एडमिन क्रेडेंशियल या पासवर्ड; कृपया जांच कर पुनः प्रयास करें।");
        }
        return res.json();
      })
      .then((data) => {
        if (data.success && data.token) {
          onLoginSuccess(data.token);
        } else {
          setErrorMsg(data.error || "लॉगिन विफल रहा।");
        }
      })
      .catch((err) => {
        setErrorMsg(err.message || "सर्वर से संपर्क करने में असमर्थ।");
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  return (
    <div className="min-h-screen bg-brand-black-rich flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans transition-colors relative overflow-hidden">
      {/* Visual neon light gradient circles */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-32 -right-32 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-7 relative z-10">
        <div className="text-center space-y-3">
          {/* Brand header */}
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-md">
            <span className="text-emerald-500 font-extrabold text-2xl select-none">अबुआ</span>
            <span className="bg-red-600 text-white font-extrabold text-sm px-2 py-0.5 rounded ml-1.5 tracking-wider leading-none">हक STAFF</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
            समाचार संपादक डेस्क (Editor Console)
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm">
            यह पोर्टल केवल अबुआ हक NEWS के अधिकृत संवाददाताओं और संपादकों के लिए सुरक्षित है।
          </p>
        </div>

        {/* Console Box Form Container */}
        <div className="bg-zinc-950/70 border border-zinc-800/80 p-6 sm:p-8 rounded-2xl shadow-2xl backdrop-blur-md">
          {errorMsg && (
            <div className="mb-5 p-3 rounded-lg bg-red-950/30 border border-red-800 text-red-400 text-xs flex items-start gap-2 animate-bounce">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">यूज़रनेम (Username) *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="उदा. Jharkhand"
                  className="w-full text-xs pl-10 pr-4 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  id="admin_login_username"
                />
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">पासवर्ड (Password) *</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="उदा. ••••••••"
                  className="w-full text-xs pl-10 pr-10 py-3 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  id="admin_login_password"
                />
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-zinc-500 hover:text-white transition focus:outline-none"
                  aria-label="Toggle password visibility"
                  id="admin_login_toggle_pw_btn"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg text-xs tracking-wider transition uppercase shadow-lg shadow-red-900/10 cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
              id="admin_login_submit_btn"
            >
              {submitting ? "सत्यापित किया जा रहा है..." : "डैशबोर्ड में प्रवेश करें"}
            </button>
          </form>

          {/* Guidelines notes */}
          <div className="mt-6 border-t border-zinc-800 pt-4.5 text-center text-[10px] text-gray-500 space-y-1.5 select-none leading-normal">
            <p><strong>विशेष ध्यान:</strong> लॉगिन क्रेडेंशियल्स का उपयोग करें:</p>
            <p>यूज़रनेम: <code className="bg-zinc-900 px-1.5 py-0.5 rounded text-red-400 font-mono">Jharkhand</code> | पासवर्ड: <code className="bg-zinc-900 px-1.5 py-0.5 rounded text-red-400 font-mono">Jhar2000</code></p>
          </div>
        </div>

        {/* Back link */}
        <div className="text-center select-none animate-pulse">
          <button
            onClick={() => onNavigate("home")}
            className="text-xs text-gray-400 hover:text-red-400 font-bold transition duration-300"
            id="admin_login_back_to_portal_btn"
          >
            ← मुख्य समाचार पोर्टल पर वापस लौटें
          </button>
        </div>
      </div>
    </div>
  );
}
