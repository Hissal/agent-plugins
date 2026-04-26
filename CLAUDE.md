# CLAUDE.md — Agent Guide for `claude-plugins`

This file is for agents working in this repo. Read it fully before making changes.

---

## What this repo is

A multi-platform plugin marketplace distributed via GitHub. The same plugins work across **Claude Code**, **OpenAI Codex CLI**, and **GitHub Copilot CLI**. Skills (SKILL.md files) are cross-platform and shared. Only the plugin manifests and marketplace indexes differ per platform.

Repo name: `claude-plugins`  
Marketplace name: `hissal-plugins`  
Owner: Hissal — https://github.com/Hissal

---

## Repo structure

```
.
├── .claude-plugin/
│   └── marketplace.json          # Claude Code marketplace index
├── .codex-plugin/
│   └── marketplace.json          # Codex CLI marketplace index
├── marketplace.json              # Copilot CLI marketplace index (repo root)
├── plugins/
│   └── <plugin-name>/
│       ├── .claude-plugin/
│       │   └── plugin.json       # Claude Code manifest
│       ├── .codex-plugin/
│       │   └── plugin.json       # Codex CLI manifest
│       ├── plugin.json           # Copilot CLI manifest (plugin root)
│       ├── skills/
│       │   └── <skill-name>/
│       │       ├── SKILL.md      # Cross-platform skill (shared by all platforms)
│       │       └── references/   # Optional supporting markdown files
│       ├── README.md
│       └── LICENSE
├── README.md
├── CLAUDE.md                     # This file
└── LICENSE
```

---

## Platform manifest differences

| Field / Location        | Claude Code                     | Codex CLI                        | Copilot CLI                    |
|-------------------------|---------------------------------|----------------------------------|--------------------------------|
| Manifest path           | `.claude-plugin/plugin.json`    | `.codex-plugin/plugin.json`      | `plugin.json` (plugin root)    |
| `skills` value type     | *(not a top-level field)*       | `"skills/"` (string)             | `["skills/"]` (array)          |
| `author` shape          | `{ name, url }`                 | `{ name, url }`                  | `{ name, email }`              |
| Marketplace path        | `.claude-plugin/marketplace.json` | `.codex-plugin/marketplace.json` | `marketplace.json` (repo root) |
| Plugin ref in marketplace | `"source": "./plugins/<name>"` | `"source": "./plugins/<name>"`   | `"path": "./plugins/<name>"`   |

---

## Workflow: Adding a new plugin

Work through each step in order. Do not skip any.

### 1. Create the plugin folder

```
plugins/<plugin-name>/
```

### 2. Add the skill(s)

Create `plugins/<plugin-name>/skills/<skill-name>/SKILL.md` with YAML frontmatter:

```markdown
---
name: <skill-name>
description: >
  One or more sentences. This is what the agent reads to decide whether to
  invoke the skill, so make it specific and trigger-oriented.
---

# Skill content here
```

Add any supporting reference files under `skills/<skill-name>/references/`.

### 3. Create all three plugin manifests

**Claude Code** — `plugins/<plugin-name>/.claude-plugin/plugin.json`:
```json
{
  "name": "<plugin-name>",
  "description": "<description>",
  "version": "1.0.0",
  "author": {
    "name": "Hissal",
    "url": "https://github.com/Hissal"
  },
  "homepage": "https://github.com/Hissal/claude-plugins/tree/main/plugins/<plugin-name>",
  "repository": "https://github.com/Hissal/claude-plugins",
  "license": "MIT"
}
```

**Codex CLI** — `plugins/<plugin-name>/.codex-plugin/plugin.json`:
```json
{
  "name": "<plugin-name>",
  "description": "<description>",
  "version": "1.0.0",
  "author": {
    "name": "Hissal",
    "url": "https://github.com/Hissal"
  },
  "homepage": "https://github.com/Hissal/claude-plugins/tree/main/plugins/<plugin-name>",
  "repository": "https://github.com/Hissal/claude-plugins",
  "license": "MIT",
  "keywords": [],
  "skills": "skills/"
}
```

