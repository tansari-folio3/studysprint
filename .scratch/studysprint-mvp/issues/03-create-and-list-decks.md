# 03: Create and list decks

**What to build:** On the home page, a user sees every deck (newest first, with card counts) and creates a new deck by typing a name. Invalid names are rejected by the server with a clear message, and the form keeps what the user typed. This first vertical slice sets up the database migration, the server-only Supabase data layer and the domain module.

**Blocked by:** 01 (Set up the app)

**Status:** ready-for-agent

**Spec:** `.scratch/studysprint-mvp/spec.md`

Notes:
- Ask the user before adding `@supabase/supabase-js` (new npm package).
- The data layer reads only `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`, and is marked server-only.
- The `cards` table doesn't exist yet, so card counts show 0 until ticket 04 makes them real.

- [ ] A SQL migration in the repo creates `decks` (`id uuid` with `gen_random_uuid()` as default, `name text not null` with a length check of 1–100, `created_at timestamptz not null default now()`), with RLS on and no policies
- [ ] `validateDeckInput` is written test-first with Vitest: missing, empty and whitespace-only names are rejected; 100 characters (after trimming) is accepted; 101 is rejected; the returned name is trimmed
- [ ] The create-deck server action validates on the server, inserts the deck, and returns the field errors and the submitted values when input is invalid
- [ ] The home page lists all decks newest first, each with its name and card count
- [ ] A valid submit creates the deck, and it shows at the top of the list
- [ ] An invalid submit shows the error next to the field, keeps what was typed and creates nothing
- [ ] Duplicate deck names are allowed
- [ ] No Supabase client or secret reaches client components or the browser bundle
- [ ] `npm test`, `npm run lint` and `npm run build` pass
