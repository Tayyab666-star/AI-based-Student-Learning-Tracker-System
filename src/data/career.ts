import { InterviewQuestion, PortfolioProject } from '../types';

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'restaurant-rag',
    lessonId: 17,
    title: 'Restaurant RAG Assistant',
    week: 2,
    estimatedHours: '2–3 hrs',
    businessProblem: 'Restaurants miss bookings and repeat the same menu, allergen, and hours questions every day.',
    solutionSummary: 'An n8n RAG chatbot connected to a vector database holding the menu PDF, FAQ, and reservation policy.',
    nonTechEdge: 'Your hospitality empathy lets you test real guest edge cases (allergies, group bookings, late arrivals) that pure engineers overlook.',
    valueFraming: 'Saves staff 5–8 hours/week answering repetitive calls and messages while reducing wrong info.',
    tools: ['n8n', 'Vector DB', 'Embeddings', 'LLM'],
    loomScript: [
      '0–10s: Name the problem — "Restaurants lose bookings when staff are too busy to answer menu FAQs."',
      '10–35s: Ask the bot 2 real questions (1 easy, 1 tricky dietary constraint) and show the grounded reply.',
      '35–50s: Quickly pan over the n8n workflow canvas explaining the 3 parts: Docs → Search → Reply.',
      '50–60s: End with outcome — "Easily adapted for clinics, salons, or real estate teams."',
    ],
  },
  {
    id: 'gmail-support',
    lessonId: 18,
    title: 'Gmail Support Auto-Drafter',
    week: 2,
    estimatedHours: '2–3 hrs',
    businessProblem: 'Small support teams spend hours sorting emails and pasting standard answers.',
    solutionSummary: 'Classifies incoming Gmail messages, pulls relevant FAQ context via RAG, creates safe Draft replies, and flags urgent escalations.',
    nonTechEdge: 'Highlighting "Draft-first human review" proves strong business judgment and risk awareness.',
    valueFraming: 'Cuts first-draft response time dramatically while keeping a human in control of sensitive replies.',
    tools: ['n8n', 'Gmail API', 'RAG', 'IF Routing'],
    loomScript: [
      '0–10s: Show a cluttered mock inbox with a routine FAQ and an angry refund email.',
      '10–35s: Trigger the workflow and show the clean drafted reply + urgent escalation flag.',
      '35–50s: Explain why you deliberately chose drafts instead of auto-sending (trust & safety).',
      '50–60s: Invite questions on how it adapts to any support inbox.',
    ],
  },
  {
    id: 'lead-system',
    lessonId: 22,
    title: 'Client Lead Capture & Follow-Up Engine',
    week: 2,
    estimatedHours: '3–4 hrs',
    businessProblem: 'Incoming web leads go cold when teams respond hours later or forget to log them in a CRM.',
    solutionSummary: 'Webhook-triggered lead pipeline that captures form data, enriches & scores the lead, logs to a CRM/Sheet, and prepares personalized follow-up.',
    nonTechEdge: 'Strong sales & operations framing—focus on speed-to-lead and zero dropped inquiries.',
    valueFraming: 'Ensures 100% of leads are logged and replied to in under 2 minutes.',
    tools: ['n8n', 'Webhook', 'JSON Mapping', 'CRM / Sheets'],
    loomScript: [
      '0–10s: Submit a live sample inquiry on a simple form.',
      '10–35s: Show the data instantly appearing in your Sheet/CRM with an AI-generated summary & score.',
      '35–50s: Show the drafted personalized follow-up email.',
      '50–60s: Close with who needs this most (agencies, clinics, B2B consultants).',
    ],
  },
  {
    id: 'voice-agent',
    lessonId: 25,
    title: 'AI Voice Receptionist + Action Tool',
    week: 3,
    estimatedHours: '2.5–3.5 hrs',
    businessProblem: 'Local service businesses miss inbound phone calls after hours and during busy peaks.',
    solutionSummary: 'Low-latency conversational AI voice agent that answers questions and triggers an n8n email/booking workflow mid-call.',
    nonTechEdge: 'Voice demos stop scrollers instantly—recruiters and founders understand them within 5 seconds.',
    valueFraming: 'Captures missed after-hours calls and logs clean summaries straight to the owner’s inbox.',
    tools: ['Voice AI', 'n8n Webhook', 'Prompt Design', 'Gmail'],
    loomScript: [
      '0–10s: Hook — "Listen to what happens when a customer calls after closing time."',
      '10–40s: Play a clean 25-second live call with your voice agent booking or triggering an email.',
      '40–55s: Show the summary email arriving automatically inside your inbox.',
      '55–65s: Note one prompt tip you used to keep replies short and natural.',
    ],
  },
  {
    id: 'claude-capstone',
    lessonId: 36,
    title: 'End-to-End AI App & GitHub Capstone',
    week: 4,
    estimatedHours: '4–6 hrs',
    businessProblem: 'Many no-code builders struggle to wrap workflows in clean interfaces or document them for engineering teams.',
    solutionSummary: 'A complete deployed web app built with Claude Code, tracked in GitHub with a clear README.md and CLAUDE.md.',
    nonTechEdge: 'Proves you can cross the bridge from visual no-code workflows into real AI-assisted software delivery.',
    valueFraming: 'Demonstrates end-to-end ownership: problem framing, build, UI, documentation, and live demo.',
    tools: ['Claude Code', 'GitHub', 'README.md', 'MCP'],
    loomScript: [
      '0–15s: Show the live app working cleanly as a user would experience it.',
      '15–35s: Walk through 1 key technical choice you made and what broke/got fixed.',
      '35–55s: Open your GitHub repo and briefly show your README.md + CLAUDE.md.',
      '55–70s: Share what you learned transitioning from non-tech to shipping real AI systems.',
    ],
  },
];

