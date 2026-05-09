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

## Q: Transliteration (Romaji)

Ask: "Show Romaji alongside Japanese?"
- **Yes** — Romaji shown per the transliteration density tier.
- **No** — never show Romaji.

Save to `transliteration` (boolean) and `transliterationName: "Romaji"` if true.

## Q: Kanji-only Romaji (only ask when script is "Mixed (kanji + kana, natural)" AND transliteration = yes)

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
- When `scriptOptions.transliterateKanjiOnly` is true and a replacement is
  pure kana, omit the Romaji from that replacement even if the transliteration
  density tier would otherwise include it.
