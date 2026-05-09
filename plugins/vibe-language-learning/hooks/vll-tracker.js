#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');
const {
  loadConfig, saveConfig, safeWriteFlag, readFlag, VALID_LEVELS
} = require('./vll-config');

const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const flagPath = path.join(claudeDir, '.vll-active');

let input = '';
process.stdin.on('data', c => { input += c; });
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(input);
    const prompt = (data.prompt || '').trim();
    const lower = prompt.toLowerCase();

    if (lower.startsWith('/vll') && !lower.startsWith('/vll-config')) {
      const parts = lower.split(/\s+/);
      const cmd = parts[0];
      const arg1 = parts[1] || '';
      const arg2 = parts[2] || '';

      if (cmd === '/vll' || cmd === '/vll:vll') {
        const cfg = loadConfig();
        if (cfg) {
          if (arg1 === 'on') {
            safeWriteFlag(flagPath, 'on');
          } else if (arg1 === 'off') {
            try { fs.unlinkSync(flagPath); } catch (e) {}
          } else if (arg1 === 'level' && VALID_LEVELS.includes(arg2)) {
            cfg.level = arg2;
            saveConfig(cfg);
          }
        }
        // If cfg is null, the slash command prompt tells the user to run /vll-config.
      }
    }

    const cfg = loadConfig();
    const active = readFlag(flagPath) === 'on';
    if (cfg && active) {
      const tl = cfg.transliteration ? `, translit=${cfg.transliterationDensity || 'always'}` : '';
      const opts = cfg.scriptOptions || {};
      const optStr = opts.transliterateKanjiOnly === true ? ' (kanji-only romaji)' : '';
      process.stdout.write(JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'UserPromptSubmit',
          additionalContext:
            `VLL ACTIVE (${cfg.targetLanguage}/${cfg.script}${optStr}, level=${cfg.level}, gloss=${cfg.glossDensity || 'always'}${tl}, sentence=${cfg.sentenceGlossMode || 'inline-only'}). ` +
            `Replace words at level density. Apply gloss/translit per their tier filters. ` +
            `Never touch code, commits, identifiers, errors, technical terms.`
        }
      }));
    }
  } catch (e) {}
});
