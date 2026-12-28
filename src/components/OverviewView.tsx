import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Trash2 } from 'lucide-react';
import { CURRICULUM, PILLARS, WEEK_META, getYoutubeUrl } from '../data/curriculum';
import { FOUNDATION_HABITS, GLOSSARY_TERMS } from '../data/techBridge';
import { PORTFOLIO_PROJECTS } from '../data/career';
import { DailyLogEntry, NavTab, TrackerState, UserRole } from '../types';
import { createEmptyModuleProgress, getTodayIso } from '../utils/storage';
import { DailyImprovementChart } from './AnalyticsCharts';

interface OverviewViewProps {
  state: TrackerState;
  role: UserRole;
  onAddLog: (entry: DailyLogEntry) => void;
  onDeleteLog: (date: string) => void;
  onUpdateGlobalNotes: (notes: string) => void;
  onToggleModuleDone: (id: number) => void;
  onLoadSample: () => void;
  onNavigate: (tab: NavTab, options?: { week?: 1 | 2 | 3 | 4; termId?: string }) => void;
  checkInRef: React.RefObject<HTMLDivElement | null>;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  state,
  role,
  onAddLog,
  onDeleteLog,
  onUpdateGlobalNotes,
  onToggleModuleDone,
  onLoadSample,
  onNavigate,
  checkInRef,
}) => {
  const [logDate, setLogDate] = useState(getTodayIso());
  const [logMinutes, setLogMinutes] = useState(90);
  const [logConfidence, setLogConfidence] = useState(4);
  const [logNote, setLogNote] = useState('');
  const [formError, setFormError] = useState('');

  const totalLessons = CURRICULUM.length;
  const totalMinutes = CURRICULUM.reduce((sum, l) => sum + l.dur, 0);

  let doneLessons = 0;
  let doneMinutes = 0;
  let brandDone = 0;
  let verifiedCount = 0;

  CURRICULUM.forEach((l) => {
    const m = state.modules[l.id] ?? createEmptyModuleProgress();
    if (m.done) {
      doneLessons += 1;
      doneMinutes += l.dur;
    }
    if (m.brandDone) brandDone += 1;
    if (m.verified) verifiedCount += 1;
  });

  const remainingMinutes = Math.max(0, totalMinutes - doneMinutes);
  const coursePct = Math.round((doneLessons / totalLessons) * 100);
  const hoursDone = (doneMinutes / 60).toFixed(1);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const remainingHours = (remainingMinutes / 60).toFixed(1);
  const hoursPct = Math.round((doneMinutes / totalMinutes) * 100);
  const brandPct = Math.round((brandDone / totalLessons) * 100);

  const daysLogged = state.logs.length;
  const remainingDays = Math.max(1, 30 - daysLogged);
  const paceNeededMin = Math.ceil(remainingMinutes / remainingDays);
  const avgConf = daysLogged
    ? (state.logs.reduce((sum, l) => sum + l.confidence, 0) / daysLogged).toFixed(1)
    : '—';
  const consistencyPct = Math.min(100, Math.round((daysLogged / 30) * 100));

  const nextLesson = CURRICULUM.find((l) => !(state.modules[l.id]?.done)) ?? CURRICULUM[CURRICULUM.length - 1];
  const allComplete = doneLessons === totalLessons;

  const totalPortfolioSteps = PORTFOLIO_PROJECTS.length * 5;
  const donePortfolioSteps = PORTFOLIO_PROJECTS.reduce((sum, p) => {
    const c = state.portfolioChecks[p.id];
    if (!c) return sum;
    return sum + Number(c.built) + Number(c.tested) + Number(c.loom) + Number(c.documented) + Number(c.posted);
  }, 0);

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logDate || !Number.isFinite(logMinutes) || logMinutes <= 0) {
      setFormError('Enter a valid date and positive study minutes.');
      return;
    }
    setFormError('');
    onAddLog({
      date: logDate,
      minutes: Math.min(600, Math.round(logMinutes)),
      confidence: logConfidence,
      note: logNote.trim(),
    });
    setLogNote('');
  };

  const logsDesc = [...state.logs].reverse();

  return (
    <div className="space-y-8">
      {/* KPI Strip — Full width 4-column row */}
      <section aria-label="Progress summary" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Course Completion</div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
            {coursePct}%
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {doneLessons} of {totalLessons} lessons complete
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-transform duration-300 origin-left"
              style={{ width: `${coursePct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Video Hours Mastered</div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
            {hoursDone}h
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {remainingHours}h left of {totalHours}h total
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-transform duration-300 origin-left"
              style={{ width: `${hoursPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Brand &amp; LinkedIn Actions</div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
            {brandPct}%
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {brandDone} of {totalLessons} shipped · {verifiedCount} verified
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-amber-600 dark:bg-amber-400 transition-transform duration-300 origin-left"
              style={{ width: `${brandPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Consistency &amp; Pace</div>
          <div className="mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
            {daysLogged}d
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Avg confidence {avgConf}/5 · ~{paceNeededMin}m/day target
          </div>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-transform duration-300 origin-left"
              style={{ width: `${consistencyPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Recommended Next Step Banner */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="text-indigo-700 dark:text-indigo-400 font-semibold">
                {allComplete ? '30-Day Curriculum Complete' : 'Next Recommended Lesson'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Week {nextLesson.week}, {nextLesson.day}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{nextLesson.dur} min</span>
              <span aria-hidden="true">·</span>
              <span>{nextLesson.difficulty}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {allComplete
                ? 'All 39 lessons checked — focus on your portfolio & interview prep'
                : `${nextLesson.id}. ${nextLesson.title}`}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {allComplete
                ? 'Polish your Loom demos, share your graduation recap on LinkedIn, and walk through the 10 plain-English interview questions in Career Prep.'
                : nextLesson.bridgeHint}
            </p>
            {!allComplete && nextLesson.keyTerms.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs text-slate-500 dark:text-slate-400">
                <span>Key terms to skim first:</span>
                {nextLesson.keyTerms.slice(0, 3).map((termId) => {
                  const found = GLOSSARY_TERMS.find((t) => t.id === termId);
                  if (!found) return null;
                  return (
                    <button
                      key={termId}
                      type="button"
                      onClick={() => onNavigate('bridge', { termId })}
                      className="font-medium text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-900 dark:hover:text-indigo-300 cursor-pointer whitespace-nowrap"
                    >
                      {found.term.split(' (')[0]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!allComplete ? (
              <>
                <a
                  href={getYoutubeUrl(nextLesson.ts)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Watch @ {nextLesson.ts}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onToggleModuleDone(nextLesson.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Mark Done
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('career')}
                className="rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Career Prep
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace: Charts & Sprint Bars | Daily Logger / Instructor Matrix */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Analytics & 4-Week Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Daily Learning &amp; Confidence Trend
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Showing last {Math.min(12, state.logs.length)} check-ins · Tracks consistency alongside self-rated clarity
                </p>
              </div>
            </div>
            <DailyImprovementChart logs={state.logs} onLoadSample={onLoadSample} />
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                4-Week Sprint Completion
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap"
              >
                Open full checklist
              </button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {([1, 2, 3, 4] as const).map((wk) => {
                const items = CURRICULUM.filter((c) => c.week === wk);
                const done = items.filter((c) => state.modules[c.id]?.done).length;
                const pct = Math.round((done / items.length) * 100);
                return (
                  <button
                    key={wk}
                    type="button"
                    onClick={() => onNavigate('curriculum', { week: wk })}
                    className="w-full py-3.5 text-left group cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-indigo-400 transition-colors">
                          {WEEK_META[wk].label}
                        </span>
                        <span className="ml-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {WEEK_META[wk].hours}
                        </span>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {done}/{items.length} ({pct}%)
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {WEEK_META[wk].outcome}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transition Readiness Snapshot */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
              Non-Technical to Technical Readiness
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-slate-800">
              <div className="pt-3 first:pt-0 sm:pt-0 sm:pr-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Tech Glossary</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {state.masteredTerms.length}/{GLOSSARY_TERMS.length}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('bridge')}
                  className="mt-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Open Tech Bridge
                </button>
              </div>
              <div className="pt-3 sm:pt-0 sm:px-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Portfolio Checklist</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {donePortfolioSteps}/{totalPortfolioSteps}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="mt-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Build Portfolio
                </button>
              </div>
              <div className="pt-3 sm:pt-0 sm:pl-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Core Study Habits</div>
                <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {state.foundationHabits.length}/{FOUNDATION_HABITS.length}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('bridge')}
                  className="mt-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Review Habits
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Daily Check-In Logger (Student) OR Skill Competency Matrix (Instructor) */}
        <aside ref={checkInRef} className="lg:col-span-5 scroll-mt-24">
          {role === 'student' ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
              <div className="mb-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Daily Progress Check-In
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Logging even 20 minutes keeps momentum alive and flags where you need help.
                </p>
              </div>

              <form onSubmit={handleLogSubmit} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="log-date" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Date
                    </label>
                    <input
                      id="log-date"
                      type="date"
                      value={logDate}
                      onChange={(e) => setLogDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 font-mono"
                    />
                  </div>
                  <div>
                    <label htmlFor="log-minutes" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Minutes Studied
                    </label>
                    <input
                      id="log-minutes"
                      type="number"
                      min={5}
                      max={600}
                      value={logMinutes}
                      onChange={(e) => setLogMinutes(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="log-confidence" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    Confidence Level (1–5)
                  </label>
                  <select
                    id="log-confidence"
                    value={logConfidence}
                    onChange={(e) => setLogConfidence(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  >
                    <option value={5}>5 — Mastered and built independently</option>
                    <option value={4}>4 — Good grasp, tested inside n8n / Claude</option>
                    <option value={3}>3 — Understand concepts, need more practice</option>
                    <option value={2}>2 — Challenging topic, revisiting tomorrow</option>
                    <option value={1}>1 — Stuck, need instructor guidance</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="log-note" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                    What clicked, broke, or got posted today?
                  </label>
                  <textarea
                    id="log-note"
                    rows={3}
                    value={logNote}
                    onChange={(e) => setLogNote(e.target.value)}
                    placeholder="e.g., Tested my first webhook, learned what a JSON array is, drafted a LinkedIn takeaway..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 resize-y"
                  />
                </div>

                {formError && <p className="text-xs text-rose-600 dark:text-rose-400">{formError}</p>}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Save Check-In
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Recent Logs ({logsDesc.length})
                </h3>
                {logsDesc.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Your daily reflections will appear here once saved.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[320px] overflow-y-auto pr-1">
                    {logsDesc.map((entry) => (
                      <li key={entry.date} className="py-3 first:pt-0">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          <span>
                            {entry.date} · {entry.minutes}m · {entry.confidence}/5
                          </span>
                          <button
                            type="button"
                            onClick={() => onDeleteLog(entry.date)}
                            aria-label={`Delete log from ${entry.date}`}
                            className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                          {entry.note || 'No summary added.'}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6 space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Skill Competency Matrix
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Completion and instructor-verified builds across all 5 career pillars.
                </p>

                <div className="mt-4 space-y-3.5">
                  {PILLARS.map((pillar) => {
                    const items = CURRICULUM.filter((c) => c.pillar === pillar);
                    const done = items.filter((c) => state.modules[c.id]?.done).length;
                    const verified = items.filter((c) => state.modules[c.id]?.verified).length;
                    const pct = Math.round((done / items.length) * 100);
                    return (
                      <div key={pillar}>
                        <div className="flex items-center justify-between text-xs gap-2 mb-1">
                          <span className="font-medium text-slate-800 dark:text-slate-200">{pillar}</span>
                          <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {pct}% · {verified} verified
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                <label htmlFor="global-notes" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Overall Coaching Summary &amp; Next Milestone
                </label>
                <textarea
                  id="global-notes"
                  rows={4}
                  value={state.globalNotes}
                  onChange={(e) => onUpdateGlobalNotes(e.target.value)}
                  placeholder="Write weekly coaching notes, LinkedIn focus, or interview prep priorities..."
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 resize-y"
                />
              </div>

              <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Recent Student Check-Ins
                </h3>
                {logsDesc.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">No student check-ins yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[210px] overflow-y-auto pr-1">
                    {logsDesc.map((entry) => (
                      <li key={entry.date} className="py-2.5 first:pt-0">
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          {entry.date} · {entry.minutes}m · {entry.confidence}/5 confidence
                        </div>
                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                          {entry.note || 'No summary added.'}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
};
