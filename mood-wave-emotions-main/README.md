# MoodWave - Music Player with Mood-Based Playlists

A beautiful, modern music player application that suggests playlists based on your current mood. Integrated with Spotify and YouTube Music APIs for real music playback.

## Features

- 🎵 **Mood-Based Playlists** - Select your mood and get curated playlists
- 🎧 **Spotify Integration** - Connect your Spotify account and play music directly
- 📺 **YouTube Music** - Search and play music from YouTube
- 🎨 **Beautiful UI** - Modern, glassmorphic design with smooth animations
- 📱 **Responsive** - Works seamlessly on desktop and mobile devices
- 🎯 **Multiple Moods** - Happy, Sad, Chill, Focus, Romantic, Angry, Energetic, Relaxed

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Spotify Developer Account (for Spotify integration)
- Google Cloud Console Account (for YouTube API)

### Installation

1. **Clone the repository**
```sh
git clone <YOUR_GIT_URL>
cd mood-wave-emotions-main
```

2. **Install dependencies**
```sh
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
# Spotify API Configuration
# Get your credentials from: https://developer.spotify.com/dashboard
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback

# YouTube Data API v3 Configuration
# Get your API key from: https://console.cloud.google.com/apis/credentials
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

### Setting up Spotify API

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Copy your **Client ID**
4. Add `http://localhost:8080/spotify-callback` to your app's **Redirect URIs**
5. Add the Client ID to your `.env` file

**Note**: For production, you'll need a backend server to handle the token exchange securely. The current implementation works for development but requires a backend proxy for production use.

### Setting up YouTube API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **YouTube Data API v3**
4. Go to **Credentials** and create an **API Key**
5. (Optional) Restrict the API key to YouTube Data API v3 for security
6. Add the API key to your `.env` file

### Running the Application

```sh
npm run dev
```

The app will be available at `http://localhost:8080`

## Usage

1. **Select a Mood** - Click on one of the mood options on the homepage
2. **Choose Music Provider** - Use the provider selector in the navbar to choose between:
   - **Spotify** - Requires authentication (click to connect)
   - **YouTube Music** - Works with API key
   - **Local** - Uses mock/placeholder tracks
3. **Play Music** - Click on any track to start playing
4. **Control Playback** - Use the music player at the bottom to control playback

## Project Structure

```
src/
├── components/          # React components
│   ├── MusicPlayer.tsx      # Main music player component
│   ├── PlaylistSection.tsx   # Playlist display
│   ├── MusicProviderSelector.tsx  # Provider selection
│   └── ui/              # shadcn-ui components
├── services/            # API services
│   ├── spotifyApi.ts    # Spotify Web API integration
│   ├── youtubeApi.ts    # YouTube Data API integration
│   └── musicService.ts  # Unified music service
├── contexts/            # React contexts
│   └── MoodContext.tsx  # Mood state management
└── pages/              # Page components
    ├── Index.tsx
    └── SpotifyCallback.tsx  # OAuth callback handler
```

## Technologies Used

- **Vite** - Build tool and dev server
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn-ui** - UI components
- **Framer Motion** - Animations
- **Spotify Web API** - Music streaming
- **YouTube Data API v3** - Video/music search
- **Axios** - HTTP client

## Development

```sh
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

## Important Notes

### Spotify Integration

- The current implementation uses the Authorization Code flow
- For production, you'll need a backend server to securely exchange the authorization code for tokens
- Consider using serverless functions (Vercel, Netlify) for the token exchange endpoint
- The redirect URI must match exactly what's configured in your Spotify app

### YouTube API

- YouTube Data API v3 has quota limits (10,000 units per day by default)
- Each search request costs ~100 units
- Consider implementing caching to reduce API calls
- For production, monitor your quota usage

## Troubleshooting

### Spotify authentication not working
- Check that your redirect URI matches exactly in Spotify dashboard
- Ensure `VITE_SPOTIFY_CLIENT_ID` is set correctly
- Check browser console for errors

### YouTube API errors
- Verify your API key is correct
- Check that YouTube Data API v3 is enabled
- Monitor quota usage in Google Cloud Console

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
