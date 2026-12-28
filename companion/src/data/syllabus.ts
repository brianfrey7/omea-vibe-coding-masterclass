import type {
  AgentPatternRow,
  CommandShortcutRow,
  ModelMatrixRow,
  SyllabusModule,
} from '../types';

export const DEFAULT_SYLLABUS: SyllabusModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Workspace Setup, Live Companion & Git Foundations',
    focus: 'Orchestrator · Git/GitHub · Orphan Sync Worktree · GEMINI.md',
    summary:
      'Establish your project repo, always-on rules, and real-time Tablet Companion so every Chromebook chat and Unraid pull stays crystal clear.',
    steps: [
      {
        id: '1.1',
        moduleId: 'mod-1',
        title: 'Project, GitHub Repo & GEMINI.md Baseline',
        subtitle: 'Create your first clean multi-session home',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Orchestrator', 'Git & GitHub', 'GEMINI.md'],
        chromebookSteps: [
          'Confirm the chat is now inside the "OMEA Vibe Coding Masterclass" Project in the sidebar.',
          'Check the Files Changed / Git pane to see GEMINI.md, README.md, .gitignore, and scripts/push-sync.mjs.',
          'Open https://github.com/brianfrey7/omea-vibe-coding-masterclass in a Chromebook tab to inspect your new repo.',
        ],
        copyPrompt:
          'Walk me through GEMINI.md and scripts/push-sync.mjs in plain English. Show me what is on main versus the orphan companion-sync branch, and let me know if I should add any personal working preferences to GEMINI.md.',
        why: 'In past monolithic chats, rules and preferences got buried or forgotten. GEMINI.md acts like permanent DNA that every future Chromebook or Unraid session loads automatically.',
        aiStudioBridge:
          'In AI Studio, system instructions live inside one app prompt. In Antigravity, GEMINI.md lives right in your repo—shared by every model, branch, and computer you ever open it on.',
        unraidBridge:
          'Once you clone this repo on Unraid, your self-hosted Antigravity instance reads the exact same GEMINI.md and runs the exact same push-sync.mjs script.',
      },
      {
        id: '1.2',
        moduleId: 'mod-1',
        title: 'Deploy the Live Tablet Companion',
        subtitle: 'Dedicated database, audited rules & zero-secret real-time sync',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Orchestrator', 'Security Rules Audit', 'Live Sync'],
        chromebookSteps: [
          'Open the deployed Companion URL on your TCL NXTPAPER 14 and tap "Sign in with Google" (brianfrey7@gmail.com).',
          'Pick your favorite theme toggle (Ink Paper for NXTPAPER matte glass, or Studio Dark).',
          'Verify "Auto-Follow Chat" is ON and that Step 1.1 and 1.2 show completed checkmarks.',
        ],
        copyPrompt:
          'Explain how the zero-secret companion-sync branch, ETag 304 polling, and audited security rules work together in plain language—plus tell me one thing I can tweak in the Companion UI if I want.',
        why: 'Separating your reading guide (tablet) from your building surface (Chromebook) frees your chat screen for plans, diffs, and conversations without scrolling past giant instructions.',
        aiStudioBridge:
          'AI Studio gives you a single built-in preview tab. Antigravity lets you build real companion workflows connected to your own repo and cloud services.',
        unraidBridge:
          'Because Cloud Run reads the public companion-sync branch on GitHub, switching from Cloud Remote to Unraid keeps updating this exact same tablet screen automatically.',
      },
      {
        id: '1.3',
        moduleId: 'mod-1',
        title: 'Clean Git Workflow & Unraid Bridge',
        subtitle: 'Inspect commits, diffs, and confirm main stays spotless',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Git & GitHub', 'Diff Review', 'Unraid Bridge'],
        chromebookSteps: [
          'Open the repository link in the live status strip above and click into the latest commit.',
          'Switch the GitHub branch dropdown between "main" and "companion-sync" to see why they are completely separate.',
          'Send the prompt below on your Chromebook to practice reading a diff and verifying your Unraid pull command.',
        ],
        copyPrompt:
          'Let us practice Step 1.3: show me git status, git log -n 3, and explain how branches + diffs work using our repo right now. Also give me the exact 3 commands I will run on my Unraid instance to pull and verify this project.',
        why: 'When you are new to GitHub, seeing two clean branches side by side makes version control click instantly: main holds your presentation code, while companion-sync holds live status.',
        aiStudioBridge:
          'AI Studio keeps opaque version snapshots inside one browser tab. Git gives you human-readable commit history, reversible diffs, and freedom to experiment on branches safely.',
        unraidBridge:
          'GitHub is the bridge between Cloud Remote and Unraid: commit & push from Chromebook, then git pull on Unraid (or vice versa) with zero copy-pasting or ZIP downloads.',
      },
    ],
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Nail the End Product — Scoping & Reviewable Artifacts',
    focus: '/grill-me · /plan · Ctrl+L Quoting · /btw · Gemini Neon (High)',
    summary:
      'Before writing a single slide, describe exactly what your OMEA vibe coding presentation and offline showcase demos should be—and lock in a reviewable blueprint.',
    steps: [
      {
        id: '2.1',
        moduleId: 'mod-2',
        title: 'Describe Your Exact End Product (/grill-me)',
        subtitle: 'One-question-at-a-time interview for your OMEA session',
        recommendedModel: 'Gemini Neon · High',
        modelFamily: 'neon',
        features: ['/grill-me', 'Gemini Neon (High)'],
        chromebookSteps: [
          'Click the model picker in your Chromebook chat and switch to Gemini Neon with thinking set to High.',
          'Notice how /grill-me asks ONE focused question at a time instead of dumping a giant checklist.',
          'Answer naturally in your own voice—if you discover a tangent worth exploring, just ask to branch!',
        ],
        copyPrompt:
          '/grill-me Help me describe exactly what my OMEA Professional Development Conference presentation on Vibe Coding should be. Ask me ONE question at a time covering: session length, audience comfort level, core story/hook, visual style, presenter notes/clicker needs, and how I want attendees to experience the demos and takeaways.',
        why: 'Strong scoping prevents wasted rebuilds. Switching to Gemini Neon (High) lets the agent probe edge cases and music-educator framing before any files exist.',
        aiStudioBridge:
          'In AI Studio, most people jump straight into "build me a slide deck" and spend 20 turns undoing guesses. /grill-me flips that around into a crisp editorial interview.',
        unraidBridge:
          'We will save your final scoping summary right into presentation/BRIEF.md and commit it to GitHub so your Unraid session inherits every creative decision.',
      },
      {
        id: '2.2',
        moduleId: 'mod-2',
        title: 'Multi-Computer / Multi-Account Demo Inventory',
        subtitle: 'Catalog every AGY & AI Studio app you want to show offline',
        recommendedModel: 'Gemini Neon · High',
        modelFamily: 'neon',
        features: ['Offline Architecture', 'Cross-Account Planning'],
        chromebookSteps: [
          'Keep Gemini Neon · High selected.',
          'Share whatever apps you already remember from AI Studio or Antigravity (across any computer or account)—even rough titles are great!',
          'We will pick the right offline strategy for each demo: static bundle, mocked/replayed AI response, or interactive fallback.',
        ],
        copyPrompt:
          'Let us do Step 2.2: create presentation/DEMO-INVENTORY.md. Help me list every app I have created across Antigravity and Google AI Studio (on multiple computers and accounts) that I want to showcase at OMEA. For each demo, map out how we will pull it in safely (no secrets or student PII) and make it run 100% offline.',
        why: 'Conference hall Wi-Fi fails at the worst possible moment. Planning offline strategies per demo upfront guarantees smooth live storytelling without panicking about logins or API quotas.',
        aiStudioBridge:
          'AI Studio apps often depend on live Gemini calls and cloud auth. We will wrap or replay them locally so attendees still feel the real magic offline.',
        unraidBridge:
          'Your Unraid server can hold the master archive of exported repos and builds so you can rehearse or copy the final USB kit from home anytime.',
      },
      {
        id: '2.3',
        moduleId: 'mod-2',
        title: 'Reviewable Blueprint (/plan), Ctrl+L & /btw',
        subtitle: 'Edit the plan before coding and ask zero-derailment side questions',
        recommendedModel: 'Gemini Neon · High',
        modelFamily: 'neon',
        features: ['/plan', 'Ctrl+L Quoting', '/btw'],
        chromebookSteps: [
          'Paste the /plan prompt below and wait for the reviewable Implementation Plan artifact.',
          'Highlight one line in the plan, press Ctrl+L to quote it directly into chat, and ask to tweak it!',
          'Try one /btw side question (e.g., "/btw What is the difference between a SPA and a self-contained HTML file?") to see how it answers without cluttering your build thread.',
        ],
        copyPrompt:
          '/plan Based on presentation/BRIEF.md and presentation/DEMO-INVENTORY.md, write a clear, reviewable Implementation Plan for my OMEA Vibe Coding presentation deck, presenter notes, projector visuals, and offline demo launcher. Wait for my Ctrl+L quoted feedback before writing any app code.',
        why: 'Quoting with Ctrl+L gives surgical feedback, while /btw lets your curiosity roam freely without polluting the main build plan.',
        aiStudioBridge:
          'AI Studio usually mixes explanation and code changes in one stream. Antigravity separates the Plan Artifact from Execution so you stay the director.',
        unraidBridge:
          'The approved plan lives as Markdown in git history—great documentation if you revisit or expand the session for another conference next year.',
      },
    ],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Precision Context, Steering & Custom Rules',
    focus: '@filename/@folder · @rules: · Gemini Helium · /compact · @conversation:',
    summary:
      'Stop re-explaining the same preferences. Build on-demand rules, point to exact files, polish rapidly with Gemini Helium, and compact cleanly between milestones.',
    steps: [
      {
        id: '3.1',
        moduleId: 'mod-3',
        title: 'Create On-Demand Manual Rules (.agents/rules/*.md)',
        subtitle: 'Build reusable guardrails you invoke only when needed',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['@rules:', 'Manual Rules'],
        chromebookSteps: [
          'Switch back to Orchestrator for clean scaffolding.',
          'After the files are created, type @rules: in the Chromebook chat box to see your new rules appear in the autocomplete menu!',
          'Inspect each rule file to see why manual rules save context compared to putting everything in GEMINI.md.',
        ],
        copyPrompt:
          'Let us do Step 3.1: create three manual-trigger rule files in .agents/rules/: offline-bundle-guard.md (zero external CDNs/APIs/fonts), omea-educator-voice.md (practical, encouraging music-educator framing with minimal jargon), and projector-readability.md (16:9 widescreen, high contrast, >=24px body copy). Explain how to call them with @rules:.',
        why: 'GEMINI.md loads every turn, so keeping it lean saves tokens and focus. Manual @rules: files let you pull specialized checklists in only during relevant tasks.',
        aiStudioBridge:
          'Instead of copy-pasting giant style guides into every AI Studio chat, @rules: lets you snap reusable guardrails onto any turn in 2 seconds.',
        unraidBridge:
          'Manual rules live inside .agents/rules/ in your repo, so Unraid automatically discovers the exact same @rules: menu after git pull.',
      },
      {
        id: '3.2',
        moduleId: 'mod-3',
        title: 'Scaffold Deck & Demo Launcher (+ Gemini Helium Polish)',
        subtitle: 'Use @folder/@filename mentions, then switch to Helium for fast tweaks',
        recommendedModel: 'Gemini Helium',
        modelFamily: 'helium',
        features: ['@filename / @folder', 'Gemini Helium'],
        chromebookSteps: [
          'Start with Orchestrator to scaffold the presentation shell, presenter notes view, and demo launcher.',
          'Once built, switch your Chromebook model picker to Gemini Helium for 2–3 quick visual/typography polish turns—notice how snappy it feels!',
          'Use @presentation/ when steering edits so the agent only reads what matters.',
        ],
        copyPrompt:
          'Let us do Step 3.2: using @presentation/BRIEF.md, @rules:omea-educator-voice, @rules:projector-readability, and @rules:offline-bundle-guard, scaffold our 100% offline OMEA presentation shell and unified showcase demo launcher inside presentation/. Then tell me 3 quick polish prompts I can try after switching to Gemini Helium.',
        why: 'Using @folder/@filename prevents unnecessary file scans, and switching to Gemini Helium for layout polish saves your flagship Neon/Carbon quota for harder reasoning.',
        aiStudioBridge:
          'In AI Studio you often run a heavyweight model even for tiny color or spacing tweaks. Pairing Orchestrator/Neon with Helium gives you instant feedback loops.',
        unraidBridge:
          'Once committed on a clean branch, you can preview the exact same presentation/ folder locally on Unraid or directly from any laptop browser.',
      },
      {
        id: '3.3',
        moduleId: 'mod-3',
        title: 'Clean Context Handoff (/compact & @conversation:)',
        subtitle: 'Keep long projects fast, crisp, and focused across chats',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['/compact', '@conversation:'],
        chromebookSteps: [
          'Review your git diff and commit Module 3 work to main (or your presentation branch).',
          'Run /compact on your Chromebook to summarize finished work into a crisp milestone checkpoint.',
          'Practice mentioning a past milestone chat with @conversation: so you see how separate chats link cleanly without starting from scratch.',
        ],
        copyPrompt:
          'Let us finish Step 3.3: commit our Module 3 progress cleanly to GitHub, update the Live Companion, and show me exactly when to use /compact vs. starting a fresh chat linked with @conversation:.',
        why: 'Monolithic mega-threads degrade quality and slow down replies. Compacting or starting a linked milestone chat keeps reasoning sharp.',
        aiStudioBridge:
          'AI Studio chats get unwieldy once a project grows. /compact + @conversation: lets you keep every past decision reachable without carrying dead weight.',
        unraidBridge:
          'Because git holds the real code and docs, even a completely fresh chat on Unraid picks up the full truth right from the repository.',
      },
    ],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Multi-Agent Breadth — Visuals & Offline Showcase Demos',
    focus: '/swarm · @verifier · browser subagent · Feature Branches',
    summary:
      'Multiply your creative output by running parallel specialists for slide visuals and narrative, consolidating your cross-account demos offline, and verifying at 16:9.',
    steps: [
      {
        id: '4.1',
        moduleId: 'mod-4',
        title: 'Parallel Slide Visuals & Narrative (/swarm)',
        subtitle: 'Named workers + @verifier collaborating on a shared board',
        recommendedModel: 'Orchestrator + /swarm',
        modelFamily: 'orchestrator',
        features: ['/swarm', 'Feature Branch', 'Diff Review'],
        chromebookSteps: [
          'Notice we first create a feature branch (e.g., feat/omea-visuals) so experiments never break main.',
          'Trigger /swarm with named roles: @narrative (educator story & speaker notes), @visuals (local SVG/interactive diagrams), and @verifier (offline + contrast checks).',
          'Watch the live swarm board as workers collaborate, then review the diff before merging back to main!',
        ],
        copyPrompt:
          '/swarm Create a feature branch feat/omea-visuals and collaborate in parallel on my OMEA presentation: @narrative drafts slide copy and speaker notes aligned to @rules:omea-educator-voice; @visuals builds crisp 100% offline SVG & interactive diagrams explaining vibe coding for music teachers; @verifier checks every file for zero external URLs, high contrast, and @rules:projector-readability compliance. Report back before merging.',
        why: '/swarm excels at breadth: independent slices (narrative, diagrams, verification) finish simultaneously with an adversarial checker catching mistakes right away.',
        aiStudioBridge:
          'AI Studio is one voice at a time. /swarm is like directing a mini creative team—writer, graphic designer, and QA editor—working from the same brief.',
        unraidBridge:
          'All swarm edits land on a normal Git feature branch, so you can inspect the exact pull request or commit diff later on Unraid or GitHub.com.',
      },
      {
        id: '4.2',
        moduleId: 'mod-4',
        title: 'Import & Offline-Harden Your AGY + AI Studio Demos',
        subtitle: 'Consolidate apps from multiple computers and accounts safely',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Offline Hardening', 'Demo Packaging'],
        chromebookSteps: [
          'Gather the exports, GitHub links, or screenshots of the demos listed in presentation/DEMO-INVENTORY.md.',
          'For each demo, we strip any live keys or student PII, add an "Offline Replay" mode, and tag whether it began in AI Studio or Antigravity.',
          'Wire every hardened demo into the unified 1-click launcher so you can jump smoothly during your talk.',
        ],
        copyPrompt:
          'Let us do Step 4.2: guide me through importing and offline-hardening our showcase demos from presentation/DEMO-INVENTORY.md into demos/. Check each one for secrets, student PII, external CDN calls, and live AI dependencies—and wrap any AI calls in realistic offline replay modes with an Origin badge ("AI Studio" vs "Antigravity").',
        why: 'Showing real tools you built across both AI Studio and Antigravity is the centerpiece of your OMEA talk—and offline hardening ensures zero awkward spinners on stage.',
        aiStudioBridge:
          'This is the ultimate AI Studio → Antigravity lesson: taking prototypes born in AI Studio and turning them into durable, local, portable showcases.',
        unraidBridge:
          'Keep your sanitized offline demos committed here so your presentation laptop and Unraid backup stay 100% identical.',
      },
      {
        id: '4.3',
        moduleId: 'mod-4',
        title: 'Projector-Resolution Visual QA (browser Subagent)',
        subtitle: 'Inspect every slide and demo automatically at 16:9 widescreen',
        recommendedModel: 'Orchestrator + browser subagent',
        modelFamily: 'orchestrator',
        features: ['browser Subagent', 'Visual QA'],
        chromebookSteps: [
          'Ask Antigravity to start the local presentation server and send the browser subagent through every slide and demo launcher card.',
          'Watch the background subagent report back without clogging your main context.',
          'Fix any clipped text, low contrast, or missing assets before merging your feature branch into main.',
        ],
        copyPrompt:
          'Let us do Step 4.3: start a local preview of our presentation and delegate a visual QA pass to the browser subagent at 16:9 widescreen resolution. Check every slide, SVG diagram, keyboard shortcut, and offline demo link for broken assets, overflow, readability, and zero network errors. Stop the server when finished and summarize what we should fix.',
        why: 'A dedicated browser subagent sees what the projector actually renders—catching clipped diagrams or tiny labels that code inspection misses.',
        aiStudioBridge:
          'Instead of manually clicking through every slide yourself, the browser subagent runs an automated rehearsal and hands you a concise punch list.',
        unraidBridge:
          'Pair this with git diff right before merging your feature branch into main so main always stays conference-ready.',
      },
    ],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Deep Debugging, Cross-Model Critique & Repeatable Audits',
    focus: 'Claude Sonnet/Opus 5.5 · Gemini Carbon · /boost · /run-workflow',
    summary:
      'Stress-test your presentation like a pro: get an independent cross-model critique, harden your trickiest demo with /boost, and automate repeatable checks.',
    steps: [
      {
        id: '5.1',
        moduleId: 'mod-5',
        title: 'Cross-Model Second Opinion (Claude Opus/Sonnet 5.5)',
        subtitle: 'Fresh eyes on educator clarity, pacing, and live-demo risk',
        recommendedModel: 'Claude Sonnet / Opus 5.5',
        modelFamily: 'claude',
        features: ['Claude 5.5 Cross-Check', 'Editorial Critique'],
        chromebookSteps: [
          'Open the model picker on your Chromebook and switch to Claude Sonnet 5.5 or Claude Opus 5.5.',
          'Send the critique prompt—do NOT ask it to rewrite files yet; ask for an honest second opinion!',
          'Pick the best suggestions, quote them with Ctrl+L, and decide which to apply.',
        ],
        copyPrompt:
          'Act as an experienced music-education conference reviewer who has never seen this repo. Review @presentation/ and give me an honest, constructive critique of: (1) pacing and cognitive load for music teachers new to coding, (2) where my "vibe coding" story gets too technical, (3) weak transitions between slides and demos, and (4) the top 3 improvements that will make attendees walk away excited.',
        why: 'Different model families have genuinely different blind spots. A cross-model review from Claude 5.5 often catches subtle pacing or phrasing issues Gemini glosses over.',
        aiStudioBridge:
          'AI Studio locks you into Gemini models. Antigravity lets you bring Claude 5.5 into the exact same workspace and files with zero copy-pasting.',
        unraidBridge:
          'Save the chosen action items as a quick commit or GitHub Issue so you can track rehearsal polish cleanly from either device.',
      },
      {
        id: '5.2',
        moduleId: 'mod-5',
        title: 'Adversarial Hardening (/boost)',
        subtitle: 'Deep debug & challenge loop on your trickiest offline demo',
        recommendedModel: 'Gemini Neon (Extra) / Carbon',
        modelFamily: 'carbon',
        features: ['/boost', 'Gemini Carbon / Neon Extra'],
        chromebookSteps: [
          'Switch to Gemini Carbon or Gemini Neon (Extra) for maximum reasoning depth.',
          'Pick the single trickiest interaction (audio playback, state reset, AI replay fallback, or projector scaling).',
          'Run /boost so the agent actively tries to break it, diagnoses root causes, and verifies the fix.',
        ],
        copyPrompt:
          '/boost Stress-test our trickiest offline showcase demo (help me pick the riskiest one in demos/). Try to break it with rapid clicks, disconnected network, back/forward navigation, browser refresh, and weird viewport sizes. Diagnose every root cause, harden it, and prove the fix works.',
        why: '/swarm is for breadth across many parts; /boost is for depth on one gnarly problem—running challenge/fix loops until the edge case is truly solved.',
        aiStudioBridge:
          'In AI Studio, tough bugs often loop ("sorry, let me try that again"). /boost uses structured adversarial verification to break out of guessing loops.',
        unraidBridge:
          'Capture the tricky edge cases as a repeatable checklist or test script so your Unraid box can re-verify whenever you update a demo.',
      },
      {
        id: '5.3',
        moduleId: 'mod-5',
        title: 'Repeatable Conference-Readiness Audit (/run-workflow)',
        subtitle: 'Scripted verification across every slide and demo at once',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['/run-workflow', 'Automated Audit'],
        chromebookSteps: [
          'Switch back to Orchestrator.',
          'Run the scripted audit prompt to check every slide and demo against your conference checklist.',
          'Save the audit script in scripts/ so you can re-run it the night before OMEA in one command!',
        ],
        copyPrompt:
          '/run-workflow Build and run a repeatable conference-readiness audit script (scripts/audit-offline.mjs) across every file in presentation/ and demos/. Verify: (1) zero external http/https asset, font, or API dependencies; (2) zero leaked secrets or student PII patterns; (3) every demo has a fallback screenshot/reset button; and (4) clean keyboard/clicker navigation. Output a clear pass/fail table.',
        why: 'Instead of eyeballing 20 slides and 5 demos the night before your talk, /run-workflow gives you a deterministic green checkmark you can trust.',
        aiStudioBridge:
          'Antigravity runs real Node/shell scripts directly against your files—bridging AI creativity with rock-solid engineering checks.',
        unraidBridge:
          'Run node scripts/audit-offline.mjs anytime on Unraid or your presentation laptop right after pulling updates.',
      },
    ],
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'Portable Offline Kit, Reusable Skills & Unraid Handoff',
    focus: '/learn · Git Release Tags · /teamwork Tie-Breaker · Unraid Playbook',
    summary:
      'Package your talk into a bulletproof offline USB bundle, capture reusable Skills with /learn, tag v1.0-omea, and lock in your Unraid workflow.',
    steps: [
      {
        id: '6.1',
        moduleId: 'mod-6',
        title: 'Package the Offline Conference Kit',
        subtitle: 'One-folder, zero-internet USB bundle with instant launcher',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Offline Bundle', 'Airplane-Mode Test'],
        chromebookSteps: [
          'Have Antigravity assemble offline-kit/ with everything needed to run the slides and demos with zero Wi-Fi.',
          'Include a plain-English START-HERE.txt and both Mac/Windows/Chromebook launch instructions.',
          'Do a real airplane-mode rehearsal on your presentation laptop before leaving for OMEA!',
        ],
        copyPrompt:
          'Let us do Step 6.1: create a self-contained offline-kit/ build script (scripts/build-offline-kit.mjs) that bundles the OMEA presentation, presenter notes, local assets, and hardened showcase demos into one portable folder ready for a USB drive, plus a quick airplane-mode checklist and emergency fallback PDF/notes.',
        why: 'When you walk onto the conference stage, all you should need is a single folder that works identically on your laptop, a backup laptop, or a borrowed machine.',
        aiStudioBridge:
          'Cloud-hosted links are great for sharing afterward, while offline-kit/ protects the live moment on stage—and we can still include a QR handout for attendees!',
        unraidBridge:
          'Back up offline-kit/ to your Unraid share and keep a mirror on two USB drives (belt and suspenders!).',
      },
      {
        id: '6.2',
        moduleId: 'mod-6',
        title: 'Save Reusable Skills (/learn)',
        subtitle: 'Turn your favorite patterns into permanent Antigravity Skills',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['/learn', 'Custom Skills'],
        chromebookSteps: [
          'Look back at what felt most magical during this build (offline demo hardening, companion sync, or educator visual reviews).',
          'Run /learn to turn those workflows into reusable Skills saved for future projects!',
          'Inspect the generated SKILL.md to see how Antigravity loads Skills progressively only when relevant.',
        ],
        copyPrompt:
          '/learn Capture the reusable workflow we perfected in this project—specifically (1) converting any Google AI Studio or Antigravity app into a sanitized 100% offline showcase demo, and (2) syncing project progress to a Live Tablet Companion via an orphan companion-sync branch. Save these as clean reusable Skills and show me where they live.',
        why: 'Skills make every future project faster than the last. Unlike monolithic prompts, Skills activate automatically only on tasks that match.',
        aiStudioBridge:
          'Think of Skills as portable, auto-discovered mini-playbooks you train once and reuse across every future app, class tool, or conference talk.',
        unraidBridge:
          'Skills stored inside the repo (.agents/skills/) follow you via git pull straight onto your Unraid Antigravity instance.',
      },
      {
        id: '6.3',
        moduleId: 'mod-6',
        title: 'Tag v1.0-omea, Review Activity & Unraid Playbook',
        subtitle: 'Your first Git release tag + knowing when to use /teamwork',
        recommendedModel: 'Orchestrator (Neon + Helium)',
        modelFamily: 'orchestrator',
        features: ['Git Tags', '/teamwork Tie-Breaker', 'Unraid Playbook'],
        chromebookSteps: [
          'Create release tag v1.0-omea on main and confirm it appears under GitHub Releases/Tags.',
          'Check your Live Chat Activity tab and Unlocked Feature Badges on the TCL NXTPAPER 14 to celebrate every workflow you practiced!',
          'Read docs/UNRAID-PLAYBOOK.md so pulling, running, and continuing this project on Unraid is effortless.',
        ],
        copyPrompt:
          'Let us wrap up Step 6.3: create an annotated git tag v1.0-omea, push it to GitHub, write docs/UNRAID-PLAYBOOK.md (exact clone/pull/sync steps plus a tie-breaker note on when to use /teamwork for multi-day future projects), and push our final celebratory sync to the Live Tablet Companion!',
        why: 'A Git tag freezes an exact "known good" conference snapshot—if you experiment wildly the night before OMEA, v1.0-omea is always 1 command away.',
        aiStudioBridge:
          'You have gone from single-thread vibe coding to full project orchestration: scoped plans, rules, parallel swarms, cross-model reviews, audited security, offline kits, and Git releases.',
        unraidBridge:
          'Your Unraid box can pull v1.0-omea anytime, serve backups, and launch future multi-day /teamwork projects straight from your own hardware.',
      },
    ],
  },
];

