import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { BarChart3, TrendingUp, Sparkles, Award, ShieldAlert } from "lucide-react";

export const AnalyticsPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getDashboardSummary();
        setData(res);
      } catch (err: any) {
        setError(err.message || "Failed to load analytics statistics.");
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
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

  const { cards, charts } = data;

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-5xl">
      
      {/* Title */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">Performance Analytics</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Deep diagnostic logs of your mock interview performance history and skill development metrics.
        </p>
      </div>

      {/* Grid Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Performance Trend Area Chart */}
        <GlassCard className="p-6 space-y-6">
          <div>
            <h3 className="font-bold text-base flex items-center space-x-2.5">
              <TrendingUp className="text-indigo-500" size={18} />
              <span>Overall Score Progression</span>
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Grade trajectory across all completed mock sessions.
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={charts.performance_trend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.08)" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" domain={[0, 100]} fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "rgba(15, 23, 42, 0.9)", 
                    borderRadius: "12px", 
                    borderColor: "rgba(255, 255, 255, 0.1)",
                    color: "#fff"
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Skill radar chart */}
        <GlassCard className="p-6 space-y-6">
          <div>
            <h3 className="font-bold text-base flex items-center space-x-2.5">
              <Award className="text-indigo-500" size={18} />
              <span>Skill Competence Radar</span>
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Average proficiency ratings across evaluated dimensions.
            </p>
          </div>
          <div className="h-64 w-full flex items-center justify-center">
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
              <span className="text-xs text-slate-400">Scorecard details pending.</span>
            )}
          </div>
        </GlassCard>

        {/* Communication scores */}
        <GlassCard className="p-6 space-y-6">
          <div>
            <h3 className="font-bold text-base flex items-center space-x-2.5">
              <Sparkles className="text-indigo-500" size={18} />
              <span>Communication Clarity</span>
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Average rating compared to the target corporate benchmark.
            </p>
          </div>
          <div className="h-64 w-full">
            {charts.communication_scores[0].value > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "Average", Score: charts.communication_scores[0].value },
                    { name: "Benchmark", Score: charts.communication_scores[1].value }
                  ]}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" domain={[0, 100]} fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "rgba(15, 23, 42, 0.9)", 
                      borderRadius: "12px", 
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      color: "#fff"
                    }}
                  />
                  <Bar dataKey="Score" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={44} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-xs text-slate-400">Communication data pending.</span>
            )}
          </div>
        </GlassCard>

        {/* Confidence analysis */}
        <GlassCard className="p-6 space-y-6">
          <div>
            <h3 className="font-bold text-base flex items-center space-x-2.5">
              <BarChart3 className="text-indigo-500" size={18} />
              <span>Confidence Scorecard</span>
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Average vocal confidence compared to corporate benchmarks.
            </p>
          </div>
          <div className="h-64 w-full">
            {charts.confidence_scores[0].value > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "Average", Score: charts.confidence_scores[0].value },
                    { name: "Benchmark", Score: charts.confidence_scores[1].value }
                  ]}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" domain={[0, 100]} fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "rgba(15, 23, 42, 0.9)", 
                      borderRadius: "12px", 
                      borderColor: "rgba(255, 255, 255, 0.1)",
                      color: "#fff"
                    }}
                  />
                  <Bar dataKey="Score" fill="#8b5cf6" radius={[8, 8, 0, 0]} barSize={44} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-xs text-slate-400">Confidence data pending.</span>
            )}
          </div>
        </GlassCard>

      </div>
    </div>
  );
};
