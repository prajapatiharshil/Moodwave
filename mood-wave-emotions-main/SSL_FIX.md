# SSL Certificate Fix

I've installed and configured the `@vitejs/plugin-basic-ssl` plugin to properly handle SSL certificates for local development.

## ✅ What's Fixed

- Installed `@vitejs/plugin-basic-ssl` plugin
- Updated `vite.config.ts` to use the plugin
- This will generate proper self-signed certificates that browsers can accept

## 🔄 Next Steps

1. **Stop the current dev server** (if running):
   - Press `Ctrl + C` in the terminal

2. **Restart the dev server:**
   ```bash
   npm run dev
   ```

3. **Clear browser cache** (important):
   - Open browser settings
   - Clear browsing data/cache
   - Or try in an incognito/private window

4. **Access the app:**
   - Go to: `https://localhost:5174` (or whatever port Vite shows)
   - You should see a certificate warning (this is normal)
   - Click "Advanced" → "Proceed to localhost"

## ⚠️ If You Still See SSL Errors

### Option 1: Try Different Browser
- Chrome/Edge might be stricter
- Try Firefox or another browser

### Option 2: Accept Certificate Manually
1. Click "Advanced" on the error page
2. Look for "Proceed to localhost" or similar option
3. Click it to accept the certificate

### Option 3: Use HTTP Instead (Not Recommended)
If HTTPS continues to cause issues, you can temporarily use HTTP, but you'll need to:
- Update Spotify Dashboard to accept HTTP (might not work)
- Change `vite.config.ts` to remove `https: true`
- Update `.env` to use `http://` instead of `https://`

**Note:** Spotify Dashboard might require HTTPS, so this may not work.

## ✅ Expected Behavior

After restarting with the SSL plugin:
- First visit: Browser shows certificate warning → Click "Advanced" → "Proceed"
- Subsequent visits: Should work normally (browser remembers the certificate)

The plugin generates certificates that are more compatible with modern browsers than Vite's default HTTPS setup.
