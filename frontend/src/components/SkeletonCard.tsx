import React from 'react';

interface SkeletonCardProps {
  lines?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ lines = 3 }) => {
  return (
    <div className="p-4 rounded-xl border border-white/10 bg-white/5 animate-pulse space-y-3" aria-busy="true">
      <div className="h-4 w-1/3 rounded bg-white/10" />
      {Array.from({ length: lines }).map((_, idx) => (
        <div key={idx} className="h-3 rounded bg-white/10" style={{ width: `${90 - idx * 12}%` }} />
      ))}
    </div>
  );
};
