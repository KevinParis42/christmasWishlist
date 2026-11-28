# Christmas Lists

Everyone creates their own gift lists (with links), and other members reserve what they buy. A purchase is visible to every visitor of the list, never to its owner.

Stack: Next.js 16 (App Router, Cache Components), Drizzle + Neon Postgres, custom auth (scrypt + database sessions), English/French UI, hosted on Vercel.

Architecture: one domain per database entity (`users`, `wishlists`, `gifts`), each exposing its data through a provider + hooks, and aggregation domains (`wishlistOverview`, `wishlistPage`) that load several domains. See `CLAUDE.md`.

## MVP

- [x] Sign up / log in / log out
- [x] Create and delete lists
- [x] Add gifts (title, link, indicative price, details) and delete them
- [x] Every list is visible to logged-in members, with a share link
- [x] "I'll buy it" / "Cancel my purchase", never shown to the list owner
- [x] English / French (`/fr`)
- [ ] Vercel hosting + Neon database

## Getting started

```sh
vercel link
vercel integration add neon
vercel env pull .env.local
pnpm install
pnpm db:push
pnpm dev
```
