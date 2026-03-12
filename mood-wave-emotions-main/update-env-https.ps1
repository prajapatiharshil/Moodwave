# PowerShell script to update .env file for HTTPS
Write-Host "🔒 Updating .env file for HTTPS..." -ForegroundColor Cyan

$envPath = ".env"

if (Test-Path $envPath) {
    $content = Get-Content $envPath -Raw
    
    # Update redirect URI to HTTPS
    $content = $content -replace 'VITE_SPOTIFY_REDIRECT_URI=http://localhost:8080/spotify-callback', 'VITE_SPOTIFY_REDIRECT_URI=https://localhost:8080/spotify-callback'
    
    Set-Content -Path $envPath -Value $content -NoNewline
    
    Write-Host "✅ Updated .env file to use HTTPS" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Your redirect URI is now: https://localhost:8080/spotify-callback" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "⚠️  Important: When you first run 'npm run dev', your browser will show a security warning." -ForegroundColor Yellow
    Write-Host "   This is normal for self-signed certificates. Click 'Advanced' → 'Proceed to localhost'" -ForegroundColor Yellow
} else {
    Write-Host "❌ .env file not found. Please create it first." -ForegroundColor Red
}
