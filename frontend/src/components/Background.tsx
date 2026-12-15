import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export const Background: React.FC = () => {
  const { theme, animationsEnabled } = useTheme();

  // Different colors based on theme
  const isDark = theme === 'dark';
  
  // Orbs configuration
  const orbs = [
    {
      id: 1,
      color: isDark ? 'bg-indigo-600/20' : 'bg-indigo-300/30',
      size: 'w-[40vw] h-[40vw]',
      initial: { x: '-20%', y: '-20%' },
      animate: { 
        x: ['-20%', '10%', '-20%'], 
        y: ['-20%', '20%', '-20%'] 
      },
      duration: 20
    },
    {
      id: 2,
      color: isDark ? 'bg-violet-600/20' : 'bg-purple-300/30',
      size: 'w-[35vw] h-[35vw]',
      initial: { x: '100%', y: '50%' },
      animate: { 
        x: ['100%', '60%', '100%'], 
        y: ['50%', '10%', '50%'] 
      },
      duration: 25
    },
    {
      id: 3,
      color: isDark ? 'bg-emerald-500/10' : 'bg-teal-200/30',
      size: 'w-[50vw] h-[50vw]',
      initial: { x: '40%', y: '80%' },
      animate: { 
        x: ['40%', '80%', '40%'], 
        y: ['80%', '40%', '80%'] 
      },
      duration: 30
    }
  ];

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none transition-colors duration-700 bg-slate-50 dark:bg-slate-950">
      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 bg-grid opacity-50 dark:opacity-40 transition-opacity duration-500" />
      
      {/* Animated Glowing Orbs */}
      <div className="absolute inset-0 filter blur-[100px] opacity-70 dark:opacity-100 transition-opacity duration-700">
        {orbs.map(orb => (
          <motion.div
            key={`${orb.id}-${theme}`} // Re-trigger initial on theme change if needed, but not strictly required
            className={`absolute rounded-full mix-blend-multiply dark:mix-blend-screen ${orb.color} ${orb.size}`}
            initial={orb.initial}
            animate={animationsEnabled ? orb.animate : orb.initial}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "linear",
              repeatType: "reverse"
            }}
          />
        ))}
      </div>
      
      {/* Grainy Noise Overlay for Texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />
    </div>
  );
};
