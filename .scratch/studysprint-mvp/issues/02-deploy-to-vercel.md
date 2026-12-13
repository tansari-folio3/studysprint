# 02: Deploy to Vercel with automatic redeploys

**What to build:** The skeleton app is live on Vercel early, and every push to `main` redeploys it, so each later ticket is shipped just by merging. The Supabase environment variables are set in Vercel now, so later tickets that talk to the database work in production without more setup.

**Blocked by:** 01 (Set up the app)

**Status:** ready-for-human

Needs the user's own accounts: the repo has no git remote yet, so the user must create the GitHub repo, link the Vercel project and set the environment variables. An agent can prepare the steps and verify the result.

**Spec:** `.scratch/studysprint-mvp/spec.md`

- [ ] The repo is pushed to GitHub, and `main` is the production branch
- [ ] The Vercel project is linked to the GitHub repo through Vercel's Git integration
- [ ] The production URL serves the placeholder home page
- [ ] A push to `main` triggers a new production deploy without manual steps
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel, for Production and Preview
- [ ] A Supabase project exists, and its URL and secret key are kept only in Vercel and the local `.env.local` (never committed or printed)
