import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import {
  AI_DEBUG_PROMPTS,
  DEBUGGING_PLAYBOOK,
  FOUNDATION_HABITS,
  GLOSSARY_TERMS,
  JSON_EXAMPLES,
} from '../data/techBridge';
import { TrackerState } from '../types';

interface TechBridgeViewProps {
  state: TrackerState;
  focusedTermId?: string | null;
  onToggleTerm: (termId: string) => void;
  onToggleHabit: (habitId: string) => void;
  onJumpToWeek: (week: 1 | 2 | 3 | 4) => void;
}

export const TechBridgeView: React.FC<TechBridgeViewProps> = ({
  state,
  focusedTermId,
  onToggleTerm,
  onToggleHabit,
  onJumpToWeek,
}) => {
  const [termSearch, setTermSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'Core AI' | 'Automation & Data' | 'Code & Tools'>('all');
  const [selectedJsonId, setSelectedJsonId] = useState(JSON_EXAMPLES[0].id);
  const [selectedFieldKey, setSelectedFieldKey] = useState<string>(
    Object.keys(JSON_EXAMPLES[0].fieldNotes)[0]
  );
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  useEffect(() => {
    if (focusedTermId) {
      const target = GLOSSARY_TERMS.find((t) => t.id === focusedTermId);
      if (target) {
        setCategoryFilter('all');
        setTermSearch(target.term.split(' (')[0]);
      }
    }
  }, [focusedTermId]);

  const activeJson = JSON_EXAMPLES.find((ex) => ex.id === selectedJsonId) ?? JSON_EXAMPLES[0];

  const handleSelectJsonExample = (id: string) => {
    setSelectedJsonId(id);
    const next = JSON_EXAMPLES.find((ex) => ex.id === id) ?? JSON_EXAMPLES[0];
    setSelectedFieldKey(Object.keys(next.fieldNotes)[0]);
  };

  const filteredTerms = useMemo(() => {
    const q = termSearch.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (q) {
        const hay = `${t.term} ${t.plainMeaning} ${t.analogy} ${t.whyItMatters}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [categoryFilter, termSearch]);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptId(id);
      setTimeout(() => setCopiedPromptId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const formatFieldPreview = (val: unknown): string => {
    if (typeof val === 'string') return `"${val}"`;
    if (typeof val === 'number' || typeof val === 'boolean') return String(val);
    if (Array.isArray(val)) return `[ ${val.length} items ]`;
    return `{ ${Object.keys(val as Record<string, unknown>).join(', ')} }`;
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Tech Bridge: Non-Technical to Confident Builder
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Moving into AI automation rarely requires becoming a traditional computer scientist. Start here to decode technical jargon into everyday analogies, practice reading real n8n JSON, and keep calm playbooks ready whenever an error pops up.
        </p>
      </div>

      {/* 1. Interactive JSON Reader Sandbox */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              01. Interactive JSON Reader (for Non-Coders)
            </h3>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Click any labeled field below to see what n8n sees and how to use it in an expression.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-900 w-fit">
            {JSON_EXAMPLES.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectJsonExample(ex.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedJsonId === ex.id
                    ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{activeJson.context}</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Interactive JSON Key Selector */}
          <div className="lg:col-span-7 rounded-lg bg-slate-950 text-slate-100 p-4 font-mono text-xs sm:text-sm overflow-x-auto">
            <div className="text-slate-400">{'{'}</div>
            <div className="pl-4 space-y-1 my-1">
              {Object.entries(activeJson.data).map(([key, value]) => {
                const isActive = selectedFieldKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedFieldKey(key)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-md transition-colors flex flex-wrap items-baseline gap-2 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-500/25 ring-1 ring-indigo-400 text-white'
                        : 'hover:bg-slate-800/80 text-slate-200'
                    }`}
                  >
                    <span className="text-sky-300">"{key}"</span>
                    <span className="text-slate-400">:</span>
                    <span
                      className={
                        typeof value === 'string'
                          ? 'text-emerald-300'
                          : typeof value === 'number'
                            ? 'text-amber-300'
                            : typeof value === 'boolean'
                              ? 'text-purple-300'
                              : 'text-slate-300'
                      }
                    >
                      {formatFieldPreview(value)}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="text-slate-400">{'}'}</div>
          </div>

          {/* Plain-English Explanation Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] p-5 space-y-4">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Selected Field</div>
              <div className="mt-1 font-mono text-base font-semibold text-indigo-700 dark:text-indigo-400">
                "{selectedFieldKey}"
              </div>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeJson.fieldNotes[selectedFieldKey] ?? 'Select a field on the left to inspect it.'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Example n8n Expression
              </div>
              <code className="mt-1.5 block rounded-md bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-700 px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100">
                {activeJson.n8nExpression}
              </code>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {activeJson.expressionExplanation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Foundation Micro-Habits Checklist */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              02. Essential Foundations Checklist
            </h3>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Eight low-stress habits that close 80% of the non-technical gap.
            </p>
          </div>
          <span className="font-mono text-sm tabular-nums text-slate-600 dark:text-slate-300">
            {state.foundationHabits.length} / {FOUNDATION_HABITS.length} checked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FOUNDATION_HABITS.map((habit) => {
            const done = state.foundationHabits.includes(habit.id);
            return (
              <label
                key={habit.id}
                className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
                  done
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => onToggleHabit(habit.id)}
                  className="mt-0.5 h-4 w-4 accent-emerald-600 cursor-pointer shrink-0"
                />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {habit.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {habit.detail}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* 3. Plain-English Tech Translator / Glossary */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              03. Plain-English Tech Glossary
            </h3>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Check off terms as they click—mastered {state.masteredTerms.length} of {GLOSSARY_TERMS.length}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 w-fit">
            {(['all', 'Core AI', 'Automation & Data', 'Code & Tools'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={termSearch}
            onChange={(e) => setTermSearch(e.target.value)}
            placeholder="Search a word (e.g. Webhook, RAG, Embeddings, Docker, MCP)..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTerms.map((item) => {
            const mastered = state.masteredTerms.includes(item.id);
            const isHighlighted = focusedTermId === item.id;
            return (
              <article
                key={item.id}
                className={`rounded-xl border p-5 flex flex-col justify-between transition-colors bg-white dark:bg-[#131B2E] ${
                  isHighlighted
                    ? 'border-indigo-500 ring-1 ring-indigo-500/40'
                    : mastered
                      ? 'border-emerald-300 dark:border-emerald-800/80'
                      : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.category}</div>
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap shrink-0">
                      <input
                        type="checkbox"
                        checked={mastered}
                        onChange={() => onToggleTerm(item.id)}
                        className="h-3.5 w-3.5 accent-emerald-600 cursor-pointer"
                      />
                      Got it
                    </label>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{item.term}</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.plainMeaning}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Analogy: </span>
                    {item.analogy}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs gap-2">
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    Lessons: {item.lessonIds.slice(0, 4).join(', ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const firstId = item.lessonIds[0] ?? 1;
                      const wk: 1 | 2 | 3 | 4 =
                        firstId <= 14 ? 1 : firstId <= 23 ? 2 : firstId <= 31 ? 3 : 4;
                      onJumpToWeek(wk);
                    }}
                    className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Open Week
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. When You Feel Stuck Playbook & Copyable AI Debug Prompts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            04. When You Get Stuck
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 mb-5">
            Every senior engineer hits confusing errors daily—the difference is having a calm routine.
          </p>
          <ol className="space-y-4">
            {DEBUGGING_PLAYBOOK.map((item) => (
              <li key={item.step} className="flex gap-3.5">
                <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400 pt-0.5 shrink-0">
                  {item.step}.
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Copy-Ready Debugging &amp; Learning Prompts
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Paste these into your preferred AI tool whenever a lesson or error feels unclear.
            </p>
          </div>
          <div className="space-y-4">
            {AI_DEBUG_PROMPTS.map((tpl) => (
              <div
                key={tpl.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] p-4"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {tpl.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(tpl.id, tpl.prompt)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#131B2E] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedPromptId === tpl.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tpl.prompt}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
