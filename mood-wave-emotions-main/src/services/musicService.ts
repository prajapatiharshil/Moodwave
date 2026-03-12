import { MoodType } from '@/contexts/MoodContext';
import { spotifyApi, SpotifyTrack } from './spotifyApi';
import { youtubeApi, YouTubeVideo } from './youtubeApi';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  source: 'spotify' | 'youtube' | 'local';
  // Source-specific data
  spotifyData?: SpotifyTrack;
  youtubeData?: YouTubeVideo;
  // Playback URLs
  previewUrl?: string;
  embedUrl?: string;
  watchUrl?: string;
}

export type MusicProvider = 'spotify' | 'youtube' | 'local';

class MusicService {
  private currentProvider: MusicProvider = 'local';

  // Set the current music provider
  setProvider(provider: MusicProvider) {
    this.currentProvider = provider;
  }

  getProvider(): MusicProvider {
    return this.currentProvider;
  }

  // Check if Spotify is available
  async isSpotifyAvailable(): Promise<boolean> {
    return spotifyApi.isAuthenticated();
  }

  // Check if YouTube is available
  isYouTubeAvailable(): boolean {
    return youtubeApi.isConfigured();
  }

  // Search tracks by mood
  async searchTracksByMood(mood: MoodType, provider?: MusicProvider): Promise<MusicTrack[]> {
    const activeProvider = provider || this.currentProvider;

    try {
      if (activeProvider === 'spotify' && (await this.isSpotifyAvailable())) {
        const tracks = await spotifyApi.searchTracksByMood(mood, 20);
        return tracks.map(track => this.convertSpotifyTrack(track));
      } else if (activeProvider === 'youtube' && this.isYouTubeAvailable()) {
        const videos = await youtubeApi.searchVideosByMood(mood, 20);
        return videos.map(video => this.convertYouTubeVideo(video));
      } else {
        // Fallback to local tracks
        return [];
      }
    } catch (error) {
      console.error(`Error searching ${activeProvider} tracks:`, error);
      // Fallback to local tracks on error
      return [];
    }
  }

  // Search tracks by query
  async searchTracks(query: string, provider?: MusicProvider): Promise<MusicTrack[]> {
    const activeProvider = provider || this.currentProvider;

    try {
      if (activeProvider === 'spotify' && (await this.isSpotifyAvailable())) {
        const tracks = await spotifyApi.searchTracks(query, 20);
        return tracks.map(track => this.convertSpotifyTrack(track));
      } else if (activeProvider === 'youtube' && this.isYouTubeAvailable()) {
        const videos = await youtubeApi.searchVideos(query, 20);
        return videos.map(video => this.convertYouTubeVideo(video));
      } else {
        return [];
      }
    } catch (error) {
      console.error(`Error searching ${activeProvider} tracks:`, error);
      return [];
    }
  }

  // Convert Spotify track to MusicTrack
  private convertSpotifyTrack(track: SpotifyTrack): MusicTrack {
    const durationMs = track.duration_ms;
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    const duration = `${minutes}:${String(seconds).padStart(2, '0')}`;

    return {
      id: `spotify-${track.id}`,
      title: track.name,
      artist: track.artists.map(a => a.name).join(', '),
      duration,
      cover: track.album.images[0]?.url || '',
      source: 'spotify',
      spotifyData: track,
      previewUrl: track.preview_url || undefined,
      watchUrl: track.external_urls.spotify,
    };
  }

  // Convert YouTube video to MusicTrack
  private convertYouTubeVideo(video: YouTubeVideo): MusicTrack {
    return {
      id: `youtube-${video.id.videoId}`,
      title: video.snippet.title,
      artist: video.snippet.channelTitle,
      duration: video.duration || '0:00',
      cover: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium?.url || '',
      source: 'youtube',
      youtubeData: video,
      embedUrl: youtubeApi.getEmbedUrl(video.id.videoId),
      watchUrl: youtubeApi.getWatchUrl(video.id.videoId),
    };
  }

  // Play track
  async playTrack(track: MusicTrack): Promise<void> {
    // For option 2: open the song in Spotify or YouTube so the user can play the full track
    if (track.source === 'spotify' && track.watchUrl) {
      window.open(track.watchUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (track.source === 'youtube' && track.watchUrl) {
      window.open(track.watchUrl, '_blank', 'noopener,noreferrer');
      return;
    }
  }

  // Get Spotify authentication URL
  async getSpotifyAuthUrl(): Promise<string> {
    return await spotifyApi.getAuthUrl();
  }

  // Handle Spotify callback
  async handleSpotifyCallback(code: string): Promise<void> {
    await spotifyApi.exchangeCodeForToken(code);
  }

  // Logout from Spotify
  logoutSpotify(): void {
    spotifyApi.logout();
  }
}

export const musicService = new MusicService();
