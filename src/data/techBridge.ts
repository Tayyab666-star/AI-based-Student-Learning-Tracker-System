import { GlossaryTerm, JsonLessonExample } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'llm',
    term: 'LLM (Large Language Model)',
    category: 'Core AI',
    plainMeaning: 'An AI engine trained on vast amounts of text to read, summarize, reason, and generate human-like replies.',
    analogy: 'A super-fast, well-read assistant who has read millions of books and writes drafts in seconds—but still needs clear instructions.',
    whyItMatters: 'Every chatbot, RAG workflow, and email drafter in this course uses an LLM as its brain.',
    lessonIds: [1, 2, 12],
  },
  {
    id: 'token',
    term: 'Token',
    category: 'Core AI',
    plainMeaning: 'A tiny chunk of text (roughly ¾ of an English word) that AI models read, write, and bill you by.',
    analogy: 'Word count at a print shop—longer inputs and outputs use more tokens and cost slightly more.',
    whyItMatters: 'Explains why shorter, cleaner prompts are faster and cheaper for client workflows.',
    lessonIds: [2, 14],
  },
  {
    id: 'context-window',
    term: 'Context Window',
    category: 'Core AI',
    plainMeaning: 'The maximum amount of text (prompts, chat history, documents) an AI can remember inside one conversation.',
    analogy: 'The size of a desk. Once the desk fills up with papers, older notes fall off the edge.',
    whyItMatters: 'Helps you design chatbots with memory and know why large PDFs need RAG.',
    lessonIds: [2, 12, 34],
  },
  {
    id: 'prompt-engineering',
    term: 'Prompt Engineering',
    category: 'Core AI',
    plainMeaning: 'Writing structured instructions (role, goal, examples, format, limits) so an AI gives reliable results every time.',
    analogy: 'Giving a new teammate a crisp checklist instead of saying "handle this email nicely."',
    whyItMatters: 'Strong writing and empathy from a non-tech background give you an immediate edge here.',
    lessonIds: [3, 5, 25, 27, 29, 37],
  },
  {
    id: 'temperature',
    term: 'Temperature',
    category: 'Core AI',
    plainMeaning: 'A slider (usually 0 to 1) controlling how predictable vs. creative the AI’s answers are.',
    analogy: '0 is an accountant following rules strictly; 0.9 is a novelist brainstorming wild plot twists.',
    whyItMatters: 'Use 0–0.2 for invoices, data extraction, and customer support; higher for content ideas.',
    lessonIds: [14, 19],
  },
  {
    id: 'embeddings',
    term: 'Embeddings',
    category: 'Core AI',
    plainMeaning: 'Translating sentences into lists of numbers so computers can measure how similar two ideas are in meaning.',
    analogy: 'GPS coordinates for meaning—"refund" and "money back" sit right next to each other on the map.',
    whyItMatters: 'Makes smart search possible inside company PDFs even when exact keywords differ.',
    lessonIds: [16, 17],
  },
  {
    id: 'vector-db',
    term: 'Vector Database',
    category: 'Core AI',
    plainMeaning: 'A searchable storage library (like Pinecone, Qdrant, or Supabase) built to hold embeddings and fetch matching text fast.',
    analogy: 'A librarian who instantly pulls the 3 most relevant pages from a 10,000-page binder.',
    whyItMatters: 'Powers accurate knowledge bots for restaurants, agencies, and customer support.',
    lessonIds: [16, 17],
  },
  {
    id: 'rag',
    term: 'RAG (Retrieval-Augmented Generation)',
    category: 'Core AI',
    plainMeaning: 'Searching your own approved documents first, then asking the AI to answer using only what was found.',
    analogy: 'An open-book exam where the student checks the official handbook before answering.',
    whyItMatters: 'Dramatically reduces made-up answers (hallucinations) in business chatbots.',
    lessonIds: [16, 17, 18],
  },
  {
    id: 'agent-vs-chain',
    term: 'AI Agent vs. Chain',
    category: 'Core AI',
    plainMeaning: 'A Chain follows fixed step-by-step rails; an Agent can choose which tools to call and loop until a goal is met.',
    analogy: 'A Chain is a recipe card. An Agent is a chef who checks what is in the fridge and adjusts.',
    whyItMatters: 'Clients love predictable Chains for routine tasks and Agents for flexible reasoning.',
    lessonIds: [1, 6, 7, 13, 20, 26, 35],
  },
  {
    id: 'api',
    term: 'API (Application Programming Interface)',
    category: 'Automation & Data',
    plainMeaning: 'A structured doorway that lets two software apps send data or request actions from each other automatically.',
    analogy: 'A restaurant waiter carrying your order to the kitchen and bringing the food back—you never enter the kitchen.',
    whyItMatters: 'Almost every modern automation connects apps through APIs.',
    lessonIds: [4, 8, 24, 25, 27, 28, 36, 39],
  },
  {
    id: 'api-key',
    term: 'API Key',
    category: 'Automation & Data',
    plainMeaning: 'A secret password string that proves an app or workflow has permission to use your account and billing.',
    analogy: 'Your personal house key—keep it private, never post it in a screenshot or public repo.',
    whyItMatters: 'Essential security habit for every AI builder and freelancer.',
    lessonIds: [8, 32],
  },
  {
    id: 'webhook',
    term: 'Webhook',
    category: 'Automation & Data',
    plainMeaning: 'A special web address that sits quietly until another app sends it fresh data the moment an event happens.',
    analogy: 'A doorbell. Instead of opening the door every minute to check, you wait until it rings.',
    whyItMatters: 'Triggers real-time workflows from forms, payments, CRMs, WhatsApp, and voice agents.',
    lessonIds: [10, 22, 24, 25, 26, 38],
  },
  {
    id: 'endpoint',
    term: 'Endpoint',
    category: 'Automation & Data',
    plainMeaning: 'A specific URL destination on a server designed to handle one action (like fetching leads or sending a message).',
    analogy: 'A specific department desk inside a building—Billing, Reception, or Shipping.',
    whyItMatters: 'Helps you read API documentation without feeling overwhelmed.',
    lessonIds: [10, 24, 38],
  },
  {
    id: 'http-request',
    term: 'HTTP Request (GET / POST)',
    category: 'Automation & Data',
    plainMeaning: 'The message sent over the web to an API. GET asks for data; POST sends new data to create or trigger something.',
    analogy: 'Sending a clear mail envelope: address (URL), purpose (GET/POST), badge (API key), and note (JSON).',
    whyItMatters: 'Lets you connect n8n to ANY tool on earth, even when no pre-built node exists.',
    lessonIds: [18, 22, 28],
  },
  {
    id: 'json',
    term: 'JSON',
    category: 'Automation & Data',
    plainMeaning: 'A clean, text-based format apps use to organize data as labeled pairs using curly braces {} and brackets [].',
    analogy: 'A labeled bento box where every compartment has a name ("email") and value ("amina@example.com").',
    whyItMatters: 'The single biggest unlock for moving from non-technical to confident automation builder.',
    lessonIds: [11, 19, 21, 22, 26],
  },
  {
    id: 'node',
    term: 'Node',
    category: 'Automation & Data',
    plainMeaning: 'One individual step/block on your n8n canvas that receives data, does one job, and passes output forward.',
    analogy: 'One station on an assembly line—one checks the form, one asks AI, one updates the spreadsheet.',
    whyItMatters: 'Debugging becomes easy once you inspect the input and output of one node at a time.',
    lessonIds: [8, 11, 13, 29, 39],
  },
  {
    id: 'trigger',
    term: 'Trigger',
    category: 'Automation & Data',
    plainMeaning: 'The very first node that wakes up and starts an entire automation workflow.',
    analogy: 'The starter pistol at a race—nothing moves until it fires.',
    whyItMatters: 'Every workflow begins with a Schedule, Webhook, Email, or Chat trigger.',
    lessonIds: [10, 18],
  },
  {
    id: 'expression',
    term: 'Expression',
    category: 'Automation & Data',
    plainMeaning: 'A small placeholder like {{ $json.name }} that dynamically inserts real data from an earlier node.',
    analogy: 'Mail-merge tags in Word or Google Docs ("Dear {{First Name}}").',
    whyItMatters: 'Prevents hardcoding values so your workflows work for hundreds of real customers.',
    lessonIds: [11],
  },
  {
    id: 'self-hosting',
    term: 'Self-Hosting',
    category: 'Code & Tools',
    plainMeaning: 'Running software like n8n on your own rented cloud server instead of paying per-run on a SaaS plan.',
    analogy: 'Renting an apartment with your own kitchen instead of ordering delivery for every meal.',
    whyItMatters: 'Saves agencies and clients significant money at high automation volume.',
    lessonIds: [9, 23],
  },
  {
    id: 'docker',
    term: 'Docker',
    category: 'Code & Tools',
    plainMeaning: 'A packaging tool that bundles an app and everything it needs so it runs the exact same way on any computer.',
    analogy: 'A standardized shipping container that fits on any ship, train, or truck without unpacking.',
    whyItMatters: 'How most self-hosted n8n servers and AI tools are deployed cleanly.',
    lessonIds: [9],
  },
  {
    id: 'terminal',
    term: 'Terminal / CLI',
    category: 'Code & Tools',
    plainMeaning: 'A text-only window where you type short commands to navigate folders, install tools, and run Claude Code.',
    analogy: 'Sending a direct text message to your computer instead of clicking through folders.',
    whyItMatters: 'Removes the fear barrier between no-code tools and modern AI-assisted software building.',
    lessonIds: [32, 34, 36],
  },
  {
    id: 'git',
    term: 'Git & GitHub',
    category: 'Code & Tools',
    plainMeaning: 'Git tracks every saved snapshot of your project; GitHub stores those projects online for sharing and portfolios.',
    analogy: 'Google Docs Version History, combined with a public portfolio showcase.',
    whyItMatters: 'Lets recruiters inspect real projects and lets you undo mistakes safely.',
    lessonIds: [33, 36],
  },
  {
    id: 'repository',
    term: 'Repository (Repo)',
    category: 'Code & Tools',
    plainMeaning: 'A single project folder tracked by Git/GitHub containing its code, docs, and saved history.',
    analogy: 'One neat binder for one specific project.',
    whyItMatters: 'Your GitHub links belong on your resume and LinkedIn Featured section.',
    lessonIds: [33, 36],
  },
  {
    id: 'readme',
    term: 'README.md & CLAUDE.md',
    category: 'Code & Tools',
    plainMeaning: 'Plain-text guides inside a project. README explains the project to humans; CLAUDE.md gives rules to your AI coding agent.',
    analogy: 'README is the brochure for visitors; CLAUDE.md is the onboarding doc for your AI coworker.',
    whyItMatters: 'Clear documentation immediately signals senior-level professionalism, even as a beginner.',
    lessonIds: [33, 35],
  },
  {
    id: 'mcp',
    term: 'MCP (Model Context Protocol)',
    category: 'Code & Tools',
    plainMeaning: 'An open standard that lets AI assistants plug directly into external apps, data sources, and n8n workflows.',
    analogy: 'The USB-C standard—one cable shape that connects your laptop to monitors, drives, and chargers.',
    whyItMatters: 'Lets Claude trigger and collaborate directly with the automations you build.',
    lessonIds: [39],
  },
];

