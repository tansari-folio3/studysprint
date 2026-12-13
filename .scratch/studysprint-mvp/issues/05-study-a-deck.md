# 05: Study a deck in Leitner order (no saving yet)

**What to build:** From a deck page, a user starts a study session that shows every card once: lowest box first, then never-reviewed cards, then the oldest review, then the oldest card. For each card they see the front, its box and their progress. They click "Show answer" to see the back, then pick "Got it" or "Missed it" to move on. After the last card, a "Session complete" screen offers "Study again" and "Back to deck". In this ticket, answers don't change anything in the database yet.

**Blocked by:** 04 (Add cards to a deck)

**Status:** ready-for-agent

**Spec:** `.scratch/studysprint-mvp/spec.md`

- [ ] `orderForStudy` is written test-first: box ascending; within a box, never-reviewed (null `last_reviewed_at`) cards first, then the oldest `last_reviewed_at`, then the oldest `created_at`; the input array is left unchanged; empty input returns an empty array
- [ ] A deck with cards shows a Study link; a deck with no cards shows "Add cards to study" and no Study link
- [ ] The server loads the study page's cards and puts them in order with `orderForStudy`
- [ ] Each card first shows only the front, "Box N" and "n / total"
- [ ] "Show answer" reveals the back, then "Got it" and "Missed it" appear
- [ ] Picking either answer moves to the next card; every card is shown exactly once
- [ ] After the last card, "Session complete" shows with "Study again" (restarts the session) and "Back to deck" links
- [ ] The study page for an empty deck sends the user back to the deck page; for a deck that doesn't exist it shows a 404
- [ ] `npm test`, `npm run lint` and `npm run build` pass
