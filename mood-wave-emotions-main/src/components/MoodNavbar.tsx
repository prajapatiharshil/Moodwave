import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, History, HardDrive, Settings } from 'lucide-react';
import { useMood } from '@/contexts/MoodContext';
import MusicProviderSelector from './MusicProviderSelector';

const navLinks = [
  { label: 'Home', icon: Home, href: '#home' },
  { label: 'My Moods', icon: History, href: '#history' },
  { label: 'Offline Library', icon: HardDrive, href: '#' },
  { label: 'Settings', icon: Settings, href: '#' },
];

const MoodNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { moodConfig } = useMood();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2">
            <span className="font-heading text-xl font-bold mood-gradient-text glow-text tracking-wider">
              MoodWave
            </span>
          </a>

          <div className="hidden md:flex items-center gap-4">
            <MusicProviderSelector />
            <div className="flex items-center gap-1">
              {navLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-white/5 transition-all duration-300"
                >
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-foreground/70 hover:bg-white/5"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-foreground/70 hover:text-foreground hover:bg-white/5 transition-all"
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default MoodNavbar;
