# Port 8081 Configuration

Your app is now configured to use **port 8081** instead of 8080 because port 8080 was already in use.

## ✅ What's Been Updated

1. **Vite Config** - Changed to port 8081
2. **.env File** - Updated redirect URI to use port 8081

## 🔧 Update Spotify Dashboard

**Important:** You need to update your Spotify app settings:

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Open your app settings
3. Update the redirect URI to:
   ```
   https://localhost:8081/spotify-callback
   ```
4. Save the changes

## 🚀 Running the App

```bash
npm run dev
```

The app will now run on: **https://localhost:8081**

## ⚠️ Important Notes

- **Use port 8081 everywhere:**
  - Spotify Dashboard: `https://localhost:8081/spotify-callback`
  - Browser URL: `https://localhost:8081`
  - `.env` file: Already updated ✅

- **Accept the certificate warning** when you first open the app (normal for self-signed certificates)

## 🔄 Want to Use Port 8080 Instead?

If you prefer to use port 8080, you need to:

1. **Stop the process using port 8080:**
   ```powershell
   # Find what's using port 8080
   netstat -ano | findstr :8080
   
   # Kill the process (replace PID with the actual process ID)
   taskkill /PID <PID> /F
   ```

2. **Update vite.config.ts** - Change port back to 8080
3. **Update .env** - Change redirect URI back to port 8080
4. **Update Spotify Dashboard** - Change redirect URI back to port 8080

## ✅ Current Configuration

- **Port:** 8081
- **Protocol:** HTTPS
- **URL:** https://localhost:8081
- **Redirect URI:** https://localhost:8081/spotify-callback

Everything is configured and ready to use!
