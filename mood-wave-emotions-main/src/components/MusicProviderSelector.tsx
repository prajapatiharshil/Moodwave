import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Music, Radio, Youtube, LogOut, Check } from 'lucide-react';
import { musicService, MusicProvider } from '@/services/musicService';
import { spotifyApi } from '@/services/spotifyApi';
import { youtubeApi } from '@/services/youtubeApi';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const MusicProviderSelector = () => {
  const [provider, setProvider] = useState<MusicProvider>('local');
  const [isSpotifyConnected, setIsSpotifyConnected] = useState(false);
  const [isYouTubeAvailable, setIsYouTubeAvailable] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [authProvider, setAuthProvider] = useState<'spotify' | null>(null);

  useEffect(() => {
    checkProviders();
    musicService.setProvider(provider);
  }, []);

  const checkProviders = async () => {
    const spotifyConnected = await musicService.isSpotifyAvailable();
    const youtubeAvailable = musicService.isYouTubeAvailable();
    
    setIsSpotifyConnected(spotifyConnected);
    setIsYouTubeAvailable(youtubeAvailable);

    // Auto-select available provider
    if (spotifyConnected) {
      setProvider('spotify');
      musicService.setProvider('spotify');
    } else if (youtubeAvailable) {
      setProvider('youtube');
      musicService.setProvider('youtube');
    }
  };

  const handleProviderChange = (newProvider: MusicProvider) => {
    if (newProvider === 'spotify' && !isSpotifyConnected) {
      setAuthProvider('spotify');
      setShowAuthDialog(true);
      return;
    }

    setProvider(newProvider);
    musicService.setProvider(newProvider);
  };

  const handleSpotifyAuth = async () => {
    try {
      const authUrl = await musicService.getSpotifyAuthUrl();
      window.location.href = authUrl;
    } catch (error) {
      console.error('Error getting Spotify auth URL:', error);
    }
  };

  const handleSpotifyLogout = () => {
    musicService.logoutSpotify();
    setIsSpotifyConnected(false);
    if (provider === 'spotify') {
      setProvider('local');
      musicService.setProvider('local');
    }
  };

  const providers: Array<{
    id: MusicProvider;
    name: string;
    icon: React.ReactNode;
    available: boolean;
    connected?: boolean;
  }> = [
    {
      id: 'spotify',
      name: 'Spotify',
      icon: <Radio size={18} />,
      available: true,
      connected: isSpotifyConnected,
    },
    {
      id: 'youtube',
      name: 'YouTube Music',
      icon: <Youtube size={18} />,
      available: isYouTubeAvailable,
    },
    {
      id: 'local',
      name: 'Local',
      icon: <Music size={18} />,
      available: true,
    },
  ];

  return (
    <>
      <div className="flex items-center gap-2 glass rounded-xl p-1">
        {providers.map((p) => {
          const isSelected = provider === p.id;
          const isDisabled = !p.available && p.id !== 'local';

          return (
            <button
              key={p.id}
              onClick={() => !isDisabled && handleProviderChange(p.id)}
              disabled={isDisabled}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                isSelected
                  ? 'bg-primary/20 text-foreground glow-border'
                  : isDisabled
                  ? 'text-foreground/20 cursor-not-allowed'
                  : 'text-foreground/40 hover:text-foreground/70'
              }`}
            >
              {p.icon}
              <span>{p.name}</span>
              {p.connected && (
                <Check size={14} className="text-green-400 ml-1" />
              )}
              {isSelected && p.id === 'spotify' && isSpotifyConnected && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpotifyLogout();
                  }}
                  className="ml-2 p-1 hover:bg-white/10 rounded"
                  title="Disconnect Spotify"
                >
                  <LogOut size={12} />
                </button>
              )}
            </button>
          );
        })}
      </div>

      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Connect to Spotify</DialogTitle>
            <DialogDescription>
              You need to connect your Spotify account to play music from Spotify.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 mt-4">
            <Button onClick={handleSpotifyAuth} className="w-full">
              <Radio size={18} className="mr-2" />
              Connect to Spotify
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAuthDialog(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MusicProviderSelector;
