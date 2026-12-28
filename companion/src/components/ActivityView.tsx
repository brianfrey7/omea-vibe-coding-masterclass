import { useMemo, useState } from 'react';
import { ExternalLink, FileCode2, GitBranch, GitCommitHorizontal, Radio } from 'lucide-react';
import type { ActivityEventDoc } from '../types';
import { formatEastern } from '../utils/time';

interface ActivityViewProps {
  events: ActivityEventDoc[];
  repoUrl: string;
  isSignedIn: boolean;
  isOwner: boolean;
  onOpenSignIn: () => void;
  onSelectStep: (stepId: string) => void;
}

export function ActivityView({
  events,
  repoUrl,
  isSignedIn,
  isOwner,
  onOpenSignIn,
  onSelectStep,
}: ActivityViewProps) {
  const [selectedTag, setSelectedTag] = useState<string>('ALL');

  const tags = useMemo(() => {
    const set = new Set<string>();
    events.forEach((e) => {
      if (e.featureTag) set.add(e.featureTag);
    });
    return ['ALL', ...Array.from(set)];
  }, [events]);

  const filtered = useMemo(() => {
    if (selectedTag === 'ALL') return events;
    if (selectedTag === 'BRANCHES') return events.filter((e) => e.kind === 'branch' || e.kind === 'pivot');
    return events.filter((e) => e.featureTag === selectedTag);
  }, [events, selectedTag]);

  if (!isSignedIn) {
    return (
      <section
        className="rounded-2xl border p-8 text-center"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <Radio className="mx-auto h-10 w-10" style={{ color: 'var(--accent)' }} />
        <h2 className="mt-3 text-xl font-bold">Live Chat Activity</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
          Sign in with Google to stream every synced step, model choice, feature unlocked, file update, and commit link in Eastern Time.
        </p>
        <button
          type="button"
          onClick={onOpenSignIn}
          className="tap-target mt-5 inline-flex items-center rounded-xl px-5 text-sm font-bold"
          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-text)' }}
        >
          Sign in with Google
        </button>
      </section>
    );
  }

  if (!isOwner) {
    return (
      <section
        className="rounded-2xl border p-8 text-center"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <h2 className="text-xl font-bold">Owner-Only Live Feed</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
          Your personal walkthrough notes are saved privately under your account. Live chat activity syncing is restricted to the workspace owner.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-4">
      <section
        className="rounded-2xl border p-4 sm:p-5"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold">Live Chat Activity Log</h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Every milestone, branch/side-quest, and commit synced from Chromebook or Unraid (Eastern Time).
            </p>
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-bold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {filtered.length} entries
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTag('ALL')}
            className="tap-target rounded-xl border px-3.5 text-sm font-semibold"
            style={{
              backgroundColor: selectedTag === 'ALL' ? 'var(--accent)' : 'var(--bg)',
              borderColor: selectedTag === 'ALL' ? 'var(--accent)' : 'var(--border)',
              color: selectedTag === 'ALL' ? 'var(--accent-text)' : 'var(--text)',
            }}
          >
            All ({events.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedTag('BRANCHES')}
            className="tap-target inline-flex items-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold"
            style={{
              backgroundColor: selectedTag === 'BRANCHES' ? 'var(--branch)' : 'var(--branch-soft)',
              borderColor: 'var(--branch)',
              color: selectedTag === 'BRANCHES' ? '#fff' : 'var(--branch)',
            }}
          >
            <GitBranch className="h-4 w-4" />
            Branches &amp; Pivots
          </button>
          {tags
            .filter((t) => t !== 'ALL')
            .map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className="tap-target rounded-xl border px-3.5 text-sm font-semibold"
                style={{
                  backgroundColor: selectedTag === tag ? 'var(--accent)' : 'var(--bg)',
                  borderColor: selectedTag === tag ? 'var(--accent)' : 'var(--border)',
                  color: selectedTag === tag ? 'var(--accent-text)' : 'var(--text)',
                }}
              >
                {tag}
              </button>
            ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center text-sm sm:text-base"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          No activity entries match this filter yet.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((evt) => {
            const isBranch = evt.kind === 'branch' || evt.kind === 'pivot';
            const shortSha = evt.commitSha ? evt.commitSha.slice(0, 7) : '';
            return (
              <article
                key={evt.id}
                className="rounded-2xl border p-4 sm:p-5"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectStep(evt.stepId)}
                        className="rounded-full px-2.5 py-0.5 text-xs font-bold underline decoration-dotted underline-offset-2"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        Step {evt.stepId}
                      </button>
                      {evt.featureTag && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                          style={{
                            backgroundColor: isBranch ? 'var(--branch-soft)' : 'var(--success-soft)',
                            color: isBranch ? 'var(--branch)' : 'var(--success)',
                          }}
                        >
                          {isBranch ? 'Branch · ' : ''}
                          {evt.featureTag}
                        </span>
                      )}
                      {evt.modelUsed && (
                        <span
                          className="rounded-full px-2.5 py-0.5 text-xs font-semibold"
                          style={{ backgroundColor: 'var(--surface-muted)', color: 'var(--text)' }}
                        >
                          {evt.modelUsed}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold sm:text-lg">{evt.title}</h3>
                  </div>

                  <time className="text-xs font-semibold sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                    {formatEastern(evt.timestamp || evt.isoTimestamp)}
                  </time>
                </div>

                {evt.detail && (
                  <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
                    {evt.detail}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                  {shortSha && (
                    <a
                      href={`${repoUrl}/commit/${evt.commitSha}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold underline decoration-dotted underline-offset-4"
                      style={{ color: 'var(--accent)' }}
                    >
                      <GitCommitHorizontal className="h-4 w-4" />
                      {shortSha}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {evt.files && evt.files.length > 0 && (
                    <span className="inline-flex flex-wrap items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                      <FileCode2 className="h-4 w-4" />
                      {evt.files.slice(0, 6).map((f) => (
                        <code
                          key={f}
                          className="rounded px-2 py-0.5 text-xs"
                          style={{ backgroundColor: 'var(--surface-muted)', color: 'var(--text)' }}
                        >
                          {f}
                        </code>
                      ))}
                      {evt.files.length > 6 && <span>+{evt.files.length - 6} more</span>}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
