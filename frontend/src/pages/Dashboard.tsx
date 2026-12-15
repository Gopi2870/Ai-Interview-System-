import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  Play, 
  Upload, 
  History, 
  FileText, 
  Award, 
  TrendingUp, 
  Users, 
  Activity,
  ArrowUpRight,
  Target
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar
} from "recharts";

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.getDashboardSummary();
        setData(res);
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 p-6 space-y-4">
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
          {error || "An error occurred."}
        </div>
      </div>
    );
  }

  const { cards, charts, recent_activities } = data;

  const cardItems = [
    { title: "Total Interviews", value: cards.total_interviews, suffix: "", desc: "Completed practice sessions", icon: Target, color: "text-blue-500 bg-blue-500/10" },
    { title: "Average Score", value: cards.average_score, suffix: "%", desc: "Across all domains", icon: Award, color: "text-indigo-500 bg-indigo-500/10" },
    { title: "Best Score", value: cards.best_score, suffix: "%", desc: "Your top performance", icon: TrendingUp, color: "text-emerald-500 bg-emerald-500/10" },
    { title: "Resume Score", value: cards.resume_score, suffix: "%", desc: "ATS Compatibility grade", icon: FileText, color: "text-amber-500 bg-amber-500/10" },
    { title: "Improvement Index", value: cards.improvement_index, suffix: "%", desc: "Score trajectory", icon: Activity, color: cards.improvement_index >= 0 ? "text-emerald-500 bg-emerald-500/10" : "text-rose-500 bg-rose-500/10" }
  ];

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto">
      
      {/* Welcome Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Dashboard Overview</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monitor your career readiness scores, resume ATS compatibility, and mock interview performance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/upload-resume" className="glass-btn-secondary flex items-center space-x-2 py-2 px-4 text-xs font-bold rounded-lg">
            <Upload size={14} />
            <span>Upload Resume</span>
          </Link>
          <Link to="/interview" className="glass-btn-primary flex items-center space-x-2 py-2 px-4 text-xs font-bold rounded-lg shadow-none">
            <Play size={14} fill="currentColor" />
            <span>Start Mock Interview</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cardItems.map((card, idx) => {
          const Icon = card.icon;
          return (
            <GlassCard key={idx} className="p-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {card.title}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon size={16} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-extrabold tracking-tight">
                  {card.value}{card.suffix}
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">
                  {card.desc}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Performance Trend Area Chart */}
        <GlassCard className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="font-bold text-lg">Interview Performance Trend</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Track your mock interview average score progression over time.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={charts.performance_trend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(15, 23, 42, 0.9)", 
                    borderRadius: "12px", 
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    color: "#fff"
                  }}
                  itemStyle={{ color: "#818cf8" }}
                />
                <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Skill-wise Radar Chart */}
        <GlassCard className="space-y-6">
          <div>
            <h3 className="font-bold text-lg">Skill-wise Performance</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Average proficiency scores mapped across key coaching categories.
            </p>
          </div>
          <div className="h-72 w-full flex items-center justify-center">
            {charts.skill_performance.some((s: any) => s.score > 0) ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={charts.skill_performance}>
                  <PolarGrid stroke="rgba(148, 163, 184, 0.15)" />
                  <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" fontSize={9} />
                  <Radar name="Proficiency" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-xs text-slate-400 dark:text-slate-500 space-y-2 p-6">
                <p>No interview responses evaluated yet.</p>
                <p className="text-[10px]">Complete a mock interview session to view radar analytics.</p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activities Panel */}
        <GlassCard className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">Recent Activities</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                A ledger of your recent uploads and interview completions.
              </p>
            </div>
            <Link to="/history" className="text-xs font-semibold text-indigo-500 hover:underline flex items-center space-x-1">
              <span>View History</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="space-y-4">
            {recent_activities.length > 0 ? (
              recent_activities.map((act: any) => (
                <div 
                  key={act.id} 
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-100/30 dark:bg-slate-900/30"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                      act.type === "resume" ? "bg-amber-500/10 text-amber-500" : "bg-indigo-500/10 text-indigo-500"
                    }`}>
                      {act.type === "resume" ? <FileText size={16} /> : <Target size={16} />}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{act.title}</h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{act.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    {act.timestamp}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-xs text-slate-400 dark:text-slate-500">
                No recent activity recorded. Upload your resume or start a mock session!
              </div>
            )}
          </div>
        </GlassCard>

        {/* Confidence and Communication Bar Chart */}
        <GlassCard className="space-y-6">
          <div>
            <h3 className="font-bold text-lg">Communication vs. Confidence</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Comparative average tracking vs targeted benchmarks.
            </p>
          </div>
          <div className="h-64 w-full">
            {data.charts.confidence_scores[0].value > 0 || data.charts.communication_scores[0].value > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "Confidence", Score: charts.confidence_scores[0].value, Target: charts.confidence_scores[1].value },
                    { name: "Communication", Score: charts.communication_scores[0].value, Target: charts.communication_scores[1].value }
                  ]}
                  margin={{ top: 20, right: 10, left: -25, bottom: 0 }}
                >
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" domain={[0, 100]} fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "rgba(15, 23, 42, 0.9)", 
                      borderRadius: "12px", 
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      color: "#fff"
                    }}
                  />
                  <Bar dataKey="Score" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={32} />
                  <Bar dataKey="Target" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeDasharray="4 4" radius={[8, 8, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-xs text-slate-400 dark:text-slate-500 space-y-2 p-6 flex flex-col justify-center h-full">
                <p>Benchmarks not compiled yet.</p>
                <p className="text-[10px]">Your conversational skills will populate this scorecard.</p>
              </div>
            )}
          </div>
        </GlassCard>

      </div>
    </div>
  );
};
