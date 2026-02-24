# Ezra — Technical Debt Register
> Last reviewed: 2026-02-24

| ID | Title | Severity | Target Sprint |
|----|-------|----------|---------------|
| TD-001 | Single-file artifact architecture (74KB) | 🟡 Medium | Sprint 3 |
| TD-002 | No streaming responses (8-15s wait) | 🟠 High | Sprint 2 |
| TD-003 | No auth or session management | 🟡 Medium | Sprint 4-5 |
| TD-004 | Hardcoded mock responses in MK object | 🟢 Low | Sprint 3 |
| TD-005 | No input sanitization beyond length check | 🔴 Critical | Sprint 1 |
| TD-006 | fmt() markdown renderer is minimal | 🟡 Medium | Sprint 2 |

---

## TD-001: Single-File Artifact Architecture
- **Shortcut:** Entire app (74KB) in one JSX with base64 avatar images (~40KB)
- **Why:** Claude artifact requires single-file React components
- **Impact:** No tree-shaking, no code splitting, hard to maintain at 220+ lines
- **Refactor:** Extract to Next.js component tree: `components/Chat/`, `components/Studio/`, `components/Settings/`. Move images to `/public/avatars/`.

## TD-002: No Streaming Responses
- **Shortcut:** API waits for full response before rendering
- **Why:** Simpler implementation, artifact API calls don't support SSE
- **Impact:** 8-15 seconds of blank wait for Hebrew responses (4096 tokens)
- **Refactor:** SSE streaming via Next.js ReadableStream. Frontend renders tokens progressively.

## TD-003: No Authentication
- **Shortcut:** No user accounts, no session persistence, chat resets on refresh
- **Why:** MVP speed, target is anonymous students
- **Impact:** Can't track progress, can't monetize, can't save history
- **Refactor:** Phase 1: anonymous cookie session. Phase 2: Google/phone auth for premium.

## TD-004: Hardcoded Mock Responses
- **Shortcut:** MK object has static fallbacks for each menu option
- **Why:** Artifact needs offline fallback when API unavailable
- **Impact:** Mocks may drift from actual prompt behavior
- **Refactor:** Add "offline mode" indicator. Periodically regenerate mocks from live API.

## TD-005: No Input Sanitization
- **Shortcut:** Only `inp.trim().length > 0` check before API call
- **Why:** Claude's built-in safety handles most abuse
- **Impact:** Prompt injection, inappropriate content, system prompt extraction
- **Refactor:** Add input filter middleware. See SECURITY.md SEC-001 through SEC-005.

## TD-006: Minimal Markdown Renderer
- **Shortcut:** Custom regex handles only #, ##, ###, **bold**, ---
- **Why:** Avoid large dependency in single-file artifact
- **Impact:** No lists, links, code blocks, tables
- **Refactor:** Production: use react-markdown + rehype-raw. Artifact: extend regex for lists.
