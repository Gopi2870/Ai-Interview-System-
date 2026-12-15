import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { AnimatedText } from "./AnimatedText";
import { Sun, Moon, LogOut, User, Shield, Sparkles } from "lucide-react";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme, animationsEnabled, toggleAnimations } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4 glass border-b border-white/20 dark:border-slate-800/40 bg-white/20 dark:bg-slate-950/20 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            AIC
          </div>
          <AnimatedText 
            text="AI Interview Coach" 
            className="font-extrabold text-xl bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent tracking-tight"
          />
        </Link>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleAnimations}
              className={`p-2.5 rounded-xl border transition-colors ${
                animationsEnabled 
                  ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-500 hover:bg-indigo-500/20' 
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400'
              }`}
              title="Toggle animations & effects"
            >
              <Sparkles size={20} className={animationsEnabled ? 'animate-pulse' : ''} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 transition-colors"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {user ? (
            <div className="flex items-center space-x-3">
              {user.is_admin && (
                <Link
                  to="/admin"
                  className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-500/20 hover:bg-indigo-500/20"
                >
                  <Shield size={16} />
                  <span>Admin</span>
                </Link>
              )}
              
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <User size={16} className="text-indigo-500" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {user.username}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 transition-colors border border-rose-500/10"
                title="Log out"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-md transition-colors"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
