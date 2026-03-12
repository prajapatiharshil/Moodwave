# HTTPS Setup for Local Development

Since Spotify Dashboard requires HTTPS redirect URIs, we've configured the app to use HTTPS locally.

## ✅ What's Been Configured

1. **Vite HTTPS Enabled** - The dev server now runs on `https://localhost:8080`
2. **Self-Signed Certificate** - Vite automatically generates a certificate for localhost

## 🔧 Setup Steps

### Step 1: Update Your .env File

Run this PowerShell script to update your redirect URI:
```powershell
.\update-env-https.ps1
```

Or manually update your `.env` file:
```env
VITE_SPOTIFY_REDIRECT_URI=https://localhost:8080/spotify-callback
```

### Step 2: Update Spotify Dashboard

1. Go to your Spotify app settings
2. Add/Update redirect URI to: `https://localhost:8080/spotify-callback`
3. Save the changes

### Step 3: Start the App

```bash
npm run dev
```

### Step 4: Accept the Security Warning

When you first open `https://localhost:8080`, your browser will show a security warning because we're using a self-signed certificate. This is **normal and safe** for local development.

**To proceed:**
- **Chrome/Edge**: Click "Advanced" → "Proceed to localhost (unsafe)"
- **Firefox**: Click "Advanced" → "Accept the Risk and Continue"
- **Safari**: Click "Show Details" → "visit this website"

## 🔒 Why This Works

- Self-signed certificates are safe for localhost (not exposed to internet)
- Vite automatically generates and manages the certificate
- Spotify accepts `https://localhost` for development
- No additional tools or configuration needed

## ⚠️ Important Notes

1. **Browser Warning is Normal**: You'll see a security warning each time - this is expected
2. **Use HTTPS Everywhere**: Make sure both `.env` and Spotify Dashboard use `https://`
3. **Port Must Match**: The port (8080) must match in all places
4. **First Time Only**: After accepting the certificate once, browsers usually remember it

## 🐛 Troubleshooting

### "Your connection is not private" error
- Click "Advanced" and proceed anyway
- This is normal for self-signed certificates

### Certificate errors
- Clear browser cache and try again
- Try a different browser
- Restart the dev server: `npm run dev`

### Spotify still not working
- Verify redirect URI matches exactly: `https://localhost:8080/spotify-callback`
- Check that both `.env` and Spotify Dashboard use HTTPS
- Clear browser localStorage and try again

## ✅ Verification

After setup, verify:
1. App runs on `https://localhost:8080` (not http)
2. Spotify redirect URI is `https://localhost:8080/spotify-callback`
3. `.env` file has `https://localhost:8080/spotify-callback`
4. You can access the app (after accepting certificate warning)

## 🚀 You're Ready!

Once everything is configured:
1. Start the app: `npm run dev`
2. Open `https://localhost:8080`
3. Accept the certificate warning
4. Try connecting to Spotify - it should work!
