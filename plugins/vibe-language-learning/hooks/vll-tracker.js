#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');
const {
  loadConfig, saveConfig, safeWriteFlag, readFlag,
  VALID_LEVELS, VALID_DENSITIES, VALID_TARGET_DENSITIES, VALID_SENTENCE_GLOSS
} = require('./vll-config');

const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const flagPath = path.join(claudeDir, '.vll-active');

// Sub-command spec: which config field each `/vll <name>` mutates and the allowed values.
const SUBCOMMAND_FIELDS = {
  'level':                   { field: 'level',                  values: VALID_LEVELS },
  'target-density':          { field: 'targetDensity',          values: VALID_TARGET_DENSITIES },
  'transliteration-density': { field: 'transliterationDensity', values: VALID_DENSITIES },
  'gloss-density':           { field: 'glossDensity',           values: VALID_DENSITIES },
  'sentence-gloss':          { field: 'sentenceGlossMode',      values: VALID_SENTENCE_GLOSS },
  'sentence-gloss-translit': { field: 'sentenceGlossTransliteration', values: ['on', 'off'], coerce: v => v === 'on' },
  'transliteration':         { field: 'transliteration',        values: ['on', 'off'], coerce: v => v === 'on' },
  'on-by-default':           { field: 'onByDefault',            values: ['yes', 'no'], coerce: v => v === 'yes' },
};

function applySubCommand(cmd, value) {
  const spec = SUBCOMMAND_FIELDS[cmd];
  if (!spec) return false;
  if (!spec.values.includes(value)) return false;
  const cfg = loadConfig();
  if (!cfg) return false;
  cfg[spec.field] = spec.coerce ? spec.coerce(value) : value;
  saveConfig(cfg);
  return true;
}

let input = '';
process.stdin.on('data', c => { input += c; });
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const prompt = (data.prompt || '').trim();
    const lower = prompt.toLowerCase();

    if (lower.startsWith('/vll') && !lower.startsWith('/vll-config')) {
      const parts = lower.split(/\s+/);
      const cmd = parts[0]; // /vll or /vll:vll
      const arg1 = parts[1] || '';
      const arg2 = parts[2] || '';

      if (cmd === '/vll' || cmd === '/vll:vll') {
        if (arg1 === 'on') {
          const cfg = loadConfig();
          if (cfg) safeWriteFlag(flagPath, 'on');
        } else if (arg1 === 'off') {
          try { fs.unlinkSync(flagPath); } catch (e) {}
        } else if (arg1 && SUBCOMMAND_FIELDS[arg1]) {
          applySubCommand(arg1, arg2);
        }
        // help / status / no-arg / unknown → handled by the /vll skill prompt.
      }
    }

    const cfg = loadConfig();
    const active = readFlag(flagPath) === 'on';
    if (cfg && active) {
      const tl = cfg.transliteration ? `, translit=${cfg.transliterationDensity}` : '';
      const opts = cfg.scriptOptions || {};
      const optStr = opts.transliterateKanjiOnly === true ? ' (kanji-only romaji)' : '';
      process.stdout.write(JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'UserPromptSubmit',
          additionalContext:
            `VLL ACTIVE (${cfg.targetLanguage}/${cfg.script}${optStr}, level=${cfg.level}, target-density=${cfg.targetDensity}, gloss=${cfg.glossDensity}${tl}, sentence=${cfg.sentenceGlossMode}, sentence-translit=${cfg.transliteration && cfg.sentenceGlossTransliteration ? 'on' : 'off'}). ` +
            `level controls word-difficulty range (HSK/CEFR); target-density controls how much of each response is in the target language. ` +
            `Apply gloss/translit per their tier filters. ` +
            `Trailing sentence-gloss format: with sentence-translit on, '<target> (<translit>; <english>)'; with sentence-translit off, '<target> (<english>)'. No 'English:' prefix in either case. ` +
            `Grammar rule: each contiguous target-language span must be grammatical in the target language's own word order; do not split a target-language clause around English tokens that would scramble its grammar. When unsure, switch to a full target-language clause and rely on sentence-gloss for the English. ` +
            `Never touch code, commits, identifiers, errors, technical terms.`
        }
      }));
    }
  } catch (e) {}
});
