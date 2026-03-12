import axios from 'axios';

const SPOTIFY_CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID || '';
const SPOTIFY_REDIRECT_URI = import.meta.env.VITE_SPOTIFY_REDIRECT_URI || `${window.location.origin}/spotify-callback`;

// Spotify API endpoints
const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    name: string;
    images: Array<{ url: string }>;
  };
  duration_ms: number;
  preview_url: string | null;
  external_urls: {
    spotify: string;
  };
}

export interface SpotifyDevice {
  id: string;
  is_active: boolean;
  is_restricted: boolean;
  name: string;
  type: string;
  volume_percent: number;
}

export interface SpotifySearchResponse {
  tracks: {
    items: SpotifyTrack[];
  };
}

class SpotifyAPI {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private tokenExpiry: number = 0;

  // Get stored tokens from localStorage
  private loadTokens() {
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('spotify_access_token');
      this.refreshToken = localStorage.getItem('spotify_refresh_token');
      const expiry = localStorage.getItem('spotify_token_expiry');
      this.tokenExpiry = expiry ? parseInt(expiry, 10) : 0;
    }
  }

  // Save tokens to localStorage
  private saveTokens(accessToken: string, refreshToken?: string, expiresIn?: number) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('spotify_access_token', accessToken);
      if (refreshToken) {
        localStorage.setItem('spotify_refresh_token', refreshToken);
      }
      if (expiresIn) {
        const expiry = Date.now() + expiresIn * 1000;
        localStorage.setItem('spotify_token_expiry', expiry.toString());
        this.tokenExpiry = expiry;
      }
    }
    this.accessToken = accessToken;
    if (refreshToken) {
      this.refreshToken = refreshToken;
    }
  }

  // Initialize - load tokens from storage
  init() {
    this.loadTokens();
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    this.loadTokens();
    return !!this.accessToken && Date.now() < this.tokenExpiry;
  }

  // Get authorization URL for OAuth flow (with PKCE)
  async getAuthUrl(): Promise<string> {
    const scopes = [
      'user-read-private',
      'user-read-email',
      'streaming',
      'user-read-playback-state',
      'user-modify-playback-state',
      'user-read-currently-playing',
    ].join(' ');

    // Generate PKCE codes
    const { verifier, challenge } = await this.generatePKCE();
    
    // Store verifier for later use
    if (typeof window !== 'undefined') {
      localStorage.setItem('spotify_code_verifier', verifier);
    }

    const params = new URLSearchParams({
      client_id: SPOTIFY_CLIENT_ID,
      response_type: 'code',
      redirect_uri: SPOTIFY_REDIRECT_URI,
      scope: scopes,
      code_challenge: challenge,
      code_challenge_method: 'S256',
      show_dialog: 'true',
    });

    return `${SPOTIFY_AUTH_URL}?${params.toString()}`;
  }

  // Generate PKCE code verifier and challenge
  private async generatePKCE(): Promise<{ verifier: string; challenge: string }> {
    // Generate random verifier
    const randomBytes = crypto.getRandomValues(new Uint8Array(32));
    const verifier = this.base64URLEncode(randomBytes);
    
    try {
      // Generate challenge from verifier using SHA-256
      const encoder = new TextEncoder();
      const data = encoder.encode(verifier);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = new Uint8Array(hashBuffer);
      const challenge = this.base64URLEncode(hashArray);
      
      return { verifier, challenge };
    } catch (error) {
      // Fallback if crypto.subtle is not available (shouldn't happen in modern browsers)
      console.warn('crypto.subtle not available, using fallback');
      return { verifier, challenge: verifier };
    }
  }

  private base64URLEncode(array: Uint8Array): string {
    return btoa(String.fromCharCode(...array))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=/g, '');
  }

  // Exchange authorization code for access token (with PKCE)
  async exchangeCodeForToken(code: string, codeVerifier?: string): Promise<void> {
    try {
      // Get stored code verifier if not provided
      const verifier = codeVerifier || localStorage.getItem('spotify_code_verifier') || '';
      
      if (!verifier) {
        throw new Error('Code verifier not found. Please try authenticating again.');
      }

      const response = await axios.post(
        SPOTIFY_TOKEN_URL,
        new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          redirect_uri: SPOTIFY_REDIRECT_URI,
          client_id: SPOTIFY_CLIENT_ID,
          code_verifier: verifier,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const { access_token, refresh_token, expires_in } = response.data;
      this.saveTokens(access_token, refresh_token, expires_in);
      
      // Clear code verifier after successful exchange
      localStorage.removeItem('spotify_code_verifier');
    } catch (error: unknown) {
      console.error('Error exchanging code for token:', error);
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        throw new Error('Invalid authorization code. Please try connecting again.');
      }
      throw error;
    }
  }

  // Refresh access token
  async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await axios.post(
        SPOTIFY_TOKEN_URL,
        new URLSearchParams({
          grant_type: 'refresh_token',
          refresh_token: this.refreshToken,
          client_id: SPOTIFY_CLIENT_ID,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      const { access_token, expires_in } = response.data;
      this.saveTokens(access_token, undefined, expires_in);
    } catch (error) {
      console.error('Error refreshing token:', error);
      // Clear tokens on error
      this.clearTokens();
      throw error;
    }
  }

  // Get valid access token (refresh if needed)
  async getAccessToken(): Promise<string> {
    this.loadTokens();

    if (!this.accessToken) {
      throw new Error('Not authenticated. Please login to Spotify.');
    }

    // Check if token is expired or about to expire (within 5 minutes)
    if (Date.now() >= this.tokenExpiry - 5 * 60 * 1000) {
      if (this.refreshToken) {
        await this.refreshAccessToken();
      } else {
        throw new Error('Token expired. Please login again.');
      }
    }

    return this.accessToken;
  }

  // Make authenticated API request
  private async apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAccessToken();

    const response = await fetch(`${SPOTIFY_API_BASE}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token might be invalid, try refreshing
        await this.refreshAccessToken();
        const newToken = await this.getAccessToken();
        const retryResponse = await fetch(`${SPOTIFY_API_BASE}${endpoint}`, {
          ...options,
          headers: {
            Authorization: `Bearer ${newToken}`,
            'Content-Type': 'application/json',
            ...options.headers,
          },
        });

        if (!retryResponse.ok) {
          throw new Error(`Spotify API error: ${retryResponse.statusText}`);
        }

        return retryResponse.json();
      }
      throw new Error(`Spotify API error: ${response.statusText}`);
    }

    return response.json();
  }

  // Search for tracks
  async searchTracks(query: string, limit: number = 20): Promise<SpotifyTrack[]> {
    const params = new URLSearchParams({
      q: query,
      type: 'track',
      limit: limit.toString(),
    });

    const response = await this.apiRequest<SpotifySearchResponse>(
      `/search?${params.toString()}`
    );

    return response.tracks.items;
  }

  // Search tracks by mood/genre
  async searchTracksByMood(mood: string, limit: number = 20): Promise<SpotifyTrack[]> {
    // Map moods to search queries
    const moodQueries: Record<string, string> = {
      happy: 'genre:pop happy upbeat',
      sad: 'genre:indie sad emotional',
      chill: 'genre:chill ambient',
      focus: 'genre:classical instrumental focus',
      romantic: 'genre:r&b romantic love',
      angry: 'genre:rock metal heavy',
      energetic: 'genre:electronic dance energetic',
      relaxed: 'genre:acoustic folk relaxed',
    };

    const query = moodQueries[mood.toLowerCase()] || mood;
    return this.searchTracks(query, limit);
  }

  // Get track by ID
  async getTrack(trackId: string): Promise<SpotifyTrack> {
    return this.apiRequest<SpotifyTrack>(`/tracks/${trackId}`);
  }

  // Play track on user's device (requires active device)
  async playTrack(trackUri: string, deviceId?: string): Promise<void> {
    const body: { uris: string[]; device_id?: string } = {
      uris: [trackUri],
    };

    if (deviceId) {
      body.device_id = deviceId;
    }

    await this.apiRequest('/me/player/play', {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  // Get user's available devices
  async getDevices(): Promise<SpotifyDevice[]> {
    const response = await this.apiRequest<{ devices: SpotifyDevice[] }>('/me/player/devices');
    return response.devices;
  }

  // Pause playback
  async pausePlayback(deviceId?: string): Promise<void> {
    const url = deviceId ? `/me/player/pause?device_id=${deviceId}` : '/me/player/pause';
    await this.apiRequest(url, {
      method: 'PUT',
    });
  }

  // Resume playback
  async resumePlayback(deviceId?: string): Promise<void> {
    const url = deviceId ? `/me/player/play?device_id=${deviceId}` : '/me/player/play';
    await this.apiRequest(url, {
      method: 'PUT',
    });
  }

  // Logout - clear tokens
  logout() {
    this.clearTokens();
  }

  private clearTokens() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('spotify_access_token');
      localStorage.removeItem('spotify_refresh_token');
      localStorage.removeItem('spotify_token_expiry');
    }
    this.accessToken = null;
    this.refreshToken = null;
    this.tokenExpiry = 0;
  }
}

export const spotifyApi = new SpotifyAPI();
spotifyApi.init();
