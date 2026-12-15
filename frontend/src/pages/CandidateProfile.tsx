import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  FolderGit2, 
  Sparkles,
  HelpCircle,
  FileText,
  AlertTriangle,
  Lightbulb
} from "lucide-react";

export const CandidateProfile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await api.getResumeProfile();
        setProfile(data);
      } catch (err: any) {
        setError(err.message || "No resume profile found. Please upload a resume first.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex-1 p-6 space-y-6 flex flex-col items-center justify-center text-center">
        <GlassCard className="max-w-md p-8 space-y-4 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
            <AlertTriangle size={24} />
          </div>
          <h3 className="font-bold text-lg">No Active Profile</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {error || "We couldn't retrieve your resume profile."}
          </p>
          <a href="/upload-resume" className="glass-btn-primary py-2 text-xs font-bold rounded-lg mt-2">
            Upload Your Resume
          </a>
        </GlassCard>
      </div>
    );
  }

  const { parsed_data, ats_score, resume_score, suggestions, missing_skills } = profile;

  return (
    <div className="flex-1 p-6 space-y-8 overflow-y-auto max-w-6xl">
      
      {/* Title Header */}
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">Candidate Profile</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Parsed information extracted from: <span className="font-semibold text-indigo-500">{profile.filename}</span>
        </p>
      </div>

      {/* Score Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* ATS compatibility */}
        <GlassCard className="p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            ATS Compatibility Score
          </span>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path className="text-slate-200 dark:text-slate-800" strokeWidth="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-indigo-500" strokeDasharray={`${ats_score}, 100`} strokeWidth="2.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="absolute text-3xl font-extrabold tracking-tight">{ats_score}%</span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 max-w-[200px]">
            Target benchmark is 80% compatibility rate.
          </p>
        </GlassCard>

        {/* Strength index */}
        <GlassCard className="p-6 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            Resume Strength Score
          </span>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path className="text-slate-200 dark:text-slate-800" strokeWidth="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path className="text-purple-500" strokeDasharray={`${resume_score}, 100`} strokeWidth="2.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            </svg>
            <span className="absolute text-3xl font-extrabold tracking-tight">{resume_score}%</span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 max-w-[200px]">
            Calculated from skills count, formatting, and projects.
          </p>
        </GlassCard>

        {/* Missing skills & checklist */}
        <GlassCard className="p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center space-x-2 text-amber-500">
            <AlertTriangle size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Missing Target Keywords
            </span>
          </div>
          <div className="flex-grow space-y-2">
            {missing_skills.length > 0 ? (
              missing_skills.map((s: string, idx: number) => (
                <div key={idx} className="flex items-center space-x-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>{s}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Excellent keyword coverage. No missing skills identified!
              </p>
            )}
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 border-t border-slate-200/50 dark:border-slate-800/50 pt-2">
            Incorporate these technologies to raise resume search ranks.
          </p>
        </GlassCard>
      </div>

      {/* Main Breakdown Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Extracted Details - Left Col (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Personal Details */}
          <GlassCard className="space-y-4">
            <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <User size={18} className="text-indigo-500" />
              <span>Personal Details</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Full Name</span>
                <span className="font-semibold text-base">{parsed_data.name}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Email Address</span>
                <span className="font-semibold text-base">{parsed_data.email}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Contact Phone</span>
                <span className="font-semibold text-base">{parsed_data.phone || "Not specified"}</span>
              </div>
            </div>
          </GlassCard>

          {/* Skills Badges */}
          <GlassCard className="space-y-4">
            <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <Sparkles size={18} className="text-indigo-500" />
              <span>Extracted Skillset</span>
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {parsed_data.skills?.map((skill: string, idx: number) => (
                <span 
                  key={idx} 
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </GlassCard>

          {/* Work Experience */}
          <GlassCard className="space-y-6">
            <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <Briefcase size={18} className="text-indigo-500" />
              <span>Experience</span>
            </h3>
            <div className="space-y-6">
              {parsed_data.experience?.map((exp: any, idx: number) => (
                <div key={idx} className="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-indigo-500" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h4 className="font-bold text-base text-slate-800 dark:text-slate-200">{exp.role}</h4>
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{exp.duration}</span>
                  </div>
                  <p className="text-xs font-semibold text-indigo-500">{exp.company}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Projects */}
          <GlassCard className="space-y-6">
            <h3 className="font-bold text-lg flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <FolderGit2 size={18} className="text-indigo-500" />
              <span>Projects Portfolio</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {parsed_data.projects?.map((proj: any, idx: number) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-slate-100/20 dark:bg-slate-900/20 space-y-2"
                >
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{proj.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* Recommendations & Tips - Right Col (1 Column) */}
        <div className="space-y-6">
          
          {/* Improvement Suggestions */}
          <GlassCard className="space-y-4">
            <h3 className="font-bold text-base flex items-center space-x-2.5 text-indigo-500 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <Lightbulb size={18} />
              <span>Improvement Tips</span>
            </h3>
            <div className="space-y-3.5 pt-2">
              {suggestions?.map((tip: string, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-100/30 dark:bg-slate-900/30 text-xs leading-relaxed text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/40">
                  {tip}
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Education Details */}
          <GlassCard className="space-y-4">
            <h3 className="font-bold text-base flex items-center space-x-2.5 border-b border-slate-200/50 dark:border-slate-800/50 pb-2">
              <BookOpen size={18} className="text-indigo-500" />
              <span>Education</span>
            </h3>
            <div className="space-y-4">
              {parsed_data.education?.map((edu: any, idx: number) => (
                <div key={idx} className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{edu.degree}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{edu.institution}</p>
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400">
                    Grad: {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>
      </div>
    </div>
  );
};
