import React from 'react';

interface SkillBadgeListProps {
  matched: string[];
  missing?: string[];
}

export const SkillBadgeList: React.FC<SkillBadgeListProps> = ({ matched, missing = [] }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {matched.map((skill) => (
        <span
          key={`m-${skill}`}
          className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
        >
          ✓ {skill}
        </span>
      ))}
      {missing.map((skill) => (
        <span
          key={`x-${skill}`}
          className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30"
        >
          + {skill}
        </span>
      ))}
    </div>
  );
};
