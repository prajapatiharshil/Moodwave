# PowerShell script to set up .env file
# Run this script: .\setup-env.ps1

Write-Host "🚀 MoodWave Environment Setup" -ForegroundColor Cyan
Write-Host ""

# Check if .env already exists
if (Test-Path ".env") {
    Write-Host "⚠️  .env file already exists!" -ForegroundColor Yellow
    $overwrite = Read-Host "Do you want to overwrite it? (y/N)"
    if ($overwrite -ne "y" -and $overwrite -ne "Y") {
        Write-Host "❌ Setup cancelled. Existing .env file preserved." -ForegroundColor Red
        exit
    }
}

# Create .env file
$envContent = @"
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
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8

Write-Host "✅ .env file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Open .env file in a text editor"
Write-Host "   2. Replace 'your_spotify_client_id_here' with your Spotify Client ID"
Write-Host "   3. Replace 'your_youtube_api_key_here' with your YouTube API key"
Write-Host ""
Write-Host "📚 For detailed instructions, see:" -ForegroundColor Cyan
Write-Host "   - QUICK_START.md (quick setup guide)"
Write-Host "   - SETUP.md (detailed setup guide)"
Write-Host ""
Write-Host "🔍 Run 'npm run check-setup' to verify your configuration" -ForegroundColor Yellow