export const LINKEDIN_TEMPLATES = [
  {
    id: 'bridge-reflection',
    label: 'Non-Tech to Tech Reflection',
    template: (topic: string, takeaway: string) =>
      `A few weeks ago, words like "webhook", "JSON", and "RAG" felt intimidating.\n\nToday I worked through: ${topic}.\n\nHere is how I now explain it in plain English:\n→ ${takeaway}\n\nMoving from a non-technical background into AI automation isn’t about memorizing code overnight. It is about breaking business problems into clear steps and shipping one small workflow every day.\n\nIf you are making a similar pivot, what technical concept finally "clicked" for you?`,
  },
  {
    id: 'loom-demo',
    label: 'Project Loom Demo Post',
    template: (topic: string, takeaway: string) =>
      `I just built: ${topic}.\n\nThe problem it solves:\nTeams lose hours every week doing repetitive manual follow-ups.\n\nWhat this workflow does:\n→ ${takeaway}\n\nOne smart choice I kept in place: human review before anything critical goes out.\n\nRecorded a quick 60-second walkthrough below. Feedback from fellow builders or ops leaders is very welcome!`,
  },
  {
    id: 'before-after',
    label: 'Before vs. After Concept',
    template: (topic: string, takeaway: string) =>
      `Quick lesson from today’s AI Automation sprint (${topic}):\n\nBefore:\nI thought automation meant memorizing complicated tech jargon.\n\nAfter:\n${takeaway}\n\nThe biggest advantage of coming from a non-technical background? You naturally think about the customer and the workflow outcome first.\n\nDocumenting my 30-day build journey — more workflows coming this week.`,
  },
  {
    id: 'weekly-recap',
    label: 'Weekly Progress Recap',
    template: (topic: string, takeaway: string) =>
      `Weekly AI Automation Checkpoint ✓\n\nThis week’s milestone: ${topic}.\n\nMy biggest takeaway so far:\n${takeaway}\n\n3 things that helped me stay consistent as a non-tech learner:\n1. Sketch the process on paper before opening n8n.\n2. Test one node at a time instead of guessing.\n3. Explain every new concept out loud in plain English.\n\nOn to the next build!`,
  },
];

export const SUPERPOWERS_MATRIX = [
  {
    background: 'Customer Support / Operations',
    edge: 'You already know where processes break, what frustrates real users, and why edge cases matter.',
    bestRoles: 'AI Automation Specialist · Ops Automation Lead',
  },
  {
    background: 'Marketing / Content / Communications',
    edge: 'Stronger prompt clarity, better Loom demos, and natural storytelling that sells your workflows.',
    bestRoles: 'AI Content Systems Builder · Solutions Consultant',
  },
  {
    background: 'Sales / Account Management',
    edge: 'You understand discovery calls, lead follow-up speed, and framing automation in ROI—not jargon.',
    bestRoles: 'RevOps Automation Specialist · Forward-Deployed Analyst',
  },
  {
    background: 'Finance / Admin / Teaching',
    edge: 'High attention to detail, SOP thinking, and explaining technical workflows calmly to stakeholders.',
    bestRoles: 'Workflow Architect · AI Implementation Specialist',
  },
];

