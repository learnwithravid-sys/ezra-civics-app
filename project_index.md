# Ezra Project Index
> Last updated: 2026-02-24 | Current version: v4.1

## Tech Stack
- **Frontend:** React 18 (single-file JSX artifact for preview; Next.js 14 App Router for production)
- **Backend:** Next.js API Routes → Anthropic Claude Sonnet 4 API
- **Styling:** Inline styles (artifact) / Tailwind CSS (production)
- **Fonts:** Rubik (Google Fonts), loaded via CSS @import
- **Language:** Hebrew RTL, enforced at document level via useRTL() hook
- **State:** React useState only (no localStorage, no Redux, no external state)
- **Deploy Target:** Vercel (serverless)

## Directory: Production (Next.js)
```
ezra/
├── app/
│   ├── layout.js          — Root layout, Rubik font, RTL html attributes
│   ├── page.js            — Main page, imports ChatBox
│   ├── globals.css         — Tailwind + custom animations (typing dots, fade-in)
│   └── api/
│       └── chat/
│           └── route.js   — POST handler: validates input, calls Anthropic (max_tokens:4096), rate limiting (15/min)
├── components/
│   └── ChatBox.jsx        — Main chat component (mirrors artifact logic)
├── public/
│   └── avatars/           — 10 Hipstory portrait PNGs
├── docs/                  — Project documentation (see /docs structure below)
├── tests/                 — Eval suites and test cases
├── .env.local             — ANTHROPIC_API_KEY (not committed)
├── project_index.md       — THIS FILE
├── PROJECT_MASTER_BLUEPRINT.md — Full project management document
└── package.json           — next, react, @anthropic-ai/sdk
```

## Key Files — 1-Sentence Summaries
| File | Summary |
|------|---------|
| `app/api/chat/route.js` | Validates messages, enforces 15/min rate limit, calls Claude Sonnet 4 with Hebrew system prompt, returns JSON response |
| `components/ChatBox.jsx` | Full chat UI: 11 avatar personas, 5-menu welcome flow, message bubbles, file upload button, Study Studio tabs, settings panel |
| `app/globals.css` | Tailwind base + typing animation keyframes + RTL overrides |
| `project_index.md` | This file — read first for any onboarding |
| `PROJECT_MASTER_BLUEPRINT.md` | 8-phase project plan: docs architecture, token optimization, git flow, tech debt, analytics, QA, sprints |

## Core Concepts for New Developers

1. **Z.K.H (ז.ק.ה):** The answer structure Ezra teaches — זיהוי (Identify the concept), קישור (Connect to the source text), הסבר (Explain the link). Maps to official Bagrut rubric.

2. **5-Menu System:** On load, Ezra presents 5 quick-reply buttons: Concepts (📖), Scenarios (✍️), Position (⚖️), Simulation (🔮), Material Check (📂). Each triggers a different pedagogical flow.

3. **Personas:** 11 visual avatars (Hipstory art by Shimoni). Order: עזרא, דוד, בני, גולדה, חיים, יצחק, שמעון, מנחם, משה, אריק, רובי. They change the avatar image only — NOT the system prompt.

4. **RTL Enforcement:** Hebrew requires right-to-left at 3 levels: (a) `<html dir="rtl">`, (b) injected `<style>` tag for *, body, input, textarea, (c) inline `direction:'rtl'` on text containers.

5. **fmt() Renderer:** Custom regex-based markdown parser. Handles: `#/##/###` → headers, `**bold**` → `<strong>`, `---` → `<hr>`. Does NOT handle: lists, links, tables, code blocks.

6. **System Prompt:** Embedded in `route.js`. Defines Ezra's persona, language rules, Z.K.H structure, security rules (no prompt leaks, civics-only). Versioned in docs.

## Current Known Issues (see TECH_DEBT.md)
- TD-001: Single-file artifact (74KB, not tree-shakeable)
- TD-002: No streaming (8-15s wait for responses)
- TD-003: No auth or sessions
- TD-005: Minimal input sanitization
- SEC-005: No PII scrubbing before API calls

## Onboarding Checklist
After reading this file + `/docs`, you should be able to:
- [ ] Run the dev server locally
- [ ] Explain what Z.K.H means and why it matters
- [ ] Know where to change the system prompt
- [ ] Know where to add a new avatar persona
- [ ] Understand the RTL enforcement strategy
- [ ] Find the official civics definitions (מחוון) for QA
