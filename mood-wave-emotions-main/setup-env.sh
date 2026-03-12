#!/bin/bash
# Bash script to set up .env file
# Run this script: chmod +x setup-env.sh && ./setup-env.sh

echo "🚀 MoodWave Environment Setup"
echo ""

# Check if .env already exists
if [ -f ".env" ]; then
    echo "⚠️  .env file already exists!"
    read -p "Do you want to overwrite it? (y/N): " overwrite
    if [ "$overwrite" != "y" ] && [ "$overwrite" != "Y" ]; then
        echo "❌ Setup cancelled. Existing .env file preserved."
        exit
    fi
fi

# Create .env file
cat > .env << 'EOF'
# Spotify API Configuration
# Get your credentials from: https://developer.spotify.com/dashboard
# 1. Create a new app in Spotify Developer Dashboard
# 2. Add redirect URI: http://localhost:8080/spotify-callback
# 3. Copy your Client ID here
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id_here
VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback

# YouTube Data API v3 Configuration
# Get your API key from: https://console.cloud.google.com/apis/credentials
# 1. Create a project in Google Cloud Console
# 2. Enable YouTube Data API v3
# 3. Create an API key
# 4. Copy your API key here
VITE_YOUTUBE_API_KEY=your_youtube_api_key_here
EOF

echo "✅ .env file created successfully!"
echo ""
echo "📝 Next steps:"
echo "   1. Open .env file in a text editor"
echo "   2. Replace 'your_spotify_client_id_here' with your Spotify Client ID"
echo "   3. Replace 'your_youtube_api_key_here' with your YouTube API key"
echo ""
echo "📚 For detailed instructions, see:"
echo "   - QUICK_START.md (quick setup guide)"
echo "   - SETUP.md (detailed setup guide)"
echo ""
echo "🔍 Run 'npm run check-setup' to verify your configuration"
