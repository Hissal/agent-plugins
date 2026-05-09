---
name: vll-config
description: >
  Slash command for the Vibe Language Learning configuration wizard
  (target language, script, level, density tiers, sentence-gloss mode).
  Triggered ONLY by /vll-config. Do not auto-activate from natural language.
---

Run the Vibe Language Learning configuration wizard. Use AskUserQuestion when available (Claude Code); fall back to plain prose questions otherwise. Every enumerated question MUST stay at 4 options or fewer — Claude Code's AskUserQuestion tool caps options at 4 (Other is auto-added as a free-form fifth).

Before asking any question, **read the existing config** at the platform-specific path (Linux/macOS: `$XDG_CONFIG_HOME/vibe-language-learning/config.json` or `~/.config/vibe-language-learning/config.json`; Windows: `%APPDATA%\vibe-language-learning\config.json`). For every enumerated question whose value already exists in the config, append ` (current)` to the matching option's label. If `(Recommended)` (per-level default) and `(current)` both apply, combine them: `beginner (Recommended, current)`. The marker is decoration only — the underlying option key is unchanged.

============================================================
ARGUMENT MODES — branch on `$ARGUMENTS`
============================================================

The user invoked `/vll-config $ARGUMENTS`. Branch:

- **(no argument)** → run **PHASE 1** then offer **PHASE 2** (default behavior).
- **`basic`** → run **PHASE 1** only; do NOT offer Phase 2.
- **`advanced`** or **`overrides`** → run **PHASE 2** only. Load the existing config first; if no config exists yet, tell the user to run `/vll-config` (no args) first and stop.
- **`specific`** → run only the language-specific flow questions for the currently configured `targetLanguage`. Compute slug, look up `flows/<slug>.md`. If it exists, follow only its script/transliteration/extra questions and re-write the config. If no flow file exists, tell the user "No language-specific options exist for <targetLanguage>." and stop. If no config exists yet, tell the user to run `/vll-config` first and stop.
- **`help`** → print the help block at the bottom of this file. Do not modify any config.
- **anything else** → treat as `help`.

============================================================
PHASE 1 — BASIC WIZARD
============================================================

**Q1. Target language** (single select, 4 options + Other free-form):
- Mandarin Chinese
- Japanese
- Spanish
- French

If the user picks Other, they type the language name freely. Korean and any other language are handled the same way: compute the language slug (lowercase, spaces → hyphens) and check `flows/<slug>.md`.

After Q1, compute the language slug. Check if `flows/<slug>.md` exists in this plugin.

**If `flows/<slug>.md` exists:** READ the file and follow its instructions for the script question, the transliteration question, and any extra language-specific questions. The language flow file fully owns the language-specific portion of the wizard — do NOT also ask the inline default questions below for that language. After the flow finishes, continue with Q4.

**If no flow file exists**, use the smart-default branch below for Q2 and Q3 — do NOT ask boilerplate questions when the answer is obvious. Then continue with Q4.

**Q2 + Q3 (smart default — script + transliteration). Only used when no flow file exists:**

Use your knowledge of the chosen language to answer these two questions correctly. The rule is:

- **If you are 100% certain** of the right answer based on the language alone, set the field silently and do NOT ask the user. Examples:
  - Spanish → `script: "Latin"`, `transliteration: false`. Ask nothing.
  - French → `script: "Latin"`, `transliteration: false`. Ask nothing.
  - Italian, German, Portuguese, Dutch, etc. → same; Latin script, no transliteration. Ask nothing.

- **If there is any uncertainty** — multiple plausible scripts, multiple common transliteration systems, regional variants, or you're not confident the language has a single dominant convention — ask the user. When you ask, use AskUserQuestion (Claude Code) or plain prose elsewhere. Keep enumerated options at 4 or fewer; AskUserQuestion auto-adds Other as a free-form fifth. Examples:
  - Vietnamese → Latin with diacritics is standard, but some learners want a transliteration. Ask.
  - Arabic → multiple transliteration systems (ALA-LC, IJMES, DIN 31635). Pick the 3-4 most common, let Other catch the rest.
  - Hindi → Devanagari is dominant, but multiple transliteration schemes exist (IAST, Hunterian, ITRANS). 3-4 options + Other.
  - A free-form "Other" language the user typed that you don't recognize → ask both script and transliteration, options ≤4.

When asking, make the option labels descriptive and include the most common choices for that language. Save the user's answer to `script` (free-form string) and `transliteration` + `transliterationName` (when applicable). For "no transliteration," save `transliteration: false` and omit `transliterationName`.

If unsure whether you're certain, **default to asking**. Better to confirm than to silently pick wrong.

**Q4. Base level** (single select, 4 options — controls **word difficulty range**, not output volume):
- **beginner** — HSK 1–2 / A1; concrete nouns, basic adjectives (good, big, small), simple verbs (write, read, see)
- **novice** — HSK 1–4 / A1–B1; + high-frequency verbs, pronouns, connectors
- **intermediate** — HSK 1–6 / A1–C1; short phrases, compound nouns, common idioms
- **advanced** — All vocabulary, including HSK 6+ idioms / C1+

These ranges are guidance, not hard caps. The level only bounds **which** words can be replaced; it does NOT decide how much of the response is in the target language. That's Q5.

**Q5. Target-language density** (single select, 4 options — how much of each response is in the target language, independent of word difficulty):
- **minimal** — 2–3 target words per response; sprinkle for gentle exposure
- **light** — short phrases and key terms; ~10–30% of content
- **moderate** — full clauses common; ~30–60% of content
- **heavy** — 70–100% of content; full target-language sentences common; English used only via gloss / sentence-gloss

