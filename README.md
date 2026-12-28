# AI Automation Mastery Tracker

A 30-day learning tracker and non-technical-to-technical career transition hub built around the 27.5-hour Kamran AI Insights AI Automation course.

## What's Inside

- **Overview Dashboard**: Live KPI summary (course completion, video hours, LinkedIn/portfolio actions, study consistency), interactive daily minutes & confidence chart, 4-week sprint breakdown, next recommended lesson banner, and daily check-in logger.
- **Student & Instructor Views**: Switch between learner mode (check off lessons, add proof links and 3-line teach-backs, log daily study notes) and instructor mode (skill competency matrix, verify builds, leave module and global coaching feedback, edit student profile).
- **Curriculum Checklist (39 Lessons)**: Filter by week, status, milestones, or search keywords. Each lesson includes a direct YouTube timestamp link, LinkedIn/portfolio action, plain-English non-tech tip, linked glossary terms, and a copyable study prompt.
- **Tech Bridge**: Interactive JSON reader for non-coders, 8 foundational study habits, searchable 25-term plain-English tech glossary with everyday analogies, and a calm debugging playbook with copy-ready AI prompts.
- **Portfolio Builder**: 5 flagship portfolio projects linked to course lessons, 5-step readiness checklists, 60-second Loom demo scripts, and a client-side LinkedIn post draft builder.
- **Career Prep**: Non-technical superpowers matrix mapping prior backgrounds to target AI roles, personalized 30-day and 45-day pace targets, anti-burnout habits, and 10 expandable interview/discovery flashcards.
- **Theme & Backups**: Light and dark mode toggle, automatic browser `localStorage` saving (with migration from the legacy `v1` HTML tracker), sample data loader, and JSON export/import.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React** icons
- Client-side `localStorage` persistence (no backend server or API keys required)

## Project Structure

```text
├── index.html
├── netlify.toml
├── package.json
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── utils/
    │   └── storage.ts
    ├── data/
    │   ├── curriculum.ts
    │   ├── techBridge.ts
    │   └── career.ts
    └── components/
        ├── AnalyticsCharts.tsx
        ├── CareerPrepView.tsx
        ├── CurriculumView.tsx
        ├── Modals.tsx
        ├── OverviewView.tsx
        ├── PortfolioView.tsx
        └── TechBridgeView.tsx
```

## Run Locally

Make sure you have [Node.js](https://nodejs.org/) (v20 or newer) installed, then run:

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal (default `http://localhost:3000`).

### Useful Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Run TypeScript type checks (`tsc --noEmit`) |

## Deploying to Netlify

No environment variables or backend setup are needed—this app builds into static files in `dist/`. A `netlify.toml` file is already included in the repository.

### Option 1: Deploy via GitHub (Recommended)

1. Push this project to a GitHub repository.
2. Sign in to [Netlify](https://app.netlify.com/) and select **Add new site** → **Import an existing project**.
3. Connect GitHub and choose your repository.
4. Confirm the build settings (Netlify will auto-detect them from `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy site**. Every future push to your main branch will automatically rebuild and redeploy.

### Option 2: Quick Manual Upload (Netlify Drop)

1. Run `npm run build` locally on your computer.
2. Open [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the generated **`dist`** folder onto the page to publish immediately.

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Data Privacy & Sharing Progress

All progress, notes, daily logs, and instructor feedback are stored locally in the user's browser (`localStorage`).

- **To share progress with an instructor**: Click **Export** in the top workspace toolbar to download a `.json` backup file, and send it over email/Slack/WhatsApp.
- **To review & add feedback**: The instructor clicks **Import**, switches to **Instructor View**, adds feedback/verifications, clicks **Export**, and sends the updated `.json` file back.
- **Before switching browsers or devices**: Always download an **Export** backup so progress is never lost.

## Course Reference

Curriculum timestamps and lesson milestones follow the [Kamran AI Insights 27.5-Hour AI Automation Course](https://www.youtube.com/watch?v=e5ExoaAJtxc).
