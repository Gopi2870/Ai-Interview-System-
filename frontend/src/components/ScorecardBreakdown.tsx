import React from 'react';

interface ScorecardBreakdownProps {
  overallScore: number;
  decision: string;
  dimensions: Record<string, number>;
}

export const ScorecardBreakdown: React.FC<ScorecardBreakdownProps> = ({
  overallScore,
  decision,
  dimensions,
}) => {
  return (
    <div className="p-4 rounded-xl border border-white/10 bg-slate-900/60 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-base font-semibold text-white">Overall: {overallScore}/100</span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
          {decision}
        </span>
      </div>
      <div className="space-y-2">
        {Object.entries(dimensions).map(([dim, score]) => (
          <div key={dim} className="space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <span className="capitalize">{dim.replace('_', ' ')}</span>
              <span>{score}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-indigo-500" style={{ width: `${Math.min(100, Math.max(0, score))}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
