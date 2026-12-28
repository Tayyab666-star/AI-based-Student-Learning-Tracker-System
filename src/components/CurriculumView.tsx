import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Copy, Search } from 'lucide-react';
import { CURRICULUM, WEEK_META, getYoutubeUrl } from '../data/curriculum';
import { GLOSSARY_TERMS } from '../data/techBridge';
import { ModuleProgress, NavTab, TrackerState, UserRole } from '../types';
import { createEmptyModuleProgress } from '../utils/storage';

interface CurriculumViewProps {
  state: TrackerState;
  role: UserRole;
  weekFilter: 'all' | 1 | 2 | 3 | 4;
  onWeekFilterChange: (week: 'all' | 1 | 2 | 3 | 4) => void;
  onToggleDone: (id: number) => void;
  onToggleBrand: (id: number) => void;
  onToggleVerified: (id: number) => void;
  onUpdateField: (id: number, field: keyof Pick<ModuleProgress, 'link' | 'note' | 'feedback'>, value: string) => void;
  onNavigate: (tab: NavTab, options?: { termId?: string }) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  state,
  role,
  weekFilter,
  onWeekFilterChange,
  onToggleDone,
  onToggleBrand,
  onToggleVerified,
  onUpdateField,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'completed' | 'milestones' | 'unverified'>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURRICULUM.filter((lesson) => {
      if (weekFilter !== 'all' && lesson.week !== weekFilter) return false;
      const m = state.modules[lesson.id] ?? createEmptyModuleProgress();
      if (statusFilter === 'completed' && !m.done) return false;
      if (statusFilter === 'pending' && m.done) return false;
      if (statusFilter === 'milestones' && !lesson.isMilestone) return false;
      if (statusFilter === 'unverified' && (!m.done || m.verified)) return false;
      if (q) {
        const hay = `${lesson.title} ${lesson.goal} ${lesson.brandTip} ${lesson.bridgeHint} ${lesson.pillar}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, statusFilter, state.modules, weekFilter]);

  const handleCopyPrompt = async (lessonId: number, title: string, goal: string) => {
    const prompt = `I am moving from a non-technical background into AI automation and just started Lesson "${title}".\nLearning goal: ${goal}\nPlease explain:\n1. The big idea using an everyday analogy.\n2. The 1 mistake beginners usually make here.\n3. A tiny 10-minute practice exercise I can try right after watching.`;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(lessonId);
      setTimeout(() => setCopiedId((prev) => (prev === lessonId ? null : prev)), 2000);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            27.5-Hour Course Checklist
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            39 lessons organized into a 30-day roadmap, paired with plain-English bridge tips and portfolio proof links.
          </p>
        </div>
        <a
          href={getYoutubeUrl()}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          Open Full YouTube Course
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      {/* Week Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 w-fit max-w-full overflow-x-auto">
        <button
          type="button"
          onClick={() => onWeekFilterChange('all')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            weekFilter === 'all'
              ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          All Weeks (39)
        </button>
        {([1, 2, 3, 4] as const).map((wk) => (
          <button
            key={wk}
            type="button"
            onClick={() => onWeekFilterChange(wk)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              weekFilter === wk
                ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {WEEK_META[wk].shortLabel} ({WEEK_META[wk].hours})
          </button>
        ))}
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search lesson, tool, or topic (e.g. RAG, JSON, Voice, Claude)..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-slate-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          aria-label="Filter lessons by status"
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 sm:w-56"
        >
          <option value="all">Status: All lessons</option>
          <option value="pending">Pending only</option>
          <option value="completed">Completed only</option>
          <option value="milestones">Key milestones only</option>
          <option value="unverified">Needs instructor verification</option>
        </select>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        Showing {filtered.length} of {CURRICULUM.length} lessons
      </div>

      {/* Lesson List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] p-10 text-center">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No lessons match this filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatusFilter('all');
              onWeekFilterChange('all');
            }}
            className="mt-3 text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lesson) => {
            const m = state.modules[lesson.id] ?? createEmptyModuleProgress();
            const isExpanded = expandedId === lesson.id;
            const relatedTerms = lesson.keyTerms
              .map((id) => GLOSSARY_TERMS.find((t) => t.id === id))
              .filter((t): t is NonNullable<typeof t> => Boolean(t));

            return (
              <article
                key={lesson.id}
                className={`rounded-xl border transition-colors bg-white dark:bg-[#131B2E] p-5 ${
                  m.done
                    ? 'border-emerald-300 dark:border-emerald-800/80'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <input
                      type="checkbox"
                      checked={m.done}
                      onChange={() => onToggleDone(lesson.id)}
                      aria-label={`Mark lesson ${lesson.id}: ${lesson.title} complete`}
                      className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 accent-emerald-600 cursor-pointer shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Week {lesson.week} · {lesson.day}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{lesson.ts} ({lesson.dur}m)</span>
                        <span aria-hidden="true">·</span>
                        <span>{lesson.pillar}</span>
                        <span aria-hidden="true">·</span>
                        <span>{lesson.difficulty}</span>
                        {lesson.isMilestone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-indigo-700 dark:text-indigo-400">Milestone</span>
                          </>
                        )}
                        {m.brandDone && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-amber-700 dark:text-amber-400">Brand Shipped</span>
                          </>
                        )}
                        {m.verified && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">Verified</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {lesson.id}. {lesson.title}
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lesson.goal}
                      </p>

                      {/* Non-Tech Bridge Tip */}
                      <div className="rounded-lg bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                          Non-tech tip:{' '}
                        </span>
                        {lesson.bridgeHint}
                        {relatedTerms.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                            <span className="text-slate-500 dark:text-slate-400">Plain-English terms:</span>
                            {relatedTerms.map((term) => (
                              <button
                                key={term.id}
                                type="button"
                                onClick={() => onNavigate('bridge', { termId: term.id })}
                                className="font-medium text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-900 dark:hover:text-indigo-300 cursor-pointer whitespace-nowrap"
                              >
                                {term.term.split(' (')[0]}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* LinkedIn / Portfolio Action */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-sm">
                        <p className="text-slate-600 dark:text-slate-400 flex-1 min-w-[220px]">
                          <span className="font-medium text-slate-800 dark:text-slate-200">Action: </span>
                          {lesson.brandTip}
                        </p>
                        <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap shrink-0">
                          <input
                            type="checkbox"
                            checked={m.brandDone}
                            onChange={() => onToggleBrand(lesson.id)}
                            className="h-4 w-4 rounded accent-amber-600 cursor-pointer"
                          />
                          Action shipped
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-row md:flex-col items-center md:items-end gap-2 shrink-0 pl-8 md:pl-0">
                    <a
                      href={getYoutubeUrl(lesson.ts)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                    >
                      Watch
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(lesson.id, lesson.title, lesson.goal)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedId === lesson.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Study Prompt
                        </>
                      )}
                    </button>

                    {role === 'instructor' && (
                      <label className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 cursor-pointer whitespace-nowrap shrink-0">
                        <input
                          type="checkbox"
                          checked={m.verified}
                          onChange={() => onToggleVerified(lesson.id)}
                          className="h-3.5 w-3.5 accent-emerald-600 cursor-pointer"
                        />
                        Verify Build
                      </label>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : lesson.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 py-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isExpanded ? 'Hide notes' : 'Proof & notes'}
                      {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Expandable Notes & Proof Drawer */}
                {(isExpanded || m.link || m.note || m.feedback) && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 md:pl-8">
                    <div className="space-y-3">
                      <div>
                        <label htmlFor={`link-${lesson.id}`} className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                          Proof Link (Loom / LinkedIn / GitHub)
                        </label>
                        <input
                          id={`link-${lesson.id}`}
                          type="url"
                          value={m.link}
                          onChange={(e) => onUpdateField(lesson.id, 'link', e.target.value)}
                          placeholder="https://loom.com/share/..."
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                        />
                      </div>
                      <div>
                        <label htmlFor={`note-${lesson.id}`} className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                          Student 3-Line Teach-Back / Questions
                        </label>
                        <textarea
                          id={`note-${lesson.id}`}
                          rows={2}
                          value={m.note}
                          onChange={(e) => onUpdateField(lesson.id, 'note', e.target.value)}
                          placeholder="What clicked? What broke and how did you fix it?"
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 resize-y"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor={`fb-${lesson.id}`} className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                        Instructor Feedback &amp; Next Step
                      </label>
                      <textarea
                        id={`fb-${lesson.id}`}
                        rows={5}
                        readOnly={role === 'student'}
                        value={m.feedback}
                        onChange={(e) => onUpdateField(lesson.id, 'feedback', e.target.value)}
                        placeholder={
                          role === 'instructor'
                            ? 'Leave constructive review on her workflow, Loom framing, or technical accuracy...'
                            : 'Instructor review notes will appear here after switching to Instructor View.'
                        }
                        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 dark:text-slate-100 resize-y ${
                          role === 'instructor'
                            ? 'border-indigo-400 dark:border-indigo-600 bg-white dark:bg-[#0B1120]'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0B1120]/60 text-slate-600 dark:text-slate-400'
                        }`}
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
