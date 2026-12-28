import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { INTERVIEW_QUESTIONS, STUDY_STRATEGIES, SUPERPOWERS_MATRIX } from '../data/career';
import { TrackerState } from '../types';

interface CareerPrepViewProps {
  state: TrackerState;
  onToggleInterview: (questionId: string) => void;
}

export const CareerPrepView: React.FC<CareerPrepViewProps> = ({ state, onToggleInterview }) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'Core Concepts' | 'Workflow Design' | 'Business & Clients'>('all');
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(INTERVIEW_QUESTIONS[0].id);

  const totalMin = CURRICULUM.reduce((sum, l) => sum + l.dur, 0);
  const doneMin = CURRICULUM.reduce((sum, l) => (state.modules[l.id]?.done ? sum + l.dur : sum), 0);
  const remainingMin = Math.max(0, totalMin - doneMin);
  const daysLeft30 = Math.max(1, 30 - state.logs.length);
  const dailyMin30 = Math.ceil(remainingMin / daysLeft30);
  const dailyMin45 = Math.ceil(remainingMin / Math.max(1, 45 - state.logs.length));

  const filteredQuestions = INTERVIEW_QUESTIONS.filter(
    (q) => categoryFilter === 'all' || q.category === categoryFilter
  );

  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Career Transition &amp; Interview Prep
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Your previous non-technical background is not a deficit—it is why you spot real operational bottlenecks and communicate clearly with stakeholders. Use these guides to position your pivot with confidence.
        </p>
      </div>

      {/* 1. Non-Technical Superpowers Matrix */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          01. How Your Past Background Becomes a Technical Edge
        </h3>
        <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400 mb-5">
          Match your prior experience to the AI automation roles where you already stand out.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <th className="py-3 pr-4">Previous Experience</th>
                <th className="py-3 pr-4">Your Unfair Advantage</th>
                <th className="py-3">Strong Target Roles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SUPERPOWERS_MATRIX.map((row) => (
                <tr key={row.background}>
                  <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap align-top">
                    {row.background}
                  </td>
                  <td className="py-3.5 pr-4 text-slate-600 dark:text-slate-300 leading-relaxed align-top">
                    {row.edge}
                  </td>
                  <td className="py-3.5 text-indigo-700 dark:text-indigo-400 font-medium align-top whitespace-nowrap">
                    {row.bestRoles}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Realistic Study Pace & Anti-Burnout Playbook */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            02. Personalized Pace Options
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Based on <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">{(remainingMin / 60).toFixed(1)}h</span> of course video left:
          </p>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">30-Day Focused Sprint</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Best if studying full-time or evenings + weekends</div>
              </div>
              <span className="font-mono text-lg font-semibold tabular-nums text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                {dailyMin30}m/day
              </span>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">45-Day Steady Track</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Recommended alongside a full-time job or classes</div>
              </div>
              <span className="font-mono text-lg font-semibold tabular-nums text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                {dailyMin45}m/day
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
            Note: Add roughly 30–45 minutes of hands-on building time for each milestone project in Week 2 and Week 4. Consistency always beats cramming.
          </p>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
            Four Habits That Prevent Burnout
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {STUDY_STRATEGIES.map((s) => (
              <div key={s.title} className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{s.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interview & Client Discovery Flashcards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              03. Interview &amp; Client Discovery Questions
            </h3>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              Practice answering aloud in plain English — ready for {state.interviewReady.length} of {INTERVIEW_QUESTIONS.length}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-900 w-fit">
            {(['all', 'Core Concepts', 'Workflow Design', 'Business & Clients'] as const).map((cat) => (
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

        <div className="space-y-3">
          {filteredQuestions.map((q) => {
            const isOpen = openQuestionId === q.id;
            const ready = state.interviewReady.includes(q.id);
            return (
              <article
                key={q.id}
                className={`rounded-xl border transition-colors bg-white dark:bg-[#131B2E] ${
                  ready
                    ? 'border-emerald-300 dark:border-emerald-800/80'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-4 p-5">
                  <button
                    type="button"
                    onClick={() => setOpenQuestionId(isOpen ? null : q.id)}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      {q.category}
                      {ready && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-semibold text-emerald-700 dark:text-emerald-400">Ready</span>
                        </>
                      )}
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {q.question}
                    </h4>
                  </button>

                  <div className="flex items-center gap-3 shrink-0 pt-1">
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={ready}
                        onChange={() => onToggleInterview(q.id)}
                        className="h-4 w-4 accent-emerald-600 cursor-pointer"
                      />
                      Ready
                    </label>
                    <button
                      type="button"
                      onClick={() => setOpenQuestionId(isOpen ? null : q.id)}
                      aria-label={isOpen ? 'Collapse answer' : 'Show answer'}
                      className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3 text-sm">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        Plain-English framework:{' '}
                      </span>
                      {q.plainAnswer}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-3 text-rose-900 dark:text-rose-200">
                        <span className="font-semibold">Avoid: </span>
                        {q.avoidSaying}
                      </div>
                      <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 p-3 text-emerald-900 dark:text-emerald-200">
                        <span className="font-semibold">Bonus tip: </span>
                        {q.bonusTip}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
