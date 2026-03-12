# Quick Start Guide 🚀

Get your MoodWave app running with Spotify and YouTube Music in 5 minutes!

## Step 1: Copy Environment File

```bash
# Windows PowerShell
Copy-Item .env.example .env

# Or manually create .env file and copy the contents from .env.example
```

## Step 2: Get Spotify API Credentials (Optional but Recommended)

### Quick Setup:
1. Go to https://developer.spotify.com/dashboard
2. Click **"Create App"**
3. Fill in:
   - App name: `MoodWave`
   - Redirect URI: `http://localhost:8080/spotify-callback`
4. Copy your **Client ID**
5. Paste it in `.env` file:
   ```
   VITE_SPOTIFY_CLIENT_ID=paste_your_client_id_here
   ```

## Step 3: Get YouTube API Key (Optional but Recommended)

### Quick Setup:
1. Go to https://console.cloud.google.com/
2. Create a new project (or select existing)
3. Enable **YouTube Data API v3**:
   - Go to "APIs & Services" → "Library"
   - Search "YouTube Data API v3"
   - Click "Enable"
4. Create API Key:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the key
5. Paste it in `.env` file:
   ```
   VITE_YOUTUBE_API_KEY=paste_your_api_key_here
   ```

## Step 4: Install & Run

```bash
# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

## Step 5: Test the App

1. Open http://localhost:8080 in your browser
2. Select a mood (Happy, Sad, Chill, etc.)
3. Choose a music provider:
   - **Spotify**: Click to connect (requires Spotify account)
   - **YouTube Music**: Works automatically if API key is set
   - **Local**: Works without any setup (mock tracks)

## ✅ You're Done!

The app is now running! You can:
- Select different moods to get curated playlists
- Switch between music providers
- Play tracks from Spotify or YouTube
- Control playback with the music player at the bottom

## Troubleshooting

### App won't start?
- Make sure Node.js is installed: `node --version`
- Try deleting `node_modules` and running `npm install` again

### Spotify not working?
- Check that your Client ID is correct in `.env`
- Make sure redirect URI matches exactly: `http://localhost:8080/spotify-callback`
- Clear browser cache and try again

### YouTube not working?
- Verify your API key is correct
- Check that YouTube Data API v3 is enabled in Google Cloud Console
- Check browser console for error messages

### Need more help?
- See `SETUP.md` for detailed setup instructions
- See `README.md` for full documentation

## What's Next?

- 🎵 Connect your Spotify account for full music playback
- 📺 Set up YouTube API for music video playback
- 🎨 Customize the app to your liking
- 🚀 Deploy to production when ready

Happy listening! 🎧
