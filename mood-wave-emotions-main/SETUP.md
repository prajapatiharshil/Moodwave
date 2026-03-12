# Setup Guide for Spotify and YouTube Music Integration

This guide will help you set up the Spotify and YouTube Music APIs for the MoodWave application.

## Quick Start

1. Copy the environment variables template:
```bash
# Create .env file in the root directory
cp .env.example .env
```

2. Fill in your API credentials (see below)

3. Install dependencies and run:
```bash
npm install
npm run dev
```

## Spotify API Setup

### Step 1: Create a Spotify App

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account
3. Click **"Create App"**
4. Fill in the app details:
   - **App name**: MoodWave (or any name you prefer)
   - **App description**: Music player with mood-based playlists
   - **Redirect URI**: `http://localhost:8080/spotify-callback`
   - **Website**: (optional) Your website URL
5. Accept the terms and click **"Save"**

### Step 2: Get Your Client ID

1. After creating the app, you'll see your **Client ID**
2. Copy this value
3. Add it to your `.env` file:
```env
VITE_SPOTIFY_CLIENT_ID=your_client_id_here
VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback
```

### Step 3: Configure Redirect URI

1. In your Spotify app settings, go to **"Edit Settings"**
2. Under **"Redirect URIs"**, add:
   - `http://localhost:8080/spotify-callback` (for development)
   - `https://yourdomain.com/spotify-callback` (for production)
3. Click **"Add"** and **"Save"**

### Important Notes for Spotify

- The app uses **PKCE (Proof Key for Code Exchange)** flow, which is secure for client-side apps
- No client secret is needed (this is the advantage of PKCE)
- For production, make sure to update the redirect URI to match your production domain

## YouTube Music API Setup

### Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **"Select a project"** → **"New Project"**
3. Enter a project name (e.g., "MoodWave")
4. Click **"Create"**

### Step 2: Enable YouTube Data API v3

1. In your project, go to **"APIs & Services"** → **"Library"**
2. Search for **"YouTube Data API v3"**
3. Click on it and press **"Enable"**

### Step 3: Create API Key

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"API Key"**
3. Copy the generated API key
4. (Recommended) Click **"Restrict Key"** to:
   - Restrict to **"YouTube Data API v3"**
   - Add HTTP referrers if needed
5. Add the key to your `.env` file:
```env
VITE_YOUTUBE_API_KEY=your_api_key_here
```

### Important Notes for YouTube

- YouTube Data API has a **daily quota** (10,000 units by default)
- Each search request costs ~100 units
- Monitor your usage in the Google Cloud Console
- Consider implementing caching to reduce API calls

## Environment Variables

Create a `.env` file in the root directory with:

```env
# Spotify API Configuration
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback

# YouTube Data API v3 Configuration
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

## Testing the Integration

### Test Spotify

1. Start the app: `npm run dev`
2. Click on the **Spotify** option in the provider selector (top navbar)
3. Click **"Connect to Spotify"**
4. Authorize the app in the popup
5. You should be redirected back and see a checkmark next to Spotify

### Test YouTube

1. Make sure `VITE_YOUTUBE_API_KEY` is set in your `.env`
2. Select a mood
3. Choose **YouTube Music** as the provider
4. Tracks should load automatically

## Troubleshooting

### Spotify Issues

**Problem**: "Invalid redirect URI"
- **Solution**: Make sure the redirect URI in your `.env` exactly matches the one in Spotify Dashboard (including http/https and port)

**Problem**: "Invalid client" error
- **Solution**: Check that your Client ID is correct and the app is not deleted

**Problem**: Token exchange fails
- **Solution**: Clear browser localStorage and try again. The app uses PKCE, so make sure you're using a modern browser.

### YouTube Issues

**Problem**: "API key not valid"
- **Solution**: Check that the API key is correct and YouTube Data API v3 is enabled

**Problem**: "Quota exceeded"
- **Solution**: You've hit the daily quota limit. Wait 24 hours or request a quota increase in Google Cloud Console

**Problem**: No results returned
- **Solution**: Check browser console for errors. The API might be rate-limited.

## Production Deployment

### For Spotify

1. Update the redirect URI in Spotify Dashboard to your production domain
2. Update `VITE_SPOTIFY_REDIRECT_URI` in your production environment variables
3. Make sure your production domain uses HTTPS (required by Spotify)

### For YouTube

1. Add your production domain to the API key restrictions (if you restricted it)
2. Monitor quota usage in Google Cloud Console
3. Consider implementing rate limiting and caching

## Security Best Practices

1. **Never commit `.env` file** to version control
2. **Restrict API keys** in production (especially YouTube)
3. **Use environment variables** for all sensitive data
4. **Enable HTTPS** in production (required for Spotify OAuth)
5. **Monitor API usage** to detect abuse

## Need Help?

- Spotify API Docs: https://developer.spotify.com/documentation/web-api
- YouTube API Docs: https://developers.google.com/youtube/v3
- Project Issues: Check the main README.md for troubleshooting