export const JSON_EXAMPLES: JsonLessonExample[] = [
  {
    id: 'lead-webhook',
    title: 'Website Lead Webhook',
    context: 'What n8n receives when someone fills out a contact form (Lesson 10 & 22).',
    n8nExpression: '{{ $json.company.name }}',
    expressionExplanation: 'Grabs the text inside "company" → "name" so every new lead gets a personalized follow-up email.',
    data: {
      fullName: 'Sara Malik',
      email: 'sara@northstarclinic.com',
      interestedIn: 'WhatsApp Booking Bot',
      budgetMonthly: 800,
      urgent: true,
      company: {
        name: 'Northstar Dental',
        locations: 3,
      },
      tags: ['inbound', 'healthcare'],
    },
    fieldNotes: {
      fullName: 'String (text in quotes) — safe to put in a greeting like "Hi Sara Malik".',
      email: 'String — map this into the Gmail "To" field.',
      interestedIn: 'String — tells your AI agent which service brochure to attach.',
      budgetMonthly: 'Number (no quotes!) — use inside an IF node like budgetMonthly >= 500.',
      urgent: 'Boolean (true/false) — great for routing urgent leads straight to Slack or SMS.',
      company: 'Nested Object {} — groups related details under one parent label.',
      tags: 'Array [] (a list) — holds multiple labels. First item is tags[0] ("inbound").',
    },
  },
  {
    id: 'invoice-extract',
    title: 'PDF Invoice Output',
    context: 'Structured output extracted from an invoice PDF before saving to Google Sheets (Lesson 19).',
    n8nExpression: '{{ $json.lineItems[0].description }}',
    expressionExplanation: 'Reads the first item (computers start counting at 0!) inside the lineItems list.',
    data: {
      invoiceNumber: 'INV-2026-0412',
      vendor: 'CloudHost Pro',
      currency: 'USD',
      totalAmount: 149.5,
      paid: false,
      lineItems: [
        { description: 'VPS Server (n8n Hosting)', amount: 49.5 },
        { description: 'Managed Vector DB', amount: 100.0 },
      ],
    },
    fieldNotes: {
      invoiceNumber: 'String — unique ID so you avoid logging the same invoice twice.',
      vendor: 'String — maps neatly to the "Vendor" column in Google Sheets.',
      currency: 'String — always extract currency so USD/PKR/EUR never get mixed up.',
      totalAmount: 'Number — decimals work normally, ready for SUM formulas.',
      paid: 'Boolean — use to flag unpaid invoices for a friendly reminder email.',
      lineItems: 'Array of Objects — each row inside represents one billable item on the invoice.',
    },
  },
  {
    id: 'agent-response',
    title: 'Support RAG Decision',
    context: 'What your Customer Support workflow produces before creating a Gmail draft (Lesson 18).',
    n8nExpression: '{{ $json.needsHumanReview }}',
    expressionExplanation: 'Checks true/false in an IF node to either save an auto-draft or escalate to your inbox.',
    data: {
      category: 'Refund Request',
      confidence: 0.92,
      needsHumanReview: true,
      suggestedReply: 'Hi there, I found our 14-day refund policy and passed your order to a specialist.',
      sourcesUsed: ['refund_policy.pdf', 'faq_2026.md'],
    },
    fieldNotes: {
      category: 'String — helps tag emails automatically inside Gmail or Notion.',
      confidence: 'Number (0 to 1) — shows how strongly the AI matched your documents.',
      needsHumanReview: 'Boolean — keeps a human-in-the-loop for sensitive topics like refunds.',
      suggestedReply: 'String — inserted directly into the Gmail Create Draft node body.',
      sourcesUsed: 'Array [] — proves which approved documents backed up the answer.',
    },
  },
];

