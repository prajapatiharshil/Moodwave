#!/usr/bin/env node

/**
 * Setup Verification Script
 * Checks if your environment is configured correctly
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking MoodWave setup...\n');

const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

let hasEnv = false;
let envContent = {};

// Check if .env file exists
if (fs.existsSync(envPath)) {
  hasEnv = true;
  console.log('✅ .env file found\n');
  
  // Read .env file
  const envText = fs.readFileSync(envPath, 'utf8');
  const lines = envText.split('\n');
  
  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        envContent[key.trim()] = valueParts.join('=').trim();
      }
    }
  });
} else {
  console.log('❌ .env file not found');
  console.log('   → Create it by copying .env.example:\n');
  console.log('   Windows: Copy-Item .env.example .env');
  console.log('   Mac/Linux: cp .env.example .env\n');
}

// Check Spotify configuration
console.log('📱 Spotify Configuration:');
if (envContent.VITE_SPOTIFY_CLIENT_ID && envContent.VITE_SPOTIFY_CLIENT_ID !== 'your_spotify_client_id_here') {
  console.log('   ✅ Client ID is set');
} else {
  console.log('   ⚠️  Client ID not configured');
  console.log('      → Get it from: https://developer.spotify.com/dashboard');
}

if (envContent.VITE_SPOTIFY_REDIRECT_URI && envContent.VITE_SPOTIFY_REDIRECT_URI.includes('localhost:8080')) {
  console.log('   ✅ Redirect URI is configured');
} else {
  console.log('   ⚠️  Redirect URI should be: http://localhost:8080/spotify-callback');
}

// Check YouTube configuration
console.log('\n📺 YouTube Configuration:');
if (envContent.VITE_YOUTUBE_API_KEY && envContent.VITE_YOUTUBE_API_KEY !== 'your_youtube_api_key_here') {
  console.log('   ✅ API Key is set');
} else {
  console.log('   ⚠️  API Key not configured');
  console.log('      → Get it from: https://console.cloud.google.com/apis/credentials');
}

// Check node_modules
console.log('\n📦 Dependencies:');
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('   ✅ node_modules found');
} else {
  console.log('   ❌ node_modules not found');
  console.log('      → Run: npm install');
}

// Summary
console.log('\n' + '='.repeat(50));
console.log('📋 Summary:');
console.log('='.repeat(50));

const allGood = 
  hasEnv &&
  envContent.VITE_SPOTIFY_CLIENT_ID && 
  envContent.VITE_SPOTIFY_CLIENT_ID !== 'your_spotify_client_id_here' &&
  envContent.VITE_YOUTUBE_API_KEY && 
  envContent.VITE_YOUTUBE_API_KEY !== 'your_youtube_api_key_here';

if (allGood) {
  console.log('✅ Everything looks good! You can run: npm run dev');
} else {
  console.log('⚠️  Some configuration is missing.');
  console.log('   → See QUICK_START.md for setup instructions');
  console.log('   → See SETUP.md for detailed guide');
}

console.log('\n');
