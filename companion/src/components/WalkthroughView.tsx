import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  Layers,
  MessageSquarePlus,
  Radio,
  Save,
  Server,
  Shuffle,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { SessionStateDoc, SyllabusModule, SyllabusStep } from '../types';
import { formatEastern, formatEasternShort } from '../utils/time';
import { ALL_MASTERCLASS_FEATURES } from '../data/syllabus';

interface WalkthroughViewProps {
  modules: SyllabusModule[];
  allSteps: SyllabusStep[];
  selectedStepId: string;
  onSelectStep: (stepId: string) => void;
  sessionState: SessionStateDoc | null;
  completedStepSet: Set<string>;
  unlockedFeatureSet: Set<string>;
  autoFollow: boolean;
  onToggleAutoFollow: () => void;
  onToggleStepComplete: (stepId: string) => void;
  noteValue: string;
  noteUpdatedAt: unknown;
  savingNote: boolean;
  onSaveNote: (stepId: string, content: string) => Promise<void>;
  isSignedIn: boolean;
  isOwner: boolean;
  onOpenSignIn: () => void;
  onJumpToActive: () => void;
  onShowMatrix: () => void;
}

const MODEL_STYLE: Record<string, { bg: string; color: string }> = {
  orchestrator: { bg: 'var(--accent-soft)', color: 'var(--accent)' },
  neon: { bg: 'var(--accent-soft)', color: 'var(--accent)' },
  carbon: { bg: 'var(--branch-soft)', color: 'var(--branch)' },
  helium: { bg: 'var(--success-soft)', color: 'var(--success)' },
  hydrogen: { bg: 'var(--surface-muted)', color: 'var(--text)' },
  claude: { bg: 'var(--unraid-soft)', color: 'var(--unraid)' },
};

