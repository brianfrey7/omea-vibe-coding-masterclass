import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, applicationDefault, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OWNER_EMAIL = 'brianfrey7@gmail.com';
const GITHUB_SYNC_URL =
  'https://api.github.com/repos/brianfrey7/omea-vibe-coding-masterclass/contents/.antigravity/companion-state.json?ref=companion-sync';
const REPO_URL = 'https://github.com/brianfrey7/omea-vibe-coding-masterclass';

function loadConfig() {
  const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
  if (fs.existsSync(cfgPath)) {
    return JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  }
  return {
    projectId: process.env.GOOGLE_CLOUD_PROJECT || 'encoded-hold-qsc93',
    firestoreDatabaseId: process.env.FIRESTORE_DATABASE_ID || 'omea-vibe-companion-db',
  };
}

const config = loadConfig();
const projectId = config.projectId || 'encoded-hold-qsc93';
const databaseId = config.firestoreDatabaseId || 'omea-vibe-companion-db';

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({
      credential: applicationDefault(),
      projectId,
    });

const adminAuth = getAuth(adminApp);
const adminDb = getFirestore(adminApp, databaseId);

let cachedEtag = null;
let etagSeeded = false;

function sanitizeString(value, maxLen, fallback = '') {
  if (typeof value !== 'string') return fallback;
  return value.slice(0, maxLen);
}

function sanitizeStringArray(value, maxItems = 80, maxLen = 160) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const out = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim().slice(0, maxLen);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= maxItems) break;
  }
  return out;
}

function sanitizeCustomSteps(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 30).map((s) => ({
    id: sanitizeString(s?.id, 64),
    moduleId: sanitizeString(s?.moduleId, 32, 'mod-1'),
    parentStepId: sanitizeString(s?.parentStepId, 64),
    title: sanitizeString(s?.title, 180, 'Side-Quest Branch'),
    subtitle: sanitizeString(s?.subtitle, 240),
    recommendedModel: sanitizeString(s?.recommendedModel, 100, 'Orchestrator (Neon + Helium)'),
    modelFamily: sanitizeString(s?.modelFamily, 40, 'orchestrator'),
    features: sanitizeStringArray(s?.features, 10, 60),
    chromebookSteps: sanitizeStringArray(s?.chromebookSteps, 12, 400),
    copyPrompt: sanitizeString(s?.copyPrompt, 3000),
    why: sanitizeString(s?.why, 1500),
    aiStudioBridge: sanitizeString(s?.aiStudioBridge, 1000),
    unraidBridge: sanitizeString(s?.unraidBridge, 1000),
    isBranch: true,
    createdAt: sanitizeString(s?.createdAt, 64),
  })).filter((s) => s.id.length > 0);
}

function sanitizeStepOverrides(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const result = {};
  for (const [stepId, patch] of Object.entries(value).slice(0, 40)) {
    if (!stepId || typeof patch !== 'object' || patch === null || Array.isArray(patch)) continue;
    const cleanPatch = {};
    if (typeof patch.title === 'string') cleanPatch.title = patch.title.slice(0, 180);
    if (typeof patch.subtitle === 'string') cleanPatch.subtitle = patch.subtitle.slice(0, 240);
    if (typeof patch.recommendedModel === 'string') {
      cleanPatch.recommendedModel = patch.recommendedModel.slice(0, 100);
    }
    if (typeof patch.copyPrompt === 'string') cleanPatch.copyPrompt = patch.copyPrompt.slice(0, 3000);
    if (typeof patch.why === 'string') cleanPatch.why = patch.why.slice(0, 1500);
    if (typeof patch.aiStudioBridge === 'string') {
      cleanPatch.aiStudioBridge = patch.aiStudioBridge.slice(0, 1000);
    }
    if (typeof patch.unraidBridge === 'string') {
      cleanPatch.unraidBridge = patch.unraidBridge.slice(0, 1000);
    }
    if (Array.isArray(patch.chromebookSteps)) {
      cleanPatch.chromebookSteps = sanitizeStringArray(patch.chromebookSteps, 12, 400);
    }
    if (Array.isArray(patch.features)) {
      cleanPatch.features = sanitizeStringArray(patch.features, 10, 60);
    }
    result[stepId.slice(0, 64)] = cleanPatch;
  }
  return result;
}

function sanitizeEventId(raw, fallbackIdx) {
  const cleaned = String(raw || `evt-${Date.now()}-${fallbackIdx}`)
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 128);
  return cleaned || `evt-${Date.now()}-${fallbackIdx}`;
}

async function seedCachedEtag() {
  if (etagSeeded) return;
  etagSeeded = true;
  try {
    const snap = await adminDb.collection('sessionState').doc('current').get();
    if (snap.exists) {
      const existingEtag = snap.data()?.etag;
      if (typeof existingEtag === 'string' && existingEtag.length > 0) {
        cachedEtag = existingEtag;
      }
    }
  } catch (err) {
    console.warn('Could not seed cached ETag from Firestore:', err.message);
  }
}

const app = express();
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    serverTime: new Date().toISOString(),
  });
});

