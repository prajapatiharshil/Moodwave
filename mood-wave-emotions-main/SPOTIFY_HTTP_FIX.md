# Fix: Use HTTP Instead of HTTPS for Spotify

Spotify's OAuth service **does not accept** `https://localhost` redirect URIs, even though the dashboard might show HTTPS options. For local development, you **must use** `http://localhost`.

## ✅ What I've Changed

1. **Updated `.env`** - Changed redirect URI to `http://localhost:5174/spotify-callback`
2. **Updated `vite.config.ts`** - Disabled HTTPS (changed to HTTP)

## 🔧 Update Spotify Dashboard

**Important:** You need to update your Spotify Dashboard:

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click on your app → **"Edit Settings"**
3. Under **"Redirect URIs"**, **remove** any HTTPS entries
4. **Add** this exact URI:
   ```
   http://localhost:5174/spotify-callback
   ```
5. Click **"Add"** and **"Save"**

## ⚠️ Important Notes

- Spotify **requires** `http://localhost` (not `https://`) for local development
- The dashboard might show warnings about HTTP, but **this is required** for localhost
- For production, you'll use HTTPS with your real domain

## 🔄 Restart Your App

1. **Stop** the dev server (`Ctrl + C`)
2. **Restart** it:
   ```bash
   npm run dev
   ```
3. The app will now run on: `http://localhost:5174` (HTTP, not HTTPS)
4. **Try connecting to Spotify again**

## ✅ Verify

Make sure these match:
- **Spotify Dashboard:** `http://localhost:5174/spotify-callback`
- **.env file:** `VITE_SPOTIFY_REDIRECT_URI=http://localhost:5174/spotify-callback`
- **App URL:** `http://localhost:5174` (check terminal output)

After updating the Spotify Dashboard and restarting, the error should be resolved!
