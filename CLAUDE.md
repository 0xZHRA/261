# Instructions for Claude

## Git: always push to main
- Always commit and push finished work to `main` (the live GitHub Pages site), without asking first.
- Only skip pushing when the user explicitly says not to.
- If the session requires a working branch, push there too, but `main` must also be updated so changes go live.

## Style: no emojis
- Never use emojis anywhere (UI text, buttons, labels, explanations, docs, commit messages).
- Use professional symbols instead: inline SVG line icons (see `uiIcon()` in `ISE291/js/ise_glue.js`) or plain typographic marks such as ✓ ✗ → • ·.

## Backend: optional sync accounts
- Code lives in `backend/`: Cloudflare Worker `api` at https://api.term261.workers.dev, D1 database `t261` (accounts, sessions, rate limits), one Durable Object `Room` per account (synced docs and live WebSockets), cron every minute that deletes expired accounts.
- Deploy from `backend/` with wrangler: `CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=<id> npx wrangler deploy`. The real token is a network secret for api.cloudflare.com on the "261" cloud environment; the account id comes from `GET https://api.cloudflare.com/client/v4/accounts`.
- Schema changes: `npx wrangler d1 execute t261 --remote --file schema.sql`.
- The site's API address is `API` in `app/core.js`. Test locally with `npx wrangler dev` and open the site with `?api=http://localhost:8787`.
- Rules the user asked for: no access codes (anyone with the link uses everything); accounts are optional, chosen in 1 to 4 week steps, extendable only in the last 3 days, and deleted with their synced data as soon as they expire. Progress always stays in each browser.
