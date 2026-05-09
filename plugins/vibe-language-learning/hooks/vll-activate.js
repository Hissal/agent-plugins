#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');
const { loadConfig, safeWriteFlag, readFlag } = require('./vll-config');

const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const flagPath = path.join(claudeDir, '.vll-active');
const settingsPath = path.join(claudeDir, 'settings.json');

const cfg = loadConfig();

// Silent when not configured. Do not block, do not nag.
if (!cfg) {
  process.exit(0);
}

if (cfg.onByDefault === true) {
  safeWriteFlag(flagPath, 'on');
}

const active = readFlag(flagPath) === 'on';
if (!active) {
  // Configured but not active this session — silent.
  process.exit(0);
}

// Read SKILL.md (single source of truth)
let skillBody = '';
try {
  const skillPath = path.join(__dirname, '..', 'skills', 'vibe-language-learning', 'SKILL.md');
  skillBody = fs.readFileSync(skillPath, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
} catch (e) {
  skillBody = 'VLL active. Replace words per base-level density. Apply transliteration and gloss per their density tiers. Never touch code, commits, identifiers, errors, technical terms.';
}

const opts = cfg.scriptOptions || {};
const optLines = [];
if (opts.transliterateKanjiOnly === true) {
  optLines.push('  - Romaji on kanji words only; kana words appear bare.');
}

const header =
  'VLL MODE ACTIVE\n\n' +
  `- Native language: ${cfg.nativeLanguage || 'English'}\n` +
  `- Target language: ${cfg.targetLanguage}\n` +
  `- Script: ${cfg.script}\n` +
  (optLines.length ? `- Script options:\n${optLines.join('\n')}\n` : '') +
  `- Base level (word-difficulty range): ${cfg.level}\n` +
  `- Target-language density (output volume): ${cfg.targetDensity}\n` +
  `- Transliteration: ${cfg.transliteration ? (cfg.transliterationName || 'on') : 'off'}\n` +
  `- Transliteration density: ${cfg.transliterationDensity}\n` +
  `- Gloss density: ${cfg.glossDensity}\n` +
  `- Sentence gloss mode: ${cfg.sentenceGlossMode}\n` +
  `- Sentence gloss includes transliteration: ${cfg.transliteration && cfg.sentenceGlossTransliteration ? 'yes' : 'no'}\n\n`;

let output = header + skillBody;

// Statusline nudge (Claude Code only)
try {
  let hasStatusline = false;
  if (fs.existsSync(settingsPath)) {
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    if (settings.statusLine) hasStatusline = true;
  }
  if (!hasStatusline) {
    const isWindows = process.platform === 'win32';
    const scriptName = isWindows ? 'vll-statusline.ps1' : 'vll-statusline.sh';
    const scriptPath = path.join(__dirname, scriptName);
    const command = isWindows
      ? `powershell -ExecutionPolicy Bypass -File "${scriptPath}"`
      : `bash "${scriptPath}"`;
    const snippet = '"statusLine": { "type": "command", "command": ' + JSON.stringify(command) + ' }';
    output += '\n\nSTATUSLINE SETUP NEEDED: VLL ships a statusline badge. To enable, add to ' +
      path.join(claudeDir, 'settings.json') + ': ' + snippet +
      ' Proactively offer to set this up for the user on first interaction.';
  }
} catch (e) {}

process.stdout.write(output);
