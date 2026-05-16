# 🚀 Complete Netlify Deployment Guide

## What I've Done For You

I've configured your project for Netlify deployment with the following changes:

### ✅ Files Created/Modified:

1. **`netlify.toml`** - Netlify configuration with Next.js plugin
2. **`next.config.ts`** - Updated for standalone output mode
3. **`src/db/index.ts`** - Added SSL and connection pooling for production databases
4. **`package.json`** - Added `@netlify/plugin-nextjs` dependency
5. **`.env.example`** - Template for environment variables
6. **`.gitignore`** - Prevents committing sensitive files
7. **`README.md`** - Complete project documentation
8. **`deploy.sh`** - Automated deployment script (Linux/Mac)
9. **`deploy.ps1`** - Automated deployment script (Windows PowerShell)

---

## 🎯 Quick Start Deployment

### Step 1: Set Up Your Database

Choose one of these free PostgreSQL providers:

#### Option A: Neon (Recommended - Easiest)
1. Go to https://neon.tech
2. Sign up for free
3. Create a new project
4. Copy the connection string (looks like: `postgresql://user:pass@host.neon.tech/dbname`)

#### Option B: Supabase
1. Go to https://supabase.com
2. Create a new project
3. Go to Settings → Database → Connection string
4. Copy the "Connection pooling" string

#### Option C: Railway
1. Go to https://railway.app
2. Create a new project
3. Add PostgreSQL
4. Copy the connection string

---

### Step 2: Create Your `.env` File

Create a file named `.env` in your project root:

```env
DATABASE_URL=postgresql://your-connection-string-here
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
```

**Note:** SMTP credentials are optional. Only add them if you want email notifications for contact form submissions.

---

### Step 3: Run Database Migrations

```bash
npm install
npx drizzle-kit push
```

This creates the `contact_queries` table in your database.

---

### Step 4: Deploy to Netlify

#### Option A: Automated Script (Easiest)

**On Windows (PowerShell):**
```powershell
./deploy.ps1
```

**On Linux/Mac (Bash):**
```bash
chmod +x deploy.sh
./deploy.sh
```

The script will:
- Install Netlify CLI if needed
- Login to Netlify
- Set environment variables
- Build your project
- Deploy to production

#### Option B: Manual Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize site
netlify init

# Set environment variables
netlify env:set DATABASE_URL "your-database-url"
netlify env:set SMTP_USER "your-email@gmail.com"
netlify env:set SMTP_PASS "your-app-password"

# Deploy
netlify deploy --prod
```

#### Option C: GitHub Integration (Continuous Deployment)

1. Push your code to GitHub
2. Go to https://app.netlify.com
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Netlify will auto-detect settings from `netlify.toml`
6. Add environment variables in Site settings → Environment variables:
   - `DATABASE_URL`
   - `SMTP_USER` (optional)
   - `SMTP_PASS` (optional)
7. Click "Deploy site"

---

## 🔧 Environment Variables Explained

### Required:
- **`DATABASE_URL`**: Your PostgreSQL connection string
  - Format: `postgresql://username:password@host:port/database`
  - Get this from Neon, Supabase, or Railway

### Optional (for email notifications):
- **`SMTP_USER`**: Your Gmail address
- **`SMTP_PASS`**: Gmail app password (NOT your regular password)
  - Create at: Google Account → Security → 2-Step Verification → App passwords

---

## 🐛 Troubleshooting

### Build Fails with "DATABASE_URL is required"
**Solution:** Set `DATABASE_URL` in Netlify environment variables before deploying.

### API Routes Return 404
**Solution:** 
- Ensure `@netlify/plugin-nextjs` is installed: `npm install`
- Verify `netlify.toml` exists in root directory

### Database Connection Timeout
**Solution:**
- Use connection pooling URL from Supabase
- Ensure your database allows external connections
- Check that SSL is enabled (already configured in `src/db/index.ts`)

### Email Not Sending
**Solution:**
- Verify you're using a Gmail **app password**, not your regular password
- Check that both `SMTP_USER` and `SMTP_PASS` are set
- Email failures won't break the contact form - they're logged but don't stop form submission

### "Cannot find module '@netlify/plugin-nextjs'"
**Solution:**
```bash
npm install
```

---

## 📊 Testing Your Deployment

After deployment, test these endpoints:

1. **Homepage**: `https://your-site.netlify.app`
2. **Health Check**: `https://your-site.netlify.app/api/health`
   - Should return: `{"ok":true}`
3. **Contact Form**: Submit a test query through the contact form

---

## 🔄 Updating Your Site

### If using GitHub integration:
Just push to your main branch - Netlify auto-deploys.

### If using CLI:
```bash
npm run build
netlify deploy --prod
```

---

## 📝 Next Steps After Deployment

1. ✅ Test the contact form
2. ✅ Verify database is receiving submissions
3. ✅ Check email notifications (if configured)
4. ✅ Set up a custom domain (optional)
5. ✅ Enable form spam protection (Netlify Forms or reCAPTCHA)

---

## 🆘 Still Having Issues?

1. Check Netlify function logs: Site → Functions → View logs
2. Check build logs: Site → Deploys → Click on deploy → View logs
3. Verify all environment variables are set correctly
4. Ensure your database is accessible from external connections

---

## 🎉 You're All Set!

Your Next.js app is now configured for Netlify with:
- ✅ PostgreSQL database integration
- ✅ API routes as serverless functions
- ✅ Email notifications (optional)
- ✅ Production-ready SSL and connection pooling
- ✅ Automated deployment scripts

Run the deployment script or follow the manual steps above to go live!
