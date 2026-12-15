import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  Award, 
  FileText, 
  Share2, 
  Printer, 
  AlertCircle, 
  BookOpen, 
  ThumbsUp, 
  ThumbsDown,
  LayoutDashboard,
  CheckCircle,
  HelpCircle,
  Sparkles
} from "lucide-react";
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer 
} from "recharts";

export const ReportPage: React.FC = () => {
  const { session_id } = useParams<{ session_id: string }>();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      if (!session_id) return;
      try {
        const res = await api.getSessionReport(Number(session_id));
        setReport(res);
      } catch (err: any) {
        setError(err.message || "Failed to load performance report.");
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [session_id]);

  const handleShareLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex-1 p-6 space-y-4">
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
          {error || "An error occurred."}
        </div>
      </div>
    );
  }

  // Compile scores for RadarChart
  let totalTech = 0, totalComm = 0, totalProb = 0, totalSubj = 0, totalConf = 0;
  const evalCount = report.evaluations.length;
  
  if (evalCount > 0) {
    report.evaluations.forEach((item: any) => {
      totalTech += item.evaluation_technical;
      totalComm += item.evaluation_communication;
      totalProb += item.evaluation_problem_solving;
      totalSubj += item.evaluation_subject;
      totalConf += item.evaluation_confidence;
    });
  }

  const radarData = [
    { subject: "Technical", score: evalCount > 0 ? (totalTech / evalCount) * 10 : 0 },
    { subject: "Communication", score: evalCount > 0 ? (totalComm / evalCount) * 10 : 0 },
    { subject: "Problem Solving", score: evalCount > 0 ? (totalProb / evalCount) * 10 : 0 },
    { subject: "Subject Knowledge", score: evalCount > 0 ? (totalSubj / evalCount) * 10 : 0 },
    { subject: "Confidence", score: evalCount > 0 ? (totalConf / evalCount) * 10 : 0 }
  ];

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-5xl print:p-0 print:bg-white print:text-black">
      
      {/* HUD Action Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/40 pb-4 print:hidden">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Interview Performance Report</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A comprehensive review of your mock interview metrics and key suggestions.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleShareLink} 
            className="glass-btn-secondary flex items-center space-x-2 py-2 px-4 text-xs font-bold rounded-lg"
          >
            <Share2 size={14} />
            <span>{copied ? "Link Copied!" : "Share Link"}</span>
          </button>
          <button 
            onClick={handlePrint} 
            className="glass-btn-primary flex items-center space-x-2 py-2 px-4 text-xs font-bold rounded-lg shadow-none"
          >
            <Printer size={14} />
            <span>Export to PDF</span>
          </button>
        </div>
      </div>

      {/* Main Scorecard summary card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Overall score Dial Card */}
        <GlassCard className="p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            Overall Session Grade
          </span>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path className="text-slate-200 dark:text-slate-800" strokeWidth="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-indigo-500" strokeDasharray={`${report.overall_score}, 100`} strokeWidth="2.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="absolute text-4xl font-extrabold tracking-tight">{report.overall_score}%</span>
          </div>
          <div className="mt-3.5 text-center">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 capitalize">{report.job_role}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">{report.difficulty} Level</p>
          </div>
        </GlassCard>

        {/* Breakdown Radar Graph */}
        <GlassCard className="p-6 space-y-4 relative flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block text-center">
            Capability Index Mapping
          </span>
          <div className="h-44 w-full flex items-center justify-center">
            {evalCount > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="rgba(148, 163, 184, 0.15)" />
                  <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={9} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" fontSize={8} />
                  <Radar name="Proficiency" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-xs text-slate-400">Scorecard details pending.</span>
            )}
          </div>
        </GlassCard>

        {/* Strengths & Weaknesses Panel */}
        <div className="space-y-4">
          
          {/* Strengths Card */}
          <GlassCard className="p-4 flex items-start space-x-3 border-l-4 border-l-emerald-500">
            <ThumbsUp className="text-emerald-500 flex-shrink-0 mt-0.5" size={18} />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Strengths</h4>
              {report.strengths?.map((str: string, i: number) => (
                <p key={i} className="text-xs font-semibold text-slate-700 dark:text-slate-300">{str}</p>
              ))}
            </div>
          </GlassCard>

          {/* Weaknesses Card */}
          <GlassCard className="p-4 flex items-start space-x-3 border-l-4 border-l-rose-500">
            <ThumbsDown className="text-rose-500 flex-shrink-0 mt-0.5" size={18} />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Areas to Improve</h4>
              {report.weaknesses?.map((w: string, i: number) => (
                <p key={i} className="text-xs font-semibold text-slate-700 dark:text-slate-300">{w}</p>
              ))}
            </div>
          </GlassCard>

        </div>
      </div>

      {/* Recommended study roadmap */}
      {report.learning_resources && report.learning_resources.length > 0 && (
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/40 pb-2">
            <BookOpen size={18} className="text-indigo-500" />
            <span>Curated Roadmap Recommendations</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {report.learning_resources.map((res: any, idx: number) => (
              <div 
                key={idx} 
                className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-100/20 dark:bg-slate-900/20 flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="inline-block text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500 mb-2">
                    {res.type}
                  </span>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 leading-snug">{res.title}</h4>
                </div>
                <a 
                  href={res.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs font-bold text-indigo-500 hover:underline flex items-center space-x-1"
                >
                  <span>Explore resource</span>
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Answer Transcript Breakdown */}
      <div className="space-y-6">
        <h3 className="font-bold text-xl border-b border-slate-200/50 dark:border-slate-800/40 pb-2 flex items-center space-x-2 text-slate-800 dark:text-slate-100">
          <FileText size={20} className="text-indigo-500" />
          <span>Interactive Response Transcript</span>
        </h3>
        
        <div className="space-y-6">
          {report.evaluations.map((evalItem: any, idx: number) => (
            <GlassCard key={idx} className="space-y-4">
              
              {/* Question text */}
              <div className="space-y-1 border-b border-slate-200/30 dark:border-slate-800/30 pb-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-indigo-500 uppercase tracking-wider">
                  <HelpCircle size={14} />
                  <span>Question {idx + 1}</span>
                </div>
                <p className="font-bold text-base text-slate-800 dark:text-slate-100">
                  {evalItem.question_text || `Question ID: ${evalItem.question_id}`}
                </p>
              </div>

              {/* User Answer */}
              <div className="p-3.5 rounded-xl bg-slate-100/30 dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-800/40 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Your Submission</span>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{evalItem.response_text}</p>
              </div>

              {/* Evaluation Breakdown stats */}
              <div className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 dark:bg-indigo-950/10 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-500 border-b border-indigo-500/10 pb-1.5">
                  <span className="flex items-center space-x-1.5">
                    <Sparkles size={14} />
                    <span>AI Feedback Analysis</span>
                  </span>
                  <span>Average score: {Math.round(((evalItem.evaluation_technical + evalItem.evaluation_communication + evalItem.evaluation_problem_solving + evalItem.evaluation_subject + evalItem.evaluation_confidence) / 5) * 10)}%</span>
                </div>
                
                <div className="grid grid-cols-5 gap-3 text-center">
                  {[
                    { name: "Technical", val: evalItem.evaluation_technical },
                    { name: "Communication", val: evalItem.evaluation_communication },
                    { name: "Logic / Alg", val: evalItem.evaluation_problem_solving },
                    { name: "Concept Clarity", val: evalItem.evaluation_subject },
                    { name: "Confidence", val: evalItem.evaluation_confidence }
                  ].map((stat, i) => (
                    <div key={i} className="p-2 rounded-lg bg-white/45 dark:bg-slate-900/45 border border-slate-200/40 dark:border-slate-800/40">
                      <p className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 leading-normal uppercase">{stat.name}</p>
                      <p className="text-base font-extrabold text-slate-700 dark:text-slate-200 pt-0.5">{stat.val}/10</p>
                    </div>
                  ))}
                </div>

                <div className="text-xs leading-relaxed space-y-1.5 text-slate-600 dark:text-slate-400 border-t border-slate-200/30 dark:border-slate-800/30 pt-3">
                  <p><strong className="text-slate-800 dark:text-slate-200">Diagnostics:</strong> {evalItem.explanation}</p>
                  <p><strong className="text-slate-800 dark:text-slate-200">Suggestions:</strong> {evalItem.suggestions}</p>
                </div>
              </div>

            </GlassCard>
          ))}
        </div>
      </div>

      {/* Footer redirection button */}
      <div className="flex justify-center pt-4 print:hidden">
        <Link to="/dashboard" className="glass-btn-secondary flex items-center space-x-2">
          <LayoutDashboard size={16} />
          <span>Return to Dashboard</span>
        </Link>
      </div>

    </div>
  );
};
