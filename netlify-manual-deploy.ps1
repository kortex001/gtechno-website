# Manual Netlify Deploy (Windows Fix)

Write-Host "`n🚀 Netlify Manual Deploy`n" -ForegroundColor Cyan

# Create a standalone build directory
Write-Host "📦 Creating standalone build..." -ForegroundColor Yellow

# Copy .next to a deploy folder
if (Test-Path "deploy") {
    Remove-Item -Recurse -Force deploy
}

New-Item -ItemType Directory -Path "deploy" | Out-Null
Copy-Item -Recurse -Force ".next\*" "deploy\"

Write-Host "✅ Build ready`n" -ForegroundColor Green

# Deploy using netlify CLI with the deploy folder
Write-Host "🚀 Deploying to Netlify...`n" -ForegroundColor Cyan

netlify deploy --prod --dir=deploy

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ DEPLOYMENT SUCCESSFUL!" -ForegroundColor Green
    Write-Host "🌐 Site: https://gtechno-website.netlify.app`n" -ForegroundColor Cyan
    
    # Cleanup
    Remove-Item -Recurse -Force deploy
} else {
    Write-Host "`n❌ Deployment failed" -ForegroundColor Red
}
