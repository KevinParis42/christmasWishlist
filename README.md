# Christmas Lists

Members gather in groups ("Paris family Christmas 2026", "Friends' Christmas") and join one through an invite link. In a group, everyone creates their own gift lists (with links), and the other members reserve what they buy, alone or together. A purchase is visible to every visitor of the list, never to its owner.

Stack: Next.js 16 (App Router, Cache Components), Drizzle + Neon Postgres, custom auth (scrypt + database sessions), English/French UI, hosted on Vercel.

Architecture: `src/backend` (database, server actions, queries), `src/frontend` (components, providers, page loaders) and `src/shared` (types, constants, i18n), each split into one domain per database entity (`users`, `groups`, `wishlists`, `gifts`, `purchases`). See `CLAUDE.md`.

## MVP

- [x] Sign up / log in / log out
- [x] Create and delete lists
- [x] Add gifts (title, link, indicative price, details) and delete them
- [x] Every list is visible to the members of its group, with a share link
- [x] "I'll buy it" / "Cancel my purchase", never shown to the list owner
- [x] English / French (`/fr`)
- [x] Vercel hosting + Neon database

## Getting started

```sh
vercel link
vercel env pull .env.local   # production database, read by `next build` / `next start`
pnpm install
```

Local development runs against a `dev` branch of the Neon database, never production. Create `.env.development.local` (git-ignored, never overwritten by `vercel env pull`) with the `dev` branch connection strings from the Neon console:

```sh
DATABASE_URL=postgresql://…-pooler…/neondb?sslmode=require   # pooled
DATABASE_URL_UNPOOLED=postgresql://…/neondb?sslmode=require  # direct
```

Then:

```sh
pnpm db:migrate   # applies the pending migrations to the dev branch
pnpm dev          # http://localhost:3000, on the dev branch
```

## Schema changes

Edit the table's file in `src/backend/db/schema/`, then `pnpm db:generate --name <change>` writes a SQL migration in `src/backend/db/migrations/`. Review it (add the data copies a destructive change needs), apply it to the dev branch with `pnpm db:migrate`, and commit it with the code. Production gets it with `pnpm db:migrate:production`, right before pushing the code that needs it.
