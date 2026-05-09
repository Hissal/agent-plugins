// Run with: node --test plugins/vibe-language-learning/hooks/vll-config.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const os = require('os');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vll-test-'));
process.env.XDG_CONFIG_HOME = tmp;
delete process.env.APPDATA;

const {
  loadConfig, saveConfig, getConfigPath,
  VALID_LEVELS, VALID_DENSITIES, VALID_TARGET_DENSITIES, LEVEL_DEFAULTS
} = require('./vll-config');

function writeRaw(obj) {
  fs.mkdirSync(path.dirname(getConfigPath()), { recursive: true });
  fs.writeFileSync(getConfigPath(), JSON.stringify(obj));
}

test('VALID_LEVELS dropped native', () => {
  assert.deepEqual(VALID_LEVELS, ['beginner', 'novice', 'intermediate', 'advanced']);
});

test('VALID_DENSITIES dropped never', () => {
  assert.deepEqual(VALID_DENSITIES, ['always', 'non-trivial', 'complex', 'rare']);
});

test('VALID_TARGET_DENSITIES exists with 4 tiers', () => {
  assert.deepEqual(VALID_TARGET_DENSITIES, ['minimal', 'light', 'moderate', 'heavy']);
});

test('legacy native level migrates to advanced and fills targetDensity', () => {
  writeRaw({ configured: true, level: 'native', targetLanguage: 'X', script: 'Y' });
  const cfg = loadConfig();
  assert.equal(cfg.level, 'advanced');
  assert.equal(cfg.targetDensity, 'heavy');
});

test('legacy never density migrates to rare', () => {
  writeRaw({
    configured: true, level: 'advanced', targetLanguage: 'X', script: 'Y',
    transliterationDensity: 'never', glossDensity: 'never'
  });
  const cfg = loadConfig();
  assert.equal(cfg.transliterationDensity, 'rare');
  assert.equal(cfg.glossDensity, 'rare');
});

test('missing targetDensity filled from per-level default', () => {
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y' });
  const cfg = loadConfig();
  assert.equal(cfg.targetDensity, 'minimal');
  assert.equal(cfg.transliterationDensity, 'always');
  assert.equal(cfg.glossDensity, 'always');
  assert.equal(cfg.sentenceGlossMode, 'trailing');
});

test('invalid targetDensity rejects whole config', () => {
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y', targetDensity: 'banana' });
  assert.equal(loadConfig(), null);
});

test('LEVEL_DEFAULTS table matches spec', () => {
  assert.equal(LEVEL_DEFAULTS.beginner.targetDensity, 'minimal');
  assert.equal(LEVEL_DEFAULTS.novice.targetDensity, 'light');
  assert.equal(LEVEL_DEFAULTS.intermediate.targetDensity, 'moderate');
  assert.equal(LEVEL_DEFAULTS.advanced.targetDensity, 'heavy');
  assert.equal(LEVEL_DEFAULTS.beginner.glossDensity, 'always');
  assert.equal(LEVEL_DEFAULTS.novice.glossDensity, 'non-trivial');
  assert.equal(LEVEL_DEFAULTS.intermediate.glossDensity, 'complex');
  assert.equal(LEVEL_DEFAULTS.advanced.glossDensity, 'rare');
  for (const lvl of VALID_LEVELS) {
    assert.equal(LEVEL_DEFAULTS[lvl].sentenceGlossMode, 'trailing');
  }
});

test('vll-tracker /vll target-density heavy persists config', () => {
  const { spawnSync } = require('child_process');
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y' });
  const trackerPath = path.join(__dirname, 'vll-tracker.js');
  const proc = spawnSync('node', [trackerPath], {
    input: JSON.stringify({ prompt: '/vll target-density heavy' }),
    env: { ...process.env, XDG_CONFIG_HOME: tmp }
  });
  assert.equal(proc.status, 0);
  const cfg = loadConfig();
  assert.equal(cfg.targetDensity, 'heavy');
});

test('vll-tracker /vll transliteration off coerces to boolean', () => {
  const { spawnSync } = require('child_process');
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y', transliteration: true });
  const trackerPath = path.join(__dirname, 'vll-tracker.js');
  const proc = spawnSync('node', [trackerPath], {
    input: JSON.stringify({ prompt: '/vll transliteration off' }),
    env: { ...process.env, XDG_CONFIG_HOME: tmp }
  });
  assert.equal(proc.status, 0);
  const cfg = loadConfig();
  assert.equal(cfg.transliteration, false);
});

test('vll-tracker rejects unknown sub-command', () => {
  const { spawnSync } = require('child_process');
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y' });
  const trackerPath = path.join(__dirname, 'vll-tracker.js');
  const proc = spawnSync('node', [trackerPath], {
    input: JSON.stringify({ prompt: '/vll bogus heavy' }),
    env: { ...process.env, XDG_CONFIG_HOME: tmp }
  });
  assert.equal(proc.status, 0);
  const cfg = loadConfig();
  assert.equal(cfg.level, 'beginner'); // unchanged
});

test('missing sentenceGlossTransliteration defaults to true', () => {
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y' });
  const cfg = loadConfig();
  assert.equal(cfg.sentenceGlossTransliteration, true);
});

test('vll-tracker /vll sentence-gloss-translit off persists boolean', () => {
  const { spawnSync } = require('child_process');
  writeRaw({ configured: true, level: 'beginner', targetLanguage: 'X', script: 'Y', sentenceGlossTransliteration: true });
  const trackerPath = path.join(__dirname, 'vll-tracker.js');
  const proc = spawnSync('node', [trackerPath], {
    input: JSON.stringify({ prompt: '/vll sentence-gloss-translit off' }),
    env: { ...process.env, XDG_CONFIG_HOME: tmp }
  });
  assert.equal(proc.status, 0);
  const cfg = loadConfig();
  assert.equal(cfg.sentenceGlossTransliteration, false);
});
