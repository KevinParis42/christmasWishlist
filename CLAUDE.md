## Coding order

When starting a new task, follow this sequence:

1. **Refactor first**: review the existing code touched by the task. Apply all coding rules (naming, flat conditions, composition over config arrays, pure functions, no abbreviations). Clean up before adding anything new.
2. **Red**: write a failing test that describes the expected behavior.
3. **Green**: write the minimal code to make the test pass.
4. **Validate**: run `pnpm test`, `pnpm check` and `pnpm lint`. Fix all errors before moving on.

## Testing

- **Runner**: Vitest 5 + React Testing Library (jsdom), `@testing-library/user-event` for interactions, `@testing-library/jest-dom` matchers. `pnpm test` runs once; `pnpm test:watch` watches.
- **Co-located tests**: `VisitorWishlist.tsx` → `VisitorWishlist.test.tsx`.
- **Test structure: no conditions, no loops** — write tests as flat, self-contained sequential steps. Every test carries its own fixtures, render and assertions inline, even when that repeats the test next to it: a reader must understand a test without scrolling out of it, and duplication between tests is the accepted price. This covers the gifts and wishlists passed as props, the URL a test starts from, and the values it asserts on — a shared `const gifts` or a `const LEGO_BOUQUET` at the top of the file hides exactly what the test is about. The only extractions allowed are mechanical and intent-free: DOM plumbing (e.g. a `getDisplayedGiftTitles()` reading the rendered list items) and global resets in `vitest.setup.ts`. Never factor out a test's logic, fixtures or assertions.
- **Extend before adding**: before writing a new test, read the existing tests of that component. If one already sets up a close scenario (same fixtures, same starting URL, same user flow), extend it with the new steps and assertions, and rename it if its name no longer covers what it checks. Only write a new test when no existing one comes close.
- **Test through the component (BDD), not internals**: assert observable behavior (rendered text, accessible names, the URL) via the rendered component, found the way a user finds it — `getByRole`, `getByText`, never class names. Do not unit-test pure helpers (`getGiftPurchase`, `getHttpUrlOrNull`) or hooks in isolation — cover their logic through the component that uses them.
- **Async Server Components cannot be rendered by Vitest**: keep the page a thin async shell that fetches data and passes it to a synchronous component; test that component with the data as props.
- **No network and no request-mocking library**: data and server actions go in as props (the page binds the real actions, tests pass `vi.fn()`). The only module mock is `next/navigation` in `vitest.setup.ts`, which makes `useSearchParams` read the jsdom URL.
- **Placeholder data is real data**: a gift fixture is a real product with its real name and product page (`{ title: 'LEGO Icons Bouquet de fleurs', url: 'https://www.lego.com/fr-fr/product/flower-bouquet-10280' }`) — never a mismatched pair or an invented product.
- **Placeholder URLs**: never `example.com` or invented domains — shops on their real host (`https://www.lego.com/fr-fr/...`, `https://www.fnac.com/...`), the app on its Vercel production domain, and anything playing an attacker on `attacker.test` (reserved, never resolves).
- **Coverage is a gap detector, not a target**: when measuring it, every remaining gap must be justified; chasing 100% produces tests reviewers delete.

## Architecture: domains mirror the database

- One domain folder per database entity: `users/` (`users` + `sessions` tables), `wishlists/` (`wishlists`), `gifts/` (`gifts`), `purchases/` (`purchases` + `purchase_buyers`). A domain holds its `actions/`, `queries/`, `components/`, `utils/`, `types.ts` and `constants.ts`.
- A domain's queries select only from its own tables. Authorization checks inside server actions may read another table (e.g. `addGift` checks the wishlist owner), but never return its data.
- Each domain exposes its data to the front through a `<Domain>Provider` + hooks in that domain (`UsersProvider` → `useCurrentUser`, `useUserDisplayName`; `WishlistsProvider` → `useWishlists`, `useWishlist`; `GiftsProvider` → `useGifts`, `useWishlistGifts`; `PurchasesProvider` → `usePurchases`, `useGiftPurchase`). Components read data through these hooks, never through ad-hoc props drilled from the page.
- A page that combines several domains lives in a sub-folder of the domain it is about (`wishlists/overview/`, `wishlists/page/`), with the same inner layout as a domain (`components/`, `utils/`, `types.ts`…): an async `<Name>Loader` server component calls the queries of each domain, binds the actions and mounts the providers; its client components consume several domains' hooks. Only these page sub-folders may combine domains — the rest of a domain stays on its own tables and hooks.
- `app/` routes stay thin: resolve params, render the loader.
- Purchase data (the `purchases` domain) never reaches a wishlist owner: `getPurchasesByGiftIds` is only called for visitors, and the owner page mounts no `PurchasesProvider`.

