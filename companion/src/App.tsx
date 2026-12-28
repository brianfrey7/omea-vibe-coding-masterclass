import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { ExternalLink, X } from 'lucide-react';
import {
  auth,
  db,
  getStandaloneUrl,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
  REPO_URL,
  signInWithGoogle,
  signOutUser,
} from './firebase';
import { DEFAULT_SYLLABUS } from './data/syllabus';
import type {
  ActivityEventDoc,
  SessionStateDoc,
  StepNoteDoc,
  SyllabusModule,
  SyllabusStep,
  ThemeMode,
  UserPreferencesDoc,
} from './types';
import { HeaderBar, type ActiveTab } from './components/HeaderBar';
import { WalkthroughView } from './components/WalkthroughView';
import { ActivityView } from './components/ActivityView';
import { MatrixView } from './components/MatrixView';

const SYNC_POLL_MS = 12000;

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('walkthrough');
  const [theme, setTheme] = useState<ThemeMode>('paper');
  const [autoFollow, setAutoFollow] = useState(true);
  const [selectedStepId, setSelectedStepId] = useState('1.1');
  const [user, setUser] = useState<User | null>(null);
  const [authBanner, setAuthBanner] = useState<{
    message: string;
    needsExternalBrowser?: boolean;
  } | null>(null);

  const [sessionState, setSessionState] = useState<SessionStateDoc | null>(null);
  const [events, setEvents] = useState<ActivityEventDoc[]>([]);
  const [notesByStep, setNotesByStep] = useState<Record<string, StepNoteDoc>>({});
  const [manualCompletedIds, setManualCompletedIds] = useState<string[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const autoFollowRef = useRef(autoFollow);
  autoFollowRef.current = autoFollow;
  const lastSeenActiveStepRef = useRef<string | null>(null);

  const isOwner = Boolean(
    user && user.email === OWNER_EMAIL && user.emailVerified
  );

  // Apply theme attribute to document root for high-contrast CSS variables
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'paper' ? '#F6F2EA' : '#0F131A');
    }
  }, [theme]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2800);
  }, []);

  // Merge base syllabus with live stepOverrides & dynamic Branch/Side-Quest customSteps
  const modules: SyllabusModule[] = useMemo(() => {
    const overrides = sessionState?.stepOverrides || {};
    const customSteps = Array.isArray(sessionState?.customSteps)
      ? sessionState.customSteps
      : [];

    return DEFAULT_SYLLABUS.map((mod) => {
      const merged: SyllabusStep[] = [];
      for (const baseStep of mod.steps) {
        const patch = overrides[baseStep.id];
        merged.push(patch ? { ...baseStep, ...patch } : baseStep);
        const childBranches = customSteps.filter(
          (cs) => cs.parentStepId === baseStep.id
        );
        merged.push(
          ...childBranches.map((cs) => ({
            ...cs,
            moduleId: mod.id,
            isBranch: true,
          }))
        );
      }
      const unattachedBranches = customSteps.filter(
        (cs) =>
          cs.moduleId === mod.id &&
          !mod.steps.some((baseStep) => baseStep.id === cs.parentStepId)
      );
      merged.push(
        ...unattachedBranches.map((cs) => ({
          ...cs,
          moduleId: mod.id,
          isBranch: true,
        }))
      );
      return { ...mod, steps: merged };
    });
  }, [sessionState]);

  const allSteps = useMemo(
    () => modules.flatMap((m) => m.steps),
    [modules]
  );

  const completedStepSet = useMemo(() => {
    const set = new Set<string>(manualCompletedIds);
    (sessionState?.completedStepIds || []).forEach((id) => set.add(id));
    return set;
  }, [manualCompletedIds, sessionState]);

  const unlockedFeatureSet = useMemo(() => {
    return new Set<string>(sessionState?.unlockedFeatures || []);
  }, [sessionState]);

  const triggerSync = useCallback(
    async (activeUser: User, force = false) => {
      if (activeUser.email !== OWNER_EMAIL || !activeUser.emailVerified) return;
      setSyncing(true);
      try {
        const token = await activeUser.getIdToken();
        const res = await fetch(force ? '/api/sync?force=1' : '/api/sync', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ force }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          if (force) {
            showToast(data.error || 'Sync temporarily unavailable');
          }
          return;
        }
        const data = await res.json();
        if (force) {
          showToast(
            data.status === 'updated'
              ? `Synced update v${data.syncVersion}`
              : 'Already up to date'
          );
        }
      } catch {
        if (force) showToast('Could not reach live sync right now');
      } finally {
        setSyncing(false);
      }
    },
    [showToast]
  );

  // Strictly gate ALL Firestore listeners inside onAuthStateChanged
  useEffect(() => {
    let unsubs: Unsubscribe[] = [];
    let pollTimer: number | null = null;
    let visibilityHandler: (() => void) | null = null;

    const cleanup = () => {
      unsubs.forEach((u) => u());
      unsubs = [];
      if (pollTimer !== null) {
        window.clearInterval(pollTimer);
        pollTimer = null;
      }
      if (visibilityHandler) {
        document.removeEventListener('visibilitychange', visibilityHandler);
        visibilityHandler = null;
      }
    };

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      cleanup();
      setUser(currentUser);
      setSessionState(null);
      setEvents([]);
      setNotesByStep({});
      setManualCompletedIds([]);
      lastSeenActiveStepRef.current = null;

      if (!currentUser) return;

      // Owner-scoped preferences
      const prefsRef = doc(db, 'userPreferences', currentUser.uid);
      unsubs.push(
        onSnapshot(
          prefsRef,
          (snap) => {
            if (!snap.exists()) return;
            const data = snap.data() as UserPreferencesDoc;
            if (data.theme === 'paper' || data.theme === 'dark') {
              setTheme(data.theme);
            }
            if (typeof data.autoFollow === 'boolean') {
              setAutoFollow(data.autoFollow);
            }
            if (Array.isArray(data.manualCompletedStepIds)) {
              setManualCompletedIds(data.manualCompletedStepIds);
            }
          },
          (err) => handleFirestoreError(err, OperationType.GET, `userPreferences/${currentUser.uid}`)
        )
      );

      // Owner-scoped step notes (query filter matches firestore.rules)
      const notesQuery = query(
        collection(db, 'stepNotes'),
        where('ownerId', '==', currentUser.uid)
      );
      unsubs.push(
        onSnapshot(
          notesQuery,
          (snap) => {
            const next: Record<string, StepNoteDoc> = {};
            snap.forEach((d) => {
              const data = d.data() as StepNoteDoc;
              if (data.stepId) next[data.stepId] = data;
            });
            setNotesByStep(next);
          },
          (err) => handleFirestoreError(err, OperationType.LIST, 'stepNotes')
        )
      );

      // Owner-only live session state, activity feed, and background ETag sync polling
      if (currentUser.email === OWNER_EMAIL && currentUser.emailVerified) {
        unsubs.push(
          onSnapshot(
            doc(db, 'sessionState', 'current'),
            (snap) => {
              if (!snap.exists()) return;
              const data = snap.data() as SessionStateDoc;
              setSessionState(data);
              if (
                autoFollowRef.current &&
                data.activeStepId &&
                data.activeStepId !== lastSeenActiveStepRef.current
              ) {
                lastSeenActiveStepRef.current = data.activeStepId;
                setSelectedStepId(data.activeStepId);
              }
            },
            (err) => handleFirestoreError(err, OperationType.GET, 'sessionState/current')
          )
        );

        const eventsQuery = query(
          collection(db, 'activityEvents'),
          orderBy('timestamp', 'desc')
        );
        unsubs.push(
          onSnapshot(
            eventsQuery,
            (snap) => {
              const list: ActivityEventDoc[] = [];
              snap.forEach((d) => list.push(d.data() as ActivityEventDoc));
              setEvents(list);
            },
            (err) => handleFirestoreError(err, OperationType.LIST, 'activityEvents')
          )
        );

        void triggerSync(currentUser, false);
        pollTimer = window.setInterval(() => {
          if (document.visibilityState === 'visible') {
            void triggerSync(currentUser, false);
          }
        }, SYNC_POLL_MS);
        visibilityHandler = () => {
          if (document.visibilityState === 'visible') {
            void triggerSync(currentUser, false);
          }
        };
        document.addEventListener('visibilitychange', visibilityHandler);
      }
    });

    return () => {
      cleanup();
      unsubAuth();
    };
  }, [triggerSync]);

  const handleSignIn = useCallback(async () => {
    setAuthBanner(null);
    const result = await signInWithGoogle();
    if (!result.ok && result.message) {
      setAuthBanner({
        message: result.message,
        needsExternalBrowser: result.needsExternalBrowser,
      });
    }
    return result.ok;
  }, []);

  const ensureSignedIn = useCallback(async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    const ok = await handleSignIn();
    return ok ? auth.currentUser : null;
  }, [handleSignIn]);

  const persistPreferences = useCallback(
    async (
      targetUser: User,
      next: { theme: ThemeMode; autoFollow: boolean; manualCompletedStepIds: string[] }
    ) => {
      try {
        await setDoc(doc(db, 'userPreferences', targetUser.uid), {
          ownerId: targetUser.uid,
          theme: next.theme,
          autoFollow: next.autoFollow,
          manualCompletedStepIds: next.manualCompletedStepIds.slice(0, 80),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `userPreferences/${targetUser.uid}`);
      }
    },
    []
  );

  const handleToggleTheme = async () => {
    const nextTheme: ThemeMode = theme === 'paper' ? 'dark' : 'paper';
    setTheme(nextTheme);
    if (auth.currentUser) {
      await persistPreferences(auth.currentUser, {
        theme: nextTheme,
        autoFollow,
        manualCompletedStepIds: manualCompletedIds,
      });
    }
  };

  const handleToggleAutoFollow = async () => {
    const nextAuto = !autoFollow;
    setAutoFollow(nextAuto);
    if (nextAuto && sessionState?.activeStepId) {
      setSelectedStepId(sessionState.activeStepId);
    }
    if (auth.currentUser) {
      await persistPreferences(auth.currentUser, {
        theme,
        autoFollow: nextAuto,
        manualCompletedStepIds: manualCompletedIds,
      });
    }
  };

  const handleToggleStepComplete = async (stepId: string) => {
    const activeUser = await ensureSignedIn();
    if (!activeUser) return;
    const exists = manualCompletedIds.includes(stepId);
    const nextIds = exists
      ? manualCompletedIds.filter((id) => id !== stepId)
      : [...new Set([...manualCompletedIds, stepId])];
    setManualCompletedIds(nextIds);
    await persistPreferences(activeUser, {
      theme,
      autoFollow,
      manualCompletedStepIds: nextIds,
    });
    showToast(exists ? `Unchecked Step ${stepId}` : `Marked Step ${stepId} complete`);
  };

  const handleSaveNote = async (stepId: string, content: string) => {
    const activeUser = await ensureSignedIn();
    if (!activeUser) {
      throw new Error('Sign in with Google to save your note.');
    }
    setSavingNote(true);
    const noteId = `${activeUser.uid}__${stepId}`;
    try {
      await setDoc(doc(db, 'stepNotes', noteId), {
        ownerId: activeUser.uid,
        stepId,
        content: content.slice(0, 10000),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `stepNotes/${noteId}`);
    } finally {
      setSavingNote(false);
    }
  };

  const currentNote = notesByStep[selectedStepId];

  return (
    <div className="min-h-screen pb-10">
      <HeaderBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
        onToggleTheme={() => void handleToggleTheme()}
        user={user}
        isOwner={isOwner}
        syncing={syncing}
        onSyncNow={() => {
          if (auth.currentUser) void triggerSync(auth.currentUser, true);
        }}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void signOutUser()}
        eventCount={events.length}
        completedCount={allSteps.filter((s) => completedStepSet.has(s.id)).length}
        totalSteps={allSteps.length}
      />

      {authBanner && (
        <div className="mx-auto mt-3 max-w-[1440px] px-4 sm:px-6">
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm"
            style={{
              backgroundColor: 'var(--branch-soft)',
              borderColor: 'var(--branch)',
              color: 'var(--branch)',
            }}
          >
            <span>{authBanner.message}</span>
            <div className="flex items-center gap-2">
              {authBanner.needsExternalBrowser && (
                <a
                  href={getStandaloneUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-target inline-flex items-center gap-1.5 rounded-xl px-4 text-sm font-bold"
                  style={{ backgroundColor: 'var(--branch)', color: '#fff' }}
                >
                  Open in Browser to Sign In
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setAuthBanner(null)}
                className="tap-target inline-flex w-10 items-center justify-center rounded-xl"
                aria-label="Dismiss sign-in notice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-[1440px] px-4 pt-5 sm:px-6">
        {activeTab === 'walkthrough' && (
          <WalkthroughView
            modules={modules}
            allSteps={allSteps}
            selectedStepId={selectedStepId}
            onSelectStep={setSelectedStepId}
            sessionState={sessionState}
            completedStepSet={completedStepSet}
            unlockedFeatureSet={unlockedFeatureSet}
            autoFollow={autoFollow}
            onToggleAutoFollow={() => void handleToggleAutoFollow()}
            onToggleStepComplete={(id) => void handleToggleStepComplete(id)}
            noteValue={currentNote?.content || ''}
            noteUpdatedAt={currentNote?.updatedAt || null}
            savingNote={savingNote}
            onSaveNote={handleSaveNote}
            isSignedIn={Boolean(user)}
            isOwner={isOwner}
            onOpenSignIn={() => void handleSignIn()}
            onJumpToActive={() => {
              if (sessionState?.activeStepId) setSelectedStepId(sessionState.activeStepId);
            }}
            onShowMatrix={() => setActiveTab('matrix')}
          />
        )}

        {activeTab === 'activity' && (
          <ActivityView
            events={events}
            repoUrl={sessionState?.repoUrl || REPO_URL}
            isSignedIn={Boolean(user)}
            isOwner={isOwner}
            onOpenSignIn={() => void handleSignIn()}
            onSelectStep={(stepId) => {
              setSelectedStepId(stepId);
              setActiveTab('walkthrough');
            }}
          />
        )}

        {activeTab === 'matrix' && <MatrixView />}
      </main>

      {toast && (
        <div
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-bold shadow-lg"
          style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-text)' }}
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
