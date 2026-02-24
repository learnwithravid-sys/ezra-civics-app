# Ezra Documentation

## How to Use This Folder

This `/docs` directory contains all project documentation. It is designed so that a new developer (human or AI) can understand the entire system by reading only these files, without looking at source code.

## Reading Order for Onboarding

1. **Start here:** `../project_index.md` — Architecture overview
2. **Features:** `features/chat_interface.md` → `features/zkh_grading_logic.md` → `features/avatar_persona_system.md`
3. **Operations:** `operations/CONTRIBUTING.md` → `operations/SECURITY.md`
4. **Full plan:** `../PROJECT_MASTER_BLUEPRINT.md`

## Directory Structure

| Folder | Contents |
|--------|----------|
| `architecture/` | System overview, data flow, deployment guides |
| `features/` | One file per feature — context, logic, data flow, edge cases |
| `content/` | Civics glossary, exam structure, prompt engineering notes |
| `operations/` | Contributing guide, security register, analytics plan |
| `testing/` | QA strategy, eval suites, test case data |

## Rules

- Every feature has a dedicated `.md` file in `features/`
- No feature ships without its doc being updated in the same commit
- Docs are authoritative — if code differs from docs, it's a bug (in either)
- Use the template from `PROJECT_MASTER_BLUEPRINT.md` Phase 1.1 for new feature docs
