import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  Users, 
  FileText, 
  TrendingUp, 
  Calendar,
  ShieldCheck, 
  Activity,
  AlertTriangle,
  User,
  SlidersHorizontal,
  Target
} from "lucide-react";

export const AdminPanel: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const statsData = await api.getAdminStats();
        const usersList = await api.getAdminUsers();
        setStats(statsData);
        setUsers(usersList);
      } catch (err: any) {
        setError(err.message || "Failed to load administrative details. Make sure you possess admin privileges.");
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex-1 p-6 space-y-6 flex flex-col items-center justify-center text-center">
        <GlassCard className="max-w-md p-8 space-y-4 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
            <AlertTriangle size={24} />
          </div>
          <h3 className="font-bold text-lg">Access Prohibited</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {error || "Admin credentials check failed."}
          </p>
          <a href="/dashboard" className="glass-btn-secondary py-2 text-xs font-bold rounded-lg mt-2">
            Back to Dashboard
          </a>
        </GlassCard>
      </div>
    );
  }

  const kpis = [
    { title: "Global Users Count", value: stats.total_users, desc: "Registered on platform", icon: Users, color: "text-blue-500 bg-blue-500/10" },
    { title: "Processed Resumes", value: stats.total_resumes, desc: "Parsed through AI", icon: FileText, color: "text-amber-500 bg-amber-500/10" },
    { title: "Sessions Executed", value: stats.total_interviews, desc: "Completed sessions", icon: Target, color: "text-indigo-500 bg-indigo-500/10" },
    { title: "Platform Mean Grade", value: stats.average_score, suffix: "%", desc: "Average test results", icon: TrendingUp, color: "text-emerald-500 bg-emerald-500/10" }
  ];

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-6xl">
      
      {/* Title */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight flex items-center space-x-3.5">
          <ShieldCheck className="text-indigo-500" />
          <span>Administrative Console</span>
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monitor system metrics, review candidate registration databases, and inspect overall mock interview traffic rates.
        </p>
      </div>

      {/* KPI stats grids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <GlassCard key={idx} className="p-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {kpi.title}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.color}`}>
                  <Icon size={16} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-extrabold tracking-tight">
                  {kpi.value}{kpi.suffix || ""}
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  {kpi.desc}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Users Accounts Data Table */}
        <GlassCard className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-base flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
            <Users size={16} className="text-indigo-500" />
            <span>Registered Candidates</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                  <th className="py-2.5 font-bold uppercase">Username</th>
                  <th className="py-2.5 font-bold uppercase">Email</th>
                  <th className="py-2.5 font-bold uppercase text-center">Resumes</th>
                  <th className="py-2.5 font-bold uppercase text-center">Interviews</th>
                  <th className="py-2.5 font-bold uppercase text-center">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/30 dark:divide-slate-800/30">
                {users.map((u) => (
                  <tr key={u.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-3 font-semibold flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold">
                        {u.username.charAt(0).toUpperCase()}
                      </div>
                      <span>{u.username}</span>
                    </td>
                    <td className="py-3 font-semibold">{u.email}</td>
                    <td className="py-3 font-bold text-center text-amber-500">{u.resumes_count}</td>
                    <td className="py-3 font-bold text-center text-indigo-500">{u.sessions_count}</td>
                    <td className="py-3 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.is_admin 
                          ? "bg-indigo-500/10 text-indigo-500" 
                          : "bg-slate-100 dark:bg-slate-900 text-slate-500"
                      }`}>
                        {u.is_admin ? "Admin" : "User"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Global logs activity feed */}
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-base flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
            <Activity size={16} className="text-indigo-500" />
            <span>Platform Activity Feed</span>
          </h3>
          <div className="space-y-4">
            {stats.recent_activities.map((act: any) => (
              <div 
                key={act.id} 
                className="flex items-start space-x-3 text-xs p-2.5 rounded-lg border border-slate-200/40 dark:border-slate-800/30 bg-slate-100/20 dark:bg-slate-900/10"
              >
                <div className={`p-1.5 rounded bg-indigo-500/10 text-indigo-500 mt-0.5`}>
                  {act.type === "user" ? <User size={13} /> : <FileText size={13} />}
                </div>
                <div className="space-y-0.5 flex-grow">
                  <h4 className="font-bold text-slate-850 dark:text-slate-200">{act.title}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">{act.subtitle}</p>
                  <span className="inline-block text-[9px] text-slate-400 font-semibold">{act.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>

      {/* Manage Knowledge Base */}
      <GlassCard className="space-y-4">
        <h3 className="font-bold text-base flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
          <Target size={16} className="text-indigo-500" />
          <span>Upload Knowledge Base Question</span>
        </h3>
        <form 
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            try {
              await api.addKnowledgeBaseQuestion({
                question_text: formData.get("question_text") as string,
                category: formData.get("category") as string,
                skill: formData.get("skill") as string,
                difficulty: formData.get("difficulty") as string,
                expected_answers: formData.get("expected_answers") as string,
              });
              alert("Question successfully added to Knowledge Base vector database!");
              (e.target as HTMLFormElement).reset();
            } catch (err: any) {
              alert(err.message || "Failed to add question.");
            }
          }}
        >
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Question Text</label>
            <textarea name="question_text" required className="w-full glass-input text-sm p-2 rounded-lg" rows={2} placeholder="e.g. Explain how the Virtual DOM works." />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
            <select name="category" required className="w-full glass-input text-sm p-2 rounded-lg">
              <option value="Technical">Technical</option>
              <option value="Behavioral">Behavioral</option>
              <option value="System Design">System Design</option>
              <option value="Problem-Solving">Problem-Solving</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Target Skill</label>
            <input type="text" name="skill" required className="w-full glass-input text-sm p-2 rounded-lg" placeholder="e.g. React" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Difficulty</label>
            <select name="difficulty" required className="w-full glass-input text-sm p-2 rounded-lg">
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Expected Answers (Optional)</label>
            <input type="text" name="expected_answers" className="w-full glass-input text-sm p-2 rounded-lg" placeholder="Keywords or concepts to look for" />
          </div>
          <div className="md:col-span-2 pt-2">
            <button type="submit" className="glass-btn-primary py-2 px-6 rounded-lg text-sm font-bold">
              Add to Vector Database
            </button>
          </div>
        </form>
      </GlassCard>

    </div>
  );
};
