## Coding order

When starting a new task, follow this sequence:

1. **Refactor first**: review the existing code touched by the task. Apply all coding rules (naming, flat conditions, composition over config arrays, pure functions, no abbreviations). Clean up before adding anything new.
2. **Red**: write a failing test that describes the expected behavior.
3. **Green**: write the minimal code to make the test pass.
4. **Validate**: run `pnpm test`, `pnpm check` and `pnpm lint`. Fix all errors before moving on.

## Testing

- **Runner**: Vitest 5 + React Testing Library (jsdom), `@testing-library/user-event` for interactions, `@testing-library/jest-dom` matchers. `pnpm test` runs once; `pnpm test:watch` watches.
- **Co-located tests**: a test sits next to its component — `Visitor/index.tsx` → `Visitor/index.test.tsx`, `Menu.tsx` → `Menu.test.tsx`.
- **Test structure: no conditions, no loops** — write tests as flat, self-contained sequential steps. Every test carries its own fixtures, render and assertions inline, even when that repeats the test next to it: a reader must understand a test without scrolling out of it, and duplication between tests is the accepted price. This covers the gifts and wishlists passed as props, the URL a test starts from, and the values it asserts on — a shared `const gifts` or a `const LEGO_BOUQUET` at the top of the file hides exactly what the test is about. The only extractions allowed are mechanical and intent-free: DOM plumbing (e.g. a `getDisplayedGiftTitles()` reading the rendered list items) and global resets in `vitest.setup.ts`. Never factor out a test's logic, fixtures or assertions.
- **Extend before adding**: before writing a new test, read the existing tests of that component. If one already sets up a close scenario (same fixtures, same starting URL, same user flow), extend it with the new steps and assertions, and rename it if its name no longer covers what it checks. Only write a new test when no existing one comes close.
- **Test through the component (BDD), not internals**: assert observable behavior (rendered text, accessible names, the URL) via the rendered component, found the way a user finds it — `getByRole`, `getByText`, never class names. Do not unit-test pure helpers (`getGiftPurchase`, `getHttpUrlOrNull`) or hooks in isolation — cover their logic through the component that uses them.
- **Async Server Components cannot be rendered by Vitest**: keep the page a thin async shell that fetches data and passes it to a synchronous component; test that component with the data as props.
- **No network and no request-mocking library**: data and server actions go in as props (the page binds the real actions, tests pass `vi.fn()`). The only module mock is `next/navigation` in `vitest.setup.ts`, which makes `useSearchParams` and `usePathname` read the jsdom URL.
- **Placeholder data is real data**: a gift fixture is a real product with its real name and product page (`{ title: 'LEGO Icons Bouquet de fleurs', url: 'https://www.lego.com/fr-fr/product/flower-bouquet-10280' }`) — never a mismatched pair or an invented product.
- **Placeholder URLs**: never `example.com` or invented domains — shops on their real host (`https://www.lego.com/fr-fr/...`, `https://www.fnac.com/...`), the app on its Vercel production domain, and anything playing an attacker on `attacker.test` (reserved, never resolves).
- **Coverage is a gap detector, not a target**: when measuring it, every remaining gap must be justified; chasing 100% produces tests reviewers delete.

## Architecture: backend, frontend, shared — domains mirror the database

- `src/` has three layers, each split into the same domains — one per database entity: `users` (`users` + `sessions` tables), `groups` (`groups` + `group_members`), `wishlists` (`wishlists`), `gifts` (`gifts`), `purchases` (`purchases` + `purchase_buyers`).
  - `backend/`: everything that runs only on the server and touches the database — `db/` (`database.ts`, `schema/` with one file per table, `migrations/`), and per domain `actions.ts` (all its server actions, a single `'use server'` file), `queries.ts` (all its queries) and `utils/` (password hashing, form parsing, Amazon fetching…).
  - `frontend/`: everything that renders — per domain the `<Domain>Provider` + hooks, and the components, each placed by the component folders rule below (no `components/` folder: everything there is a component).
  - `shared/`: only what both sides import — per domain `types.ts` and `constants.ts`, and `i18n/` (`translate`, languages, localized paths). It imports neither `backend/` nor `frontend/`. An export used by one side only lives on that side, as close as possible to its consumers.
- `backend/` never imports `frontend/`. A client component never imports `backend/`: it gets the data and the bound actions through a provider. `backend/db/database.ts` imports `server-only`, so the build fails if a client component reaches the database, even indirectly; other backend modules are not guarded, so the rule above is still checked in review.
- A domain's queries select only from its own tables. Authorization checks inside server actions may read another table (e.g. `add` in `gifts/actions.ts` checks the wishlist owner), but never return its data.
- Each domain exposes its data to the front through a `<Domain>Provider` + hooks in `frontend/<domain>/` (`users/Provider` → `useCurrentUser`, `useUserDisplayName`; `groups/Provider` → `useGroups`, `useGroup`; `wishlists/Provider` → `useWishlists`, `useWishlist`; `gifts/Provider` → `useGifts`, `useWishlistGifts`; `purchases/Provider` → `usePurchases`, `useGiftPurchase`). Components read data through these hooks, never through ad-hoc props drilled from the page.
- A page that combines several domains is an async `<Name>Loader` server component in the frontend domain it is about (`frontend/groups/OverviewLoader/`, `frontend/groups/PageLoader/`, `frontend/groups/JoinLoader/`, `frontend/wishlists/PageLoader/`): it calls the backend queries of each domain, binds the backend actions and mounts the providers; the client components under it consume several domains' hooks. Only these loader folders may combine domains — the rest of a domain stays on its own tables and hooks.
- `app/` routes stay thin: resolve params, render the loader.
- Purchase data (the `purchases` domain) never reaches a wishlist owner: `getByGiftIds` from `purchases/queries.ts` is only called for visitors, and the owner page mounts no purchases `Provider`.

