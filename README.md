# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes.

## Develop

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Other commands: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`.

## Deployment

Hosted on Vercel, linked to this GitHub repo through Vercel's Git integration.

- Every push to `main` deploys to production. Other branches get preview deploys.
- Environment variables, set in Vercel for Production and Preview:
  - `SUPABASE_URL`
  - `SUPABASE_SECRET_KEY` (server-only; never use it in client components)
- Secret values live only in Vercel and the local `.env.local`. Never commit them.
