# Conventions — <project-name>

> Keep this file short. Decisions only — no explanations unless critical.

## Code Style

- **Formatter:** _TODO_ (e.g. Prettier, Black, gofmt)
- **Linter:** _TODO_ (e.g. ESLint, Ruff, golangci-lint)
- **Line length:** _TODO_ (e.g. 100)
- **Quotes:** _TODO_ (e.g. single / double)
- Auto-format on save: yes / no

## Naming

- **Files/folders:** _TODO_ (e.g. `kebab-case`, `snake_case`)
- **Variables/functions:** _TODO_ (e.g. `camelCase`, `snake_case`)
- **Types/classes:** _TODO_ (e.g. `PascalCase`)
- **Constants:** _TODO_ (e.g. `UPPER_SNAKE_CASE`)
- **Booleans:** prefix with `is`, `has`, or `should` (e.g. `isLoading`, `hasError`)

## Commits

Format: `<type>: <short description>` (imperative, lowercase, no period)

| Type | When to use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `chore` | Tooling, deps, config |
| `docs` | Documentation only |
| `refactor` | No behavior change |
| `test` | Tests only |

## Branches

- `main` — always deployable
- `feat/<name>` — new features
- `fix/<name>` — bug fixes
- `chore/<name>` — maintenance

## Pull Requests

- Keep PRs small and focused — one concern per PR
- Link to the issue it resolves
- Self-review before requesting review
- _TODO: Add any required reviewers or approval rules_

## Testing

- _TODO_ (e.g. unit tests required for all business logic, integration tests for API routes)
- Test files live next to source OR in `tests/` — pick one, stay consistent
- Naming: `<module>.test.ts` / `test_<module>.py` / `<module>_test.go`

## What Goes Where

- Business logic → `src/` (not in route handlers or controllers)
- Shared types/interfaces → `src/types/` or equivalent
- One-off scripts → `scripts/`
- Docs and ADRs → `docs/`
