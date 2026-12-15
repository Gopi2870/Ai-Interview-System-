import React, { useEffect, useState } from 'react';

interface InterviewTimerProps {
  initialSeconds?: number;
  running?: boolean;
}

export const InterviewTimer: React.FC<InterviewTimerProps> = ({
  initialSeconds = 0,
  running = true,
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <span className="font-mono text-sm px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
      {mins}:{secs}
    </span>
  );
};