## i18n

- English is the default, unprefixed (`/`, `/groups/1`, `/wishlists/3`); French lives under `/fr` (`src/proxy.ts` rewrites unprefixed paths to `/en`).
- Every user-facing string goes through `translate` (server) or `useTranslate` (client). The English text is the key; add its French value to `src/shared/i18n/fr.json`.
- Internal links and redirects go through `getLocalizedPath` / `useLocalizedPath`.

## Coding rules

### This file outranks any precedent in the codebase

Existing code that breaks a rule below is debt, not permission. Finding a helper, a pattern or a naming choice already in the repo is never an argument for adding another one — cite the rule, not the neighbour. When existing code and this file disagree, follow this file and flag the divergence to the user; when a rule genuinely does not fit the case at hand, say so and get it validated before departing from it.

### Naming: no abbreviations, names must carry meaning

- Use full, descriptive words: `response`, not `res`; `button`, not `btn`; `index`, not `idx`; `gift`, not `g`.
- A name should tell the reader what it represents without needing surrounding context.
- Booleans read as questions: `isVisible`, `hasPermission`, `canDelete`.
- Code is camelCase. snake_case stays only at external boundaries: DB column names and other external payloads. When you destructure one of those, rename it to camelCase at the boundary — Biome cannot enforce this, so do it manually.

```ts
// Bad — snake_case leaks into variable scope
const { purchased_by_id } = row;

// Good — rename at the boundary
const { purchased_by_id: purchasedById } = row;
```

- Functions start with a verb describing what they do — never a bare noun phrase: `getSelectionStyles` not `selectionStyles`; `extractInlineStyles` not `inlineStyles`; `unwrapElement` not `unwrap`; `getBlocksInRange` not `blocksInRange`.
- Boolean-returning functions follow the boolean rule above: `isCaught`, `areStylesEqual`, `hasStyledSpanInRange`.
- Pick a precise verb over a vague one: prefer `getSelectionStyles` / `extractInlineStyles` over `read…` / `handle…` / `process…` when a specific verb fits.

### Conditions: keep them flat and readable

- Never nest ternaries: `condition ? (other ? a : b) : c` is forbidden.
- A single ternary is fine for simple expressions; use if/else or early returns for anything more complex.
- Prefer guard clauses (`if (!x) return`) over deep nesting.

### JSX: composition over data-driven rendering

- Do not create config arrays just to `.map()` over them — write components out explicitly.
- Encapsulate repeated patterns in named components instead of repeating raw HTML with inline styles.
- JSX should read as a declarative UI description, not an algorithm.

```tsx
// Avoid: artificial data array + map + raw HTML
const fields = [
  { label: 'Name', value: user.name },
  { label: 'Email', value: user.email },
];
fields.map((field) => <li style={{ fontWeight: 'bold' }}>{field.value}</li>)

// Prefer: explicit composition with semantic components
<InfoList>
  <InfoRow label="Name">{user.name}</InfoRow>
  <InfoRow label="Email">{user.email}</InfoRow>
</InfoList>
```

### Variables: no single-use intermediaries

- Do not introduce a variable that is only referenced once — inline the expression directly. Exception: a single-use variable whose name explains something the expression does not say (`const isLastPage = document.getElementById('endOfListMarker') !== null`, `const isSoldNew = Number.isFinite(price) && price > 0`).
- Only extract a variable when it is reused or when the expression is too complex to read inline.
- If you encounter a single-use variable while working on nearby code, inline it as part of the refactor step.

### Logic: pure functions and functional chaining

- Prefer `.filter().map().reduce()` over imperative loops with mutations.
- Keep functions pure: same input, same output, no side effects.
- Avoid `let` + reassignment when a chain or a `const` with a single expression works.

### Files: one util per file, constants out of utils/

- Backend actions and queries are grouped by domain, not split per function: `<domain>/actions.ts` holds every server action of the domain and `<domain>/queries.ts` every query. A helper used only inside one of these files stays unexported there.
- A file under a `utils/` folder exports one util, and is named after it (`utils/isCaught.ts` → `isCaught`). Helpers shared by several utils get their own file too, never a grab-bag module.
- Constants and types are not utils: put a value shared across a domain in that domain's `constants.ts`, and a value used by a single module next to it.
- Before placing a new export, check where it is used and put it at the lowest level shared by all its users.

### Component folders (frontend)

