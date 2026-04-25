# claude-plugins

Hissal's collection of custom plugins for [Claude Code](https://docs.claude.com/en/docs/claude-code).

> The repo is `claude-plugins`; the marketplace it exposes is named **`hissal-plugins`** (the part after `@` when installing).

## Install the marketplace

```
/plugin marketplace add Hissal/claude-plugins
```

Then install any plugin from it:

```
/plugin install <plugin-name>@hissal-plugins
```

## Plugins

| Plugin | Description |
|--------|-------------|
| [repo-setup](./plugins/repo-setup) | Guided project repo setup — folder structure, config files, AI context files, git init. Unity / .NET presets. |

## Repo layout

```
.
├── .claude-plugin/
│   └── marketplace.json     # marketplace manifest — lists every plugin
├── plugins/
│   └── repo-setup/          # one folder per plugin
│       ├── .claude-plugin/plugin.json
│       ├── skills/
│       └── README.md
├── LICENSE
└── README.md
```

## Adding a new plugin

1. Create `plugins/<name>/` with a `.claude-plugin/plugin.json` manifest.
2. Add skills under `plugins/<name>/skills/<skill-name>/SKILL.md` (and optionally `commands/`, `agents/`, `hooks/`).
3. Add a corresponding entry to `.claude-plugin/marketplace.json` with `"source": "./plugins/<name>"`.
4. Commit and push.

## License

MIT — see [LICENSE](./LICENSE).