export const STUDY_STRATEGIES = [
  {
    title: 'Use the 30 / 70 Build Rule',
    detail: 'Spend 30% watching (at 1.25x if clear) and 70% pausing to click, test, and break your own version. Passive watching fades in 48 hours.',
  },
  {
    title: 'Keep Your "3-Line Teach-Back"',
    detail: 'After each lesson, write 3 simple sentences in your notes: What it does, When a business needs it, One gotcha you noticed.',
  },
  {
    title: 'Protect a Tiny Daily Floor',
    detail: 'On exhausting days, do just 20 minutes (watch 1 short segment or review 2 glossary terms). Never let one missed day turn into a lost week.',
  },
  {
    title: 'Track Confidence, Not Just Checkboxes',
    detail: 'Logging a 2/5 confidence score is a win—it tells you and your instructor exactly where to slow down and reinforce.',
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q-rag',
    category: 'Core Concepts',
    question: 'What is RAG in simple terms, and when would you use it?',
    plainAnswer: 'RAG lets an AI look up approved company documents before answering—like giving it an open-book handbook. I use it whenever accuracy matters, like restaurant menus, HR policies, or support FAQs, so the AI relies on real facts instead of guessing.',
    avoidSaying: 'Do not jump straight into cosine similarity math unless asked.',
    bonusTip: 'Add one concrete constraint: "And if the document does not have the answer, I instruct it to escalate to a human."',
  },
  {
    id: 'q-agent-chain',
    category: 'Workflow Design',
    question: 'When should you build a fixed Chain vs. an autonomous AI Agent?',
    plainAnswer: 'If the steps are always the same—like reading an invoice and saving totals to a sheet—I use a fixed Chain because it is faster, cheaper, and predictable. I use an Agent only when the AI must decide which tool to call based on an open-ended request.',
    avoidSaying: 'Never say "Agents are always better because they are smarter."',
    bonusTip: 'Mention cost, speed, and predictability—businesses love hearing that judgment.',
  },
  {
    id: 'q-hallucination',
    category: 'Workflow Design',
    question: 'How do you stop an AI automation from making mistakes or sending bad emails?',
    plainAnswer: 'Four safeguards: lower the temperature (0–0.2), ground answers with RAG, validate structured JSON output, and keep a human-in-the-loop—like saving Gmail replies as drafts for high-risk categories such as refunds.',
    avoidSaying: 'Never promise "My AI is 100% accurate and never hallucinates."',
    bonusTip: 'Reference your Gmail Customer Support workflow as proof.',
  },
  {
    id: 'q-json',
    category: 'Core Concepts',
    question: 'How comfortable are you with technical data like APIs, Webhooks, and JSON?',
    plainAnswer: 'I map data between apps daily using Webhooks, HTTP requests, and JSON expressions in n8n. I am comfortable inspecting input/output payloads, debugging node errors, and reading API documentation to connect tools that lack built-in integrations.',
    avoidSaying: 'Do not apologize with "I am not a real coder" before explaining what you CAN build.',
    bonusTip: 'Back it up with a link to your Lead System or Invoice Extractor Loom video.',
  },
  {
    id: 'q-selfhost',
    category: 'Business & Clients',
    question: 'Why would a business self-host n8n instead of using a per-task SaaS tool?',
    plainAnswer: 'At higher automation volume, per-execution billing gets expensive fast. Self-hosting n8n gives a business more predictable costs and stronger control over where their data runs—though for early prototypes, cloud plans are faster to start with.',
    avoidSaying: 'Do not claim self-hosting is zero maintenance.',
    bonusTip: 'Mention backups, updates, and credential security briefly.',
  },
  {
    id: 'q-debug',
    category: 'Workflow Design',
    question: 'Walk me through what you do when a workflow breaks unexpectedly.',
    plainAnswer: 'First, I isolate the exact failing node and read the error message. Second, I compare the actual input JSON against what the node expected—usually a missing field or expired API key. After fixing it, I add a fallback alert so the team knows immediately next time.',
    avoidSaying: 'Avoid "I just keep asking ChatGPT until it works."',
    bonusTip: 'Mention keeping a human-readable handover doc for every client workflow.',
  },
  {
    id: 'q-nontech',
    category: 'Business & Clients',
    question: 'You come from a non-technical background—why should we hire you for an AI automation role?',
    plainAnswer: 'Because most failed automations fail on unclear business requirements, not code. My background helps me ask better discovery questions, spot operational bottlenecks quickly, design human-friendly workflows, and explain solutions clearly to non-technical stakeholders—and I back it up with shipped demos.',
    avoidSaying: 'Never sound defensive about switching careers.',
    bonusTip: 'Immediately share the single strongest Loom demo relevant to their company.',
  },
  {
    id: 'q-mcp',
    category: 'Core Concepts',
    question: 'What is MCP (Model Context Protocol) in plain English?',
    plainAnswer: 'MCP is a standard connector—like USB-C for AI—that lets assistants like Claude interact directly with external tools such as n8n workflows, files, or databases without building fragile one-off glue code each time.',
    avoidSaying: 'Avoid reciting buzzwords without tying it to real workflow actions.',
    bonusTip: 'Mention how you connected Claude to n8n workflows at the end of Week 4.',
  },
  {
    id: 'q-value',
    category: 'Business & Clients',
    question: 'How do you decide which business process to automate first?',
    plainAnswer: 'I look for tasks that happen frequently, follow clear rules, take significant staff time, and have low risk if reviewed quickly—like lead intake logging, FAQ triage, or invoice data entry.',
    avoidSaying: 'Avoid proposing a huge autonomous multi-agent overhaul as Project #1.',
    bonusTip: 'Frame wins in concrete terms: hours saved per week and faster response times.',
  },
  {
    id: 'q-claude-code',
    category: 'Business & Clients',
    question: 'How do you use tools like Claude Code and GitHub alongside n8n?',
    plainAnswer: 'I use n8n for visual orchestration across business apps, and Claude Code plus GitHub to build clean frontends, custom utilities, and documented repos with clear README and CLAUDE.md files so workflows are easy for users and teams to adopt.',
    avoidSaying: 'Never suggest you ship AI-generated code without testing it yourself.',
    bonusTip: 'Show your GitHub capstone repo and talk through one decision you verified manually.',
  },
];
