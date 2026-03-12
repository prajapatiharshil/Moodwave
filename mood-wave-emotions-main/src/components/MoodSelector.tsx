import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Search } from 'lucide-react';
import { useMood, MOOD_CONFIGS, MoodType } from '@/contexts/MoodContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const moods: MoodType[] = ['happy', 'sad', 'chill', 'focus', 'romantic', 'angry', 'energetic', 'relaxed'];

const MoodSelector = () => {
  const { currentMood, setMood } = useMood();
  const [textInput, setTextInput] = useState('');
  const [webcamOpen, setWebcamOpen] = useState(false);

  const handleTextDetect = () => {
    const lower = textInput.toLowerCase();
    const moodKeywords: Record<string, MoodType> = {
      happy: 'happy', joy: 'happy', great: 'happy', amazing: 'happy', excited: 'happy',
      sad: 'sad', down: 'sad', blue: 'sad', crying: 'sad', depressed: 'sad',
      chill: 'chill', calm: 'chill', relaxed: 'relaxed', peaceful: 'relaxed',
      focus: 'focus', productive: 'focus', study: 'focus', work: 'focus',
      romantic: 'romantic', love: 'romantic', crush: 'romantic',
      angry: 'angry', mad: 'angry', frustrated: 'angry', annoyed: 'angry',
      energetic: 'energetic', pump: 'energetic', workout: 'energetic', hyped: 'energetic',
    };
    for (const [keyword, mood] of Object.entries(moodKeywords)) {
      if (lower.includes(keyword)) { setMood(mood); return; }
    }
    setMood('chill');
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              What's your{' '}
              <span className="mood-gradient-text glow-text">mood</span>{' '}
              today?
            </h1>
            <p className="text-foreground/60 text-lg mb-10 max-w-md">
              Select your mood and let MoodWave play the perfect tracks for you. Immerse yourself in music that matches how you feel.
            </p>

            {/* Text input */}
            <div className="flex gap-3 mb-8">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30" />
                <input
                  type="text"
                  value={textInput}
                  onChange={e => setTextInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleTextDetect()}
                  placeholder="Type how you feel…"
                  className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm text-foreground placeholder:text-foreground/30 outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <Button
                onClick={handleTextDetect}
                className="rounded-xl bg-primary/20 hover:bg-primary/30 text-foreground border border-primary/30 gap-2"
              >
                <Sparkles size={16} />
                Detect
              </Button>
            </div>

            {/* Webcam button */}
            <button
              onClick={() => setWebcamOpen(true)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl glass hover:bg-white/10 transition-all text-sm text-foreground/50 group"
            >
              <div className="w-10 h-10 rounded-full glass-strong flex items-center justify-center group-hover:glow-border transition-all">
                <Camera size={18} />
              </div>
              <div className="text-left">
                <span className="block text-foreground/70 font-medium">Scan my mood</span>
                <span className="text-xs text-foreground/40">Coming soon</span>
              </div>
            </button>
          </motion.div>

          {/* Right side: mood grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3"
          >
            {moods.map((mood, i) => {
              const config = MOOD_CONFIGS[mood];
              const isActive = currentMood === mood;
              return (
                <motion.button
                  key={mood}
                  onClick={() => setMood(mood)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative p-5 rounded-2xl glass text-center transition-all duration-300 group ${
                    isActive ? 'glow-border ring-2 ring-primary/40 bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-3xl block mb-2">{config.emoji}</span>
                  <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">
                    {config.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="mood-indicator"
                      className="absolute inset-0 rounded-2xl border-2 border-primary/50"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Webcam Modal */}
      <Dialog open={webcamOpen} onOpenChange={setWebcamOpen}>
        <DialogContent className="glass-strong border-primary/20 max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl mood-gradient-text">AI Mood Scanner</DialogTitle>
            <DialogDescription className="text-foreground/50">
              This feature uses your webcam and AI to detect your current mood from facial expressions.
            </DialogDescription>
          </DialogHeader>
          <div className="aspect-video rounded-xl bg-black/40 border border-white/10 flex items-center justify-center my-4">
            <div className="text-center">
              <Camera size={48} className="mx-auto text-foreground/20 mb-3" />
              <p className="text-foreground/30 text-sm">Camera feed will appear here</p>
              <p className="text-primary/60 text-xs mt-1">Coming in v2.0</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="ghost" onClick={() => setWebcamOpen(false)} className="text-foreground/60">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default MoodSelector;
