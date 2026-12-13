# StudySprint MVP

Status: ready-for-agent

## Problem Statement

I want to memorise facts (vocabulary, definitions, exam questions) with flashcards, but plain flashcards waste my time: I keep reviewing cards I already know while the ones I struggle with get the same attention as everything else. I want a dead-simple web app where I can put cards into a deck and study them so that the cards I get wrong come back first.

## Solution

StudySprint is a small web app with no login. Anyone who opens it sees a shared list of decks. They can create a deck, add question/answer cards to it, and study it.

Study uses Leitner boxes. Every card lives in a box from 1 to 5, and new cards start in box 1. A study session goes through every card in the deck once, lowest box first. For each card the user sees the front, reveals the back, and says whether they got it right. A correct answer moves the card up one box (no higher than 5). A wrong answer sends it back to box 1. Each answer is saved straight away, so the next session puts the struggling cards first.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
2. As a learner, I want to see the newest decks at the top of the list, so that what I just made is easy to find.
3. As a learner, I want to see how many cards each deck has in the list, so that I can tell full decks from empty ones.
4. As a learner, I want to create a deck by typing a name, so that I can group related cards.
5. As a learner, I want to be told when I try to create a deck with an empty name, so that I don't make decks I can't identify.
6. As a learner, I want a deck name made only of spaces to count as empty, so that I don't end up with invisible deck names.
7. As a learner, I want to be told when a deck name is longer than 100 characters, so that names stay readable.
8. As a learner, I want my typed deck name kept in the form when there's an error, so that I don't have to retype it.
9. As a learner, I want to be allowed two decks with the same name, so that I'm not blocked by a needless rule.
10. As a learner, I want to open a deck and see its cards, so that I know what's in it.
11. As a learner, I want each card in the deck view to show its front, back and current box, so that I can see my progress per card.
12. As a learner, I want cards in the deck view listed oldest first, so that the list matches the order I added them.
13. As a learner, I want to add a card with a front (question) and a back (answer), so that I can build my deck.
14. As a learner, I want to be told when the front or the back is empty, so that I don't make half-finished cards.
15. As a learner, I want a front or back made only of spaces to count as empty, so that blank cards can't slip through.
16. As a learner, I want to be told when the front or the back is longer than 200 characters, so that cards stay short.
17. As a learner, I want my typed front and back kept in the form when there's an error, so that I don't lose what I wrote.
18. As a learner, I want spaces at the start and end of what I type removed, so that cards look tidy.
19. As a learner, I want new cards to start in box 1, so that they get studied early.
20. As a learner, I want a newly added card to show up in the deck view straight away, so that I know it was saved.
21. As a learner, I want a "Study" button on a deck that has cards, so that I can start a session.
22. As a learner, I want a deck with no cards to show "Add cards to study" instead of a Study button, so that I don't start an empty session.
23. As a learner, I want a study session to show me every card in the deck once, so that I review everything.
24. As a learner, I want cards in lower boxes shown before cards in higher boxes, so that the cards I struggle with come first.
25. As a learner, I want cards I have never studied to come first within a box, so that new material gets seen.
26. As a learner, I want cards I studied longest ago to come next within a box, so that reviews are spread fairly.
27. As a learner, I want ties in a box broken by the oldest card first, so that the order is predictable.
28. As a learner, I want to see only the front of the card at first, so that I can try to recall the answer.
29. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
30. As a learner, I want "Got it" and "Missed it" buttons after the answer is revealed, so that I can grade myself honestly.
31. As a learner, I want "Got it" to move the card up one box, so that cards I know come up less urgently.
32. As a learner, I want a card already in box 5 to stay in box 5 when I get it right, so that the box never goes past the top.
33. As a learner, I want "Missed it" to send the card back to box 1, so that it comes up first next time.
34. As a learner, I want each answer saved straight away, so that closing the tab mid-session doesn't lose my progress.
35. As a learner, I want to see the card's current box during study (for example "Box 2"), so that I know how well I know it.
36. As a learner, I want to see my progress in the session (for example "3 / 10"), so that I know how much is left.
37. As a learner, I want box 5 cards still included in the session (last), so that I keep reviewing what I know.
38. As a learner, I want a "Session complete" screen after the last card, so that I know I'm done.
39. As a learner, I want the end screen to show how many I got right and how many I missed, so that I can see how I did.
40. As a learner, I want "Study again" and "Back to deck" links on the end screen, so that I can carry on easily.
41. As a learner, I want a clear "not found" page when I open a deck that doesn't exist, so that I'm not shown a broken page.
42. As a learner, I want a deck's study page to show "not found" when the deck doesn't exist, so that a bad link fails cleanly.
43. As the operator, I want the database reachable only from server code, so that visitors can't read or change tables directly with a public key.
44. As the operator, I want every input checked on the server, so that rules can't be skipped by calling the server directly.
45. As the operator, I want the database schema stored as a SQL migration in the repo, so that I can recreate the database.
46. As the operator, I want secrets read only from environment variables, so that keys are never committed.

