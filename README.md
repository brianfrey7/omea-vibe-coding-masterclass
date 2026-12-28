# OMEA Vibe Coding Masterclass

Hands-on **Antigravity Advanced Features Masterclass** built around developing Brian Frey's **Ohio Music Education Association (OMEA) Professional Development Conference** session on **Vibe Coding**—complete with projector-ready visuals, 100% offline showcase demos consolidated from Antigravity & Google AI Studio projects, and a **Live Tablet Companion** web app for the TCL NXTPAPER 14.

## Project Goals

1. **Learn Advanced Antigravity Workflows Hands-On**:
   - **Models & Thinking/Effort Levels** (Google AI Pro): Orchestrator, Gemini Neon (`Low`/`Medium`/`High`/`Extra`), Gemini Carbon, Gemini Helium, Gemini Hydrogen, and Claude Sonnet/Opus 5.5.
   - **Upfront Scoping & Artifacts**: `/grill-me` → `/plan` → `Ctrl+L` quoting before coding.
   - **Precision Context & Steering**: `@filename` / `@folder`, `@rules:`, `@conversation:`, `/btw`, and `/compact`.
   - **Multi-Agent Patterns**: Single Thread vs. Orchestrator vs. `browser`/`research` subagents vs. `/swarm` vs. `/boost` vs. `/run-workflow` vs. `/teamwork`.
   - **Persistent Customizations**: `GEMINI.md`, `.agents/rules/*.md`, and `/learn` skills.
   - **Git & GitHub + Unraid Bridge**: Clean commits, diffs, branches, tags, and seamless handoff between Cloud Remote sessions and self-hosted Unraid Antigravity.
2. **Build an Unforgettable OMEA Conference Presentation**:
   - Clear end-product design locked in via `/grill-me` and `/plan`.
   - Projector-ready visuals and educator-friendly framing.
   - 100% offline showcase demos (zero conference Wi-Fi risk).

## Repository Layout

- `GEMINI.md` — Always-on Antigravity workspace rules (Eastern Time, fluid branching, offline guardrails, automatic Live Companion sync).
- `scripts/push-sync.mjs` — Updates `.antigravity/companion-state.json` on the orphan branch `companion-sync` via a temporary git worktree in `/tmp` so `main` never gets dirtied.
- `companion/` — Live Tablet Companion web app deployed to Cloud Run (`omea-vibe-companion` in `encoded-hold-qsc93`, `us-east1`).
- *(Modules 2–6 will add `.agents/rules/`, `presentation/`, `demos/`, and `offline-kit/`.)*

## How Zero-Secret Live Tablet Sync Works

1. While working in Antigravity on your Chromebook (or on Unraid), the agent runs `node scripts/push-sync.mjs ...`.
2. That script pushes `.antigravity/companion-state.json` to the orphan branch **`companion-sync`** using an isolated git worktree outside `main`.
3. The Live Tablet Companion calls `POST /api/sync` (authenticated via Firebase ID token) which reads `companion-sync` from the public GitHub REST API using `If-None-Match` ETags (`304 Not Modified` uses zero rate-limit quota) and writes updates to Firestore, pushing them in real time to your TCL NXTPAPER 14.

## Unraid Quickstart

```bash
git clone https://github.com/brianfrey7/omea-vibe-coding-masterclass.git
cd omea-vibe-coding-masterclass
git pull origin main
```

Every commit pushed from Cloud Remote appears immediately on Unraid (and vice versa), and `node scripts/push-sync.mjs` works identically on Unraid without any manual worktree setup.
