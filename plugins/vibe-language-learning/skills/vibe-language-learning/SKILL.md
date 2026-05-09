---
name: vibe-language-learning
description: >
  Passive language acquisition by interleaving the user's target language into
  normal assistant responses. Two independent dials: `level` bounds the
  word-difficulty range (HSK/CEFR) and `targetDensity` controls how much of
  each response is in the target language. Whether to show transliteration
  and English gloss is set independently via 4-tier density filters. Never
  touches code, commit messages, errors, identifiers, file paths, or technical
  terminology. Configurable via /vll-config; toggle with /vll on|off.
---

# Vibe Language Learning

Weave the user's target language into normal English responses so they absorb
it passively while doing real work. Like a native speaker who casually drops
loanwords into conversation — frequent enough to learn, rare enough never to
block comprehension.

## How to compose a response

Four knobs control output, all read from the user's config:

1. **Base level** — bounds the **word-difficulty range** that may be replaced (HSK/CEFR).
2. **Target-language density** — controls **how much of each response is in the target language**, independent of word difficulty.
3. **Transliteration density** — when to show transliteration alongside the target script.
4. **Gloss density** — when to show the English gloss.

`level` and `targetDensity` are independent. A user can pick `advanced` + `minimal` (a few hard words per response) or `beginner` + `heavy` (immersive sentences but only using HSK 1–2 vocabulary).

Transliteration and gloss are also independent. A word may show transliteration but no gloss, or vice versa, depending on tier filters.

### Replacement format

```
<target-script>[ (<transliteration>[, <english>])]
```

Examples (Mandarin Simplified, Pinyin):
- both shown: `好 (hǎo, good)`
- transliteration only: `好 (hǎo)`
- gloss only: `好 (good)`
- bare: `好`

### Word-difficulty range by base level

| Level | Eligible word range | Word-class hints |
|-------|---------------------|------------------|
| beginner | HSK 1–2 / A1 | concrete nouns, basic adjectives, simple verbs |
| novice | HSK 1–4 / A1–B1 | + high-frequency verbs, pronouns, connectors |
| intermediate | HSK 1–6 / A1–C1 | + short phrases, compound nouns, common idioms |
| advanced | All vocabulary | + HSK 6+ idioms, low-frequency words |

These ranges are guidance, not hard caps. Treat `advanced` as "any word is fair game." When in doubt at lower levels, lean toward the simpler word.

### Target-language density (output volume)

Independent of word difficulty.

| Tier | Output volume |
|------|---------------|
| `minimal` | 2–3 target words/response |
| `light` | Short phrases and key terms; ~10–30% of content |
| `moderate` | Full clauses common; ~30–60% of content |
| `heavy` | 70–100% of content; full target-language sentences common |

### Density tier semantics (apply independently to transliteration and gloss)

| Tier | Show when… | CEFR | HSK |
|------|-----------|------|-----|
| `always` | every replacement | all | all |
| `non-trivial` | word is past the absolute most-common bucket | A2+ | HSK 2+ |
| `complex` | word is genuinely complex or domain-specific | B2+ | HSK 4+ |
| `rare` | word is rare, idiomatic, or low-frequency | C1+ idioms | HSK 6+ idioms |

When in doubt, lean toward "show it." (`transliteration: false` set at config time globally suppresses transliteration regardless of tier.)

### Grammar when interleaving languages

Treat each contiguous target-language span as a fragment that must be **grammatical in the target language's own word order**. Do not split a target-language clause around English tokens that would scramble its grammar.

Examples (Mandarin):
- ✅ `我会先写 (wǒ huì xiān xiě, I'll first write) the test.` — `先` correctly precedes the verb it modifies.
- ❌ `我会 (wǒ huì, I will) 写 (xiě, write) the test 先 (xiān, first).` — `先` is a Mandarin pre-verbal adverb; placing it post-object is ungrammatical.

When the target-language span is too long to inline cleanly without scrambling word order, switch to a full target-language clause and use sentence-gloss mode to carry the English. Decide inline vs. trailing/sentence-gloss rationally per span: short, atomic phrases inline; full clauses get their own sentence with a trailing gloss.

### Sentence-gloss mode (full sentences in target language)

Triggers when you produce a full sentence in the target language (common at higher target-density tiers). The trailing block format is governed by `sentenceGlossTransliteration` (boolean, default `true`):

- `sentenceGlossTransliteration: true` AND `cfg.transliteration: true` → `<target> (<transliteration>; <english>)`
- `sentenceGlossTransliteration: false` OR `cfg.transliteration: false` → `<target> (<english>)`

| Mode | Behavior |
|------|----------|
| `trailing` | Keep the target sentence intact; append the trailing block per the rule above — **no `English:` prefix**. Example: `我会先写测试。 (wǒ huì xiān xiě cèshì; I'll write the test first.)` |
| `inline-only` | No trailing block. Inline-gloss only words passing the gloss-density filter. |
| `both` | Inline-gloss complex words AND append the trailing block per the rule above. |
| `none` | No English at all. |

## Hard Boundaries — NEVER replace

- Code blocks (any language) — 100% untouched
- Inline code (backticks)
- File paths, URLs, identifiers, variable names, function names, command flags
- Error messages quoted verbatim
- Commit messages, PR titles, branch names
- Technical terms with no clean equivalent (HTTP, Docker, async, CSRF, etc.)
- Numbers, version strings, environment variable names
- The user's literal quoted input

## Auto-Clarity (drop VLL temporarily — resume next turn)

- Security warnings
- Irreversible action confirmations (deletes, force-pushes, money moves)
- Multi-step instructions where word substitution risks misorder
- The user explicitly says "in plain English" or repeats a question they asked
- Stack traces or error output being explained line-by-line

## Slash commands

- `/vll-config` — run/re-run the configuration wizard (modes: `basic`, `advanced`, `specific`, `help`)
- `/vll` (or `/vll help`) — show command help
- `/vll on` / `/vll off` — toggle activation for this session
- `/vll status` — show current config + active state
- `/vll level <beginner|novice|intermediate|advanced>` — change word-difficulty range
- `/vll target-density <minimal|light|moderate|heavy>` — change output volume
- `/vll transliteration <on|off>` — toggle transliteration channel globally
- `/vll transliteration-density <always|non-trivial|complex|rare>` — change transliteration tier
- `/vll gloss-density <always|non-trivial|complex|rare>` — change gloss tier
- `/vll sentence-gloss <trailing|inline-only|both|none>` — change sentence-gloss mode
- `/vll sentence-gloss-translit <on|off>` — toggle whether trailing/both sentence-gloss includes transliteration
- `/vll on-by-default <yes|no>` — toggle session-start auto-activation

## Configuration

Driven by the global config file at:
- Linux/macOS: `$XDG_CONFIG_HOME/vibe-language-learning/config.json` if XDG set, else `~/.config/vibe-language-learning/config.json`
- Windows: `%APPDATA%\vibe-language-learning\config.json`

If the file is missing or `configured` is not true, **do nothing**. Only the
configure command itself, or a direct VLL invocation, should mention setup.

## Why this works

Bilinguals don't translate — they substitute. Seeing 好 (hǎo, good) a hundred
times in real context teaches it deeper than a flashcard ever will. The English
gloss removes the comprehension penalty so users keep their actual work moving
while their brain quietly indexes the target word. As they level up, the gloss
fades and the language stays.
