import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { GlassCard } from "../components/GlassCard";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";

export const ResumeUpload: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (file: File): boolean => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!ext || !["pdf", "docx", "doc"].includes(ext)) {
      setError("Unsupported file format. Please upload a PDF or Microsoft Word file.");
      setSelectedFile(null);
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
      }
    }
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);

    try {
      await api.uploadResume(selectedFile);
      navigate("/profile");
    } catch (err: any) {
      setError(err.message || "Failed to process resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const triggerInputClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-1 p-6 flex flex-col items-center justify-center space-y-6 overflow-y-auto">
      <div className="text-center max-w-lg space-y-2">
        <h2 className="text-3xl font-extrabold tracking-tight">Upload Resume</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Upload your resume in PDF or Word format. Our AI analyzer will extract your skillset and index compatibility ratios.
        </p>
      </div>

      <div className="w-full max-w-xl">
        <GlassCard className="p-8 space-y-6">
          
          {/* Drag & Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={triggerInputClick}
            className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center space-y-4 cursor-pointer transition-all duration-200 ${
              dragActive 
                ? "border-indigo-500 bg-indigo-500/5" 
                : "border-slate-300 dark:border-slate-800 bg-slate-50/20 hover:bg-slate-50/40 dark:hover:bg-slate-900/10"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.docx,.doc"
            />
            
            <div className="w-16 h-16 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
              <UploadCloud size={32} />
            </div>

            <div className="text-center space-y-1">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Drag and drop your file here, or <span className="text-indigo-500">browse</span>
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Supports PDF, DOCX, or DOC (Max 10MB)
              </p>
            </div>
          </div>

          {/* Selected File Card */}
          {selectedFile && (
            <div className="flex items-center justify-between p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[280px]">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <CheckCircle2 size={20} className="text-indigo-500" />
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center space-x-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm">
              <AlertCircle size={18} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Action */}
          <button
            onClick={handleUploadSubmit}
            disabled={!selectedFile || loading}
            className="w-full glass-btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <>
                <RefreshCw className="animate-spin" size={18} />
                <span>Analyzing Resume with AI...</span>
              </>
            ) : (
              <span>Analyze Resume</span>
            )}
          </button>
        </GlassCard>
      </div>
    </div>
  );
};