export const MODEL_MATRIX: ModelMatrixRow[] = [
  {
    name: 'Orchestrator',
    tier: 'Google AI Pro (Default)',
    effortLevels: 'Auto-pairs planner + Helium executor',
    bestFor: 'Everyday feature building, multi-file edits, repo setup, and balanced speed + intelligence in one turn.',
    avoidFor: 'Pure cross-model second opinions or tiny 1-line color tweaks when you want instant Helium speed.',
    aiStudioAnalogy: 'Like having a senior architect write the blueprint and hand it instantly to a fast junior builder—inside a single message.',
  },
  {
    name: 'Gemini Neon',
    tier: 'Google AI Pro',
    effortLevels: 'Low · Medium · High · Extra',
    bestFor: 'Deep upfront scoping (/grill-me, /plan), architectural design, security reasoning, and complex multi-step plans.',
    avoidFor: 'Routine CSS tweaks or bulk formatting (overkill for quota and slower than Helium).',
    aiStudioAnalogy: 'Your flagship deep-thinking Gemini Pro model—dial Low for quick checks, High for planning, Extra for gnarly puzzles.',
  },
  {
    name: 'Gemini Carbon',
    tier: 'Google AI Pro',
    effortLevels: 'Low · Medium · High',
    bestFor: 'Alternative frontier reasoning on tricky bugs, /boost stress-tests, and creative problem framing.',
    avoidFor: 'Fast repetitive edits across files.',
    aiStudioAnalogy: 'A heavy-duty specialist sitting beside Neon—great when you want a different Gemini reasoning perspective.',
  },
  {
    name: 'Gemini Helium',
    tier: 'All Plans',
    effortLevels: 'Low · Medium · High · Extra',
    bestFor: 'Fast UI/typography polish, copy tweaks, focused edits, and parallel subagent execution.',
    avoidFor: 'Open-ended architecture or subtle security-rule design from scratch.',
    aiStudioAnalogy: 'Turbocharged Flash-class speed with surprising precision—awesome for rapid visual dialing.',
  },
  {
    name: 'Gemini Hydrogen',
    tier: 'All Plans',
    effortLevels: 'Low · Medium · High · Extra',
    bestFor: 'Reliable lightweight executor fallback when Helium is busy or for simple quick scripts.',
    avoidFor: 'Flagship conference strategy or complex debugging.',
    aiStudioAnalogy: 'A dependable everyday utility model that stretches quota.',
  },
  {
    name: 'Claude Sonnet / Opus 5.5',
    tier: 'Google AI Pro',
    effortLevels: 'Standard / Deep reasoning',
    bestFor: 'Cross-model second opinions, educator-voice editorial critiques, and breaking out of Gemini blind spots.',
    avoidFor: 'Running every routine turn (save it for high-leverage reviews & tricky impasses).',
    aiStudioAnalogy: 'Bringing an outside consultant into the same room—reading your exact repo without leaving Antigravity.',
  },
];

