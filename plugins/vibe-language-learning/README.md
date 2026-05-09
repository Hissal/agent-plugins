# vibe-language-learning (VLL)

Passive language acquisition while you work. VLL weaves your target language
into normal assistant responses. Two independent dials: `level` bounds the
word-difficulty range (HSK/CEFR) and `targetDensity` controls how much of each
response is in the target language — from a single sprinkled word to full
target-language sentences. Transliteration and English-gloss density are
tunable independently. Code, commits, errors, identifiers, and technical terms
are never touched.

## Example (Mandarin, beginner level, heavy target-density, Pinyin on, gloss=always)

> This is a 好 (hǎo, good) example. I'll 先写 (xiān xiě, first write) the test. 我会先写测试。 (wǒ huì xiān xiě cèshì; I'll write the test first.)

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

Phase 1 (basic) asks: language → script → transliteration → base level (word-difficulty range) → target-language density → on-by-default.

Phase 2 (advanced, optional) lets you override target-language density, transliteration density, gloss density, and sentence-gloss mode.

`/vll-config` accepts a mode: `basic` (Phase 1 only), `advanced` (Phase 2 only), `specific` (re-run the current language's flow file), or `help`.

Config is written to:
- Linux/macOS: `$XDG_CONFIG_HOME/vibe-language-learning/config.json` if set, else `~/.config/vibe-language-learning/config.json`
- Windows: `%APPDATA%\vibe-language-learning\config.json`

Re-run `/vll-config` any time to change settings (the wizard overwrites).

## Slash commands

| Command | Effect |
|---------|--------|
| `/vll-config` | Run/re-run the full wizard |
| `/vll-config basic` | Phase 1 only (no advanced-override prompt) |
| `/vll-config advanced` | Phase 2 only (override densities and sentence-gloss) |
| `/vll-config specific` | Re-run only the current language's flow file |
| `/vll-config help` | Show wizard usage |
| `/vll` or `/vll help` | Show runtime command help |
| `/vll on` / `/vll off` | Activate / deactivate for this session |
| `/vll status` | Show current config and active state |
| `/vll level <beginner\|novice\|intermediate\|advanced>` | Change word-difficulty range |
| `/vll target-density <minimal\|light\|moderate\|heavy>` | Change output volume |
| `/vll transliteration <on\|off>` | Toggle transliteration channel |
| `/vll transliteration-density <always\|non-trivial\|complex\|rare>` | Change transliteration tier |
| `/vll gloss-density <always\|non-trivial\|complex\|rare>` | Change gloss tier |
| `/vll sentence-gloss <trailing\|inline-only\|both\|none>` | Change sentence-gloss mode |
| `/vll sentence-gloss-translit <on\|off>` | Include transliteration inside trailing/both block (default on) |
| `/vll on-by-default <yes\|no>` | Toggle session-start auto-activation |

## Base level (word-difficulty range)

`level` bounds **which** words are eligible for replacement. It does NOT decide how much of the response is in the target language — that's `targetDensity`.

| Level | Eligible word range |
|-------|---------------------|
| beginner | HSK 1–2 / A1 |
| novice | HSK 1–4 / A1–B1 |
| intermediate | HSK 1–6 / A1–C1 |
| advanced | All vocabulary, including HSK 6+ idioms / C1+ |

## Target-language density (output volume)

| Tier | What you'll see |
|------|-----------------|
| minimal | 2–3 target words/response |
| light | Short phrases and key terms; ~10–30% of content |
| moderate | Full clauses common; ~30–60% of content |
| heavy | 70–100% of content; full target-language sentences common |

`level` and `targetDensity` are independent. Try `advanced` + `minimal` (a few hard words sprinkled in) or `beginner` + `heavy` (full sentences but only HSK 1–2 vocabulary).

## Density tiers (transliteration & gloss, configured separately)

| Tier | Show on… | CEFR | HSK |
|------|----------|------|-----|
| `always` | every replacement | all | all |
| `non-trivial` | skip the most-common words | A2+ | HSK 2+ |
| `complex` | only complex and above | B2+ | HSK 4+ |
| `rare` | only rare/idiomatic | C1+ idioms | HSK 6+ idioms |

Defaults per level: beginner → `always`/`always`, novice → `non-trivial`/`non-trivial`, intermediate → `complex`/`complex`, advanced → `rare`/`rare`. Override any of them in Phase 2 of the wizard or with `/vll <field>` at runtime.

## Sentence-gloss mode (for full target-language sentences)

The trailing block format depends on `sentenceGlossTransliteration` (default `true`):

- on → `<target> (<transliteration>; <english>)` — e.g. `我会先写测试。 (wǒ huì xiān xiě cèshì; I'll write the test first.)`
- off (or global transliteration off) → `<target> (<english>)`

| Mode | Behavior |
|------|----------|
| `trailing` | Keep the target sentence intact; append the trailing block (no `English:` prefix) |
| `inline-only` | Inline-gloss only complex words; no trailing block |
| `both` | Inline-gloss complex words AND append the trailing block |
| `none` | No English at all |

## Languages out of the box

Mandarin Chinese (Simplified/Traditional, Pinyin/Bopomofo), Japanese (mixed kanji+kana natural / kana-only / hiragana-only, Romaji or kana reading, optional kanji-only Romaji), Spanish, French — plus free-form **Other** for any language. Korean is fully supported via Other (its Hangul + Revised-Romanization / McCune–Reischauer flow lives at `flows/korean.md` and is auto-loaded by slug match). Add a new language flow file at `flows/<slug>.md` to customize the wizard for it.

## Statusline badge (Claude Code)

VLL ships a statusline badge — `[VLL:beginner:Mandarin Chinese]` when active.
First session emits a setup nudge with the exact `settings.json` snippet.

## License

MIT
