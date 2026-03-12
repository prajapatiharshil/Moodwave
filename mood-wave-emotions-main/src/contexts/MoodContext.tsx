import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export type MoodType = 'happy' | 'sad' | 'chill' | 'focus' | 'romantic' | 'angry' | 'energetic' | 'relaxed';

export interface MoodConfig {
  name: string;
  emoji: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  glowHsl: string;
  accentHsl: string;
}

export const MOOD_CONFIGS: Record<MoodType, MoodConfig> = {
  happy: {
    name: 'Happy',
    emoji: '☀️',
    description: "You're feeling Happy! Let the sunshine vibes lift you higher.",
    gradientFrom: '#FFE259',
    gradientTo: '#FFA751',
    glowHsl: '40 100% 67%',
    accentHsl: '35 100% 60%',
  },
  sad: {
    name: 'Sad',
    emoji: '🌧️',
    description: "You're feeling Sad. Let the melodies embrace your emotions.",
    gradientFrom: '#0F2027',
    gradientTo: '#2C5364',
    glowHsl: '200 50% 30%',
    accentHsl: '200 40% 35%',
  },
  chill: {
    name: 'Chill',
    emoji: '🌊',
    description: "You're feeling Chill. Sit back and enjoy some calm vibes.",
    gradientFrom: '#00B4DB',
    gradientTo: '#0083B0',
    glowHsl: '190 100% 43%',
    accentHsl: '195 100% 35%',
  },
  focus: {
    name: 'Focus',
    emoji: '🎯',
    description: "You're in Focus mode. Deep concentration, zero distractions.",
    gradientFrom: '#232526',
    gradientTo: '#414345',
    glowHsl: '180 100% 50%',
    accentHsl: '180 80% 45%',
  },
  romantic: {
    name: 'Romantic',
    emoji: '💖',
    description: "You're feeling Romantic. Let love melodies set the mood.",
    gradientFrom: '#FF512F',
    gradientTo: '#DD2476',
    glowHsl: '340 80% 55%',
    accentHsl: '340 90% 50%',
  },
  angry: {
    name: 'Angry',
    emoji: '🔥',
    description: "You're feeling Angry. Channel that fire through heavy beats.",
    gradientFrom: '#b31217',
    gradientTo: '#2d0000',
    glowHsl: '0 80% 45%',
    accentHsl: '0 90% 40%',
  },
  energetic: {
    name: 'Energetic',
    emoji: '⚡',
    description: "You're feeling Energetic! Crank up the beats and move!",
    gradientFrom: '#00F260',
    gradientTo: '#0575E6',
    glowHsl: '150 100% 48%',
    accentHsl: '160 100% 45%',
  },
  relaxed: {
    name: 'Relaxed',
    emoji: '🍃',
    description: "You're feeling Relaxed. Drift away with soft, soothing sounds.",
    gradientFrom: '#DCE35B',
    gradientTo: '#45B649',
    glowHsl: '100 60% 55%',
    accentHsl: '110 50% 50%',
  },
};

interface MoodHistoryEntry {
  mood: MoodType;
  timestamp: Date;
  songs: string[];
}

interface MoodContextType {
  currentMood: MoodType | null;
  setMood: (mood: MoodType) => void;
  moodConfig: MoodConfig | null;
  moodHistory: MoodHistoryEntry[];
  replayMood: (entry: MoodHistoryEntry) => void;
  playbackMode: 'online' | 'offline';
  setPlaybackMode: (mode: 'online' | 'offline') => void;
  isPlaying: boolean;
  setIsPlaying: (v: boolean) => void;
  currentTrackIndex: number;
  setCurrentTrackIndex: (i: number) => void;
}

const MoodContext = createContext<MoodContextType | null>(null);

export const useMood = () => {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error('useMood must be within MoodProvider');
  return ctx;
};

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentMood, setCurrentMood] = useState<MoodType | null>(null);
  const [moodHistory, setMoodHistory] = useState<MoodHistoryEntry[]>([]);
  const [playbackMode, setPlaybackMode] = useState<'online' | 'offline'>('online');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const moodConfig = currentMood ? MOOD_CONFIGS[currentMood] : null;

  const setMood = useCallback((mood: MoodType) => {
    setCurrentMood(mood);
    setCurrentTrackIndex(0);
    const config = MOOD_CONFIGS[mood];
    setMoodHistory(prev => [
      { mood, timestamp: new Date(), songs: [`${config.name} Mix #1`, `${config.name} Mix #2`] },
      ...prev.slice(0, 9),
    ]);
  }, []);

  const replayMood = useCallback((entry: MoodHistoryEntry) => {
    setCurrentMood(entry.mood);
    setCurrentTrackIndex(0);
  }, []);

  // Apply mood CSS variables
  useEffect(() => {
    const root = document.documentElement;
    if (moodConfig) {
      root.style.setProperty('--mood-gradient-from', moodConfig.glowHsl);
      root.style.setProperty('--mood-gradient-to', moodConfig.accentHsl);
      root.style.setProperty('--mood-glow', moodConfig.glowHsl);
    }
  }, [moodConfig]);

  return (
    <MoodContext.Provider value={{
      currentMood, setMood, moodConfig, moodHistory, replayMood,
      playbackMode, setPlaybackMode, isPlaying, setIsPlaying,
      currentTrackIndex, setCurrentTrackIndex,
    }}>
      {children}
    </MoodContext.Provider>
  );
};
