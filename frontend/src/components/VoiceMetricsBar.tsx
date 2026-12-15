import React from 'react';

interface VoiceMetricsBarProps {
  wpm: number;
  clarityScore: number;
  confidenceScore: number;
  paceLabel: string;
}

export const VoiceMetricsBar: React.FC<VoiceMetricsBarProps> = ({
  wpm,
  clarityScore,
  confidenceScore,
  paceLabel,
}) => {
  return (
    <div className="grid grid-cols-3 gap-3 p-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
      <div>
        <span className="text-xs text-slate-400">Pace ({paceLabel})</span>
        <p className="text-base font-semibold text-white">{wpm} WPM</p>
      </div>
      <div>
        <span className="text-xs text-slate-400">Clarity</span>
        <p className="text-base font-semibold text-emerald-400">{clarityScore}%</p>
      </div>
      <div>
        <span className="text-xs text-slate-400">Confidence</span>
        <p className="text-base font-semibold text-indigo-400">{confidenceScore}%</p>
      </div>
    </div>
  );
};
