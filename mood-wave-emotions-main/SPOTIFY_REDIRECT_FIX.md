# Fix: INVALID_CLIENT - Insecure redirect URI

This error means the redirect URI in your Spotify Dashboard doesn't match what your app is sending.

## ✅ Current Configuration

Your `.env` file has:
```
VITE_SPOTIFY_REDIRECT_URI=https://localhost:5174/spotify-callback
```

## 🔧 Fix Steps

### Step 1: Check Your App Port

1. Look at your terminal where `npm run dev` is running
2. Find the line that says: `➜  Local:   https://localhost:XXXX/`
3. Note the port number (XXXX)

### Step 2: Update Spotify Dashboard

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click on your app
3. Click **"Edit Settings"**
4. Under **"Redirect URIs"**, make sure you have EXACTLY:
   ```
   https://localhost:5174/spotify-callback
   ```
   (Replace 5174 with your actual port if different)

### Step 3: Verify Exact Match

The redirect URI must match EXACTLY:
- ✅ Protocol: `https://` (not `http://`)
- ✅ Domain: `localhost` (not `127.0.0.1`)
- ✅ Port: `5174` (or whatever port your app uses)
- ✅ Path: `/spotify-callback` (exact path, no trailing slash)

### Step 4: Common Mistakes to Avoid

❌ **Wrong:**
- `http://localhost:5174/spotify-callback` (HTTP instead of HTTPS)
- `https://127.0.0.1:5174/spotify-callback` (IP instead of localhost)
- `https://localhost:5174/spotify-callback/` (trailing slash)
- `https://localhost:8080/spotify-callback` (wrong port)

✅ **Correct:**
- `https://localhost:5174/spotify-callback` (exact match)

### Step 5: Update .env if Port Changed

If your app is running on a different port (check terminal), update `.env`:

```env
VITE_SPOTIFY_REDIRECT_URI=https://localhost:XXXX/spotify-callback
```
(Replace XXXX with your actual port)

### Step 6: Restart and Test

1. **Save** the redirect URI in Spotify Dashboard
2. **Restart** your dev server:
   ```bash
   # Stop with Ctrl+C, then:
   npm run dev
   ```
3. **Clear browser cache** or use incognito mode
4. **Try connecting** to Spotify again

## 🔍 Verify Everything Matches

Make sure these THREE places all have the SAME redirect URI:

1. **Spotify Dashboard** → Redirect URIs
2. **.env file** → `VITE_SPOTIFY_REDIRECT_URI`
3. **App URL** → The port your app is running on

## ⚠️ Important Notes

- The redirect URI is **case-sensitive**
- No trailing slashes
- Must use `https://` (not `http://`)
- Must use `localhost` (not `127.0.0.1`)
- Port must match exactly

## ✅ After Fixing

Once everything matches, the error should be gone and Spotify authentication should work!
