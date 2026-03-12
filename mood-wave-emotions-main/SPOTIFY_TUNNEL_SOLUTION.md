# Solution: Use ngrok for Spotify OAuth

Since Spotify Dashboard won't accept `http://localhost`, we'll use **ngrok** to create a secure HTTPS tunnel to your local app.

## 🚀 Quick Setup with ngrok

### Step 1: Install ngrok

**Option A: Download**
1. Go to https://ngrok.com/download
2. Download for Windows
3. Extract the `ngrok.exe` file
4. Add it to your PATH or place it in your project folder

**Option B: Using Chocolatey (if you have it)**
```powershell
choco install ngrok
```

**Option C: Using npm (easiest)**
```bash
npm install -g ngrok
```

### Step 2: Start Your App

Make sure your app is running:
```bash
npm run dev
```

Note the port (should be 5174 or similar).

### Step 3: Create ngrok Tunnel

Open a **new terminal** and run:
```bash
ngrok http 5174
```

(Replace 5174 with your actual port)

### Step 4: Copy the HTTPS URL

ngrok will show something like:
```
Forwarding  https://abc123.ngrok.io -> http://localhost:5174
```

Copy the **HTTPS URL** (e.g., `https://abc123.ngrok.io`)

### Step 5: Update Spotify Dashboard

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Edit your app settings
3. Add redirect URI:
   ```
   https://abc123.ngrok.io/spotify-callback
   ```
   (Use your actual ngrok URL)
4. Save

### Step 6: Update .env File

Update your `.env` file:
```env
VITE_SPOTIFY_REDIRECT_URI=https://abc123.ngrok.io/spotify-callback
```
(Use your actual ngrok URL)

### Step 7: Restart App and Test

1. Restart your dev server
2. Access your app via the ngrok URL: `https://abc123.ngrok.io`
3. Try connecting to Spotify

## ⚠️ Important Notes

- **ngrok URL changes** each time you restart ngrok (unless you have a paid plan)
- You'll need to **update Spotify Dashboard** and `.env` each time
- Keep **both terminals open**: one for `npm run dev`, one for `ngrok`

## 🔄 Alternative: Use a Fixed ngrok Domain (Free)

1. Sign up for free ngrok account: https://dashboard.ngrok.com/signup
2. Get your authtoken from dashboard
3. Run: `ngrok config add-authtoken YOUR_TOKEN`
4. Use a fixed domain: `ngrok http 5174 --domain=your-domain.ngrok-free.app`

This way the URL stays the same!

## ✅ This Will Work!

ngrok creates a real HTTPS URL that Spotify will accept, tunneling to your local app.
