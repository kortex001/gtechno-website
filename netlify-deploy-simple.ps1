# Simple Netlify Deploy (Bina Database Ke)

Write-Host "`n🚀 Netlify Deployment (Simple Mode)" -ForegroundColor Cyan
Write-Host "====================================`n" -ForegroundColor Cyan

# Check Netlify CLI
$netlifyInstalled = Get-Command netlify -ErrorAction SilentlyContinue
if (-not $netlifyInstalled) {
    Write-Host "📦 Installing Netlify CLI..." -ForegroundColor Yellow
    npm install -g netlify-cli
}

Write-Host "✅ Netlify CLI ready`n" -ForegroundColor Green

# Login
Write-Host "🔐 Netlify login..." -ForegroundColor Yellow
netlify login

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Login failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Login successful`n" -ForegroundColor Green

# Build
Write-Host "🏗️  Building project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build successful`n" -ForegroundColor Green

# Deploy
Write-Host "🚀 Deploying to Netlify..." -ForegroundColor Cyan
netlify deploy --prod

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Deployment successful!" -ForegroundColor Green
    Write-Host "🌐 Your site is live!`n" -ForegroundColor Cyan
} else {
    Write-Host "`n❌ Deployment failed!" -ForegroundColor Red
    exit 1
}
