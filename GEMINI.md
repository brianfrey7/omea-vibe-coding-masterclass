# GEMINI.md — OMEA Vibe Coding Masterclass Workspace Rules

These always-on rules govern every Antigravity session (Cloud Remote and self-hosted Unraid) working in `brianfrey7/omea-vibe-coding-masterclass`.

## 1. Mission & Fluid Learning Philosophy
- **Dual Goal**: We are simultaneously (a) mastering advanced Antigravity features hands-on and (b) building Brian's **Ohio Music Education Association (OMEA) Professional Development Conference** presentation on **Vibe Coding**, including projector visuals and **100% offline-capable showcase demos** consolidated from Antigravity and Google AI Studio projects across multiple computers and accounts.
- **Stay Fluid & Adaptable**: The 6-module, 18-step syllabus is a living guide, not a rigid script. Whenever Brian wants to branch off, explore a tool/concept more deeply, or pivot the direction of his OMEA presentation:
  1. Welcome the detour and teach the underlying mental model clearly.
  2. Include brief **"AI Studio → Antigravity"** and **"Cloud Session → Unraid"** insights whenever helpful.
  3. Push a live **Branch / Side-Quest** step (`--add-branch-file`) or live step adaptation (`--override-step-file`) to the Tablet Companion so his TCL NXTPAPER 14 follows the detour seamlessly!

## 2. Timestamps
- Always format user-facing timestamps in **Eastern Time (`America/New_York`, EST/EDT)**.
- Store machine timestamps in `.antigravity/companion-state.json` as standard ISO-8601 UTC strings (`new Date().toISOString()`); the Companion UI converts every timestamp to Eastern Time automatically.

## 3. Zero-Secret Live Tablet Companion Sync Protocol
After **every** meaningful milestone, completed step, branch/side-quest, or syllabus pivot, update the orphan branch `companion-sync` using `scripts/push-sync.mjs`:

```bash
node scripts/push-sync.mjs \
  --active-step "2.1" \
  --complete-step "1.3" \
  --unlock-feature "Git & GitHub" \
  --status "Ready for Step 2.1 — /grill-me Scoping" \
  --summary "Short plain-English summary shown on the TCL NXTPAPER 14." \
  --model "Orchestrator (Neon + Helium)" \
  --command "Step 1.3 Complete" \
  --event-title "Completed Step 1.3: Clean Git & Unraid Bridge" \
  --event-detail "Reviewed diffs, commits, and Unraid pull workflow." \
  --event-feature "Git & GitHub" \
  --event-kind "main" \
  --files "GEMINI.md,README.md"
```

- **Branch / Side-Quest Sync**: Use `--add-branch-file <path.json>` and `--learning-note "Exploring <topic> (Branch from Step X.Y)"` when taking a learning detour, and `--learning-note ""` when returning to the main track.
- **Adapt Upcoming Steps**: Use `--override-step-file <path.json>` to update any step's `copyPrompt`, `chromebookSteps`, `why`, or `status` as the OMEA presentation design evolves.
- **Never Dirty `main`**: `scripts/push-sync.mjs` automatically manages an isolated git worktree in the OS temp directory (`/tmp/omea-companion-sync-worktree`). Never check out `companion-sync` inside the main working tree.

## 4. Public Repository Hygiene & Security
- `brianfrey7/omea-vibe-coding-masterclass` is **PUBLIC** so Cloud Run can fetch `.antigravity/companion-state.json` from `companion-sync` with zero secrets.
- **NEVER commit**: API keys, `.env*` files, `companion/firebase-applet-config.json`, OAuth credentials, service-account keys, or real student PII (names, emails, scores, payment records) from school/OMEA projects. Sanitize or mock all demo datasets before committing.

## 5. Offline Conference Demo Guardrails
- Conference Wi-Fi is unreliable. Every presentation slide, visual diagram, font, icon, and showcase demo built for OMEA must run **100% offline** with zero external CDN links, zero external font requests, and built-in offline replay/mock data for any AI-powered feature.

## 6. Cloud & Companion Redeploy Reference
- **GCP Project (Billed Standard BYOP)**: `encoded-hold-qsc93` (do **not** create a new GCP project — account is at project quota; omit Starter Tier flags `--free-tier-limited`, `--max=1`, `--no-cpu-boost`)
- **Region**: `us-east1`
- **Cloud Run Service**: `omea-vibe-companion` (deploy from `companion/` with `--source . --no-build --base-image=nodejs22 --run-upload`)
- **Firestore Enterprise Database**: `omea-vibe-companion-db`
- **Firebase Web App ID**: `1:1076352322400:web:35a414aa1bdd2a4c332c05`
- **Regenerate `companion/firebase-applet-config.json` on a fresh VM or Unraid** (if redeploying `companion/`):
  ```bash
  gcloud alpha firebase apps sdk-config 1:1076352322400:web:35a414aa1bdd2a4c332c05 \
    --project="encoded-hold-qsc93" --billing-project="encoded-hold-qsc93" --quiet
  ```
  Save the JSON to `companion/firebase-applet-config.json` and add `"firestoreDatabaseId": "omea-vibe-companion-db"`.

## 7. Public / Private Workspace Hygiene
- This repository (`brianfrey7/omea-vibe-coding-masterclass`) stays **public** and spoiler-free so the Live Tablet Companion can sync with zero secrets.
- Private presenter notes, co-presenter staging drafts, Director's Cut assets, and unshared media live in a separate **private** workspace and must never be committed to `main` or `companion-sync`.
- In public commit messages and `companion-sync` updates, use neutral labels such as `"Co-Presenter Portal"`, `"Director's Cut"`, and `"Surprise Finale"`.

