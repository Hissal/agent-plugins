#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');

const VALID_FLAGS = ['on'];
const MAX_FLAG_BYTES = 32;
const VALID_LEVELS = ['beginner', 'novice', 'intermediate', 'advanced'];
const VALID_DENSITIES = ['always', 'non-trivial', 'complex', 'rare'];
const VALID_TARGET_DENSITIES = ['minimal', 'light', 'moderate', 'heavy'];
const VALID_SENTENCE_GLOSS = ['trailing', 'inline-only', 'both', 'none'];

const LEVEL_DEFAULTS = {
  beginner:     { targetDensity: 'minimal',  transliterationDensity: 'always',      glossDensity: 'always',      sentenceGlossMode: 'trailing' },
  novice:       { targetDensity: 'light',    transliterationDensity: 'non-trivial', glossDensity: 'non-trivial', sentenceGlossMode: 'trailing' },
  intermediate: { targetDensity: 'moderate', transliterationDensity: 'complex',     glossDensity: 'complex',     sentenceGlossMode: 'trailing' },
  advanced:     { targetDensity: 'heavy',    transliterationDensity: 'rare',        glossDensity: 'rare',        sentenceGlossMode: 'trailing' },
};

function getConfigDir() {
  if (process.env.XDG_CONFIG_HOME) {
    return path.join(process.env.XDG_CONFIG_HOME, 'vibe-language-learning');
  }
  if (process.platform === 'win32') {
    return path.join(
      process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'),
      'vibe-language-learning'
    );
  }
  return path.join(os.homedir(), '.config', 'vibe-language-learning');
}

function getConfigPath() {
  return path.join(getConfigDir(), 'config.json');
}

function loadConfig() {
  try {
    const raw = fs.readFileSync(getConfigPath(), 'utf8');
    const cfg = JSON.parse(raw);
    if (!cfg || typeof cfg !== 'object') return null;
    if (cfg.configured !== true) return null;

    let level = String(cfg.level || '').toLowerCase();
    if (level === 'native') level = 'advanced';
    if (!VALID_LEVELS.includes(level)) return null;
    cfg.level = level;

    if (cfg.transliterationDensity === 'never') cfg.transliterationDensity = 'rare';
    if (cfg.glossDensity === 'never') cfg.glossDensity = 'rare';

    if (cfg.transliterationDensity && !VALID_DENSITIES.includes(cfg.transliterationDensity)) return null;
    if (cfg.glossDensity && !VALID_DENSITIES.includes(cfg.glossDensity)) return null;
    if (cfg.sentenceGlossMode && !VALID_SENTENCE_GLOSS.includes(cfg.sentenceGlossMode)) return null;
    if (cfg.targetDensity && !VALID_TARGET_DENSITIES.includes(cfg.targetDensity)) return null;

    const defaults = LEVEL_DEFAULTS[level];
    if (!cfg.targetDensity) cfg.targetDensity = defaults.targetDensity;
    if (!cfg.transliterationDensity) cfg.transliterationDensity = defaults.transliterationDensity;
    if (!cfg.glossDensity) cfg.glossDensity = defaults.glossDensity;
    if (!cfg.sentenceGlossMode) cfg.sentenceGlossMode = defaults.sentenceGlossMode;
    if (typeof cfg.sentenceGlossTransliteration !== 'boolean') cfg.sentenceGlossTransliteration = true;

    return cfg;
  } catch (e) {
    return null;
  }
}

function saveConfig(obj) {
  const dir = getConfigDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = getConfigPath();
  const temp = path.join(dir, `.config.${process.pid}.${Date.now()}.json`);
  fs.writeFileSync(temp, JSON.stringify(obj, null, 2), { mode: 0o600 });
  fs.renameSync(temp, target);
}

function safeWriteFlag(flagPath, content) {
  try {
    const flagDir = path.dirname(flagPath);
    fs.mkdirSync(flagDir, { recursive: true });
    try {
      if (fs.lstatSync(flagDir).isSymbolicLink()) return;
    } catch (e) { return; }
    try {
      if (fs.lstatSync(flagPath).isSymbolicLink()) return;
    } catch (e) {
      if (e.code !== 'ENOENT') return;
    }
    const tempPath = path.join(flagDir, `.vll-active.${process.pid}.${Date.now()}`);
    const O_NOFOLLOW = typeof fs.constants.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0;
    const flags = fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL | O_NOFOLLOW;
    let fd;
    try {
      fd = fs.openSync(tempPath, flags, 0o600);
      fs.writeSync(fd, String(content));
      try { fs.fchmodSync(fd, 0o600); } catch (e) {}
    } finally {
      if (fd !== undefined) fs.closeSync(fd);
    }
    fs.renameSync(tempPath, flagPath);
  } catch (e) {}
}

function readFlag(flagPath) {
  try {
    let st;
    try { st = fs.lstatSync(flagPath); } catch (e) { return null; }
    if (st.isSymbolicLink() || !st.isFile()) return null;
    if (st.size > MAX_FLAG_BYTES) return null;
    const O_NOFOLLOW = typeof fs.constants.O_NOFOLLOW === 'number' ? fs.constants.O_NOFOLLOW : 0;
    const flags = fs.constants.O_RDONLY | O_NOFOLLOW;
    let fd, out;
    try {
      fd = fs.openSync(flagPath, flags);
      const buf = Buffer.alloc(MAX_FLAG_BYTES);
      const n = fs.readSync(fd, buf, 0, MAX_FLAG_BYTES, 0);
      out = buf.slice(0, n).toString('utf8');
    } finally {
      if (fd !== undefined) fs.closeSync(fd);
    }
    const raw = out.trim().toLowerCase();
    if (!VALID_FLAGS.includes(raw)) return null;
    return raw;
  } catch (e) { return null; }
}

module.exports = {
  getConfigDir, getConfigPath, loadConfig, saveConfig,
  safeWriteFlag, readFlag,
  VALID_LEVELS, VALID_DENSITIES, VALID_TARGET_DENSITIES, VALID_SENTENCE_GLOSS,
  LEVEL_DEFAULTS
};
