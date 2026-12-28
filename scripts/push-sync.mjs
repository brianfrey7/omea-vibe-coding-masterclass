#!/usr/bin/env node
/**
 * Zero-Secret Live Tablet Companion Sync Script
 *
 * Updates `.antigravity/companion-state.json` on the orphan branch `companion-sync`
 * using an isolated git worktree in os.tmpdir(), so `main` stays 100% clean across
 * Cloud Remote sessions and self-hosted Unraid instances.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const WORKTREE_DIR = path.join(os.tmpdir(), 'omea-companion-sync-worktree');
const SYNC_BRANCH = 'companion-sync';
const STATE_REL_PATH = path.join('.antigravity', 'companion-state.json');
const REPO_URL = 'https://github.com/brianfrey7/omea-vibe-coding-masterclass';
const MAX_EVENTS = 100;

function git(args, cwd = REPO_ROOT, allowFailure = false) {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch (err) {
    if (allowFailure) return null;
    const stderr = err.stderr ? String(err.stderr).trim() : err.message;
    throw new Error(`git ${args.join(' ')} failed in ${cwd}: ${stderr}`);
  }
}

function parseArgs(argv) {
  const opts = {
    completeSteps: [],
    unlockFeatures: [],
    files: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    const next = argv[i + 1];
    switch (flag) {
      case '--file':
        opts.file = next;
        i += 1;
        break;
      case '--active-step':
        opts.activeStepId = next;
        i += 1;
        break;
      case '--complete-step':
        if (next) {
          opts.completeSteps.push(
            ...next.split(',').map((s) => s.trim()).filter(Boolean)
          );
        }
        i += 1;
        break;
      case '--unlock-feature':
        if (next) {
          opts.unlockFeatures.push(
            ...next.split(',').map((s) => s.trim()).filter(Boolean)
          );
        }
        i += 1;
        break;
      case '--status':
        opts.chatStatus = next;
        i += 1;
        break;
      case '--summary':
        opts.chatSummary = next;
        i += 1;
        break;
      case '--learning-note':
        opts.learningModeNote = next ?? '';
        i += 1;
        break;
      case '--model':
        opts.lastModelUsed = next;
        i += 1;
        break;
      case '--command':
        opts.lastCommandUsed = next;
        i += 1;
        break;
      case '--event-title':
        opts.eventTitle = next;
        i += 1;
        break;
      case '--event-detail':
        opts.eventDetail = next;
        i += 1;
        break;
      case '--event-feature':
        opts.eventFeature = next;
        i += 1;
        break;
      case '--event-kind':
        opts.eventKind = next;
        i += 1;
        break;
      case '--files':
        opts.files = next
          ? next.split(',').map((s) => s.trim()).filter(Boolean)
          : [];
        i += 1;
        break;
      case '--add-branch-file':
        opts.addBranchFile = next;
        i += 1;
        break;
      case '--override-step-file':
        opts.overrideStepFile = next;
        i += 1;
        break;
      default:
        break;
    }
  }
  return opts;
}

function uniqueStrings(list) {
  return [...new Set((list || []).map((item) => String(item).trim()).filter(Boolean))];
}

function getMainHeadInfo() {
  const sha = git(['rev-parse', 'HEAD'], REPO_ROOT, true) || '';
  const message = git(['log', '-1', '--pretty=%s'], REPO_ROOT, true) || '';
  return { sha, message };
}

function cleanupWorktree() {
  if (fs.existsSync(WORKTREE_DIR)) {
    git(['worktree', 'remove', '--force', WORKTREE_DIR], REPO_ROOT, true);
    fs.rmSync(WORKTREE_DIR, { recursive: true, force: true });
  }
  git(['worktree', 'prune'], REPO_ROOT, true);
}

function prepareWorktree() {
  cleanupWorktree();

  const remoteRef = git(
    ['ls-remote', '--heads', 'origin', SYNC_BRANCH],
    REPO_ROOT,
    true
  );

  if (remoteRef) {
    git(
      ['fetch', 'origin', `+refs/heads/${SYNC_BRANCH}:refs/remotes/origin/${SYNC_BRANCH}`],
      REPO_ROOT
    );
    git(
      ['worktree', 'add', '-B', SYNC_BRANCH, WORKTREE_DIR, `origin/${SYNC_BRANCH}`],
      REPO_ROOT
    );
    return false;
  }

  git(['worktree', 'add', '--detach', WORKTREE_DIR, 'HEAD'], REPO_ROOT);
  git(['checkout', '--orphan', SYNC_BRANCH], WORKTREE_DIR);
  git(['rm', '-rf', '--quiet', '.'], WORKTREE_DIR, true);
  for (const entry of fs.readdirSync(WORKTREE_DIR)) {
    if (entry === '.git') continue;
    fs.rmSync(path.join(WORKTREE_DIR, entry), { recursive: true, force: true });
  }
  return true;
}

function readExistingState(statePath) {
  if (!fs.existsSync(statePath)) {
    return {
      syncVersion: 0,
      activeStepId: '1.1',
      completedStepIds: [],
      unlockedFeatures: [],
      chatStatus: 'Live Companion Initialized',
      chatSummary: '',
      learningModeNote: '',
      lastModelUsed: 'Orchestrator (Neon + Helium)',
      lastCommandUsed: 'Initial Setup',
      repoUrl: REPO_URL,
      latestCommitSha: '',
      latestCommitMessage: '',
      filesTouched: [],
      customSteps: [],
      stepOverrides: {},
      events: [],
    };
  }
  return JSON.parse(fs.readFileSync(statePath, 'utf8'));
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const headInfo = getMainHeadInfo();

  try {
    const isBootstrap = prepareWorktree();
    const statePath = path.join(WORKTREE_DIR, STATE_REL_PATH);
    let state = readExistingState(statePath);

    if (opts.file) {
      const incoming = JSON.parse(fs.readFileSync(path.resolve(opts.file), 'utf8'));
      state = {
        ...state,
        ...incoming,
        completedStepIds: uniqueStrings([
          ...(state.completedStepIds || []),
          ...(incoming.completedStepIds || []),
        ]),
        unlockedFeatures: uniqueStrings([
          ...(state.unlockedFeatures || []),
          ...(incoming.unlockedFeatures || []),
        ]),
        customSteps: incoming.customSteps ?? state.customSteps ?? [],
        stepOverrides: {
          ...(state.stepOverrides || {}),
          ...(incoming.stepOverrides || {}),
        },
        events: incoming.events ?? state.events ?? [],
      };
    }

    if (opts.activeStepId) state.activeStepId = opts.activeStepId;
    if (opts.completeSteps.length > 0) {
      state.completedStepIds = uniqueStrings([
        ...(state.completedStepIds || []),
        ...opts.completeSteps,
      ]);
    }
    if (opts.unlockFeatures.length > 0) {
      state.unlockedFeatures = uniqueStrings([
        ...(state.unlockedFeatures || []),
        ...opts.unlockFeatures,
      ]);
    }
    if (opts.chatStatus !== undefined) state.chatStatus = opts.chatStatus;
    if (opts.chatSummary !== undefined) state.chatSummary = opts.chatSummary;
    if (opts.learningModeNote !== undefined) {
      state.learningModeNote = opts.learningModeNote;
    }
    if (opts.lastModelUsed !== undefined) state.lastModelUsed = opts.lastModelUsed;
    if (opts.lastCommandUsed !== undefined) state.lastCommandUsed = opts.lastCommandUsed;
    if (opts.files !== null) state.filesTouched = uniqueStrings(opts.files);

    if (opts.addBranchFile) {
      const branchStep = JSON.parse(
        fs.readFileSync(path.resolve(opts.addBranchFile), 'utf8')
      );
      const existing = Array.isArray(state.customSteps) ? state.customSteps : [];
      const idx = existing.findIndex((s) => s.id === branchStep.id);
      if (idx >= 0) {
        existing[idx] = { ...existing[idx], ...branchStep };
      } else {
        existing.push(branchStep);
      }
      state.customSteps = existing.slice(0, 30);
    }

    if (opts.overrideStepFile) {
      const overrides = JSON.parse(
        fs.readFileSync(path.resolve(opts.overrideStepFile), 'utf8')
      );
      state.stepOverrides = {
        ...(state.stepOverrides || {}),
        ...overrides,
      };
    }

    state.repoUrl = REPO_URL;
    if (!state.latestCommitSha || headInfo.sha) {
      state.latestCommitSha = headInfo.sha;
    }
    if (!state.latestCommitMessage || headInfo.message) {
      state.latestCommitMessage = headInfo.message;
    }

    const nowIso = new Date().toISOString();
    state.updatedAt = nowIso;
    state.syncVersion = (Number(state.syncVersion) || 0) + 1;

    if (opts.eventTitle) {
      const newEvent = {
        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        stepId: state.activeStepId,
        title: opts.eventTitle,
        detail: opts.eventDetail || state.chatSummary || '',
        modelUsed: state.lastModelUsed || 'Orchestrator (Neon + Helium)',
        featureTag: opts.eventFeature || 'Workflow',
        kind: opts.eventKind || 'main',
        commitSha: state.latestCommitSha || '',
        files: state.filesTouched || [],
        timestamp: nowIso,
      };
      state.events = [newEvent, ...(state.events || [])].slice(0, MAX_EVENTS);
    }

    fs.mkdirSync(path.dirname(statePath), { recursive: true });
    fs.writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`, 'utf8');

    const branchReadmePath = path.join(WORKTREE_DIR, 'README.md');
    if (isBootstrap || !fs.existsSync(branchReadmePath)) {
      fs.writeFileSync(
        branchReadmePath,
        [
          '# companion-sync (Orphan Live Sync Branch)',
          '',
          'This orphan branch stores `.antigravity/companion-state.json` for the OMEA Vibe Coding Masterclass Live Tablet Companion.',
          'It is updated automatically via `node scripts/push-sync.mjs` from an isolated git worktree so `main` stays completely clean.',
          '',
        ].join('\n'),
        'utf8'
      );
    }

    git(['add', STATE_REL_PATH, 'README.md'], WORKTREE_DIR);
    const diffStatus = git(['status', '--porcelain'], WORKTREE_DIR);
    if (!diffStatus) {
      console.log('No changes to push to companion-sync.');
      return;
    }

    const commitMsg = `sync(v${state.syncVersion}): ${state.chatStatus || 'Update companion state'}`;
    git(['commit', '-m', commitMsg], WORKTREE_DIR);
    git(['push', '-u', 'origin', SYNC_BRANCH], WORKTREE_DIR);

    console.log(
      `Synced v${state.syncVersion} (step ${state.activeStepId}) to origin/${SYNC_BRANCH}.`
    );
  } finally {
    cleanupWorktree();
  }
}

main();
