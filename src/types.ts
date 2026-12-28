export type UserRole = 'student' | 'instructor';

export type NavTab = 'overview' | 'curriculum' | 'bridge' | 'portfolio' | 'career';

export type PillarName =
  | 'AI Foundations'
  | 'n8n & Agentic Workflows'
  | 'Business & RAG Systems'
  | 'Voice, WhatsApp & Content'
  | 'Claude Code, GitHub & MCP';

export interface CurriculumLesson {
  id: number;
  week: 1 | 2 | 3 | 4;
  day: string;
  pillar: PillarName;
  ts: string;
  dur: number;
  title: string;
  goal: string;
  brandTip: string;
  bridgeHint: string;
  keyTerms: string[];
  difficulty: 'Beginner' | 'Guided' | 'Builder';
  isMilestone?: boolean;
}

export interface ModuleProgress {
  done: boolean;
  brandDone: boolean;
  verified: boolean;
  link: string;
  note: string;
  feedback: string;
}

export interface DailyLogEntry {
  date: string;
  minutes: number;
  confidence: number;
  note: string;
}

export interface PortfolioChecklist {
  built: boolean;
  tested: boolean;
  loom: boolean;
  documented: boolean;
  posted: boolean;
}

export interface TrackerState {
  studentName: string;
  studentBackground: string;
  targetRole: string;
  startDate: string;
  globalNotes: string;
  modules: Record<number, ModuleProgress>;
  logs: DailyLogEntry[];
  masteredTerms: string[];
  foundationHabits: string[];
  interviewReady: string[];
  portfolioChecks: Record<string, PortfolioChecklist>;
  darkMode: boolean;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'Core AI' | 'Automation & Data' | 'Code & Tools';
  plainMeaning: string;
  analogy: string;
  whyItMatters: string;
  lessonIds: number[];
}

export interface JsonLessonExample {
  id: string;
  title: string;
  context: string;
  n8nExpression: string;
  expressionExplanation: string;
  data: Record<string, unknown>;
  fieldNotes: Record<string, string>;
}

export interface PortfolioProject {
  id: string;
  lessonId: number;
  title: string;
  week: 1 | 2 | 3 | 4;
  estimatedHours: string;
  businessProblem: string;
  solutionSummary: string;
  nonTechEdge: string;
  valueFraming: string;
  tools: string[];
  loomScript: string[];
}

export interface InterviewQuestion {
  id: string;
  category: 'Core Concepts' | 'Workflow Design' | 'Business & Clients';
  question: string;
  plainAnswer: string;
  avoidSaying: string;
  bonusTip: string;
}