Pre-select the per-level default as `(Recommended)`:
- beginner → minimal
- novice → light
- intermediate → moderate
- advanced → heavy

The user can override freely.

**Q6. On by default?** (yes/no): if yes, every new Claude Code session auto-activates VLL; if no, the user runs `/vll on` per session.

After Phase 1, compute the per-level defaults for transliteration density, gloss density, and sentence-gloss mode (target density was set explicitly in Q5):

| Level | transliterationDensity | glossDensity | sentenceGlossMode |
|-------|------------------------|--------------|-------------------|
| beginner | always | always | trailing |
| novice | non-trivial | non-trivial | trailing |
| intermediate | complex | complex | trailing |
| advanced | rare | rare | trailing |

Also seed `nativeLanguage: "English"` and `scriptOptions: {}` (or whatever the language flow set, e.g. `transliterateKanjiOnly`).

If the user invoked `/vll-config basic`, **stop here** — do NOT offer Phase 2. Skip directly to "Write config".

Otherwise (no-arg invocation), ask: "Customize default density and sentence-gloss settings? (yes/no)" — if yes, continue to Phase 2; if no, skip to "Write config".

============================================================
PHASE 2 — ADVANCED OVERRIDES (optional, also entry point for `/vll-config advanced`)
============================================================

Each question is single-select and lists exactly 4 options. Pre-select the value computed from Phase 1 (or the existing config value when invoked via `/vll-config advanced`) as `(Recommended)`. If the existing config already has a value, also append ` (current)` to that option.

**Q7. Target-language density** — minimal | light | moderate | heavy

**Q8. Transliteration density** — when to show transliteration:
- **always** — every replacement
- **non-trivial** — skip the most-common words
- **complex** — only complex words and above
- **rare** — only rare/idiomatic words

(`transliteration: false` already turns the channel off entirely; that's set at the script question.)

**Q9. Gloss density** — same four tiers as Q8.

**Q10. Sentence gloss mode** — for full target-language sentences:
- **trailing** — keep the sentence intact, append the gloss after (no `English:` prefix). Format depends on Q11.
- **inline-only** — no trailing translation; gloss only words passing the gloss-density filter
- **both** — inline-gloss complex words AND append a trailing block (also no `English:` prefix; format from Q11)
- **none** — no English at all

**Q11. Include transliteration in sentence gloss?** (yes/no, default yes)
- **yes (Recommended)** — trailing block format: `<target> (<transliteration>; <english>)`
- **no** — trailing block format: `<target> (<english>)`

Q11 is asked only when the global `transliteration` field is `true` (otherwise there is no transliteration channel to include — silently set `sentenceGlossTransliteration: false` and skip the question).

Override the defaults with the user's answers.

============================================================
SPECIFIC MODE — `/vll-config specific`
============================================================

Load the existing config. If `cfg.targetLanguage` is unset, tell the user to run `/vll-config` first.

Compute the slug from `cfg.targetLanguage` (lowercase, spaces → hyphens). If `flows/<slug>.md` exists, READ it and run only its script / transliteration / extra questions (with `(current)` markers based on the existing config), then write the result. If it does not exist, output: `No language-specific options exist for <targetLanguage>.` and stop. Do not modify the config.

============================================================
WRITE CONFIG
============================================================

Build the final JSON object:

```json
{
  "configured": true,
  "nativeLanguage": "English",
  "targetLanguage": "<from Q1 or existing>",
  "script": "<from Q2 / language flow / existing>",
  "scriptOptions": { "...": "..." },
  "transliteration": "<bool>",
  "transliterationName": "<omit if transliteration false>",
  "level": "<from Q4 or existing>",
  "targetDensity": "<from Q5 / Q7 or existing>",
  "transliterationDensity": "<from Q8 / default / existing>",
  "glossDensity": "<from Q9 / default / existing>",
  "sentenceGlossMode": "<from Q10 / default / existing>",
  "sentenceGlossTransliteration": "<bool from Q11 / default true>",
  "onByDefault": "<bool>"
}
```

For mode `advanced`, only the four override fields are user-driven; all other fields are preserved from the existing config. For mode `specific`, only the script/transliteration/scriptOptions fields are user-driven.

Use the Write tool to create the file at the resolved config path with mode 0600. If a config file already exists, this overwrites it.

After writing, print a compact summary listing every field, with `level` and `targetDensity` shown side-by-side so the difference is obvious. Tell the user VLL will activate at the next session start (if onByDefault) or when they run `/vll on`.

============================================================
HELP — `/vll-config help`
============================================================

Print:

```
/vll-config — Vibe Language Learning configuration wizard

Usage:
  /vll-config              Run the full wizard (Phase 1 + optional Phase 2)
  /vll-config basic        Run Phase 1 only (skip the advanced-override prompt)
  /vll-config advanced     Run Phase 2 only — override density and sentence-gloss
  /vll-config overrides    Alias for `advanced`
  /vll-config specific     Re-run only the current language's flow file
  /vll-config help         Show this help

Phase 1 collects: target language, script, transliteration, base level
(word-difficulty range), target-language density (output volume), and
on-by-default. Phase 2 fine-tunes transliteration density, gloss density,
sentence-gloss mode, and target-language density.

`specific` re-runs only the script + transliteration questions for the
currently configured language. If no flow file exists for that language,
the command exits without changes.
```

Stop. Do not modify any config.
