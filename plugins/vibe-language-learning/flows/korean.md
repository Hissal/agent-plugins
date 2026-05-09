# Korean — VLL configuration flow

Use these steps when the user selects **Korean** in the basic wizard.
Replace the default "script" and "transliteration" questions with the
following.

## Q: Script

Korean uses Hangul universally. Confirm with a single-option select (or just
state it explicitly to the user):
- **Hangul** — the only modern Korean script.

Save `script: "Hangul"`.

## Q: Transliteration system

Ask (single select):
- **Revised Romanization** — official South Korean standard since 2000 (e.g. `annyeonghaseyo`).
- **McCune–Reischauer** — older system, still used in some academic and North Korean contexts (e.g. `annyŏnghaseyo`).
- **None** — never show transliteration.

If the user picked **Revised Romanization** or **McCune–Reischauer**:
- Save `transliteration: true`
- Save `transliterationName` to `"Revised Romanization"` or `"McCune–Reischauer"`.

If the user picked **None**:
- Save `transliteration: false`
- Omit `transliterationName`.

## Notes for the model when applying VLL with Korean

- Revised Romanization has no diacritics; McCune–Reischauer uses breves (ŏ, ŭ) and apostrophes (k', t', p', ch').
- A typical replacement looks like: `안녕 (annyeong, hello)` (RR) or `안녕 (annyŏng, hello)` (M–R).
- Korean has spacing between words; preserve that within Hangul replacements.
