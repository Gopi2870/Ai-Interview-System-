import React from 'react';

interface CodingLabSummaryProps {
  passed: number;
  total: number;
  complexity: string;
  notes: string[];
}

export const CodingLabSummary: React.FC<CodingLabSummaryProps> = ({
  passed,
  total,
  complexity,
  notes,
}) => {
  const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;
  return (
    <div className="p-4 rounded-xl border border-white/10 bg-slate-900/60 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-200">
          Test Cases: {passed}/{total} ({passRate}%)
        </span>
        <span className="text-xs px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
          Time: {complexity}
        </span>
      </div>
      {notes.length > 0 && (
        <ul className="text-xs text-amber-300 list-disc list-inside space-y-1">
          {notes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
