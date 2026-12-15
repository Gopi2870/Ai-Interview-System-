import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { Lock, Mail, User, AlertCircle, RefreshCw } from "lucide-react";
import { GlassCard } from "../components/GlassCard";

export const Signup: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const data = await api.register(username, email, password);
      login(data.access_token, data.username, data.email, data.is_admin);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed. Email or username might be in use.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSimulate = async () => {
    setLoading(true);
    setError(null);
    try {
      const mockGoogleCredential = "mock_google_id_token_header." + btoa(JSON.stringify({
        email: "google_candidate@example.com",
        name: "Google Candidate"
      })) + ".signature";
      
      const data = await api.googleLogin(mockGoogleCredential);
      login(data.access_token, data.username, data.email, data.is_admin);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Google registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 bg-grid">
      <div className="w-full max-w-md">
        <GlassCard className="space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight">Create Account</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Get started with your free mock interview prep today.
            </p>
          </div>

          {error && (
            <div className="flex items-center space-x-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm">
              <AlertCircle size={18} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="glass-input pl-11"
                  placeholder="johndoe"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input pl-11"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input pl-11"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full glass-btn-primary flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={18} />
                  <span>Registering...</span>
                </>
              ) : (
                <span>Sign Up</span>
              )}
            </button>
          </form>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-x-0 h-px bg-slate-200 dark:bg-slate-800" />
            <span className="relative px-3 text-xs font-semibold text-slate-400 uppercase bg-white/45 dark:bg-slate-900/45 backdrop-blur-sm">
              Or sign up with
            </span>
          </div>

          <button
            onClick={handleGoogleSimulate}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2.5 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold bg-white/30 dark:bg-slate-950/30 transition-all duration-150"
          >
            {/* Google G icon svg */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.136 4.2-3.417 0-6.19-2.772-6.19-6.19s2.773-6.19 6.19-6.19c1.47 0 2.825.518 3.896 1.385l3.11-3.11A11.14 11.14 0 0 0 12.24 1.81c-6.19 0-11.24 5.05-11.24 11.24s5.05 11.24 11.24 11.24c5.858 0 11.127-4.148 11.127-11.24 0-.585-.054-1.125-.157-1.78H12.24Z"
              />
            </svg>
            <span>Google Sign Up</span>
          </button>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-500 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
};
