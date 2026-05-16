#!/bin/bash

echo "🚀 G Techno Netlify Deployment Script"
echo "======================================"
echo ""

# Check if netlify CLI is installed
if ! command -v netlify &> /dev/null
then
    echo "❌ Netlify CLI is not installed."
    echo "📦 Installing Netlify CLI..."
    npm install -g netlify-cli
fi

echo "✅ Netlify CLI is ready"
echo ""

# Check if logged in
echo "🔐 Checking Netlify authentication..."
netlify status &> /dev/null
if [ $? -ne 0 ]; then
    echo "🔑 Please login to Netlify..."
    netlify login
fi

echo "✅ Authenticated with Netlify"
echo ""

# Check for environment variables
echo "🔍 Checking environment variables..."
if [ -f .env ]; then
    echo "✅ Found .env file"
    
    # Read DATABASE_URL from .env
    if grep -q "DATABASE_URL=" .env; then
        DATABASE_URL=$(grep "DATABASE_URL=" .env | cut -d '=' -f2-)
        echo "📊 DATABASE_URL found"
    else
        echo "⚠️  DATABASE_URL not found in .env"
        read -p "Enter your DATABASE_URL: " DATABASE_URL
    fi
    
    # Read SMTP credentials (optional)
    if grep -q "SMTP_USER=" .env; then
        SMTP_USER=$(grep "SMTP_USER=" .env | cut -d '=' -f2-)
        SMTP_PASS=$(grep "SMTP_PASS=" .env | cut -d '=' -f2-)
        echo "📧 SMTP credentials found"
    fi
else
    echo "⚠️  No .env file found"
    read -p "Enter your DATABASE_URL: " DATABASE_URL
    read -p "Enter your SMTP_USER (optional, press Enter to skip): " SMTP_USER
    if [ ! -z "$SMTP_USER" ]; then
        read -sp "Enter your SMTP_PASS: " SMTP_PASS
        echo ""
    fi
fi

echo ""
echo "🔧 Setting Netlify environment variables..."

# Set environment variables
netlify env:set DATABASE_URL "$DATABASE_URL"
echo "✅ DATABASE_URL set"

if [ ! -z "$SMTP_USER" ]; then
    netlify env:set SMTP_USER "$SMTP_USER"
    netlify env:set SMTP_PASS "$SMTP_PASS"
    echo "✅ SMTP credentials set"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🏗️  Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful"
    echo ""
    echo "🚀 Deploying to Netlify..."
    netlify deploy --prod
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Deployment successful!"
        echo "🌐 Your site is now live!"
    else
        echo "❌ Deployment failed. Check the errors above."
        exit 1
    fi
else
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi
