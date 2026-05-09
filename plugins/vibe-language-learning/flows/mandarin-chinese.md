# Mandarin Chinese — VLL configuration flow

Use these steps when the user selects **Mandarin Chinese** in the basic wizard.
Replace the default "script" and "transliteration" questions with the
following.

## Q: Script

Ask (single select):
- **Simplified** — used in mainland China, Singapore. Common default.
- **Traditional** — used in Taiwan, Hong Kong, Macau, and overseas communities.

Save to `script`.

## Q: Transliteration system

Ask (single select):
- **Pinyin** — Latin-alphabet romanization with tone marks (e.g. `hǎo`). Standard outside Taiwan.
- **Bopomofo (Zhuyin)** — phonetic alphabet (e.g. `ㄏㄠˇ`). Common in Taiwan, often paired with Traditional script.
- **None** — never show transliteration.

If the user picked **Pinyin** or **Bopomofo**:
- Save `transliteration: true`
- Save `transliterationName` to `"Pinyin"` or `"Bopomofo"`.

If the user picked **None**:
- Save `transliteration: false`
- Omit `transliterationName`.

## Notes for the model when applying VLL with Mandarin

- Pinyin uses tone marks (mā, má, mǎ, mà, ma) — not numbers. Get the tones right.
- Bopomofo characters (ㄅㄆㄇㄈ etc.) are non-ASCII; render them inline alongside the Hanzi.
- If the user picked **Traditional** and **Pinyin**, that's fine — both combinations are valid.
- A typical replacement looks like: `好 (hǎo, good)` for Pinyin, `好 (ㄏㄠˇ, good)` for Bopomofo.
