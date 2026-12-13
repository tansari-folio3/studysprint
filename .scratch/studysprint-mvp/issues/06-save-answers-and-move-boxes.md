# 06: Save answers and move cards between boxes

**What to build:** During a study session, every "Got it" moves the card up one box (no higher than 5) and every "Missed it" sends it back to box 1. Each answer is saved straight away, so closing the tab loses nothing, and the next session puts the struggling cards first. The end screen shows how many the user got right and how many they missed.

**Blocked by:** 05 (Study a deck in Leitner order)

**Status:** ready-for-agent

**Spec:** `.scratch/studysprint-mvp/spec.md`

- [ ] `nextBox(box, correct)` is written test-first: for every box from 1 to 5, a correct answer gives `min(box + 1, 5)` and a wrong answer gives 1
- [ ] The record-answer server action accepts only `cardId` and `correct` (a true/false value), validated on the server. It reads the card's current box, saves `nextBox`'s result, and sets `last_reviewed_at` to now
- [ ] The client never sends a box number
- [ ] An unknown or invalid `cardId` is rejected without changing any data
- [ ] Each answer is saved before the next card appears
- [ ] Reloading in the middle of a session shows the updated boxes on the deck page
- [ ] The next session's order reflects the new boxes and review times
- [ ] "Session complete" shows the right and missed counts
- [ ] Verified by hand on the deployed Vercel app against the spec's Acceptance Criteria
- [ ] `npm test`, `npm run lint` and `npm run build` pass