## Implementation Decisions

**Domain module (pure, no I/O).** All the business rules live in one module with no database, framework or network code:

- `nextBox(box, correct)` returns `min(box + 1, 5)` when `correct` is true, otherwise `1`. Boxes are whole numbers from 1 to 5.
- `orderForStudy(cards)` returns a new array sorted by `box` ascending, then `lastReviewedAt` ascending with never-reviewed (null) cards first, then `createdAt` ascending. It doesn't change its input.
- `validateDeckInput(raw)` trims `name`. Required, max 100 characters after trimming. Returns `{ ok: true, value }` or `{ ok: false, errors }`, with errors keyed by field.
- `validateCardInput(raw)` trims `front` and `back`. Each is required, max 200 characters after trimming. Same result shape as above.
- Box limits (1 and 5) and length limits (100 and 200) are named constants in this module.

**Data access layer (server-only).** A thin module that builds the Supabase client from `SUPABASE_URL` and `SUPABASE_SECRET_KEY` and offers: list decks with card counts (newest first), get one deck, create deck, list cards of a deck (oldest first), create card, get one card, and update a card's box and `last_reviewed_at`. It's marked server-only so it can't be pulled into client components. There is no Supabase client in the browser.

**Server actions.** Thin wrappers that call the domain module, then the data layer:

- Create deck: validate, then insert. On error, return the field errors and the submitted values.
- Create card (deck id plus form data): validate, then insert with box 1. Same error handling.
- Record answer: takes `cardId` and `correct` (boolean) only. The server reads the card's current box, works out `nextBox`, and saves the new box with `last_reviewed_at = now()`. The client never sends a box number.

**Pages (App Router):**

- Home: deck list (name, card count, newest first) and a create-deck form.
- Deck: deck name, card list (front, back, box, oldest first), add-card form, and either a Study link or "Add cards to study" when empty. A missing deck shows a 404.
- Study: the server loads the deck's cards and orders them with `orderForStudy`. A client component then runs the session: front → "Show answer" → back → "Got it" or "Missed it" → record answer → next card. It shows the current box and "n / total". The end screen shows the right and missed counts, "Study again" and "Back to deck". A missing deck shows a 404, and an empty deck sends the user back to the deck page.

**Schema** (one SQL migration, run by hand in the Supabase SQL editor):

- `decks`: `id uuid` primary key with `gen_random_uuid()` as default, `name text not null`, `created_at timestamptz not null default now()`.
- `cards`: `id uuid` primary key with `gen_random_uuid()` as default, `deck_id uuid not null` referencing `decks`, `front text not null`, `back text not null`, `box int not null default 1` with a check that it is between 1 and 5, `last_reviewed_at timestamptz` (can be null), `created_at timestamptz not null default now()`.
- Length checks in the database that match the domain rules (backup only; the server checks are the main ones).
- Row level security is turned on for both tables with no policies, so the public key can do nothing.

**Other decisions:**

- No login and no user ownership. One shared set of decks.
- No time-based scheduling. A session is one pass over all cards.
- Styling is plain Tailwind. Any new npm package needs the user's approval first (the Supabase JS client will be proposed when the data layer ticket is planned).

## Testing Decisions