export const MULTI_AGENT_MATRIX: AgentPatternRow[] = [
  {
    pattern: 'Single Thread',
    scope: '1 small task',
    whenToPick: 'Quick Q&A, single-file copy edit, or a focused polish loop.',
    tieBreaker: 'If you know the exact 1–2 lines to change, stay simple.',
    exampleInProject: 'Tweaking a slide title with Gemini Helium.',
  },
  {
    pattern: 'Orchestrator',
    scope: 'Default multi-step turn',
    whenToPick: 'Planning + coding in one turn with fast execution.',
    tieBreaker: 'Your everyday default—switch only when breadth, depth, or another model helps.',
    exampleInProject: 'Scaffolding GEMINI.md, push-sync, and Companion files.',
  },
  {
    pattern: 'browser / research Subagents',
    scope: 'Background specialist',
    whenToPick: 'Live visual QA in a browser or broad read-only codebase/docs lookups.',
    tieBreaker: 'Keeps noisy screenshots and 30 file reads out of your main chat context.',
    exampleInProject: 'Checking every OMEA slide at 16:9 widescreen in Step 4.3.',
  },
  {
    pattern: '/swarm',
    scope: 'Breadth (parallel slices)',
    whenToPick: 'Independent parts built simultaneously plus an adversarial @verifier.',
    tieBreaker: 'Use /swarm when you have 3+ parallel deliverables (copy, SVG diagrams, checks).',
    exampleInProject: 'Step 4.1: @narrative + @visuals + @verifier on a feature branch.',
  },
  {
    pattern: '/boost',
    scope: 'Depth (1 tough bug)',
    whenToPick: 'One stubborn edge case or brittle interaction that resists normal fixes.',
    tieBreaker: 'Breadth = /swarm. Depth on one hard problem = /boost.',
    exampleInProject: 'Step 5.2: stress-testing your riskiest offline demo until bulletproof.',
  },
  {
    pattern: '/run-workflow',
    scope: 'Repeatable scripted audit',
    whenToPick: 'Running the exact same checklist across many slides, demos, or files.',
    tieBreaker: 'If you will run it again the night before OMEA, make it a workflow script.',
    exampleInProject: 'Step 5.3: scanning every demo for external URLs, PII, and fallback buttons.',
  },
  {
    pattern: '/teamwork',
    scope: 'Hours-to-days marathon',
    whenToPick: 'Large multi-milestone initiatives spanning many PRs, tests, and sessions.',
    tieBreaker: 'Overkill for a 1-hour presentation task; ideal for future multi-day Unraid builds.',
    exampleInProject: 'Future: turning all your music-ed utilities into a unified teacher suite.',
  },
];

