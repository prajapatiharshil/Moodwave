# Next Steps - Get Started Now! 🚀

Welcome! Follow these steps to get your MoodWave app running with Spotify and YouTube Music integration.

## 🎯 Quick Setup (5 minutes)

### Step 1: Create Environment File

**Option A: Use the setup script (Recommended)**
```bash
# Windows PowerShell
.\setup-env.ps1

# Mac/Linux
chmod +x setup-env.sh
./setup-env.sh
```

**Option B: Manual setup**
1. Create a file named `.env` in the root directory
2. Copy the contents from the template below:

```env
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
```

### Step 2: Get API Credentials

#### Spotify (Recommended)
1. Visit: https://developer.spotify.com/dashboard
2. Click **"Create App"**
3. Set redirect URI: `http://localhost:8080/spotify-callback`
4. Copy your **Client ID** → Paste in `.env`

#### YouTube Music (Recommended)
1. Visit: https://console.cloud.google.com/
2. Create/select a project
3. Enable **YouTube Data API v3**
4. Create an **API Key**
5. Copy the key → Paste in `.env`

> 💡 **Tip**: You can use the app without APIs (it will use mock tracks), but real music playback requires at least one API configured.

### Step 3: Install & Run

```bash
# Install dependencies
npm install

# Verify setup
npm run check-setup

# Start the app
npm run dev
```

### Step 4: Open in Browser

Visit: **http://localhost:8080**

## ✅ Verify Everything Works

1. **Select a Mood** - Click any mood button (Happy, Sad, Chill, etc.)
2. **Choose Provider** - Click the provider selector in the navbar:
   - **Spotify**: Click to authenticate (if configured)
   - **YouTube**: Should work automatically (if API key is set)
   - **Local**: Always works (mock tracks)
3. **Play Music** - Click any track to start playing

## 📋 Setup Checklist

- [ ] Created `.env` file
- [ ] Added Spotify Client ID (optional)
- [ ] Added YouTube API Key (optional)
- [ ] Ran `npm install`
- [ ] Ran `npm run check-setup` (all checks pass)
- [ ] Started dev server: `npm run dev`
- [ ] Opened http://localhost:8080
- [ ] Selected a mood and saw tracks
- [ ] Connected Spotify (if configured)
- [ ] Tested music playback

## 🆘 Troubleshooting

### "Cannot find module" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Spotify authentication fails
- Check that redirect URI in `.env` matches Spotify dashboard exactly
- Clear browser cache and localStorage
- Make sure you're using `http://localhost:8080` (not https)

### YouTube API errors
- Verify API key is correct
- Check that YouTube Data API v3 is enabled
- Monitor quota in Google Cloud Console

### App won't start
- Check Node.js version: `node --version` (should be 18+)
- Check if port 8080 is available
- Try: `npm run dev -- --port 3000`

## 📚 Documentation

- **QUICK_START.md** - Fast setup guide
- **SETUP.md** - Detailed API setup instructions
- **README.md** - Full project documentation

## 🎉 What's Next?

Once everything is working:

1. **Explore the App**
   - Try different moods
   - Switch between providers
   - Test the music player controls

2. **Customize**
   - Modify mood configurations
   - Add new moods
   - Customize the UI

3. **Deploy**
   - Build for production: `npm run build`
   - Deploy to Vercel, Netlify, or your preferred platform
   - Update redirect URIs for production domain

## 💡 Pro Tips

- **Start without APIs**: The app works with mock tracks, so you can test the UI first
- **Use one API at a time**: You don't need both Spotify and YouTube - one is enough
- **Check setup**: Run `npm run check-setup` anytime to verify configuration
- **Read the docs**: Check SETUP.md for detailed API setup instructions

## 🎵 Ready to Rock?

Run this command to get started:
```bash
npm run dev
```

Then open http://localhost:8080 and enjoy your mood-based music experience! 🎧

---

**Need help?** Check the troubleshooting section or review the detailed guides in SETUP.md
