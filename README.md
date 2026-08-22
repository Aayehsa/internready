# InternReady

AI-powered internship readiness platform — Prompt2Product Challenge 2026.

## What's in this file
`index.html` is the entire frontend — one file, no build step, no npm install needed.
It includes all 9 pages: Dashboard, Profile, Matches, Tracker, Resume Builder,
Cover Letter Generator, Mock Interview, Skill Gap, and Notifications.

Matching, skill gaps, resume generation, and cover letters currently run on
transparent client-side logic (real skill-overlap math, not random numbers) with
placeholder AI text — this is the frontend/MVP phase. Real AI API calls and a
Supabase backend get wired in next.

## How to run it locally
Just double-click `index.html` — it opens directly in your browser. No server needed.

## How to push this to GitHub
```
cd path/to/your/internready-repo
cp index.html README.md .
git add .
git commit -m "Add InternReady frontend MVP"
git push
```

## How to deploy to Vercel
1. Go to vercel.com, log in with GitHub
2. Click "New Project" → import your `internready` repo
3. Framework preset: "Other" (it's a static file, no build command needed)
4. Deploy — you'll get a live URL in under a minute

## Next steps (in order)
1. Try every page, tell Claude anything that looks broken or missing
2. Set up Supabase tables (users, profile, applications) — save profile data for real
3. Connect a real AI API call for Resume Builder, Cover Letter, and Mock Interview feedback
4. Deploy and grab your live link
5. Record your 5-minute demo video and build your 5-slide deck
