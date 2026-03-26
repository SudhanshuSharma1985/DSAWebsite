# DSA Prep — Amazon & Microsoft

A 30-day DSA preparation website with daily email delivery.

## Deploy to Vercel (3 minutes)

### Step 1 — Upload to GitHub
1. Go to github.com → New repository → name it `dsa-prep`
2. Upload all files from this folder (drag & drop in the GitHub UI)
3. Commit

### Step 2 — Deploy on Vercel
1. Go to vercel.com → Sign up (free) → "Add New Project"
2. Import your `dsa-prep` GitHub repo
3. Click **Deploy** (no config needed — it auto-detects)
4. In ~60 seconds your site is live at `https://dsa-prep.vercel.app`

### Step 3 — Set up daily emails (Resend)
1. Go to resend.com → Sign up free → Create an API key
2. In Vercel → your project → Settings → Environment Variables, add:
   - `RESEND_API_KEY` = your Resend API key
   - `CRON_SECRET` = any random string (e.g. `my-secret-123`)
3. In `api/cron.js` line 7, update `SENDER_EMAIL` to use your verified Resend domain
   - For quick testing: Resend lets you send from `onboarding@resend.dev` on free tier
4. Redeploy on Vercel

### Step 4 — Test the email
Visit: `https://your-site.vercel.app/api/cron`
(Add `Authorization: Bearer my-secret-123` header, or test via Vercel dashboard → Cron Jobs)

## Cron Schedule
Runs daily at **7:00 AM IST** (1:30 AM UTC).
The email includes 2 problems from the curated list, rotating daily.

## File Structure
```
dsa-prep/
  index.html        ← main website
  vercel.json       ← cron + function config
  api/
    cron.js         ← daily email sender
    subscribe.js    ← subscription form handler
  README.md
```

## Tech Stack
- Pure HTML/CSS/JS (no build step needed)
- Vercel Serverless Functions for email API
- Resend for email delivery (free tier: 100 emails/day)
- Vercel Cron Jobs for scheduling