- **One test seam: the domain module.** Tests call its public functions and check the results only: returned values, ordering and error results. They don't check how the module works inside.
- Tests are written before the code (test-driven development), with Vitest.
- `nextBox`: every box from 1 to 5 for both correct and wrong answers, including box 5 staying at 5.
- `orderForStudy`: box order; never-reviewed cards before reviewed ones in the same box; oldest review first; `createdAt` as the final tie-break; input array left unchanged; empty input.
- `validateDeckInput` and `validateCardInput`: missing, empty and whitespace-only values; exactly at the length limit (accepted); one character over (rejected); trimming of the returned value; errors reported for each field (both front and back can fail at once).
- Not tested automatically: the data layer, server actions, pages and the real Supabase database. These are checked by hand against a real Supabase project. No mocked Supabase and no end-to-end tests.
- Prior art: none. This is the first code in the repo, and these tests set the pattern.

## Acceptance Criteria

The MVP is done when every item below holds on the deployed Vercel app with a real Supabase database, and `npm test`, `npm run lint` and `npm run build` all pass.

**Decks**

- [ ] The home page lists all decks, newest first, each with its name and card count.
- [ ] Submitting a valid name creates a deck that then shows at the top of the list.
- [ ] An empty or whitespace-only name is rejected with an error message and no deck is created.
- [ ] A name of 100 characters (after trimming) is accepted; 101 characters is rejected with an error.
- [ ] After a rejected submit, the form still holds what the user typed.
- [ ] Two decks with the same name can both be created.
- [ ] Spaces at the start and end of the name are removed before saving.

**Cards**

- [ ] Opening a deck shows its name and its cards (front, back, box), oldest first.
- [ ] Submitting a valid front and back adds a card in box 1 that shows in the deck view straight away.
- [ ] An empty or whitespace-only front or back is rejected; when both are invalid, both errors show.
- [ ] A front or back of 200 characters (after trimming) is accepted; 201 characters is rejected.
- [ ] After a rejected submit, the form still holds what the user typed.
- [ ] Spaces at the start and end of the front and back are removed before saving.
- [ ] Opening a deck ID that doesn't exist (or isn't a valid UUID) shows a 404 page.

**Study**

- [ ] A deck with no cards shows "Add cards to study" and no Study button.
- [ ] Opening the study page of an empty deck sends the user back to the deck page.
- [ ] Opening the study page of a deck that doesn't exist shows a 404.
- [ ] A session shows every card in the deck exactly once.
- [ ] Cards come in order: lowest box first; within a box, never-reviewed first, then oldest review, then oldest card.
- [ ] Each card first shows only its front, the current box ("Box N") and progress ("n / total").
- [ ] "Show answer" reveals the back, then "Got it" and "Missed it" appear.
- [ ] "Got it" moves the card up one box; a box 5 card stays in box 5.
- [ ] "Missed it" moves the card to box 1.
- [ ] Each answer is saved before the next card appears: reloading mid-session shows the updated boxes in the deck view.
- [ ] Each answer sets the card's `last_reviewed_at`, so the next session orders it after cards in its box that have never been reviewed.
- [ ] After the last card, "Session complete" shows the right and missed counts, plus "Study again" and "Back to deck" links.
- [ ] The record-answer server action accepts only a card ID and a true/false answer; the new box is worked out on the server.

**Security and setup**

- [ ] The browser never receives `SUPABASE_SECRET_KEY` (no secret in client bundles or network responses).
- [ ] RLS is on for `decks` and `cards` with no policies, so requests with the public key read and write nothing.
- [ ] All validation runs on the server: calling a server action directly with invalid input is rejected.
- [ ] The schema is created from the single SQL migration in the repo, including the box 1–5 check and the length checks.
- [ ] No `.env` files are committed.

**Tests**

- [ ] Vitest tests for `nextBox`, `orderForStudy`, `validateDeckInput` and `validateCardInput` cover every case listed under Testing Decisions, and all pass.

## Out of Scope

- Login, accounts, separate data per user, data stored only in the browser.
- Editing or deleting decks or cards.
- Time-based Leitner scheduling, due dates, daily limits.
- Typed answers and answer matching.
- Statistics, history or charts beyond the end-of-session count.
- Import and export, images, rich text, tags, search.
- AI features or paid APIs.
- End-to-end tests and integration tests against the database.

## Further Notes

- This is a 2-hour assignment. Small and working beats complete.
- Data is shared and public by design. Anyone with the URL can add decks and cards and change boxes by studying. That's acceptable for the MVP.
- Environment variables: `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, set in Vercel and in a local `.env.local` that is not committed (`.env*` is already in `.gitignore`).
- Keep files under about 200 lines (CLAUDE.md).
