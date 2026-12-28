import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { CURRICULUM, getYoutubeUrl } from '../data/curriculum';
import { LINKEDIN_TEMPLATES, PORTFOLIO_PROJECTS } from '../data/career';
import { PortfolioChecklist, TrackerState } from '../types';
import { createEmptyPortfolioChecklist } from '../utils/storage';

interface PortfolioViewProps {
  state: TrackerState;
  onTogglePortfolioStep: (projectId: string, step: keyof PortfolioChecklist) => void;
}

const STEP_LABELS: { key: keyof PortfolioChecklist; label: string }[] = [
  { key: 'built', label: 'Built' },
  { key: 'tested', label: 'Edge-case tested' },
  { key: 'loom', label: '60s Loom recorded' },
  { key: 'documented', label: 'README / notes' },
  { key: 'posted', label: 'Posted on LinkedIn' },
];

export const PortfolioView: React.FC<PortfolioViewProps> = ({ state, onTogglePortfolioStep }) => {
  const [openScriptId, setOpenScriptId] = useState<string | null>(PORTFOLIO_PROJECTS[0].id);
  const [selectedTemplateId, setSelectedTemplateId] = useState(LINKEDIN_TEMPLATES[0].id);
  const [topicInput, setTopicInput] = useState('How data flows between n8n nodes (JSON)');
  const [takeawayInput, setTakeawayInput] = useState(
    'JSON is just a labeled bento box. Once you spot {} objects and [] lists, connecting any two apps feels straightforward.'
  );
  const [copiedPost, setCopiedPost] = useState(false);

  const activeTemplate =
    LINKEDIN_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? LINKEDIN_TEMPLATES[0];
  const generatedPost = activeTemplate.template(
    topicInput.trim() || 'Today’s AI Automation Build',
    takeawayInput.trim() || 'Clear process thinking beats complicated tools.'
  );

  const completedLessons = CURRICULUM.filter((c) => state.modules[c.id]?.done).slice(-6);

  const handleCopyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopiedPost(true);
      setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-10">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          Portfolio &amp; LinkedIn Builder
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Five flagship projects are stronger than twenty half-finished tutorials. Check off each step as you turn course lessons into clear, business-ready proof that recruiters and clients trust.
        </p>
      </div>

      {/* 5 Flagship Portfolio Projects */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          01. Five Flagship Portfolio Projects
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {PORTFOLIO_PROJECTS.map((project, idx) => {
            const lesson = CURRICULUM.find((c) => c.id === project.lessonId);
            const checks = state.portfolioChecks[project.id] ?? createEmptyPortfolioChecklist();
            const stepCount =
              Number(checks.built) +
              Number(checks.tested) +
              Number(checks.loom) +
              Number(checks.documented) +
              Number(checks.posted);
            const pct = Math.round((stepCount / 5) * 100);
            const proofLink = state.modules[project.lessonId]?.link;
            const isScriptOpen = openScriptId === project.id;

            return (
              <article
                key={project.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                        Project 0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Week {project.week}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.estimatedHours}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.tools.join(' / ')}</span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {project.title}
                    </h4>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Problem: </span>
                      {project.businessProblem}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">Build: </span>
                      {project.solutionSummary}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Your non-tech edge:{' '}
                      </span>
                      {project.nonTechEdge}
                    </p>
                  </div>

                  <div className="flex flex-col lg:items-end gap-2 shrink-0">
                    <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                      Readiness: {stepCount}/5 ({pct}%)
                    </div>
                    <div className="w-40 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      {lesson && (
                        <a
                          href={getYoutubeUrl(lesson.ts)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                        >
                          Lesson {lesson.id}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {proofLink && (
                        <a
                          href={proofLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-indigo-300 dark:border-indigo-700 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 whitespace-nowrap"
                        >
                          Open Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* 5-step readiness checkboxes */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    {STEP_LABELS.map((step) => (
                      <label
                        key={step.key}
                        className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap"
                      >
                        <input
                          type="checkbox"
                          checked={checks[step.key]}
                          onChange={() => onTogglePortfolioStep(project.id, step.key)}
                          className="h-4 w-4 accent-emerald-600 cursor-pointer"
                        />
                        {step.label}
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenScriptId(isScriptOpen ? null : project.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {isScriptOpen ? 'Hide Loom script' : '60s Loom script'}
                    {isScriptOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {isScriptOpen && (
                  <div className="mt-4 rounded-lg bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        Suggested 60-Second Loom Walkthrough
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Value framing: {project.valueFraming}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {project.loomScript.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. LinkedIn Post Draft Builder */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131B2E] p-6">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            02. LinkedIn Post Draft Builder
          </h3>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
            Turn today’s learning into a clear, authentic post without staring at a blank page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2">
                Choose a post style
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LINKEDIN_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      selectedTemplateId === tpl.id
                        ? 'bg-indigo-700 dark:bg-indigo-500 text-white border-indigo-700 dark:border-indigo-500'
                        : 'bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            {completedLessons.length > 0 && (
              <div>
                <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Quick-fill from your completed lessons
                </div>
                <div className="flex flex-wrap gap-2">
                  {completedLessons.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setTopicInput(l.title);
                        const savedNote = state.modules[l.id]?.note;
                        setTakeawayInput(savedNote || l.bridgeHint);
                      }}
                      className="text-xs text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-900 dark:hover:text-indigo-300 cursor-pointer"
                    >
                      Lesson {l.id}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label htmlFor="post-topic" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Topic or workflow name
              </label>
              <input
                id="post-topic"
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="post-takeaway" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                Your plain-English takeaway or result
              </label>
              <textarea
                id="post-takeaway"
                rows={4}
                value={takeawayInput}
                onChange={(e) => setTakeawayInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 resize-y"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Draft Preview
              </span>
              <button
                type="button"
                onClick={handleCopyPost}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedPost ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Post
                  </>
                )}
              </button>
            </div>
            <div className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] p-4 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
              {generatedPost}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
