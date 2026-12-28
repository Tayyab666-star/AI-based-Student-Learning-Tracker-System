import React, { useEffect, useRef, useState } from 'react';
import { Download, Menu, Moon, RotateCcw, Sun, Upload, X } from 'lucide-react';
import { NavTab, ModuleProgress, PortfolioChecklist, TrackerState, UserRole } from './types';
import {
  createDefaultState,
  createEmptyModuleProgress,
  createEmptyPortfolioChecklist,
  getSampleState,
  loadTrackerState,
  saveTrackerState,
} from './utils/storage';
import { OverviewView } from './components/OverviewView';
import { CurriculumView } from './components/CurriculumView';
import { TechBridgeView } from './components/TechBridgeView';
import { PortfolioView } from './components/PortfolioView';
import { CareerPrepView } from './components/CareerPrepView';
import { ConfirmResetModal, ProfileModal } from './components/Modals';

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'bridge', label: 'Tech Bridge' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'career', label: 'Career Prep' },
];

export default function App() {
  const [state, setState] = useState<TrackerState>(() => loadTrackerState());
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [role, setRole] = useState<UserRole>('student');
  const [weekFilter, setWeekFilter] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [focusedTermId, setFocusedTermId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const checkInRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveTrackerState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(state.darkMode));
  }, [state.darkMode]);

  const showNotice = (text: string, type: 'ok' | 'err' = 'ok') => {
    setNotice({ text, type });
    window.setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  const handleNavigate = (tab: NavTab, options?: { week?: 1 | 2 | 3 | 4; termId?: string }) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (options?.week) setWeekFilter(options.week);
    if (options?.termId) {
      setFocusedTermId(options.termId);
    } else if (tab !== 'bridge') {
      setFocusedTermId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickCheckIn = () => {
    setRole('student');
    setActiveTab('overview');
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      checkInRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const noteEl = document.getElementById('log-note');
      if (noteEl) noteEl.focus();
    }, 80);
  };

  const updateModule = (id: number, updater: (prev: ModuleProgress) => ModuleProgress) => {
    setState((prev) => ({
      ...prev,
      modules: {
        ...prev.modules,
        [id]: updater(prev.modules[id] ?? createEmptyModuleProgress()),
      },
    }));
  };

  const handleAddLog = (entry: { date: string; minutes: number; confidence: number; note: string }) => {
    setState((prev) => {
      const idx = prev.logs.findIndex((l) => l.date === entry.date);
      const nextLogs = [...prev.logs];
      if (idx >= 0) {
        nextLogs[idx] = entry;
      } else {
        nextLogs.push(entry);
      }
      nextLogs.sort((a, b) => a.date.localeCompare(b.date));
      return { ...prev, logs: nextLogs };
    });
    showNotice(`Saved check-in for ${entry.date}.`);
  };

  const handleDeleteLog = (date: string) => {
    setState((prev) => ({ ...prev, logs: prev.logs.filter((l) => l.date !== date) }));
    showNotice(`Removed check-in for ${date}.`);
  };

  const toggleStringItem = (
    key: 'masteredTerms' | 'foundationHabits' | 'interviewReady',
    id: string
  ) => {
    setState((prev) => {
      const list = prev[key];
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      return { ...prev, [key]: next };
    });
  };

  const handleTogglePortfolioStep = (projectId: string, step: keyof PortfolioChecklist) => {
    setState((prev) => {
      const current = prev.portfolioChecks[projectId] ?? createEmptyPortfolioChecklist();
      return {
        ...prev,
        portfolioChecks: {
          ...prev.portfolioChecks,
          [projectId]: {
            ...current,
            [step]: !current[step],
          },
        },
      };
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-automation-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice('Exported JSON progress backup.');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(String(evt.target?.result ?? '{}')) as Partial<TrackerState>;
        if (typeof parsed !== 'object' || parsed === null) {
          throw new Error('Invalid format');
        }
        setState((prev) => ({
          ...createDefaultState(),
          ...parsed,
          darkMode: prev.darkMode,
          modules: parsed.modules && typeof parsed.modules === 'object' ? parsed.modules : {},
          logs: Array.isArray(parsed.logs) ? parsed.logs : [],
          masteredTerms: Array.isArray(parsed.masteredTerms) ? parsed.masteredTerms : [],
          foundationHabits: Array.isArray(parsed.foundationHabits) ? parsed.foundationHabits : [],
          interviewReady: Array.isArray(parsed.interviewReady) ? parsed.interviewReady : [],
          portfolioChecks:
            parsed.portfolioChecks && typeof parsed.portfolioChecks === 'object'
              ? parsed.portfolioChecks
              : {},
        }));
        showNotice('Progress and feedback imported successfully.');
      } catch {
        showNotice('Could not read that JSON file. Please choose a valid backup.', 'err');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleLoadSample = () => {
    setState(getSampleState(state.darkMode));
    showNotice('Loaded sample progress for Amina Tariq.');
  };

  const handleReset = () => {
    setState({ ...createDefaultState(), darkMode: state.darkMode });
    showNotice('All tracker progress has been reset.');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1280px] h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="font-bold text-lg tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            AI Mastery Tracker
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                    active
                      ? 'text-indigo-700 dark:text-indigo-400 border-indigo-700 dark:border-indigo-400'
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu icon on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleQuickCheckIn}
              className="hidden sm:inline-flex items-center rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Check In Today
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden rounded-lg p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleQuickCheckIn}
              className="mt-2 w-full rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Check In Today
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Workspace Hero & Utility Toolbar */}
        <section className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Kamran AI Insights 27.5-Hour Course · {state.studentBackground}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {state.studentName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Student / Instructor View Switch */}
            <div className="inline-flex rounded-lg bg-slate-200/70 dark:bg-slate-900 p-1" role="tablist" aria-label="Workspace role">
              <button
                type="button"
                role="tab"
                aria-selected={role === 'student'}
                onClick={() => setRole('student')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  role === 'student'
                    ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Student View
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === 'instructor'}
                onClick={() => setRole('instructor')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  role === 'instructor'
                    ? 'bg-white dark:bg-[#131B2E] text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Instructor View
              </button>
            </div>

            <button
              type="button"
              onClick={handleLoadSample}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Load Sample
            </button>

            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              Import
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setResetModalOpen(true)}
              aria-label="Reset all data"
              title="Reset all data"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:border-rose-300 dark:hover:border-rose-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>

            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
              aria-label={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131B2E] hover:bg-slate-50 dark:hover:bg-slate-800 p-2 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
            >
              {state.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </section>

        {/* Inline Notice Banner */}
        {notice && (
          <div
            role="status"
            className={`rounded-lg border px-4 py-2.5 text-sm flex items-center justify-between gap-3 ${
              notice.type === 'err'
                ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Instructor Coaching Mode Banner */}
        {role === 'instructor' && (
          <section className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Instructor Evaluation Mode
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Target role: {state.targetRole} · Sprint started {state.startDate}. You can verify student builds and leave coaching feedback on any lesson.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Edit Profile
            </button>
          </section>
        )}

        {/* Active View */}
        {activeTab === 'overview' && (
          <OverviewView
            state={state}
            role={role}
            onAddLog={handleAddLog}
            onDeleteLog={handleDeleteLog}
            onUpdateGlobalNotes={(globalNotes) => setState((prev) => ({ ...prev, globalNotes }))}
            onToggleModuleDone={(id) => updateModule(id, (m) => ({ ...m, done: !m.done }))}
            onLoadSample={handleLoadSample}
            onNavigate={handleNavigate}
            checkInRef={checkInRef}
          />
        )}

        {activeTab === 'curriculum' && (
          <CurriculumView
            state={state}
            role={role}
            weekFilter={weekFilter}
            onWeekFilterChange={setWeekFilter}
            onToggleDone={(id) => updateModule(id, (m) => ({ ...m, done: !m.done }))}
            onToggleBrand={(id) => updateModule(id, (m) => ({ ...m, brandDone: !m.brandDone }))}
            onToggleVerified={(id) => updateModule(id, (m) => ({ ...m, verified: !m.verified }))}
            onUpdateField={(id, field, value) => updateModule(id, (m) => ({ ...m, [field]: value }))}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'bridge' && (
          <TechBridgeView
            state={state}
            focusedTermId={focusedTermId}
            onToggleTerm={(id) => toggleStringItem('masteredTerms', id)}
            onToggleHabit={(id) => toggleStringItem('foundationHabits', id)}
            onJumpToWeek={(wk) => handleNavigate('curriculum', { week: wk })}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioView state={state} onTogglePortfolioStep={handleTogglePortfolioStep} />
        )}

        {activeTab === 'career' && (
          <CareerPrepView
            state={state}
            onToggleInterview={(id) => toggleStringItem('interviewReady', id)}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>All progress saves automatically in your browser. Export JSON regularly to share with your instructor or keep a backup.</span>
          <button
            type="button"
            onClick={handleExport}
            className="font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap"
          >
            Download Backup
          </button>
        </div>
      </footer>

      {/* Accessible Modals */}
      <ProfileModal
        open={profileModalOpen}
        initialName={state.studentName}
        initialBackground={state.studentBackground}
        initialTargetRole={state.targetRole}
        initialStartDate={state.startDate}
        onSave={(data) => {
          setState((prev) => ({ ...prev, ...data }));
          showNotice('Student profile updated.');
        }}
        onClose={() => setProfileModalOpen(false)}
      />

      <ConfirmResetModal
        open={resetModalOpen}
        onConfirm={handleReset}
        onClose={() => setResetModalOpen(false)}
      />
    </div>
  );
}
