# repo-setup — Claude Code Plugin

A guided, interactive plugin for setting up a new project repository from scratch.

Part of the [hissal-plugins](https://github.com/Hissal/claude-plugins) marketplace (repo: `Hissal/claude-plugins`).

## What it does

Invoke `/repo-setup:init` and Claude will ask you a series of questions, then generate a complete, opinionated project scaffold including:

- Standard config files: `README.md`, `.gitignore`, `.editorconfig`
- AI context layer: `CLAUDE.md` + `AGENTS.md` (mirrors), `llm-guidelines.md`, `CODEBASE.md`, `CONVENTIONS.md`
- Git init, initial commit, and optional remote setup
- Optional CI/CD workflow (GitHub Actions)

## Stack presets

| Stack | What's included |
|-------|----------------|
| **Unity** | Official GitHub Unity `.gitignore`, `Assets/_Project/`, `Assets/_Dev/`, `Assets/_Local/` with local ignore |
| **C# / .NET** | Console, ASP.NET Core Web API, or Class Library templates with `global.json`, `Directory.Build.props`, `.editorconfig` additions |
| **Python, Node, TypeScript, React, Go, Rust** | Stack-appropriate folder structures and `.gitignore` |
| **Generic** | Sensible defaults for any stack |

## AI Context Files

Every repo gets:

| File | Purpose |
|------|---------|
| `CLAUDE.md` / `AGENTS.md` | Index file for AI agents — mirrors of each other |
| `llm-guidelines.md` | Behavioral guidelines (Karpathy-style: think before coding, surgical changes, simplicity first) |
| `CODEBASE.md` | Architecture overview, folder map, key types, patterns — filled in as the project grows |
| `CONVENTIONS.md` | Code style, naming, commits, PR process |

## Installation

```
/plugin marketplace add Hissal/claude-plugins
/plugin install repo-setup@hissal-plugins
```

## Usage

```
/repo-setup:init
```

Claude will walk you through setup interactively.

## License

MIT
