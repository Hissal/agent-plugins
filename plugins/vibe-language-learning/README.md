# vibe-language-learning (VLL)

Passive language acquisition while you work. VLL weaves your target language
into normal assistant responses — a few words at beginner, full sentences at
native — with independently tunable transliteration and English-gloss density.
Code, commits, errors, identifiers, and technical terms are never touched.

## Example (Mandarin, beginner, Pinyin on, both densities = always)

> This is a 好 (hǎo, good) example. I'll 写 (xiě, write) the test first.

## Install

**Claude Code:**
```
/plugin marketplace add Hissal/agent-plugins
/plugin install vibe-language-learning@hissal
```

**Codex CLI:**
```
codex marketplace add Hissal/agent-plugins
codex plugin install vibe-language-learning@hissal
```

**Copilot CLI:**
```
copilot plugin marketplace add Hissal/agent-plugins
copilot plugin install vibe-language-learning@hissal
```

## First-time setup

```
/vll-config
```

Phase 1 (basic) asks: language → script → transliteration → level → on-by-default.

Phase 2 (advanced, optional) lets you override the per-level defaults for
transliteration density, gloss density, and sentence-gloss mode.

Config is written to:
- Linux/macOS: `$XDG_CONFIG_HOME/vibe-language-learning/config.json` if set, else `~/.config/vibe-language-learning/config.json`
- Windows: `%APPDATA%\vibe-language-learning\config.json`

Re-run `/vll-config` any time to change settings (the wizard overwrites).

## Slash commands

| Command | Effect |
|---------|--------|
| `/vll-config` | Run/re-run the configuration wizard |
| `/vll on` | Activate VLL for this session |
| `/vll off` | Deactivate VLL for this session |
| `/vll status` | Show current config and active state |
| `/vll level <beginner\|novice\|intermediate\|advanced\|native>` | Change level (persists, keeps existing density overrides) |

## Levels (word density)

| Level | What you'll see |
|-------|-----------------|
| beginner | 2–3 words/response: concrete nouns, common adjectives |
| novice | 3–5 words/response: + verbs, pronouns, connectors |
| intermediate | 30–50% of clauses in target language |
| advanced | 70–80% of content in target language |
| native | Full target language; English gloss only on rare words |

## Density tiers (transliteration & gloss, configured separately)

| Tier | Show on… | CEFR | HSK |
|------|----------|------|-----|
| `always` | every replacement | all | all |
| `non-trivial` | skip the most-common words | A2+ | HSK 2+ |
| `complex` | only complex and above | B2+ | HSK 4+ |
| `rare` | only rare/idiomatic | C1+ idioms | HSK 6+ idioms |
| `never` | never | — | — |

Each base level ships sensible defaults (e.g. advanced → `complex`/`complex`,
native → `rare`/`rare`). Override any of them in Phase 2 of the wizard.

## Sentence-gloss mode (for full target-language sentences)

| Mode | Behavior |
|------|----------|
| `trailing` | Keep the target sentence intact; append `(English: …)` after |
| `inline-only` | Inline-gloss only complex words; no trailing translation |
| `both` | Both of the above |
| `none` | No English at all |

## Languages out of the box

Mandarin Chinese (Simplified/Traditional, Pinyin), Japanese (mixed kanji+kana
natural / kana-only / hiragana-only, Romaji, optional kanji-only Romaji),
Korean (Hangul, Revised Romanization), Spanish, French, plus free-form
**Other** for any language. Add a new language flow file at
`flows/<slug>.md` to customize the wizard for it.

## Statusline badge (Claude Code)

VLL ships a statusline badge — `[VLL:beginner:Mandarin Chinese]` when active.
First session emits a setup nudge with the exact `settings.json` snippet.

## License

MIT
