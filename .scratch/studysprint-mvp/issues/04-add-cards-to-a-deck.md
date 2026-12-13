# 04: Add cards to a deck

**What to build:** A user opens a deck from the home page and sees its cards (front, back and box, oldest first). They add a card by typing a front (question) and back (answer), and new cards start in box 1. Invalid input is rejected by the server with a message for each field. A deck that doesn't exist shows a 404. Card counts on the home page now reflect the real cards.

**Blocked by:** 03 (Create and list decks)

**Status:** ready-for-agent

**Spec:** `.scratch/studysprint-mvp/spec.md`

- [ ] A SQL migration creates `cards` (`id uuid` with `gen_random_uuid()` as default, `deck_id uuid not null` referencing `decks`, `front` and `back` as `text not null` with a length check of 1–200, `box int not null default 1` with a check that it is between 1 and 5, `last_reviewed_at timestamptz` that can be null, `created_at timestamptz not null default now()`), with RLS on and no policies
- [ ] `validateCardInput` is written test-first: missing, empty and whitespace-only front or back is rejected; 200 characters (after trimming) is accepted; 201 is rejected; both fields' errors are reported together; the returned values are trimmed
- [ ] Clicking a deck on the home page opens its deck page, showing the deck name and its cards (front, back, box), oldest first
- [ ] The add-card server action validates on the server and inserts the card into box 1. On invalid input it returns errors for each field and the submitted values
- [ ] A valid submit shows the new card in the list straight away
- [ ] An invalid submit shows errors next to the fields, keeps what was typed and creates nothing
- [ ] A deck ID that doesn't exist, or isn't a valid UUID, shows a 404 page
- [ ] Home page card counts are correct
- [ ] `npm test`, `npm run lint` and `npm run build` pass