## i18n

- English is the default, unprefixed (`/`, `/wishlists/3`); French lives under `/fr` (`src/proxy.ts` rewrites unprefixed paths to `/en`).
- Every user-facing string goes through `translate` (server) or `useTranslate` (client). The English text is the key; add its French value to `src/i18n/fr.json`.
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

- Do not introduce a variable that is only referenced once — inline the expression directly.
- Only extract a variable when it is reused or when the expression is too complex to read inline.
- If you encounter a single-use variable while working on nearby code, inline it as part of the refactor step.

### Logic: pure functions and functional chaining

- Prefer `.filter().map().reduce()` over imperative loops with mutations.
- Keep functions pure: same input, same output, no side effects.
- Avoid `let` + reassignment when a chain or a `const` with a single expression works.

### Files: one util per file, constants out of utils/

- A file under a `utils/` folder exports one util, and is named after it (`utils/isCaught.ts` → `isCaught`). Helpers shared by several utils get their own file too, never a grab-bag module.
- Constants and types are not utils: put a value shared across a domain in that domain's `constants.ts`, and a value used by a single module next to it.
- Before placing a new export, check where it is used and put it at the lowest level shared by all its users.

### Comments: code must be self-explanatory

Default to zero comments. Clear names and structure replace comments; a comment is a rare, justified exception — not a habit. Bias hard toward none: when in doubt, leave it out.

Never write "what it does" comments — this includes function / hook / component header or JSDoc summaries. A block above `useX` / `ComponentX` / a function that restates what it does is noise; the name and signature already say it. This is the single most common offender — do not add it, ever, even for a new exported hook or component.

Never comment the what inline either. If a comment paraphrases the line it sits on — restating a value, a date, a type, or the maths behind an expected result — delete it. This applies to tests too: never annotate a literal or an assertion with its derivation.

A comment is justified only for what the reader genuinely cannot recover from the code, and even then keep it to the shortest possible note:

- a non-obvious why — a workaround, an external constraint, a counter-intuitive decision the code cannot express;
- a fact not visible at a glance — true but not derivable by reading the line (e.g. how many real Mondays a date range contains, why a magic number has that value).

Before resorting to a comment, try to encode the why in a name, a small helper, or a test — those don't go stale.

Decision test — before writing any comment, ask: without this line, would a competent reader miss something or misread the code? If no, don't write it. And if a reviewer could plausibly mark it "useless", don't write it.

```ts
// Avoid — header comment restating what the hook/component does
// Tracks a modal session: open on mount, close on unmount, timeout on idle.
export function useModalSessionTracking(name: string) { /* ... */ }

// Prefer — the name says it; no header comment
export function useModalSessionTracking(name: string) { /* ... */ }

// Avoid — restates what the code already says
const to = new Date('2026-01-10T23:59:00'); // 10 calendar days
expect(slot.average).toBe(4); // (20 + 20) / 10 days

// Prefer — no comment when the code is self-explanatory
const to = new Date('2026-01-10T23:59:00');
expect(slot.average).toBe(4);

// Prefer — a comment only for a fact the reader cannot derive at a glance
const to = new Date('2026-01-25T23:59:00'); // 3 real Tuesdays in range: 06, 13, 20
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
- Biome's `next` and `react` domains are enabled (they replace the old `eslint-config-next` rules).
- `public/`, `*.md` and `next-env.d.ts` are excluded.