**Copilot CLI** — `plugins/<plugin-name>/plugin.json`:
```json
{
  "name": "<plugin-name>",
  "description": "<description>",
  "version": "1.0.0",
  "author": {
    "name": "Hissal",
    "email": "hissalofficial@gmail.com"
  },
  "homepage": "https://github.com/Hissal/claude-plugins/tree/main/plugins/<plugin-name>",
  "repository": "https://github.com/Hissal/claude-plugins",
  "license": "MIT",
  "keywords": [],
  "skills": ["skills/"]
}
```

### 4. Register in all three marketplace indexes

Add an entry to each of the three marketplace index files.

**`.claude-plugin/marketplace.json`** — append to the `plugins` array:
```json
{
  "name": "<plugin-name>",
  "source": "./plugins/<plugin-name>",
  "description": "<description>",
  "version": "1.0.0",
  "author": {
    "name": "Hissal",
    "url": "https://github.com/Hissal"
  },
  "homepage": "https://github.com/Hissal/claude-plugins/tree/main/plugins/<plugin-name>",
  "license": "MIT",
  "category": "<category>",
  "tags": []
}
```

**`.codex-plugin/marketplace.json`** — same shape, append to `plugins` array (identical to Claude Code entry above).

**`marketplace.json`** (repo root, Copilot CLI) — append to the `plugins` array:
```json
{
  "name": "<plugin-name>",
  "description": "<description>",
  "version": "1.0.0",
  "path": "./plugins/<plugin-name>",
  "license": "MIT",
  "keywords": []
}
```

### 5. Add a README.md for the plugin

At minimum: what it does, stack presets if any, and install instructions for all three platforms (see existing plugin READMEs as a reference).

### 6. Completion checklist

Before considering the work done, verify every item:

- [ ] `plugins/<name>/skills/<name>/SKILL.md` exists and has `name` + `description` frontmatter
- [ ] `plugins/<name>/.claude-plugin/plugin.json` created
- [ ] `plugins/<name>/.codex-plugin/plugin.json` created
- [ ] `plugins/<name>/plugin.json` created (Copilot CLI)
- [ ] Entry added to `.claude-plugin/marketplace.json`
- [ ] Entry added to `.codex-plugin/marketplace.json`
- [ ] Entry added to `marketplace.json` (repo root)
- [ ] Plugin table in `README.md` updated with new plugin row
- [ ] `plugins/<name>/README.md` created

---

## Workflow: Updating an existing plugin

When bumping a version or changing metadata, update it in **all four places** — the three `plugin.json` manifests and the three marketplace index entries. They must stay in sync.

A version bump checklist:
- [ ] `plugins/<name>/.claude-plugin/plugin.json` — `version`
- [ ] `plugins/<name>/.codex-plugin/plugin.json` — `version`
- [ ] `plugins/<name>/plugin.json` — `version`
- [ ] `.claude-plugin/marketplace.json` — entry `version`
- [ ] `.codex-plugin/marketplace.json` — entry `version`
- [ ] `marketplace.json` — entry `version`

---

## Install commands (for reference / README copy-paste)

**Claude Code:**
```
/plugin marketplace add Hissal/claude-plugins
/plugin install <plugin-name>@hissal-plugins
```

**Codex CLI:**
```
codex marketplace add Hissal/claude-plugins
codex plugin install <plugin-name>@hissal-plugins
```

**Copilot CLI:**
```
copilot plugin marketplace add Hissal/claude-plugins
copilot plugin install <plugin-name>@hissal-plugins
```

---

## Key rules

- Never edit SKILL.md files to be platform-specific. They are shared across all platforms.
- `skills/` in Codex manifests is a string. `skills` in Copilot manifests is an array. Don't mix these up.
- The `path` key (Copilot marketplace) and `source` key (Claude/Codex marketplace) both point to the plugin folder — same value, different key names.
- When in doubt about a manifest field, use an existing plugin as the reference.