export function WalkthroughView({
  modules,
  allSteps,
  selectedStepId,
  onSelectStep,
  sessionState,
  completedStepSet,
  unlockedFeatureSet,
  autoFollow,
  onToggleAutoFollow,
  onToggleStepComplete,
  noteValue,
  noteUpdatedAt,
  savingNote,
  onSaveNote,
  isSignedIn,
  isOwner,
  onOpenSignIn,
  onJumpToActive,
  onShowMatrix,
}: WalkthroughViewProps) {
  const [draftNote, setDraftNote] = useState(noteValue);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [noteStatus, setNoteStatus] = useState<string | null>(null);

  useEffect(() => {
    setDraftNote(noteValue);
    setNoteStatus(null);
  }, [selectedStepId, noteValue]);

  const currentIdx = Math.max(
    0,
    allSteps.findIndex((s) => s.id === selectedStepId)
  );
  const step = allSteps[currentIdx] || allSteps[0];
  const prevStep = currentIdx > 0 ? allSteps[currentIdx - 1] : null;
  const nextStep = currentIdx < allSteps.length - 1 ? allSteps[currentIdx + 1] : null;
  const isCompleted = step ? completedStepSet.has(step.id) : false;
  const isLiveActive = sessionState?.activeStepId === step?.id;
  const badgeStyle = MODEL_STYLE[step?.modelFamily || 'orchestrator'] || MODEL_STYLE.orchestrator;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const handleSaveNote = async () => {
    if (!step) return;
    setNoteStatus(null);
    try {
      await onSaveNote(step.id, draftNote);
      setNoteStatus('Saved');
      window.setTimeout(() => setNoteStatus(null), 2000);
    } catch (err) {
      setNoteStatus(err instanceof Error ? err.message : 'Unable to save note');
    }
  };

  const btwPrompt = step
    ? `/btw Go deeper on Step ${step.id} (${step.title}): explain the core mental model simply with one concrete music-education example, and tell me one common pitfall to avoid.`
    : '';
  const branchPrompt = step
    ? `Let us pause Step ${step.id} and take a quick learning side-quest branch on: [topic I'm curious about]. Add it as a live Branch / Side-Quest step on my Tablet Companion so we can follow it cleanly, then return to Step ${step.id} when I'm ready.`
    : '';
  const pivotPrompt = step
    ? `I want to adapt Step ${step.id} (${step.title}) to better fit my OMEA presentation goals: [describe how you want to tweak it]. Update the upcoming plan and push the adapted step to my Tablet Companion.`
    : '';

  const repoUrl = sessionState?.repoUrl || 'https://github.com/brianfrey7/omea-vibe-coding-masterclass';
  const commitSha = sessionState?.latestCommitSha || '';
  const shortSha = commitSha ? commitSha.slice(0, 7) : '';

  return (
    <div className="space-y-5">
      {/* Live Status Strip */}
      <section
        className="rounded-2xl border p-4 sm:p-5"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide"
              style={{
                backgroundColor: isOwner && sessionState ? 'var(--success-soft)' : 'var(--surface-muted)',
                color: isOwner && sessionState ? 'var(--success)' : 'var(--text-muted)',
              }}
            >
              <Radio className="h-3.5 w-3.5" />
              {isOwner && sessionState ? 'Live Sync Connected' : isSignedIn ? 'Viewing Syllabus' : 'Sign in for Live Sync'}
            </span>
            <span className="text-sm font-semibold sm:text-base">
              {sessionState?.chatStatus || 'Ready to explore the OMEA Vibe Coding Masterclass'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleAutoFollow}
              className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition"
              style={{
                backgroundColor: autoFollow ? 'var(--accent-soft)' : 'var(--surface-muted)',
                borderColor: autoFollow ? 'var(--accent)' : 'var(--border)',
                color: autoFollow ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: autoFollow ? 'var(--accent)' : 'var(--border)',
                }}
              />
              Auto-Follow Chat: {autoFollow ? 'ON' : 'OFF'}
            </button>

            {sessionState?.activeStepId && sessionState.activeStepId !== selectedStepId && (
              <button
                type="button"
                onClick={onJumpToActive}
                className="tap-target inline-flex items-center gap-1.5 rounded-xl px-3.5 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                Jump to Step {sessionState.activeStepId}
              </button>
            )}
          </div>
        </div>

        {sessionState?.chatSummary && (
          <p className="mt-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
            {sessionState.chatSummary}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
          {sessionState?.lastModelUsed && (
            <span>
              Last model: <strong style={{ color: 'var(--text)' }}>{sessionState.lastModelUsed}</strong>
            </span>
          )}
          {shortSha && (
            <a
              href={`${repoUrl}/commit/${commitSha}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline decoration-dotted underline-offset-4"
              style={{ color: 'var(--accent)' }}
            >
              <GitCommitHorizontal className="h-4 w-4" />
              Commit {shortSha}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {sessionState?.filesTouched && sessionState.filesTouched.length > 0 && (
            <span>
              Files: <strong style={{ color: 'var(--text)' }}>{sessionState.filesTouched.slice(0, 3).join(', ')}</strong>
              {sessionState.filesTouched.length > 3 ? ` +${sessionState.filesTouched.length - 3}` : ''}
            </span>
          )}
          <span>
            Last synced:{' '}
            <strong style={{ color: 'var(--text)' }}>
              {sessionState ? formatEastern(sessionState.lastSyncedAt || sessionState.updatedAt) : 'Not synced yet'}
            </strong>
          </span>
        </div>

        {!isSignedIn && (
          <div
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <span>Browse freely now, or sign in with Google to receive live Chromebook updates and save step notes.</span>
            <button
              type="button"
              onClick={onOpenSignIn}
              className="tap-target rounded-lg px-4 text-sm font-semibold"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
            >
              Sign in with Google
            </button>
          </div>
        )}
      </section>

      {/* Active Branch / Learning Detour Banner */}
      {sessionState?.learningModeNote && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3.5"
          style={{
            backgroundColor: 'var(--branch-soft)',
            borderColor: 'var(--branch)',
            color: 'var(--branch)',
          }}
        >
          <div className="flex items-center gap-2.5 text-sm font-semibold sm:text-base">
            <GitBranch className="h-5 w-5 shrink-0" />
            <span>{sessionState.learningModeNote}</span>
          </div>
          {sessionState.activeStepId !== selectedStepId && (
            <button
              type="button"
              onClick={onJumpToActive}
              className="tap-target rounded-xl border px-3.5 text-sm font-semibold"
              style={{ borderColor: 'var(--branch)', color: 'var(--branch)' }}
            >
              Open Active Branch
            </button>
          )}
        </div>
      )}

      {/* Unlocked Badges Strip */}
      <section
        className="rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Award className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>
              Feature Badges Unlocked ({unlockedFeatureSet.size}/{ALL_MASTERCLASS_FEATURES.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onShowMatrix}
            className="text-xs font-semibold underline underline-offset-4 sm:text-sm"
            style={{ color: 'var(--accent)' }}
          >
            Open Cheat Sheets
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_MASTERCLASS_FEATURES.map((feat) => {
            const unlocked = unlockedFeatureSet.has(feat);
            return (
              <span
                key={feat}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: unlocked ? 'var(--success-soft)' : 'var(--surface-muted)',
                  borderColor: unlocked ? 'var(--success)' : 'var(--border)',
                  color: unlocked ? 'var(--success)' : 'var(--text-muted)',
                  opacity: unlocked ? 1 : 0.72,
                }}
              >
                {unlocked && <Check className="h-3 w-3" />}
                {feat}
              </span>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Tablet Layout */}
      <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* Left: 6-Module Syllabus Navigator */}
        <aside
          className="rounded-2xl border p-3.5 sm:p-4 lg:sticky lg:top-[142px] lg:max-h-[calc(100vh-164px)] lg:overflow-y-auto"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <h2 className="text-base font-bold">Living Syllabus</h2>
            <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              {allSteps.length} steps
            </span>
          </div>

          <div className="space-y-4">
            {modules.map((mod) => {
              const modDone = mod.steps.filter((s) => completedStepSet.has(s.id)).length;
              return (
                <div key={mod.id}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2 px-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      Module {mod.number} · {modDone}/{mod.steps.length}
                    </h3>
                  </div>
                  <p className="mb-2 px-1 text-sm font-semibold leading-snug">{mod.title}</p>
                  <div className="space-y-1.5">
                    {mod.steps.map((s) => {
                      const selected = s.id === step?.id;
                      const done = completedStepSet.has(s.id);
                      const live = sessionState?.activeStepId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => onSelectStep(s.id)}
                          className="tap-target flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition"
                          style={{
                            backgroundColor: selected
                              ? 'var(--accent-soft)'
                              : s.isBranch
                              ? 'var(--branch-soft)'
                              : 'var(--bg)',
                            borderColor: selected
                              ? 'var(--accent)'
                              : s.isBranch
                              ? 'var(--branch)'
                              : 'var(--border)',
                          }}
                        >
                          <span className="mt-0.5 shrink-0">
                            {done ? (
                              <CheckCircle2 className="h-5 w-5" style={{ color: 'var(--success)' }} />
                            ) : (
                              <Circle
                                className="h-5 w-5"
                                style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                                {s.id}
                              </span>
                              {s.isBranch && (
                                <span
                                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold"
                                  style={{ backgroundColor: 'var(--branch)', color: '#fff' }}
                                >
                                  <GitBranch className="h-3 w-3" />
                                  Branch / Side-Quest
                                </span>
                              )}
                              {live && (
                                <span
                                  className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                                >
                                  LIVE
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-sm font-semibold leading-snug">
                              {s.title}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Step Detail Card */}
        {step && (
          <article
            className="space-y-5 rounded-2xl border p-5 sm:p-7"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            {/* Header */}
            <div className="space-y-3 border-b pb-5" style={{ borderColor: 'var(--border)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold"
                    style={{ backgroundColor: 'var(--surface-muted)', color: 'var(--text)' }}
                  >
                    Step {step.id}
                  </span>
                  {step.isBranch && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold"
                      style={{ backgroundColor: 'var(--branch-soft)', color: 'var(--branch)' }}
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      Branch / Side-Quest
                    </span>
                  )}
                  {isLiveActive && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                    >
                      <Radio className="h-3.5 w-3.5" />
                      Active in Chat
                    </span>
                  )}
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                    style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.color }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Chromebook Model: {step.recommendedModel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleStepComplete(step.id)}
                  className="tap-target inline-flex items-center gap-2 rounded-xl border px-4 text-sm font-bold transition active:scale-[0.98]"
                  style={{
                    backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--surface-muted)',
                    borderColor: isCompleted ? 'var(--success)' : 'var(--border)',
                    color: isCompleted ? 'var(--success)' : 'var(--text)',
                  }}
                >
                  {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{step.title}</h2>
                {step.subtitle && (
                  <p className="mt-1 text-base" style={{ color: 'var(--text-muted)' }}>
                    {step.subtitle}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {step.features.map((feat) => (
                  <span
                    key={feat}
                    className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Chromebook UI Steps */}
            <section>
              <h3 className="mb-2.5 text-base font-bold">On Your Chromebook</h3>
              <ol className="space-y-2.5">
                {step.chromebookSteps.map((instruction, idx) => (
                  <li
                    key={`${step.id}-cb-${idx}`}
                    className="flex items-start gap-3 rounded-xl border p-3.5 text-sm leading-relaxed sm:text-base"
                    style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
                  >
                    <span
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                    >
                      {idx + 1}
                    </span>
                    <span>{instruction}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Primary 1-Tap Copy Prompt */}
            <section>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold">1-Tap Prompt for Chromebook Chat</h3>
                <button
                  type="button"
                  onClick={() => copyText(step.copyPrompt, 'main')}
                  className="tap-target inline-flex items-center gap-2 rounded-xl px-4 text-sm font-bold transition active:scale-[0.98]"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  {copiedKey === 'main' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copiedKey === 'main' ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
              <pre
                className="whitespace-pre-wrap break-words rounded-2xl p-4 font-mono text-sm leading-relaxed sm:text-[15px]"
                style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-text)' }}
              >
                {step.copyPrompt}
              </pre>

              {/* Fluid-Learning 1-Tap Pills */}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copyText(btwPrompt, 'btw')}
                  className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--surface-muted)',
                    borderColor: 'var(--border)',
                    color: 'var(--text)',
                  }}
                >
                  {copiedKey === 'btw' ? <Check className="h-4 w-4" /> : <MessageSquarePlus className="h-4 w-4" />}
                  {copiedKey === 'btw' ? 'Copied /btw!' : 'Copy /btw Go Deeper'}
                </button>

                <button
                  type="button"
                  onClick={() => copyText(branchPrompt, 'branch')}
                  className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--branch-soft)',
                    borderColor: 'var(--branch)',
                    color: 'var(--branch)',
                  }}
                >
                  {copiedKey === 'branch' ? <Check className="h-4 w-4" /> : <Shuffle className="h-4 w-4" />}
                  {copiedKey === 'branch' ? 'Copied Branch!' : 'Take a Side-Quest Branch'}
                </button>

                <button
                  type="button"
                  onClick={() => copyText(pivotPrompt, 'pivot')}
                  className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  {copiedKey === 'pivot' ? <Check className="h-4 w-4" /> : <Wrench className="h-4 w-4" />}
                  {copiedKey === 'pivot' ? 'Copied Pivot!' : 'Adapt / Pivot Step'}
                </button>
              </div>
            </section>

            {/* Mental-Model Callouts */}
            <section className="grid gap-3 md:grid-cols-3">
              <div
                className="rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                  <Layers className="h-4 w-4" />
                  Why We&apos;re Doing This
                </div>
                <p className="text-sm leading-relaxed">{step.why}</p>
              </div>

              <div
                className="rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--ai-studio-soft)', borderColor: 'var(--border)' }}
              >
                <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ai-studio)' }}>
                  <Sparkles className="h-4 w-4" />
                  AI Studio → Antigravity
                </div>
                <p className="text-sm leading-relaxed">{step.aiStudioBridge}</p>
              </div>

              <div
                className="rounded-2xl border p-4"
                style={{ backgroundColor: 'var(--unraid-soft)', borderColor: 'var(--border)' }}
              >
                <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--unraid)' }}>
                  <Server className="h-4 w-4" />
                  Cloud Session → Unraid
                </div>
                <p className="text-sm leading-relaxed">{step.unraidBridge}</p>
              </div>
            </section>

            {/* Personal Step Notes */}
            <section
              className="rounded-2xl border p-4 sm:p-5"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold">My Notes for Step {step.id}</h3>
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                    {noteUpdatedAt
                      ? `Last saved ${formatEasternShort(noteUpdatedAt)}`
                      : 'Capture aha-moments, OMEA talking points, or demo ideas.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  disabled={savingNote}
                  className="tap-target inline-flex items-center gap-2 rounded-xl px-4 text-sm font-bold transition active:scale-[0.98] disabled:opacity-60"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  <Save className="h-4 w-4" />
                  {savingNote ? 'Saving…' : isSignedIn ? 'Save Note' : 'Sign In & Save'}
                </button>
              </div>
              <textarea
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                maxLength={10000}
                rows={4}
                placeholder="Write a quick note, question for your next /btw, or an idea to mention onstage at OMEA…"
                className="w-full rounded-xl border p-3.5 text-sm leading-relaxed sm:text-base"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              />
              {noteStatus && (
                <p
                  className="mt-1.5 text-sm font-semibold"
                  style={{ color: noteStatus === 'Saved' ? 'var(--success)' : 'var(--branch)' }}
                >
                  {noteStatus}
                </p>
              )}
            </section>

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                disabled={!prevStep}
                onClick={() => prevStep && onSelectStep(prevStep.id)}
                className="tap-target inline-flex items-center gap-2 rounded-xl border px-4 text-sm font-semibold disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                {prevStep ? `Step ${prevStep.id}` : 'Start'}
              </button>

              <button
                type="button"
                disabled={!nextStep}
                onClick={() => nextStep && onSelectStep(nextStep.id)}
                className="tap-target inline-flex items-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                {nextStep ? `Next: Step ${nextStep.id}` : 'End of Syllabus'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
