import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  Search, 
  Calendar, 
  Play, 
  ChevronRight
} from "lucide-react";

interface Session {
  id: number;
  job_role: string;
  difficulty: string;
  status: string;
  mode: string;
  created_at: string;
  overall_score: number;
  answers_count: number;
  questions_count: number;
}

export const InterviewHistory: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.getInterviewHistory();
        setSessions(res);
      } catch (err) {
        setError((err as Error).message || "Failed to load interview history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // Apply search/filters
  const filteredSessions = React.useMemo(() => {
    let result = [...sessions];

    // Search query
    if (searchTerm.trim()) {
      result = result.filter(s => 
        s.job_role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.difficulty.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Role filter
    if (roleFilter !== "all") {
      result = result.filter(s => s.job_role === roleFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter(s => s.status === statusFilter);
    }

    return result;
  }, [searchTerm, roleFilter, statusFilter, sessions]);

  // Extract unique roles for drop-down filter
  const uniqueRoles = Array.from(new Set(sessions.map(s => s.job_role)));

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-5xl">
      
      {/* Title */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">Interview History</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Query past sessions, audit AI response metrics, or launch a new mock interview attempt.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm">
          {error}
        </div>
      )}

      {/* Filter and Search Bar */}
      <GlassCard className="p-4 flex flex-col md:flex-row items-center gap-4">
        <div className="relative w-full md:flex-grow">
          <Search className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="glass-input pl-10 py-2.5 text-sm"
            placeholder="Search by role or difficulty..."
          />
        </div>
        
        <div className="flex w-full md:w-auto items-center gap-3">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="glass-input py-2 px-3 text-sm cursor-pointer"
          >
            <option value="all">All Roles</option>
            {uniqueRoles.map((role, idx) => (
              <option key={idx} value={role}>{role}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="glass-input py-2 px-3 text-sm cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="active">Active/Pending</option>
          </select>
        </div>
      </GlassCard>

      {/* Sessions History List */}
      <div className="space-y-4">
        {filteredSessions.length > 0 ? (
          filteredSessions.map((session) => (
            <GlassCard 
              key={session.id} 
              className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/45 dark:hover:bg-slate-900/45 transition-colors"
            >
              <div className="flex items-center space-x-4">
                {/* Score badge indicator */}
                <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold border ${
                  session.status === "completed" 
                    ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20" 
                    : "bg-slate-100 text-slate-400 border-slate-200 dark:bg-slate-900 dark:border-slate-800"
                }`}>
                  <span className="text-xs font-semibold uppercase leading-none">Score</span>
                  <span className="text-base font-extrabold tracking-tight">
                    {session.status === "completed" ? `${Math.round(session.overall_score)}` : "—"}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2.5">
                    <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-100 leading-tight">
                      {session.job_role}
                    </h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500 uppercase tracking-wide">
                      {session.difficulty}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 dark:text-slate-500">
                    <span className="flex items-center space-x-1">
                      <Calendar size={13} />
                      <span>{new Date(session.created_at).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" })}</span>
                    </span>
                    <span>•</span>
                    <span>Type: {session.mode === "voice" ? "Voice Interview" : "Text Interview"}</span>
                    <span>•</span>
                    <span>Questions answered: {session.answers_count} / {session.questions_count}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3">
                {session.status === "completed" ? (
                  <Link 
                    to={`/report/${session.id}`}
                    className="glass-btn-secondary py-2 px-4 text-xs font-bold rounded-lg flex items-center space-x-1 hover:bg-slate-200 dark:hover:bg-slate-800"
                  >
                    <span>View Performance Report</span>
                    <ChevronRight size={14} />
                  </Link>
                ) : (
                  <Link 
                    to="/interview"
                    className="glass-btn-primary py-2 px-4 text-xs font-bold rounded-lg flex items-center space-x-1.5 shadow-none"
                  >
                    <Play size={12} fill="currentColor" />
                    <span>Resume Interview</span>
                  </Link>
                )}
              </div>
            </GlassCard>
          ))
        ) : (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500 space-y-4">
            <p className="text-sm font-semibold">No interview sessions match the active search criteria.</p>
            <Link to="/interview" className="glass-btn-primary py-2.5 text-xs font-bold rounded-lg inline-block">
              Start a New Interview
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};
