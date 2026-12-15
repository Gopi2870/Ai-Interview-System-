import React from "react";

interface VoiceWaveformProps {
  isRecording: boolean;
  isSpeaking: boolean;
}

export const VoiceWaveform: React.FC<VoiceWaveformProps> = ({ isRecording, isSpeaking }) => {
  if (!isRecording && !isSpeaking) return null;

  const barCount = 15;
  const bars = Array.from({ length: barCount }, (_, i) => i);

  return (
    <div className="flex items-center justify-center space-x-1.5 h-16 px-6 py-3 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 w-full">
      <span className="text-xs font-bold text-indigo-500 mr-4 animate-pulse uppercase tracking-wider">
        {isSpeaking ? "Interviewer Speaking" : "Microphone Active"}
      </span>
      <div className="flex items-center space-x-1 h-8">
        {bars.map((bar) => {
          // Bouncing animation height shifts
          const delay = `${(bar * 0.1).toFixed(1)}s`;
          const colorClass = isSpeaking 
            ? "bg-violet-500 dark:bg-violet-400" 
            : "bg-emerald-500 dark:bg-emerald-400";
            
          return (
            <div
              key={bar}
              style={{
                animationDelay: delay,
                animationDuration: isSpeaking ? "1.0s" : "0.7s"
              }}
              className={`w-1 rounded-full animate-wave ${colorClass}`}
            />
          );
        })}
      </div>
    </div>
  );
};