export const DEBUGGING_PLAYBOOK = [
  {
    step: '01',
    title: 'Pause & Read the Last Line First',
    body: 'Technical error boxes look loud, but the real clue is almost always the very last sentence (e.g., "Invalid API key" or "Cannot read property email"). Copy just that one line.',
  },
  {
    step: '02',
    title: 'Use the 15-Minute Rule',
    body: 'Try solving a bug for 15 focused minutes by checking the previous node’s output. If you are still stuck, paste the error into an AI assistant with the prompt template below or drop a question in your instructor note.',
  },
  {
    step: '03',
    title: 'Shrink the Problem to One Node',
    body: 'Test one step at a time instead of running a 10-node workflow blindly. Check: "Did data go IN correctly?" before worrying about why nothing came OUT.',
  },
  {
    step: '04',
    title: 'Log What Broke (It Builds Confidence)',
    body: 'Keep a 1-line "Bugs I Fixed" note in your daily log. In 3 weeks, reading how many errors you solved proves to yourself that you really are technical now.',
  },
];

export const AI_DEBUG_PROMPTS = [
  {
    id: 'debug-error',
    title: 'Explain This Error in Plain English',
    prompt: `I am moving from a non-technical background into AI automation.
I am working in [n8n / Claude Code / Terminal] on [lesson name].
Here is the exact error I got:
"[paste error message here]"

Please:
1. Explain what went wrong using a simple everyday analogy.
2. Tell me the 2 most likely fixes, one click/step at a time.
3. Tell me what to check to confirm it is fixed.`,
  },
  {
    id: 'explain-concept',
    title: 'Teach a Hard Concept Like a Friend',
    prompt: `Explain [concept, e.g., Webhooks / Vector Databases / MCP] to someone smart from a non-technical background.
Please give me:
1. A 2-sentence plain-English definition.
2. One real-world business analogy.
3. One sentence I could actually say in a job interview or client call.`,
  },
  {
    id: 'paper-plan',
    title: 'Map My Workflow Before I Build',
    prompt: `I want to build an automation that helps a [type of business, e.g., dental clinic] solve [problem].
Before I touch n8n, break this down into:
- Trigger (what starts it?)
- 3–5 simple processing steps
- Where an AI step is truly needed vs. a normal rule
- One risk I should guard against (human review / error alert).`,
  },
];

