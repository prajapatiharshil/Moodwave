import { useMood, MOOD_CONFIGS, MoodType } from '@/contexts/MoodContext';
import { motion } from 'framer-motion';
import { useMemo } from 'react';

const MoodBackground = () => {
  const { currentMood, moodConfig } = useMood();

  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 12,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 6,
    }));
  }, [currentMood]);

  const gradientFrom = moodConfig?.gradientFrom || '#0a0a1a';
  const gradientTo = moodConfig?.gradientTo || '#1a1a2e';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />
      {/* Floating particles */}
      {particles.map(p => (
        <motion.div
          key={`${currentMood}-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: moodConfig
              ? `radial-gradient(circle, hsl(${moodConfig.glowHsl} / 0.5), transparent)`
              : 'transparent',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.5, 1.5, 0.5],
            y: [-20, 20, -20],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* Large ambient glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{
          background: moodConfig
            ? `radial-gradient(circle, hsl(${moodConfig.glowHsl} / 0.4), transparent)`
            : 'transparent',
          top: '20%',
          left: '60%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
};

export default MoodBackground;
