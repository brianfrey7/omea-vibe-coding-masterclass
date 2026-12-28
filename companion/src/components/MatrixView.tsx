import { useState } from 'react';
import { Check, Copy, Cpu, Network, Terminal } from 'lucide-react';
import {
  COMMANDS_AND_MENTIONS,
  MODEL_MATRIX,
  MULTI_AGENT_MATRIX,
} from '../data/syllabus';

export function MatrixView() {
  const [section, setSection] = useState<'models' | 'agents' | 'commands'>('models');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copySyntax = async (text: string) => {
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
    setCopiedCmd(text);
    window.setTimeout(() => setCopiedCmd((prev) => (prev === text ? null : prev)), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'models', label: 'Models & Effort', icon: Cpu },
            { id: 'agents', label: 'Multi-Agent Tie-Breakers', icon: Network },
            { id: 'commands', label: '@ Mentions, / Actions & Git', icon: Terminal },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = section === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className="tap-target inline-flex items-center gap-2 rounded-xl border px-4 text-sm font-bold sm:text-base"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                color: active ? 'var(--accent-text)' : 'var(--text)',
              }}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
      </div>

      {section === 'models' && (
        <section className="grid gap-4 md:grid-cols-2">
          {MODEL_MATRIX.map((row) => (
            <article
              key={row.name}
              className="rounded-2xl border p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{row.name}</h3>
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {row.tier}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                Effort: {row.effortLevels}
              </p>
              <dl className="mt-3 space-y-2 text-sm leading-relaxed">
                <div>
                  <dt className="font-bold" style={{ color: 'var(--success)' }}>Best for</dt>
                  <dd>{row.bestFor}</dd>
                </div>
                <div>
                  <dt className="font-bold" style={{ color: 'var(--branch)' }}>Skip when</dt>
                  <dd>{row.avoidFor}</dd>
                </div>
                <div
                  className="rounded-xl p-3"
                  style={{ backgroundColor: 'var(--ai-studio-soft)' }}
                >
                  <dt className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ai-studio)' }}>
                    AI Studio Analogy
                  </dt>
                  <dd className="mt-0.5">{row.aiStudioAnalogy}</dd>
                </div>
              </dl>
            </article>
          ))}
        </section>
      )}

      {section === 'agents' && (
        <section
          className="overflow-hidden rounded-2xl border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="grid gap-3 p-4 md:hidden">
            {MULTI_AGENT_MATRIX.map((row) => (
              <div
                key={row.pattern}
                className="rounded-xl border p-4"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold">{row.pattern}</h3>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {row.scope}
                  </span>
                </div>
                <p className="mt-2 text-sm">{row.whenToPick}</p>
                <p className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  Tie-breaker: {row.tieBreaker}
                </p>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  In this project: {row.exampleInProject}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr style={{ backgroundColor: 'var(--surface-muted)' }}>
                  <th className="p-4 font-bold">Pattern</th>
                  <th className="p-4 font-bold">Scope</th>
                  <th className="p-4 font-bold">When to Pick</th>
                  <th className="p-4 font-bold">Tie-Breaker Rule</th>
                  <th className="p-4 font-bold">OMEA Project Example</th>
                </tr>
              </thead>
              <tbody>
                {MULTI_AGENT_MATRIX.map((row) => (
                  <tr
                    key={row.pattern}
                    className="border-t"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <td className="p-4 font-bold">{row.pattern}</td>
                    <td className="p-4" style={{ color: 'var(--accent)' }}>{row.scope}</td>
                    <td className="p-4">{row.whenToPick}</td>
                    <td className="p-4 font-semibold">{row.tieBreaker}</td>
                    <td className="p-4" style={{ color: 'var(--text-muted)' }}>{row.exampleInProject}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {section === 'commands' && (
        <section className="grid gap-3 md:grid-cols-2">
          {COMMANDS_AND_MENTIONS.map((cmd) => (
            <article
              key={cmd.syntax}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:p-5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code
                    className="rounded-lg px-2.5 py-1 text-sm font-bold"
                    style={{ backgroundColor: 'var(--code-bg)', color: 'var(--code-text)' }}
                  >
                    {cmd.syntax}
                  </code>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{ backgroundColor: 'var(--surface-muted)', color: 'var(--text-muted)' }}
                  >
                    {cmd.category}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed">{cmd.purpose}</p>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Example: {cmd.example}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copySyntax(cmd.syntax)}
                className="tap-target inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--bg)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                {copiedCmd === cmd.syntax ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copiedCmd === cmd.syntax ? 'Copied!' : `Copy ${cmd.syntax}`}
              </button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
