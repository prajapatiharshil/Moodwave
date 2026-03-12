import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2 } from 'lucide-react';
import { useMood } from '@/contexts/MoodContext';
import { getTracksForMood } from '@/data/playlists';
import { musicService, MusicTrack } from '@/services/musicService';
import { spotifyApi } from '@/services/spotifyApi';

const MusicPlayer = () => {
  const { currentMood, isPlaying, setIsPlaying, currentTrackIndex, setCurrentTrackIndex, playbackMode, setPlaybackMode } = useMood();
  const [progress, setProgress] = useState(35);
  const [volume, setVolume] = useState(75);
  const [currentApiTrack, setCurrentApiTrack] = useState<MusicTrack | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  // Load API tracks when mood changes
  useEffect(() => {
    const loadTracks = async () => {
      const provider = musicService.getProvider();
      if (provider === 'spotify' || provider === 'youtube') {
        try {
          if (!currentMood) return;
          const tracks = await musicService.searchTracksByMood(currentMood, provider);
          if (tracks.length > 0 && tracks[currentTrackIndex]) {
            setCurrentApiTrack(tracks[currentTrackIndex]);
          } else {
            setCurrentApiTrack(null);
          }
        } catch (error) {
          console.error('Error loading tracks:', error);
          setCurrentApiTrack(null);
        }
      } else {
        setCurrentApiTrack(null);
      }
    };

    loadTracks();
  }, [currentMood]);

  // Handle playback
  useEffect(() => {
    if (currentApiTrack && isPlaying) {
      handlePlay();
    } else if (audioElement) {
      audioElement.pause();
    }
  }, [isPlaying, currentApiTrack, audioElement]);

  const handlePlay = async () => {
    if (currentApiTrack) {
      try {
        // For Spotify, try to play via Web Playback SDK or open in app
        if (currentApiTrack.source === 'spotify') {
          try {
            await musicService.playTrack(currentApiTrack);
          } catch (error) {
            // Fallback: use preview URL
            if (currentApiTrack.previewUrl) {
              const audio = new Audio(currentApiTrack.previewUrl);
              audio.volume = volume / 100;
              audio.play();
              setAudioElement(audio);
            }
          }
        } else if (currentApiTrack.source === 'youtube') {
          // TODO: Implement an in-page YouTube iframe player.
          // For now we avoid redirecting the user away from the app.
        }
      } catch (error) {
        console.error('Error playing track:', error);
      }
    }
  };

  const next = () => {
    setCurrentTrackIndex((currentTrackIndex + 1));
    setCurrentApiTrack(null);
  };
  const prev = () => {
    setCurrentTrackIndex((currentTrackIndex - 1));
    setCurrentApiTrack(null);
  };

  if (!currentMood) return null;

  const localTracks = getTracksForMood(currentMood);
  const safeIndex = ((currentTrackIndex % localTracks.length) + localTracks.length) % localTracks.length;
  const track = currentApiTrack 
    ? {
        id: currentApiTrack.id,
        title: currentApiTrack.title,
        artist: currentApiTrack.artist,
        duration: currentApiTrack.duration,
        cover: currentApiTrack.cover,
      }
    : (localTracks[safeIndex] || localTracks[0]);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="fixed bottom-0 left-0 right-0 z-50 glass-strong border-t border-white/10"
    >
      {/* Progress bar */}
      <div className="h-1 w-full bg-white/5 cursor-pointer" onClick={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        setProgress(((e.clientX - rect.left) / rect.width) * 100);
      }}>
        <motion.div
          className="h-full mood-gradient-bg rounded-r-full"
          style={{ width: `${progress}%` }}
          layout
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Track info */}
        <div className="flex items-center gap-3 min-w-0 flex-1 sm:flex-none sm:w-56">
          <motion.img
            key={track.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={track.cover}
            alt={track.title}
            className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
          />
          <div className="min-w-0">
            <motion.p key={track.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold truncate text-foreground">
              {track.title}
            </motion.p>
            <p className="text-xs text-foreground/40 truncate">{track.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 sm:gap-3 justify-center flex-1">
          <button className="text-foreground/40 hover:text-foreground transition-colors hidden sm:block"><Shuffle size={16} /></button>
          <button onClick={prev} className="text-foreground/60 hover:text-foreground transition-colors"><SkipBack size={20} /></button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-foreground hover:bg-primary/30 transition-all glow-border"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </motion.button>
          <button onClick={next} className="text-foreground/60 hover:text-foreground transition-colors"><SkipForward size={20} /></button>
          <button className="text-foreground/40 hover:text-foreground transition-colors hidden sm:block"><Repeat size={16} /></button>
        </div>

        {/* Volume + mode toggle */}
        <div className="hidden sm:flex items-center gap-4 flex-1 justify-end">
          <div className="flex items-center gap-2">
            <Volume2 size={16} className="text-foreground/40" />
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              className="w-20 accent-primary h-1 cursor-pointer"
            />
          </div>
          <div className="flex glass rounded-lg p-0.5 text-xs">
            {(['online', 'offline'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setPlaybackMode(mode)}
                className={`px-3 py-1 rounded-md capitalize transition-all ${
                  playbackMode === mode ? 'bg-primary/20 text-foreground' : 'text-foreground/30'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MusicPlayer;
