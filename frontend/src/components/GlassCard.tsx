import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = "", 
  onClick, 
  hoverEffect = false 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`glass-card p-6 border border-white/20 dark:border-slate-800/60 bg-white/30 dark:bg-slate-900/35 backdrop-blur-md rounded-2xl shadow-xl transition-all duration-300 ${
        hoverEffect ? "hover:scale-[1.01] hover:shadow-2xl hover:bg-white/45 dark:hover:bg-slate-900/45 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