app.post('/api/sync', async (req, res) => {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return res.status(401).json({ error: 'Missing Authorization Bearer token.' });
  }

  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(match[1]);
  } catch (err) {
    console.warn('Token verification failed:', err.message);
    return res.status(401).json({ error: 'Invalid or expired sign-in token.' });
  }

  if (decoded.email !== OWNER_EMAIL || decoded.email_verified !== true) {
    return res.status(403).json({
      error: 'Only the verified workspace owner can trigger live sync.',
    });
  }

  const force = req.query.force === '1' || req.body?.force === true;
  await seedCachedEtag();

  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'omea-vibe-companion-cloud-run',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (!force && cachedEtag) {
    headers['If-None-Match'] = cachedEtag;
  }

  let ghRes;
  try {
    ghRes = await fetch(GITHUB_SYNC_URL, { headers });
  } catch (err) {
    console.error('GitHub sync fetch failed:', err);
    return res.status(502).json({ error: 'Unable to reach GitHub sync branch.' });
  }

  if (ghRes.status === 304) {
    return res.json({ status: 'unchanged' });
  }

  if (ghRes.status === 404) {
    return res.status(404).json({
      error: 'companion-sync state file has not been pushed yet.',
    });
  }

  if (!ghRes.ok) {
    const bodyText = await ghRes.text();
    console.error(`GitHub API ${ghRes.status}:`, bodyText.slice(0, 400));
    return res.status(502).json({
      error: `GitHub API returned status ${ghRes.status}.`,
    });
  }

  let payload;
  let state;
  try {
    payload = await ghRes.json();
    const rawJson = Buffer.from(payload.content || '', 'base64').toString('utf8');
    state = JSON.parse(rawJson);
  } catch (err) {
    console.error('Failed to decode companion-state.json:', err);
    return res.status(500).json({ error: 'Malformed companion state payload.' });
  }

  const nextEtag = ghRes.headers.get('etag') || null;
  const sessionDoc = {
    syncVersion: Number(state.syncVersion) || 1,
    activeStepId: sanitizeString(state.activeStepId, 64, '1.1'),
    completedStepIds: sanitizeStringArray(state.completedStepIds, 80, 64),
    unlockedFeatures: sanitizeStringArray(state.unlockedFeatures, 60, 80),
    chatStatus: sanitizeString(state.chatStatus, 240, 'Live Companion Ready'),
    chatSummary: sanitizeString(state.chatSummary, 2000),
    learningModeNote: sanitizeString(state.learningModeNote, 500),
    lastModelUsed: sanitizeString(state.lastModelUsed, 120, 'Orchestrator (Neon + Helium)'),
    lastCommandUsed: sanitizeString(state.lastCommandUsed, 120),
    repoUrl: sanitizeString(state.repoUrl, 300, REPO_URL),
    latestCommitSha: sanitizeString(state.latestCommitSha, 64),
    latestCommitMessage: sanitizeString(state.latestCommitMessage, 500),
    filesTouched: sanitizeStringArray(state.filesTouched, 40, 260),
    customSteps: sanitizeCustomSteps(state.customSteps),
    stepOverrides: sanitizeStepOverrides(state.stepOverrides),
    etag: sanitizeString(nextEtag || '', 200),
    updatedAt: sanitizeString(state.updatedAt, 64, new Date().toISOString()),
    lastSyncedAt: FieldValue.serverTimestamp(),
  };

  try {
    const batch = adminDb.batch();
    batch.set(adminDb.collection('sessionState').doc('current'), sessionDoc);

    const events = Array.isArray(state.events) ? state.events.slice(0, 100) : [];
    events.forEach((evt, idx) => {
      const eventId = sanitizeEventId(evt?.id, idx);
      const parsedMs = Date.parse(evt?.timestamp || '');
      const eventTimestamp = Number.isFinite(parsedMs)
        ? Timestamp.fromDate(new Date(parsedMs))
        : Timestamp.now();
      const isoTimestamp = Number.isFinite(parsedMs)
        ? new Date(parsedMs).toISOString()
        : new Date().toISOString();

      batch.set(adminDb.collection('activityEvents').doc(eventId), {
        id: eventId,
        stepId: sanitizeString(evt?.stepId, 64, sessionDoc.activeStepId),
        title: sanitizeString(evt?.title, 240, 'Workspace Update'),
        detail: sanitizeString(evt?.detail, 2000),
        modelUsed: sanitizeString(evt?.modelUsed, 120, sessionDoc.lastModelUsed),
        featureTag: sanitizeString(evt?.featureTag, 80, 'Workflow'),
        kind: ['main', 'branch', 'pivot'].includes(evt?.kind) ? evt.kind : 'main',
        commitSha: sanitizeString(evt?.commitSha, 64),
        files: sanitizeStringArray(evt?.files, 30, 260),
        timestamp: eventTimestamp,
        isoTimestamp,
      });
    });

    await batch.commit();
    if (nextEtag) {
      cachedEtag = nextEtag;
    }

    return res.json({
      status: 'updated',
      syncVersion: sessionDoc.syncVersion,
      activeStepId: sessionDoc.activeStepId,
      eventCount: events.length,
    });
  } catch (err) {
    console.error('Failed writing sync update to Firestore:', err);
    return res.status(500).json({ error: 'Failed to persist synced state.' });
  }
});

const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
app.listen(port, host, () => {
  console.log(`OMEA Vibe Companion listening at http://localhost:${port}`);
});
