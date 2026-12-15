import React from 'react';

interface ProgressStepperProps {
  steps: string[];
  currentStep: number;
}

export const ProgressStepper: React.FC<ProgressStepperProps> = ({ steps, currentStep }) => {
  return (
    <ol className="flex items-center gap-2 text-xs">
      {steps.map((label, idx) => {
        const active = idx === currentStep;
        const done = idx < currentStep;
        return (
          <li
            key={label}
            className={`px-3 py-1.5 rounded-full border transition ${
              active
                ? 'border-indigo-400 bg-indigo-500/20 text-indigo-200 font-semibold'
                : done
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/10 bg-white/5 text-slate-400'
            }`}
          >
            {idx + 1}. {label}
          </li>
        );
      })}
    </ol>
  );
};
