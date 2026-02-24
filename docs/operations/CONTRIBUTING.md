# Contributing to Ezra (עזרא)

Welcome! Ezra is an AI civics tutor for Israeli Bagrut exam preparation.

## Getting Started

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/[org]/ezra.git
   cd ezra && npm install
   ```
2. Copy `.env.example` to `.env.local` and add your `ANTHROPIC_API_KEY`
3. Run the dev server: `npm run dev`
4. Read `project_index.md` for architecture overview
5. Read the relevant `/docs/features/*.md` before touching any component

## Development Workflow

1. Create a branch from `develop`: `git checkout -b feature/my-feature develop`
2. Write code following our conventions (see below)
3. Update documentation in `/docs` if your change affects behavior
4. Update `project_index.md` if your change affects architecture
5. Open a PR against `develop` with a clear description

## Commit Convention

We use Conventional Commits:

| Type | When |
|------|------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Restructure, no behavior change |
| `test` | Adding or fixing tests |
| `chore` | Build, deps, config |
| `security` | Security patch |
| `i18n` | Hebrew/RTL specific |

Format: `type(scope): description` — e.g., `feat(chat): add typing indicator`

## Code Conventions

- **Language:** All UI text in Hebrew. Code comments in English.
- **RTL:** Every text element MUST have `dir="rtl"` and inline RTL styles.
- **No localStorage:** Artifact environment doesn't support it.
- **System prompt changes:** Require review + version bump in `docs/content/PROMPT_ENGINEERING.md`.

## Civics Content Accuracy

**This is not a regular app.** Wrong definitions cost students exam points.

Before modifying civics content:
1. Cross-reference with `מחוון_מושגי_יסוד` (official concept rubric)
2. Verify Z.K.H structure matches `questionnaire_34281.pdf` page 1
3. Run the eval suite: `npm run test:zkh`

## Branch Naming

- `feature/description` — new features
- `bugfix/description` — bug fixes
- `hotfix/description` — urgent production fixes
- `docs/description` — documentation
- `test/description` — test additions
