---
name: handoff
description: Generate a self-contained handoff text, in one copyable block, that gives the next Claude Code session the context to pick up this project where this session left off. Use when the user asks for a handoff, a session summary to resume later, or context for a new session.
disable-model-invocation: true
---

# Handoff

Produce a single text the user pastes as the first message of a new session. The next session starts cold: it has `CLAUDE.md` and the code, nothing from this conversation.

## Gather (read-only)

Run in one batch, do not modify any file:

- `git log --oneline -15` and `git status --short`
- `README.md` (the MVP list) and `CLAUDE.md` (only to avoid repeating it)
- `vercel ls` first rows, if useful to state what is in production
- The current conversation: decisions taken, what the user corrected or refused, what is in progress, what was explicitly deferred

## Write

In French (the user's language), concise, factual. Sections, in this order:

1. **Démarrage** — one line telling the next session to read `CLAUDE.md` first and to answer in French as a coach (step by step, explain the why, short).
2. **Le projet** — one or two sentences: what the app is, the stack, the production URL.
3. **Où on en est** — MVP checklist (✅ done / ⏭️ next / ⬜ todo) and the last commits that matter.
4. **Décisions prises** — choices made in this session and their why, that are not already written in `CLAUDE.md` or obvious from the code (e.g. a rejected option and the reason).
5. **Préférences de l'utilisateur** — how the user wants to work, as learned from their corrections (e.g. one commit per batch, confirm before committing). Skip anything already in `CLAUDE.md`.
6. **Prochaine étape** — the very next concrete action, including any step the user must run themselves (interactive commands are run by the user with `! command`).
7. **Points d'attention** — environment quirks, known issues, pending items (e.g. uncommitted files, things not verified).

Rules:

- Do not restate `CLAUDE.md`: point to it.
- State facts with their source (a commit hash, a file path); never claim something was verified if it was not.
- No secrets, tokens or `.env` values. No email addresses.
- No `<placeholders>` in commands: zsh reads them as redirections.

## Output

Reply with only:

- one short line saying it is ready to paste into a new session;
- the whole handoff in **one** fenced block, opened with four backticks followed by `markdown` and closed with four backticks, so that inner triple-backtick code blocks do not break it and the user can copy it in one click.

Write no file, and nothing after the block.
