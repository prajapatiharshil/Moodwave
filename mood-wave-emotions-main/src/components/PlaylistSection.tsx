import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Upload, Music, Loader2 } from 'lucide-react';
import { useMood } from '@/contexts/MoodContext';
import { getTracksForMood, Track } from '@/data/playlists';
import { musicService, MusicTrack } from '@/services/musicService';
import { Button } from '@/components/ui/button';

const PlaylistSection = () => {
  const { currentMood, moodConfig, playbackMode, setPlaybackMode, setIsPlaying, currentTrackIndex, setCurrentTrackIndex } = useMood();
  const [activeTab, setActiveTab] = useState<'online' | 'offline'>('online');
  const [apiTracks, setApiTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [useApiTracks, setUseApiTracks] = useState(false);

  // Fetch tracks from API when mood changes and online mode is active
  useEffect(() => {
    if (activeTab === 'online' && currentMood) {
      const provider = musicService.getProvider();
      if (provider === 'spotify' || provider === 'youtube') {
        setLoading(true);
        musicService
          .searchTracksByMood(currentMood, provider)
          .then((fetchedTracks) => {
            if (fetchedTracks.length > 0) {
              setApiTracks(fetchedTracks);
              setUseApiTracks(true);
            } else {
              setUseApiTracks(false);
            }
            setLoading(false);
          })
          .catch((error) => {
            console.error('Error fetching tracks:', error);
            setUseApiTracks(false);
            setLoading(false);
          });
      } else {
        setUseApiTracks(false);
      }
    }
  }, [currentMood, activeTab]);

  if (!currentMood || !moodConfig) return null;

  const localTracks = getTracksForMood(currentMood);
  const tracks = useApiTracks && apiTracks.length > 0 
    ? apiTracks.map(t => ({
        id: t.id,
        title: t.title,
        artist: t.artist,
        duration: t.duration,
        cover: t.cover,
        mood: currentMood,
      }))
    : localTracks;

  return (
    <section className="pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Mood header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <motion.h2
                key={currentMood}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="font-heading text-2xl sm:text-3xl font-bold flex items-center gap-3"
              >
                <span className="text-4xl">{moodConfig.emoji}</span>
                <span className="mood-gradient-text">{moodConfig.name} Vibes</span>
              </motion.h2>
              <p className="text-foreground/50 mt-1">{moodConfig.description}</p>
            </div>

            {/* Tab toggle */}
            <div className="flex glass rounded-xl p-1 self-start">
              {(['online', 'offline'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setPlaybackMode(tab); }}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 capitalize ${
                    activeTab === tab ? 'bg-primary/20 text-foreground glow-border' : 'text-foreground/40 hover:text-foreground/70'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'online' ? (
              <motion.div
                key="online"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <span className="ml-3 text-foreground/60">Loading tracks...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {tracks.map((track, i) => (
                      <TrackCard
                        key={track.id}
                        track={track}
                        index={i}
                        isPlaying={currentTrackIndex === i}
                        onPlay={async () => {
                          setCurrentTrackIndex(i);
                          setIsPlaying(true);
                          // Play track if using API
                          if (useApiTracks && apiTracks[i]) {
                            try {
                              await musicService.playTrack(apiTracks[i]);
                            } catch (error) {
                              console.error('Error playing track:', error);
                            }
                          }
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="offline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-20 glass rounded-2xl"
              >
                <Upload size={48} className="text-foreground/20 mb-4" />
                <p className="text-foreground/40 mb-4">Import your local music files</p>
                <Button className="rounded-xl bg-primary/20 hover:bg-primary/30 text-foreground border border-primary/30 gap-2">
                  <Music size={16} />
                  Import Songs
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const TrackCard = ({ track, index, isPlaying, onPlay }: { track: Track; index: number; isPlaying: boolean; onPlay: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.3 }}
    whileHover={{ y: -6, scale: 1.02 }}
    onClick={onPlay}
    className={`relative glass rounded-2xl p-3 cursor-pointer group transition-all duration-300 ${
      isPlaying ? 'glow-border ring-1 ring-primary/30' : ''
    }`}
  >
    <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
      <img src={track.cover} alt={track.title} className="w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center">
          <Play size={20} className="text-primary-foreground ml-0.5" />
        </div>
      </div>
      {isPlaying && (
        <div className="absolute bottom-2 left-2 flex items-end gap-0.5 h-4">
          <div className="w-1 bg-primary rounded-full animate-eq-1" />
          <div className="w-1 bg-primary rounded-full animate-eq-2" />
          <div className="w-1 bg-primary rounded-full animate-eq-3" />
          <div className="w-1 bg-primary rounded-full animate-eq-1" />
        </div>
      )}
    </div>
    <h3 className="text-sm font-semibold text-foreground truncate">{track.title}</h3>
    <p className="text-xs text-foreground/40 truncate">{track.artist}</p>
    <span className="text-xs text-foreground/30 absolute top-4 right-4">{track.duration}</span>
  </motion.div>
);

export default PlaylistSection;
