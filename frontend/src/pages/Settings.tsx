import React, { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { useTheme } from "../context/ThemeContext";
import { Save, ShieldCheck, Moon, Sun, Cpu, CheckCircle } from "lucide-react";

export const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [aiProvider, setAiProvider] = useState(() => localStorage.getItem("ai_provider") || "simulation");
  const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem("gemini_key") || "");
  const [openaiKey, setOpenaiKey] = useState(() => localStorage.getItem("openai_key") || "");
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    localStorage.setItem("ai_provider", aiProvider);
    localStorage.setItem("gemini_key", geminiKey);
    localStorage.setItem("openai_key", openaiKey);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-2xl">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">System Settings</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Customize your theme configurations, select AI vendors, and manage API integration credentials.
        </p>
      </div>

      {success && (
        <div className="flex items-center space-x-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm font-semibold">
          <CheckCircle size={18} />
          <span>Configurations saved successfully!</span>
        </div>
      )}

      <GlassCard className="space-y-6">
        
        {/* Visual Settings */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
            <Moon size={18} className="text-indigo-500" />
            <span>Visual Theme</span>
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTheme("light")}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 font-semibold transition-all duration-150 ${
                theme === "light" 
                  ? "border-indigo-500 bg-indigo-500/5 text-indigo-500 font-bold" 
                  : "border-slate-300 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Sun size={20} />
              <span className="text-xs">Light Mode</span>
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 font-semibold transition-all duration-150 ${
                theme === "dark" 
                  ? "border-indigo-500 bg-indigo-500/5 text-indigo-500 font-bold" 
                  : "border-slate-300 dark:border-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Moon size={20} />
              <span className="text-xs">Dark Mode</span>
            </button>
          </div>
        </div>

        {/* AI Provider Config */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
            <Cpu size={18} className="text-indigo-500" />
            <span>AI Processing Provider</span>
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Select Provider
              </label>
              <select
                value={aiProvider}
                onChange={(e) => setAiProvider(e.target.value)}
                className="glass-input cursor-pointer"
              >
                <option value="simulation">Local Simulation Mode (No API keys needed)</option>
                <option value="gemini">Google Gemini API (Recommended)</option>
                <option value="openai">OpenAI API</option>
              </select>
            </div>

            {aiProvider === "gemini" && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Gemini API Key
                </label>
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  className="glass-input text-sm"
                  placeholder="AIzaSy..."
                />
                <p className="text-[10px] text-slate-400 leading-normal">
                  Your API keys are stored locally in your browser cache and used directly for requests.
                </p>
              </div>
            )}

            {aiProvider === "openai" && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  OpenAI API Key
                </label>
                <input
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  className="glass-input text-sm"
                  placeholder="sk-proj-..."
                />
                <p className="text-[10px] text-slate-400 leading-normal">
                  Your API keys are stored locally in your browser cache and used directly for requests.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className="w-full glass-btn-primary flex items-center justify-center space-x-2 pt-2.5 pb-2.5 shadow-none"
        >
          <Save size={16} />
          <span>Save Configuration</span>
        </button>

      </GlassCard>
    </div>
  );
};
