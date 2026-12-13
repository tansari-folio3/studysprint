# 01: Set up the app

**What to build:** A runnable Next.js app (App Router, TypeScript) with Tailwind, ESLint and Vitest set up. The home page is a placeholder titled "StudySprint". One trivial Vitest test proves the test setup works. This is the base every other ticket builds on.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

**Spec:** `.scratch/studysprint-mvp/spec.md`

- [ ] `npm run dev` serves a placeholder home page titled "StudySprint"
- [ ] `npm test` runs Vitest and passes, with at least one test
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] The package manager is npm, and the package list was approved by the user before install (CLAUDE.md rule)
- [ ] `.env*` stays git-ignored, and no secrets are committed
- [ ] An `.env.example` lists `SUPABASE_URL` and `SUPABASE_SECRET_KEY` with empty values