- No `components/` folder: in `frontend/`, every `.tsx` is a component, so it sits directly in its domain folder (`frontend/users/LoginForm.tsx`).
- A component that assembles child components used by nothing else becomes a folder named after it, with itself as `index.tsx` and its children next to it (`Owner/index.tsx`, `Owner/AddGiftForm.tsx`). Import the folder, not its index: `@/frontend/wishlists/PageLoader/Owner`.
- A child used by several components sits in the closest folder they share (`GiftList.tsx` in `PageLoader/`, used by both `Owner` and `Visitor`); a component used across domains sits at the root of `frontend/` (`SubmitButton.tsx`, `Panel.tsx`). Hooks, utils, types and constants follow the same rule: as close as possible to their consumers.
- When a component gets a second consumer elsewhere, move it up to the closest shared folder.
- Standalone hooks go in a `hooks/` folder next to their consumers (`frontend/i18n/hooks/useTranslate.ts`, `PageLoader/hooks/useGiftListDisplay.ts`). Hooks that read a provider's context stay in the provider file.

### Names: folders give the context

- A file and its export drop the words its folders already say: `users/MenuLoader/Menu.tsx` exports `Menu`, not `UserMenu`; `purchases/actions.ts` exports `leave`, not `leavePurchase`; `wishlists/queries.ts` exports `get`. `delete` is a reserved word: use `remove`.
- When a file imports two exports with the same short name, alias them with the context the path gave: `import { Provider as GiftsProvider } from '@/frontend/gifts/Provider'`, `import { remove as deleteGift } from '@/backend/gifts/actions'`.
- A provider's props are its API, not file names: keep them self-describing (`addGift`, `leavePurchase`) even when the action they receive is short (`addGift={add.bind(null, wishlist.id)}`).

### Comments: none

No comments in TypeScript code — no line, block, JSX or JSDoc comment. `pnpm lint` fails on any of them (`scripts/checkNoComments.mts`, since Biome cannot express this rule). SQL migrations are not checked.

Names and structure carry the meaning. When something non-obvious needs saying — a workaround, an external constraint, a counter-intuitive decision — encode it instead:

- in a name: `const isLastPage = document.getElementById('endOfListMarker') !== null` rather than a comment above the check;
- in a small, well-named helper: `deleteIncomplete(giftId)` in `purchases/queries.ts` rather than a comment above an inline query;
- in a test that describes the behavior.

```ts
// Avoid — the reason lives in a comment that goes stale and fails the lint
// A group purchase still looking for people gives way to a solo buyer.
database.delete(purchases).where(and(eq(purchases.giftId, giftId), lt(countPurchaseBuyers(), purchases.requiredBuyerCount)));

// Prefer — the reason lives in the name
deleteIncomplete(giftId);
```

### State: no global store

- Prefer, in order: local state, derived values/props, lifting state up, or React context scoped to the subtree that needs it.
- State that must survive a navigation goes in the URL (path or search params) — e.g. the search query as `/?q=pika`, a modal that other pages open as its own route — never in a module-level store.

### Node scripts: strict TypeScript only

- Every standalone Node script is a `.mts` file — never `.mjs` or `.js`. Node runs them directly (`node script.mts`), no build step or `tsx` needed.
- Scripts must pass strict typechecking wired into the `check` script: a `scripts/` folder gets its own strict `tsconfig.json` (`module: nodenext`, `strict: true`, `include: ["./**/*.mts"]`).

### Validation: always check before finishing

- After writing or modifying code, always run `pnpm check` (TypeScript) and `pnpm lint` (Biome).
- Fix all errors and warnings before considering the task done — never leave broken types or lint violations behind.

## Commits

Follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

- Types: `feat` (new feature), `fix` (bug fix), plus `build`, `chore`, `ci`, `docs`, `style`, `refactor`, `perf`, `test`.
- Scope is optional, in parentheses: `feat(search): ...`.
- Description: short, imperative, lowercase, no trailing period.
- Breaking change: `!` before the colon (`feat!: ...`) and/or a `BREAKING CHANGE: ...` footer.
- One logical change per commit.

## Code style (Biome)

Biome (`biome.json`) is the only linter and formatter; there is no ESLint or Prettier.

- `pnpm lint` checks; `pnpm format` applies the safe fixes (formatting, import order, sorting).
- Code must pass `pnpm lint` before any commit.

Rules:

- 2-space indent, single quotes (JSX attributes keep double quotes), semicolons always, ES5 trailing commas.
- Import order, with a blank line between groups: Node builtins (`node:*`) → packages → aliases (`@/`) → relative paths.
- Sorted: JSX attributes, object keys (JS/TS only; JSON files keep their conventional order).
- Enforced as errors: `noConsole`, `noUnusedImports`, `noUnusedVariables`, `noDoubleEquals`, `useAwait`, `useNamingConvention`.
- No comments: `pnpm lint` also runs `scripts/checkNoComments.mts` after Biome.
- Biome's `next` and `react` domains are enabled (they replace the old `eslint-config-next` rules).
- `public/`, `*.md` and `next-env.d.ts` are excluded.
