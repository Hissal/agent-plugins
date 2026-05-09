# Japanese — VLL configuration flow

Use these steps when the user selects **Japanese** in the basic wizard.
Replace the default "script" and "transliteration" questions with the
following.

## Q: Script

Ask (single select):
- **Mixed (kanji + kana, natural)** — recommended; matches real-world Japanese.
- **Mixed kana-only (no kanji)** — for early learners; uses hiragana for content words and katakana for loanwords.
- **Hiragana only** — pure hiragana for everything (very early learners).

Save to `script`.

## Q: Transliteration system

Ask (single select):
- **Romaji** — Latin-alphabet transliteration (e.g. `kanji`).
- **Kana reading** — only available when script is `Mixed (kanji + kana, natural)`. Shows the kana reading of kanji words (e.g. `漢字 (かんじ, kanji)`). For words that are already pure kana, no kana channel is shown (would just repeat the word).
- **None** — never show transliteration.

If the user picked **Romaji**:
- Save `transliteration: true`
- Save `transliterationName: "Romaji"`.
- Continue to the **Kanji-only Romaji** question below (only when script is `Mixed (kanji + kana, natural)`).

If the user picked **Kana reading**:
- Save `transliteration: true`
- Save `transliterationName: "Kana reading"`.
- Save `scriptOptions.transliterateKanjiOnly: true` automatically (kana words have no kana channel — this flag drives that behavior in the model and statusline).
- Skip the kanji-only follow-up question (it's implied).

If the user picked **None**:
- Save `transliteration: false`
- Omit `transliterationName`.
- Skip the kanji-only follow-up question.

## Q: Kanji-only Romaji (only ask when transliteration = Romaji AND script = "Mixed (kanji + kana, natural)")

Ask: "Show Romaji only on kanji words, or on all Japanese words?"
- **Kanji only** — kana words appear bare; only kanji words get Romaji. Common preference for intermediate learners who can already read kana.
- **All words** — Romaji on every replaced word regardless of script.

Save to `scriptOptions.transliterateKanjiOnly` (true if "Kanji only", else false).

## Notes for the model when applying VLL with Japanese

- "Mixed (kanji + kana, natural)" means write Japanese the way a native does:
  kanji for content words that have one, hiragana for grammar particles and
  inflections, katakana for loanwords. Don't artificially force one script.
- "Mixed kana-only" means avoid kanji entirely — render content words in
  hiragana and loanwords in katakana.
- "Hiragana only" means render everything in hiragana including loanwords.
- When `transliterationName` is **Romaji** and `scriptOptions.transliterateKanjiOnly` is true,
  pure-kana replacements omit the Romaji even if the transliteration density tier
  would otherwise include it.
- When `transliterationName` is **Kana reading**, show the kana reading only for kanji
  words. Pure-kana replacements appear bare (no kana channel — it would just repeat
  the word). The kanji-only constraint is implicit and always applies.
- Format examples:
  - Romaji, all words: `漢字 (kanji, character)`, `寿司 (sushi, sushi)`, `です (desu, is)`
  - Romaji, kanji-only: `漢字 (kanji, character)`, `です (is)` (no Romaji on pure kana)
  - Kana reading: `漢字 (かんじ, character)`, `です (is)` (no kana channel for pure kana)
