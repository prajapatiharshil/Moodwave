import { motion } from 'framer-motion';
import { RotateCcw, Clock } from 'lucide-react';
import { useMood, MOOD_CONFIGS } from '@/contexts/MoodContext';

const MoodHistory = () => {
  const { moodHistory, replayMood, currentMood } = useMood();

  if (moodHistory.length === 0) return null;

  return (
    <section id="history" className="pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-2xl font-bold mb-6 flex items-center gap-3">
            <Clock size={24} className="text-primary" />
            <span className="mood-gradient-text">Mood History</span>
          </h2>

          <div className="space-y-3">
            {moodHistory.map((entry, i) => {
              const config = MOOD_CONFIGS[entry.mood];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl p-4 flex items-center justify-between gap-4 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{config.emoji}</span>
                    <div>
                      <p className="font-medium text-sm text-foreground">{config.name}</p>
                      <p className="text-xs text-foreground/30">
                        {entry.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        {' · '}
                        {entry.songs.join(', ')}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => replayMood(entry)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-foreground/40 hover:text-foreground hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <RotateCcw size={14} />
                    Replay
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MoodHistory;
