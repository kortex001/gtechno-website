# G Techno Website

A Next.js application with PostgreSQL database integration, deployed on Netlify.

## Prerequisites

- Node.js 18+ installed
- A PostgreSQL database (recommended: [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Railway](https://railway.app))
- Netlify account

## Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=postgresql://username:password@host:port/database
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-specific-password
   ```

3. **Run database migrations:**
   ```bash
   npx drizzle-kit push
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Netlify

### Option 1: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Initialize your site:**
   ```bash
   netlify init
   ```

4. **Set environment variables:**
   ```bash
   netlify env:set DATABASE_URL "your-postgresql-connection-string"
   netlify env:set SMTP_USER "your-email@gmail.com"
   netlify env:set SMTP_PASS "your-app-password"
   ```

5. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

### Option 2: Deploy via Netlify Dashboard

1. **Connect your repository:**
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository

2. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - These are already configured in `netlify.toml`

3. **Set environment variables:**
   - Go to Site settings → Environment variables
   - Add:
     - `DATABASE_URL` = Your PostgreSQL connection string
     - `SMTP_USER` = Your Gmail address (optional)
     - `SMTP_PASS` = Your Gmail app password (optional)

4. **Deploy:**
   - Click "Deploy site"

## Database Setup

### Using Neon (Recommended)

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string
4. Use it as your `DATABASE_URL`

### Using Supabase

1. Go to [supabase.com](https://supabase.com) and create a project
2. Go to Project Settings → Database
3. Copy the connection string (use "Connection pooling" for better performance)
4. Use it as your `DATABASE_URL`

### Using Railway

1. Go to [railway.app](https://railway.app) and create a project
2. Add a PostgreSQL database
3. Copy the connection string from the database settings
4. Use it as your `DATABASE_URL`

## Email Configuration (Optional)

To enable contact form email notifications:

1. **Create a Gmail App Password:**
   - Go to your Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password

2. **Set environment variables:**
   - `SMTP_USER`: Your Gmail address
   - `SMTP_PASS`: The app password you generated

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/     # Contact form API
│   │   │   └── health/      # Health check endpoint
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/          # React components
│   └── db/
│       ├── index.ts         # Database connection
│       └── schema.ts        # Database schema
├── netlify.toml             # Netlify configuration
├── next.config.ts           # Next.js configuration
└── package.json
```

## Troubleshooting

### Build fails on Netlify
- Ensure `DATABASE_URL` is set in Netlify environment variables
- Check the build logs for specific errors

### API routes return 404
- Verify `@netlify/plugin-nextjs` is installed
- Check that `netlify.toml` is in the root directory

### Database connection errors
- Verify your `DATABASE_URL` is correct
- Ensure your database allows connections from Netlify's IP addresses
- Check that SSL is properly configured

### Email not sending
- Verify `SMTP_USER` and `SMTP_PASS` are set
- Ensure you're using a Gmail app password, not your regular password
- Check Netlify function logs for email errors

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Support

For issues or questions, please check the [Netlify documentation](https://docs.netlify.com) or [Next.js documentation](https://nextjs.org/docs).
