export type ThemeMode = 'paper' | 'dark';

export type ModelFamily =
  | 'orchestrator'
  | 'neon'
  | 'carbon'
  | 'helium'
  | 'hydrogen'
  | 'claude';

export interface SyllabusStep {
  id: string;
  moduleId: string;
  parentStepId?: string;
  title: string;
  subtitle: string;
  recommendedModel: string;
  modelFamily: ModelFamily;
  features: string[];
  chromebookSteps: string[];
  copyPrompt: string;
  why: string;
  aiStudioBridge: string;
  unraidBridge: string;
  isBranch?: boolean;
  createdAt?: string;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  focus: string;
  summary: string;
  steps: SyllabusStep[];
}

export interface SessionStateDoc {
  syncVersion: number;
  activeStepId: string;
  completedStepIds: string[];
  unlockedFeatures: string[];
  chatStatus: string;
  chatSummary: string;
  learningModeNote?: string;
  lastModelUsed: string;
  lastCommandUsed: string;
  repoUrl: string;
  latestCommitSha: string;
  latestCommitMessage: string;
  filesTouched: string[];
  customSteps?: SyllabusStep[];
  stepOverrides?: Record<string, Partial<SyllabusStep>>;
  updatedAt?: string;
  lastSyncedAt?: { toDate?: () => Date } | string | null;
}

export interface ActivityEventDoc {
  id: string;
  stepId: string;
  title: string;
  detail: string;
  modelUsed: string;
  featureTag: string;
  kind?: 'main' | 'branch' | 'pivot';
  commitSha: string;
  files: string[];
  timestamp: { toDate?: () => Date } | string | null;
  isoTimestamp?: string;
}

export interface StepNoteDoc {
  ownerId: string;
  stepId: string;
  content: string;
  updatedAt: { toDate?: () => Date } | string | null;
}

export interface UserPreferencesDoc {
  ownerId: string;
  theme: ThemeMode;
  autoFollow: boolean;
  manualCompletedStepIds: string[];
  updatedAt: { toDate?: () => Date } | string | null;
}

export interface ModelMatrixRow {
  name: string;
  tier: string;
  effortLevels: string;
  bestFor: string;
  avoidFor: string;
  aiStudioAnalogy: string;
}

export interface AgentPatternRow {
  pattern: string;
  scope: string;
  whenToPick: string;
  tieBreaker: string;
  exampleInProject: string;
}

export interface CommandShortcutRow {
  syntax: string;
  category: 'Context @' | 'Action /' | 'Shortcut' | 'Git & Unraid';
  purpose: string;
  example: string;
}