export const COMMANDS_AND_MENTIONS: CommandShortcutRow[] = [
  {
    syntax: '@filename / @folder',
    category: 'Context @',
    purpose: 'Points the agent straight to exact files/folders (path-only mention) so context stays lean.',
    example: '@presentation/BRIEF.md tighten the 5-minute opening hook.',
  },
  {
    syntax: '@rules:<name>',
    category: 'Context @',
    purpose: 'Attaches an on-demand manual rule from .agents/rules/ only for this turn.',
    example: '@rules:offline-bundle-guard inspect @demos/seating-chart/',
  },
  {
    syntax: '@conversation:<title>',
    category: 'Context @',
    purpose: 'Links a previous milestone chat so a fresh thread inherits context cleanly.',
    example: '@conversation:"OMEA Scoping" summarize the demo order we picked.',
  },
  {
    syntax: '/grill-me',
    category: 'Action /',
    purpose: '1-question-at-a-time scoping interview before designing or coding.',
    example: '/grill-me Help me define my exact OMEA end product.',
  },
  {
    syntax: '/plan',
    category: 'Action /',
    purpose: 'Generates a reviewable Implementation Plan artifact you can critique before execution.',
    example: '/plan Build the offline presentation and demo launcher.',
  },
  {
    syntax: '/btw',
    category: 'Action /',
    purpose: 'Asks a read-only side question without derailing or bloating your active build thread.',
    example: '/btw Why is an orphan git branch better than a folder for sync?',
  },
  {
    syntax: '/compact',
    category: 'Action /',
    purpose: 'Summarizes completed work into a clean checkpoint between milestones.',
    example: '/compact (run after committing Module 3)',
  },
  {
    syntax: '/learn',
    category: 'Action /',
    purpose: 'Saves a repeated workflow into a permanent, reusable Antigravity Skill.',
    example: '/learn Save our offline-demo hardening checklist as a Skill.',
  },
  {
    syntax: 'Ctrl+L',
    category: 'Shortcut',
    purpose: 'Quotes highlighted text from a plan, diff, or terminal directly into your prompt box.',
    example: 'Select a slide requirement in /plan → Ctrl+L → "Make this simpler."',
  },
  {
    syntax: 'git status / git diff',
    category: 'Git & Unraid',
    purpose: 'Inspects what changed before committing or pushing to GitHub.',
    example: 'Always verify main stays clean while companion-sync updates separately.',
  },
  {
    syntax: 'git pull origin main',
    category: 'Git & Unraid',
    purpose: 'Syncs Cloud Remote commits down to your Unraid Antigravity instance (or vice versa).',
    example: 'Run on Unraid before opening the project after a Chromebook session.',
  },
  {
    syntax: 'git tag -a v1.0-omea -m "..."',
    category: 'Git & Unraid',
    purpose: 'Freezes a permanent "known good" conference snapshot you can always roll back to.',
    example: 'Tag right after passing the offline airplane-mode rehearsal.',
  },
];

export const ALL_MASTERCLASS_FEATURES = [
  'Orchestrator',
  'Gemini Neon (High)',
  'Gemini Helium',
  'Gemini Carbon / Neon Extra',
  'Claude 5.5 Cross-Check',
  '/grill-me',
  '/plan',
  'Ctrl+L Quoting',
  '/btw',
  '/compact',
  '@filename / @folder',
  '@rules:',
  '@conversation:',
  '/swarm',
  '/boost',
  '/run-workflow',
  '/learn',
  'browser Subagent',
  'GEMINI.md',
  'Git & GitHub',
  'Git Tags',
  'Security Rules Audit',
  'Live Sync',
  'Offline Bundle',
  'Unraid Bridge',
];
