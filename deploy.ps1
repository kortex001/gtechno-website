# G Techno Netlify Deployment Script (PowerShell)

Write-Host "🚀 G Techno Netlify Deployment Script" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if netlify CLI is installed
$netlifyInstalled = Get-Command netlify -ErrorAction SilentlyContinue
if (-not $netlifyInstalled) {
    Write-Host "❌ Netlify CLI is not installed." -ForegroundColor Red
    Write-Host "📦 Installing Netlify CLI..." -ForegroundColor Yellow
    npm install -g netlify-cli
}

Write-Host "✅ Netlify CLI is ready" -ForegroundColor Green
Write-Host ""

# Check if logged in
Write-Host "🔐 Checking Netlify authentication..." -ForegroundColor Yellow
$statusCheck = netlify status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "🔑 Please login to Netlify..." -ForegroundColor Yellow
    netlify login
}

Write-Host "✅ Authenticated with Netlify" -ForegroundColor Green
Write-Host ""

# Check for environment variables
Write-Host "🔍 Checking environment variables..." -ForegroundColor Yellow
$DATABASE_URL = ""
$SMTP_USER = ""
$SMTP_PASS = ""

if (Test-Path .env) {
    Write-Host "✅ Found .env file" -ForegroundColor Green
    
    $envContent = Get-Content .env
    foreach ($line in $envContent) {
        if ($line -match "^DATABASE_URL=(.+)$") {
            $DATABASE_URL = $matches[1]
            Write-Host "📊 DATABASE_URL found" -ForegroundColor Green
        }
        if ($line -match "^SMTP_USER=(.+)$") {
            $SMTP_USER = $matches[1]
        }
        if ($line -match "^SMTP_PASS=(.+)$") {
            $SMTP_PASS = $matches[1]
            Write-Host "📧 SMTP credentials found" -ForegroundColor Green
        }
    }
}

if (-not $DATABASE_URL) {
    Write-Host "⚠️  DATABASE_URL not found" -ForegroundColor Yellow
    $DATABASE_URL = Read-Host "Enter your DATABASE_URL"
}

if (-not $SMTP_USER) {
    $SMTP_USER = Read-Host "Enter your SMTP_USER (optional, press Enter to skip)"
    if ($SMTP_USER) {
        $SMTP_PASS = Read-Host "Enter your SMTP_PASS" -AsSecureString
        $SMTP_PASS = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($SMTP_PASS))
    }
}

Write-Host ""
Write-Host "🔧 Setting Netlify environment variables..." -ForegroundColor Yellow

# Set environment variables
netlify env:set DATABASE_URL "$DATABASE_URL"
Write-Host "✅ DATABASE_URL set" -ForegroundColor Green

if ($SMTP_USER) {
    netlify env:set SMTP_USER "$SMTP_USER"
    netlify env:set SMTP_PASS "$SMTP_PASS"
    Write-Host "✅ SMTP credentials set" -ForegroundColor Green
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "🏗️  Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Deploying to Netlify..." -ForegroundColor Cyan
    netlify deploy --prod
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Deployment successful!" -ForegroundColor Green
        Write-Host "🌐 Your site is now live!" -ForegroundColor Cyan
    } else {
        Write-Host "❌ Deployment failed. Check the errors above." -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "❌ Build failed. Please fix the errors and try again." -ForegroundColor Red
    exit 1
}
