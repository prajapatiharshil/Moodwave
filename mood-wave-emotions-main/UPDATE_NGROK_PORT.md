# Update ngrok for New Port

Your app port changed. Here's how to fix it:

## 🔍 Step 1: Check Your Current Port

Look at your terminal where `npm run dev` is running. You should see:
```
➜  Local:   http://localhost:XXXX/
```

Note the port number (XXXX).

## 🔧 Step 2: Update ngrok

1. **Stop the current ngrok** (if running):
   - Go to the terminal where ngrok is running
   - Press `Ctrl + C`

2. **Start ngrok with the new port:**
   ```bash
   ngrok http XXXX
   ```
   (Replace XXXX with your actual port number)

3. **Copy the new ngrok URL** (the HTTPS one)

## 📝 Step 3: Update Spotify Dashboard

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Edit your app settings
3. Update the redirect URI to:
   ```
   https://YOUR-NEW-NGROK-URL.ngrok-free.app/spotify-callback
   ```
4. Save

## 🔄 Step 4: Update .env File

Update your `.env` file:
```env
VITE_SPOTIFY_REDIRECT_URI=https://YOUR-NEW-NGROK-URL.ngrok-free.app/spotify-callback
```

## ✅ Step 5: Restart and Test

1. Make sure your dev server is running
2. Make sure ngrok is running with the correct port
3. Access your app via the ngrok URL
4. Try connecting to Spotify

## 💡 Tip: Use Fixed ngrok Domain

To avoid updating every time, sign up for a free ngrok account and use a fixed domain:
1. Sign up: https://dashboard.ngrok.com/signup
2. Get authtoken from dashboard
3. Run: `ngrok config add-authtoken YOUR_TOKEN`
4. Use: `ngrok http XXXX --domain=your-name.ngrok-free.app`

This way the URL stays the same even if you restart ngrok!
