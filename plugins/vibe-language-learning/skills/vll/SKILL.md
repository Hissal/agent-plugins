---
name: vll
description: >
  Slash command for Vibe Language Learning runtime controls. Sub-commands:
  on, off, status, help, level, target-density, transliteration,
  transliteration-density, gloss-density, sentence-gloss,
  sentence-gloss-translit, on-by-default.
  Triggered ONLY by /vll. Do not auto-activate from natural language.
---

The user invoked `/vll $ARGUMENTS`. Treat the first token as the sub-command and any remaining tokens as its argument.

First, check the global config file:
- Linux/macOS: `$XDG_CONFIG_HOME/vibe-language-learning/config.json` (if XDG set), else `~/.config/vibe-language-learning/config.json`
- Windows: `%APPDATA%\vibe-language-learning\config.json`

If the file is missing or `configured` is not true, **stop and tell the user**: "VLL is not configured yet. Run `/vll-config` to set up your target language and preferences." Do not perform any sub-command action. Exception: `/vll help` (or no-arg) still prints help even when not configured.

## Sub-commands

The UserPromptSubmit hook (`vll-tracker.js`) has already persisted any config mutation by the time this skill runs. Your job in this skill is to **acknowledge** what changed and produce status / help output. Do NOT re-write the config file from this skill.

- **(no argument)** or **`help`** — Print the help block below. Do not touch config or session state.

- **`on`** — The hook wrote the session flag. Acknowledge briefly and start applying VLL formatting from your next response.

- **`off`** — The hook removed the flag. Acknowledge and stop applying VLL formatting.

- **`status`** — Read the config file and the session flag (`$CLAUDE_CONFIG_DIR/.vll-active`, defaults to `~/.claude/.vll-active`). Print a compact multi-line summary:
  - Target language + script (with any options like `transliterateKanjiOnly`)
  - Base level (word-difficulty range)
  - Target-language density (output volume)
  - Transliteration on/off + density tier
  - Gloss density tier
  - Sentence-gloss mode
  - On-by-default
  - Whether VLL is currently active in this session

- **`level <beginner|novice|intermediate|advanced>`** — Hook updated config. Confirm the new level. Note that other fields are NOT auto-reset; they keep their values. Mention the user can run `/vll-config` to refresh defaults.

- **`target-density <minimal|light|moderate|heavy>`** — Hook updated config. Confirm new value.

- **`transliteration <on|off>`** — Hook flipped `cfg.transliteration` to the boolean. Confirm new value. If turned `on` and `transliterationName` is unset, advise the user to run `/vll-config specific` to set the transliteration system for the current language.

- **`transliteration-density <always|non-trivial|complex|rare>`** — Hook updated config. Confirm new value.

- **`gloss-density <always|non-trivial|complex|rare>`** — Hook updated config. Confirm new value.

- **`sentence-gloss <trailing|inline-only|both|none>`** — Hook updated config. Confirm new value.

- **`sentence-gloss-translit <on|off>`** — Hook flipped `cfg.sentenceGlossTransliteration` to the boolean. Confirm new value. If `cfg.transliteration` is `false`, note that this setting has no visible effect until transliteration is turned back on.

- **`on-by-default <yes|no>`** — Hook flipped `cfg.onByDefault` to the boolean. Confirm new value.

- **(unknown sub-command or invalid value)** — The hook ignored the input. Print: "Unknown or invalid `/vll` sub-command. Run `/vll help` for the full list." Do not change anything else.

## Help text (for `/vll` and `/vll help`)

```
/vll — Vibe Language Learning runtime controls

Session:
  /vll on                              Activate VLL for this session
  /vll off                             Deactivate VLL for this session
  /vll status                          Show current config and active state

Word selection:
  /vll level <beginner|novice|intermediate|advanced>
                                       Word-difficulty range (HSK/CEFR bound)

Output volume:
  /vll target-density <minimal|light|moderate|heavy>
                                       How much of each response is in target language

Transliteration:
  /vll transliteration <on|off>        Toggle transliteration channel
  /vll transliteration-density <always|non-trivial|complex|rare>

Gloss:
  /vll gloss-density <always|non-trivial|complex|rare>
  /vll sentence-gloss <trailing|inline-only|both|none>
  /vll sentence-gloss-translit <on|off>
                                       Include transliteration inside trailing/both
                                       sentence-gloss block (default on)

Persistence:
  /vll on-by-default <yes|no>          Auto-activate VLL on every new session

Configuration:
  /vll-config                          Run/re-run the full wizard
  /vll-config basic|advanced|specific|help

Tip: `level` controls *which* words can be replaced; `target-density`
controls *how much* of each response is in the target language. They are
independent — try `advanced` + `minimal` (a few hard words sprinkled in)
or `beginner` + `heavy` (full sentences using only HSK 1–2 words).
```
