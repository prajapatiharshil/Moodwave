import axios from 'axios';

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';
const YOUTUBE_API_BASE = 'https://www.googleapis.com/youtube/v3';

export interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default: { url: string };
      medium: { url: string };
      high: { url: string };
    };
    channelTitle: string;
  };
  duration?: string;
}

export interface YouTubeSearchResponse {
  items: YouTubeVideo[];
  nextPageToken?: string;
}

class YouTubeAPI {
  private apiKey: string;

  constructor() {
    this.apiKey = YOUTUBE_API_KEY;
  }

  // Check if API key is configured
  isConfigured(): boolean {
    return !!this.apiKey;
  }

  // Search for videos (music)
  async searchVideos(query: string, maxResults: number = 20): Promise<YouTubeVideo[]> {
    if (!this.apiKey) {
      throw new Error('YouTube API key not configured. Please set VITE_YOUTUBE_API_KEY in your .env file.');
    }

    try {
      const params = new URLSearchParams({
        part: 'snippet',
        q: query,
        type: 'video',
        videoCategoryId: '10', // Music category
        maxResults: maxResults.toString(),
        key: this.apiKey,
      });

      const response = await axios.get<YouTubeSearchResponse>(
        `${YOUTUBE_API_BASE}/search?${params.toString()}`
      );

      // Get video durations
      const videoIds = response.data.items.map(item => item.id.videoId).join(',');
      const detailsResponse = await axios.get(
        `${YOUTUBE_API_BASE}/videos?part=contentDetails&id=${videoIds}&key=${this.apiKey}`
      );

      // Merge duration info
      const durationMap = new Map(
        detailsResponse.data.items.map((item: any) => [
          item.id,
          this.parseDuration(item.contentDetails.duration),
        ])
      );

      return response.data.items.map(item => ({
        ...item,
        duration: (durationMap.get(item.id.videoId) || '0:00') as string,
      }));
    } catch (error: unknown) {
      console.error('YouTube API error:', error);
      if (axios.isAxiosError(error) && error.response?.status === 403) {
        throw new Error('YouTube API quota exceeded or invalid API key.');
      }
      throw error;
    }
  }

  // Search videos by mood/genre
  async searchVideosByMood(mood: string, maxResults: number = 20): Promise<YouTubeVideo[]> {
    // Map moods to search queries
    const moodQueries: Record<string, string> = {
      happy: 'happy upbeat pop music',
      sad: 'sad emotional indie music',
      chill: 'chill ambient lofi music',
      focus: 'classical instrumental focus music',
      romantic: 'romantic love r&b music',
      angry: 'rock metal heavy music',
      energetic: 'electronic dance energetic music',
      relaxed: 'acoustic folk relaxed music',
    };

    const query = moodQueries[mood.toLowerCase()] || `${mood} music`;
    return this.searchVideos(query, maxResults);
  }

  // Get video embed URL
  getEmbedUrl(videoId: string): string {
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;
  }

  // Get video watch URL
  getWatchUrl(videoId: string): string {
    return `https://www.youtube.com/watch?v=${videoId}`;
  }

  // Parse ISO 8601 duration to MM:SS format
  private parseDuration(duration: string): string {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return '0:00';

    const hours = parseInt(match[1] || '0', 10);
    const minutes = parseInt(match[2] || '0', 10);
    const seconds = parseInt(match[3] || '0', 10);

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }

  // Extract video ID from YouTube URL
  static extractVideoId(url: string): string | null {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }

    return null;
  }
}

export const youtubeApi = new YouTubeAPI();