export const FOUNDATION_HABITS = [
  {
    id: 'notion-hub',
    title: 'Create a single study notebook (Notion or Google Doc)',
    detail: 'Keep one running page for prompts, credentials checklist, error fixes, and LinkedIn drafts.',
  },
  {
    id: 'password-manager',
    title: 'Store API keys safely (never in screenshots or public repos)',
    detail: 'Use a password manager or .env file and blur keys before recording Loom demos.',
  },
  {
    id: 'loom-ready',
    title: 'Install Loom (or free screen recorder) for 60-second demos',
    detail: 'Showing a working workflow on video builds 10x more trust than listing tools on a resume.',
  },
  {
    id: 'github-account',
    title: 'Set up your GitHub profile with a clean photo & bio',
    detail: 'Prepare before Week 4 so pushing your first repository feels easy and low-stress.',
  },
  {
    id: 'json-comfort',
    title: 'Read 3 real JSON payloads using the Tech Bridge sandbox',
    detail: 'Recognize {}, [], strings, numbers, and booleans without guessing.',
  },
  {
    id: 'paper-first',
    title: 'Sketch workflows as boxes & arrows on paper first',
    detail: 'Non-tech thinkers excel at process mapping—never jump straight into dragging nodes.',
  },
  {
    id: 'explain-aloud',
    title: 'Explain each lesson out loud in 3 plain sentences',
    detail: 'If a non-technical friend understands your summary, you truly mastered it.',
  },
  {
    id: 'public-proof',
    title: 'Publish at least 1 LinkedIn learning update per week',
    detail: 'Consistency beats perfection—hiring managers hire visible, coachable builders.',
  },
];
