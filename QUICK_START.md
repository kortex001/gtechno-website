# ⚡ Quick Start - Deploy in 5 Minutes

## 🎯 What You Need

1. A PostgreSQL database (I recommend Neon - it's free and takes 2 minutes)
2. A Netlify account (free)

---

## 🚀 Fastest Way to Deploy

### 1️⃣ Get a Database (2 minutes)

Go to **https://neon.tech** and:
- Sign up (free)
- Click "Create Project"
- Copy the connection string (it looks like this):
  ```
  postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/neondb
  ```

### 2️⃣ Create `.env` File (30 seconds)

Create a file named `.env` in your project folder and paste:

```env
DATABASE_URL=paste-your-neon-connection-string-here
```

### 3️⃣ Set Up Database (1 minute)

Run this in your terminal:

```bash
npx drizzle-kit push
```

Type `y` when it asks to confirm.

### 4️⃣ Deploy (2 minutes)

**On Windows:**
```powershell
./deploy.ps1
```

**On Mac/Linux:**
```bash
chmod +x deploy.sh
./deploy.sh
```

The script will:
- Install Netlify CLI
- Ask you to login (opens browser)
- Set up everything automatically
- Deploy your site

### 5️⃣ Done! 🎉

Your site is live! The script will show you the URL.

---

## 🔄 Alternative: Deploy via GitHub

1. Push your code to GitHub
2. Go to https://app.netlify.com
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Add environment variable:
   - Key: `DATABASE_URL`
   - Value: Your Neon connection string
6. Click "Deploy"

---

## 📧 Want Email Notifications? (Optional)

Add these to your `.env` file:

```env
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-gmail-app-password
```

**How to get Gmail app password:**
1. Go to your Google Account
2. Security → 2-Step Verification → App passwords
3. Generate password for "Mail"
4. Copy and paste it

---

## ❓ Problems?

Check `DEPLOYMENT_GUIDE.md` for detailed troubleshooting.

---

That's it! Your site should be live in under 5 minutes. 🚀
