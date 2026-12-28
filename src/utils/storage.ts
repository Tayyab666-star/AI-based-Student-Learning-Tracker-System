import { ModuleProgress, PortfolioChecklist, TrackerState } from '../types';

export const STORAGE_KEY = 'kamran_ai_automation_tracker_v2';
const LEGACY_STORAGE_KEY = 'kamran_ai_automation_tracker_v1';

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createEmptyModuleProgress(): ModuleProgress {
  return {
    done: false,
    brandDone: false,
    verified: false,
    link: '',
    note: '',
    feedback: '',
  };
}

export function createEmptyPortfolioChecklist(): PortfolioChecklist {
  return {
    built: false,
    tested: false,
    loom: false,
    documented: false,
    posted: false,
  };
}

export function createDefaultState(): TrackerState {
  return {
    studentName: 'Amina (AI Automation Cohort)',
    studentBackground: 'Non-Technical → AI Automation Builder',
    targetRole: 'AI Automation Specialist',
    startDate: getTodayIso(),
    globalNotes: '',
    modules: {},
    logs: [],
    masteredTerms: [],
    foundationHabits: [],
    interviewReady: [],
    portfolioChecks: {},
    darkMode: false,
  };
}

export function loadTrackerState(): TrackerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<TrackerState>;
    return {
      ...createDefaultState(),
      ...parsed,
      modules: parsed.modules && typeof parsed.modules === 'object' ? parsed.modules : {},
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      masteredTerms: Array.isArray(parsed.masteredTerms) ? parsed.masteredTerms : [],
      foundationHabits: Array.isArray(parsed.foundationHabits) ? parsed.foundationHabits : [],
      interviewReady: Array.isArray(parsed.interviewReady) ? parsed.interviewReady : [],
      portfolioChecks:
        parsed.portfolioChecks && typeof parsed.portfolioChecks === 'object'
          ? parsed.portfolioChecks
          : {},
    };
  } catch {
    return createDefaultState();
  }
}

export function saveTrackerState(state: TrackerState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getSampleState(currentDarkMode: boolean): TrackerState {
  const modules: Record<number, ModuleProgress> = {};
  for (let id = 1; id <= 18; id += 1) {
    modules[id] = {
      done: true,
      brandDone: id <= 15 || id === 17,
      verified: id <= 15,
      link:
        id === 17
          ? 'https://loom.com/share/restaurant-rag-demo'
          : id === 15
            ? 'https://linkedin.com/in/amina-ai-automation'
            : '',
      note:
        id === 13
          ? 'Clear difference between deterministic Chain vs autonomous Agent. Using Chains for invoices to keep costs predictable.'
          : id === 11
            ? 'Practiced reading nested objects and arrays inside the JSON reader before mapping the webhook.'
            : '',
      feedback:
        id === 17
          ? 'Clean RAG chunking and thoughtful allergy test cases. Add estimated hours saved in the first two lines of your LinkedIn caption.'
          : '',
    };
  }

  return {
    studentName: 'Amina Tariq (Cohort #1)',
    studentBackground: 'Operations & Support → AI Automation',
    targetRole: 'AI Automation Specialist',
    startDate: '2026-12-18',
    globalNotes:
      'Strong Week 1–2 momentum. Her Restaurant RAG Loom demo was clear and grounded in business value. Next milestone: complete the Lead Capture system and record a short Voice Agent preview in Week 3.',
    modules,
    logs: [
      { date: '2026-12-18', minutes: 75, confidence: 3, note: 'Completed AI Basics & fixed ChatGPT system prompts.' },
      { date: '2026-12-19', minutes: 95, confidence: 4, note: 'Explored Manus & Muse agents, updated LinkedIn banner.' },
      { date: '2026-12-20', minutes: 110, confidence: 4, note: 'Self-hosted n8n successfully and tested first Webhook trigger.' },
      { date: '2026-12-21', minutes: 85, confidence: 4, note: 'Mastered JSON node mapping and built first memory chatbot.' },
      { date: '2026-12-22', minutes: 120, confidence: 5, note: 'AI Agent vs Chain nodes practical build + posted comparison on LinkedIn.' },
      { date: '2026-12-24', minutes: 105, confidence: 5, note: 'Completed 90-min LinkedIn Growth lecture & revamped Featured section.' },
      { date: '2026-12-26', minutes: 130, confidence: 4, note: 'Built Restaurant RAG chatbot with vector DB & recorded 60s Loom.' },
      { date: '2026-12-27', minutes: 90, confidence: 5, note: 'Built Gmail Customer Support auto-drafter workflow (draft-first for safety).' },
    ],
    masteredTerms: ['llm', 'token', 'context-window', 'prompt-engineering', 'api', 'webhook', 'json', 'node', 'trigger', 'rag'],
    foundationHabits: ['notion-hub', 'password-manager', 'loom-ready', 'json-comfort', 'paper-first'],
    interviewReady: ['q-rag', 'q-agent-chain', 'q-hallucination'],
    portfolioChecks: {
      'restaurant-rag': { built: true, tested: true, loom: true, documented: true, posted: true },
      'gmail-support': { built: true, tested: true, loom: false, documented: false, posted: false },
    },
    darkMode: currentDarkMode,
  };
}
