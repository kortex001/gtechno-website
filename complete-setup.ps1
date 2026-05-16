# Complete Netlify Setup Script (Hindi)
# Ye script sab kuch automatically setup kar degi

Write-Host "`n" -NoNewline
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "   🚀 G Techno - Complete Netlify Setup" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "`n"

# Step 1: Check Node.js
Write-Host "📋 Step 1: Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "   ✅ Node.js installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "   ❌ Node.js nahi mila! Pehle Node.js install karo: https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Step 2: Check Dependencies
Write-Host "`n📋 Step 2: Checking dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "   ✅ Dependencies already installed" -ForegroundColor Green
} else {
    Write-Host "   📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✅ Dependencies installed successfully" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Installation failed!" -ForegroundColor Red
        exit 1
    }
}

# Step 3: Check .env file
Write-Host "`n📋 Step 3: Checking .env file..." -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "   ✅ .env file mil gayi" -ForegroundColor Green
    
    $envContent = Get-Content .env -Raw
    if ($envContent -match "DATABASE_URL=postgresql://") {
        Write-Host "   ✅ DATABASE_URL configured hai" -ForegroundColor Green
        $dbConfigured = $true
    } else {
        Write-Host "   ⚠️  DATABASE_URL sahi nahi hai" -ForegroundColor Yellow
        $dbConfigured = $false
    }
} else {
    Write-Host "   ❌ .env file nahi mili" -ForegroundColor Red
    $dbConfigured = $false
}

if (-not $dbConfigured) {
    Write-Host "`n" -NoNewline
    Write-Host "================================================" -ForegroundColor Yellow
    Write-Host "   ⚠️  DATABASE SETUP ZAROORI HAI!" -ForegroundColor Yellow
    Write-Host "================================================" -ForegroundColor Yellow
    Write-Host "`n"
    Write-Host "Aapko pehle database setup karna hoga:" -ForegroundColor White
    Write-Host "`n1. DATABASE_SETUP_HINDI.md file kholo" -ForegroundColor Cyan
    Write-Host "2. Neon.tech par jao aur database banao" -ForegroundColor Cyan
    Write-Host "3. Connection string copy karo" -ForegroundColor Cyan
    Write-Host "4. .env file banao aur usme paste karo" -ForegroundColor Cyan
    Write-Host "`n"
    
    $response = Read-Host "Kya aapne database setup kar liya? (y/n)"
    
    if ($response -eq "y" -or $response -eq "Y") {
        if (-not (Test-Path ".env")) {
            Write-Host "`nAbhi bhi .env file nahi mili. Kya aap abhi banana chahte ho? (y/n)" -ForegroundColor Yellow
            $createEnv = Read-Host
            
            if ($createEnv -eq "y" -or $createEnv -eq "Y") {
                Write-Host "`nApna DATABASE_URL paste karo:" -ForegroundColor Cyan
                $dbUrl = Read-Host
                
                @"
DATABASE_URL=$dbUrl
"@ | Out-File -FilePath ".env" -Encoding UTF8
                
                Write-Host "   ✅ .env file ban gayi!" -ForegroundColor Green
            } else {
                Write-Host "`n❌ .env file ke bina aage nahi badh sakte!" -ForegroundColor Red
                Write-Host "Pehle DATABASE_SETUP_HINDI.md padho aur database setup karo." -ForegroundColor Yellow
                exit 1
            }
        }
    } else {
        Write-Host "`n📖 Pehle database setup karo:" -ForegroundColor Yellow
        Write-Host "   1. DATABASE_SETUP_HINDI.md file kholo" -ForegroundColor Cyan
        Write-Host "   2. Instructions follow karo" -ForegroundColor Cyan
        Write-Host "   3. Phir se ye script run karo" -ForegroundColor Cyan
        Write-Host "`n"
        exit 0
    }
}

# Step 4: Test Database Connection
Write-Host "`n📋 Step 4: Testing database connection..." -ForegroundColor Yellow
Write-Host "   🔄 Database migration run kar rahe hain..." -ForegroundColor Cyan

$env:NODE_ENV = "development"
npm run db:push 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Database connection successful!" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Database migration mein problem hai" -ForegroundColor Yellow
    Write-Host "   Koi baat nahi, deployment ke time try karenge" -ForegroundColor Yellow
}

# Step 5: Build Test
Write-Host "`n📋 Step 5: Testing build..." -ForegroundColor Yellow
Write-Host "   🔄 Building project..." -ForegroundColor Cyan

npm run build 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Build successful!" -ForegroundColor Green
} else {
    Write-Host "   ❌ Build failed!" -ForegroundColor Red
    Write-Host "   Build errors ko fix karna hoga" -ForegroundColor Yellow
    exit 1
}

# Step 6: Netlify CLI Check
Write-Host "`n📋 Step 6: Checking Netlify CLI..." -ForegroundColor Yellow
$netlifyInstalled = Get-Command netlify -ErrorAction SilentlyContinue

if ($netlifyInstalled) {
    Write-Host "   ✅ Netlify CLI already installed" -ForegroundColor Green
} else {
    Write-Host "   📦 Installing Netlify CLI..." -ForegroundColor Yellow
    npm install -g netlify-cli
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   ✅ Netlify CLI installed!" -ForegroundColor Green
    } else {
        Write-Host "   ❌ Installation failed!" -ForegroundColor Red
        exit 1
    }
}

# Step 7: Git Check
Write-Host "`n📋 Step 7: Checking Git repository..." -ForegroundColor Yellow
$gitStatus = git status 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Git repository ready" -ForegroundColor Green
} else {
    Write-Host "   ❌ Git repository nahi hai" -ForegroundColor Red
    exit 1
}

# Final Summary
Write-Host "`n" -NoNewline
Write-Host "================================================" -ForegroundColor Green
Write-Host "   ✅ SETUP COMPLETE!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host "`n"

Write-Host "🎉 Sab kuch ready hai! Ab deploy karne ke liye:" -ForegroundColor Cyan
Write-Host "`n"
Write-Host "Option 1: Automated Deployment (Recommended)" -ForegroundColor Yellow
Write-Host "   ./deploy.ps1" -ForegroundColor White
Write-Host "`n"
Write-Host "Option 2: GitHub se Deploy" -ForegroundColor Yellow
Write-Host "   1. GitHub par repository banao" -ForegroundColor White
Write-Host "   2. git remote add origin <your-repo-url>" -ForegroundColor White
Write-Host "   3. git push -u origin master" -ForegroundColor White
Write-Host "   4. Netlify dashboard se connect karo" -ForegroundColor White
Write-Host "`n"
Write-Host "Option 3: Manual Netlify CLI" -ForegroundColor Yellow
Write-Host "   netlify login" -ForegroundColor White
Write-Host "   netlify init" -ForegroundColor White
Write-Host "   netlify deploy --prod" -ForegroundColor White
Write-Host "`n"

$deployNow = Read-Host "Kya aap abhi deploy karna chahte ho? (y/n)"

if ($deployNow -eq "y" -or $deployNow -eq "Y") {
    Write-Host "`n🚀 Starting deployment..." -ForegroundColor Cyan
    ./deploy.ps1
} else {
    Write-Host "`n👍 Theek hai! Jab deploy karna ho tab ./deploy.ps1 run kar dena" -ForegroundColor Green
    Write-Host "`n"
}
