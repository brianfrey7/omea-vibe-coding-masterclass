import {
  Activity,
  BookOpen,
  Compass,
  ExternalLink,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { ThemeMode } from '../types';

export type ActiveTab = 'walkthrough' | 'activity' | 'matrix';

interface HeaderBarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  user: User | null;
  isOwner: boolean;
  syncing: boolean;
  onSyncNow: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  eventCount: number;
  completedCount: number;
  totalSteps: number;
}

export function HeaderBar({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
  user,
  isOwner,
  syncing,
  onSyncNow,
  onSignIn,
  onSignOut,
  eventCount,
  completedCount,
  totalSteps,
}: HeaderBarProps) {
  const pct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface) 94%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                OM
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold tracking-tight sm:text-xl">
                  OMEA Vibe Coding Masterclass
                </h1>
                <p
                  className="truncate text-xs sm:text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Live Companion · {completedCount}/{totalSteps} steps ({pct}%) · Eastern Time
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isOwner && (
              <button
                type="button"
                onClick={onSyncNow}
                disabled={syncing}
                className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98] disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--surface-muted)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
                aria-label="Sync now"
              >
                <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{syncing ? 'Syncing…' : 'Sync Now'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--surface-muted)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
              aria-label={`Switch to ${theme === 'paper' ? 'Studio Dark' : 'Ink Paper'} theme`}
            >
              {theme === 'paper' ? (
                <>
                  <Moon className="h-4 w-4" />
                  <span className="hidden sm:inline">Studio Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4" />
                  <span className="hidden sm:inline">Ink Paper</span>
                </>
              )}
            </button>

            {user ? (
              <button
                type="button"
                onClick={onSignOut}
                className="tap-target inline-flex items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold transition active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="tap-target inline-flex items-center gap-2 rounded-xl px-4 text-sm font-semibold transition active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                <LogIn className="h-4 w-4" />
                <span>Sign in with Google</span>
              </button>
            )}
          </div>
        </div>

        <nav
          className="mt-3 flex flex-wrap items-center justify-between gap-2"
          aria-label="Companion views"
        >
          <div className="flex flex-1 flex-wrap gap-2">
            {(
              [
                { id: 'walkthrough', label: 'Guided Walkthrough', icon: BookOpen },
                {
                  id: 'activity',
                  label: `Live Activity${eventCount > 0 ? ` (${eventCount})` : ''}`,
                  icon: Activity,
                },
                { id: 'matrix', label: 'Models & Commands', icon: Compass },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTabChange(id)}
                  className="tap-target inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition sm:flex-none sm:text-base"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    color: active ? 'var(--accent-text)' : 'var(--text)',
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/brianfrey7/omea-vibe-coding-masterclass"
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target hidden items-center gap-1.5 rounded-xl border px-3 text-sm font-medium md:inline-flex"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text-muted)',
            }}
          >
            <span>GitHub Repo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
