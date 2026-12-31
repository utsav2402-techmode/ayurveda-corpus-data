# Classical Corpus & Sanskrit Dictionary License (CC BY-SA 4.0)

The compiled SQLite database releases hosted in this repository (`ayurveda_prod.db` Wave 1–4 CC BY-SA 4.0 texts and `sanskrit_dict.db`) are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**:  
https://creativecommons.org/licenses/by-sa/4.0/

## Current Corpus Release Metadata

- **Release Tag / Version:** `db-v2027.01.01-wave4-v2.6` (`2027.01.01-wave4-v2.6`, `schema_version = 2`, built `2026-12-31T09:53:33Z`)
- **Scope:** `24` commercial-safe classical texts (Wave 1: `19` texts, Wave 2: `4` texts, Wave 3: `1` text), `69` sthānas, `1,194` chapters, `50,304` segments, `71,845` passages, `11,367` pāṭhāntara notes, `10` commentators, `23,998` commentaries, **`45,766` directed `verse_parallels` (Wave 4 `v2.6`)**, **`71,845` `verse_padaccheda` rows**, **`108` Curated Daily Sūtras**, `0` Non-Commercial (`NC`) licenses
- **`ayurveda_prod.db` Size / SHA-256:** `189,882,368` bytes (`~181.09 MiB`) · `c2ed1a0d73fb0442bfc4bcda92f62e845d42cce2588a6e667fe81ef386866e09`
- **Excluded Sources:** GRETIL `CC-BY-NC-SA-4.0` XML sources remain explicitly excluded from all distributed releases.

## Source Attributions & Modifications Statement

1. **Wave 1 & Wave 2 Classical Ayurveda Treatises (`ayurveda_prod.db`)**
   - **Wave 1 Corpus:** `19` commercial-safe classical texts (including `14` Nighaṇṭus) carried forward into `db-v2027.01.01-wave4-v2.6` (`0` Non-Commercial `NC` licenses).
   - **Wave 2 Included Texts:** *Śārṅgadhara Saṃhitā* (`SG`), *Bhāvaprakāśa Saṃhitā* (`BPS`), *Bhela Saṃhitā* (`BH`), and *Rasaratna Samuccaya* Ch. 1–18 (`RRS`).
   - **Original Source (Wave 2):** Sanskrit Wikisource Contributors (https://sa.wikisource.org), licensed under CC BY-SA 4.0.
   - **Modifications Made by BJBT Labs:** Stripped wiki markup, normalized Devanagari to Unicode NFC, converted deterministically via lossless SLP1 to Unicode NFC IAST, segmented passages into 1:1 verse records with canonical IDs, and compiled FTS5 and vocabulary indexes into SQLite (`ayurveda_prod.db`).

2. **Offline Sanskrit Dictionary (`sanskrit_dict.db`, `dict-v2026.12.15`)**
   - **Included Lexicons:** *Monier-Williams Sanskrit-English Dictionary* (1899, `mw` — `286,525` entries) and *Vaman Shivram Apte Practical Sanskrit-English Dictionary* (1890, `ap90` — `34,882` entries).
   - **Scope / SHA-256:** **`321,407` total entries** across **`211,184` unique headwords** · `106,799,104` bytes · `3efe1d640934216663ce242d153f05f0b94dcb54a63b7967361e3c27de081e21`
   - **Original Source:** Cologne Digital Sanskrit Lexicon (`sanskrit-lexicon/csl-orig`), University of Cologne (https://www.sanskrit-lexicon.uni-koeln.de), licensed under CC BY-SA 4.0.
   - **Modifications Made by BJBT Labs:** Stripped XML/markup artifacts, normalized headwords (SLP1, Devanagari, IAST, and phonetic keys), structured grammatical tags, and compiled `321,407` entries (`211,184` unique headwords) into an offline read-only SQLite database (`sanskrit_dict.db`).

3. **Wave 3 Classical Ayurveda Treatise (`ayurveda_prod.db`, `db-v2027.01.01-wave4-v2.6`)**
   - **Included Text:** **Kāśyapa Saṃhitā (`KS` — *Vṛddhajīvakīya Tantra*)** — `8` Sthānas, `72` extant chapters, `3,704` passages.
   - **Original Source:** Sanskrit Wikisource (https://sa.wikisource.org), licensed under **`CC-BY-SA-4.0 (Sanskrit Wikisource)`**.
   - **Modifications Made by BJBT Labs:** Normalized to Unicode NFC, converted via SLP1 to IAST, segmented into passages with canonical IDs, indexed into offline SQLite FTS5 databases (`ayurveda_prod.db`), and processed for Padaccheda segmentation.

4. **Wave 4 Classical Cross-Treatise Parallels (`ayurveda_prod.db`, `db-v2027.01.01-wave4-v2.6`)**
   - **Expansion:** Expanded `verse_parallels` from prior Wave 3 baseline to **`45,766` directed cross-treatise Samāna Sūtra parallel rows** across the `24` commercial-safe classical texts, paired with **`108` Curated Daily Sūtras** for structured revision.
   - **Modifications Made by BJBT Labs:** Generated and verified deterministic verse alignment indexes over the CC BY-SA 4.0 / Public Domain corpus with canonical ID integrity checks.

5. **Public Domain Classical Commentaries (`ayurveda_prod.db`, `db-v2027.01.01-wave4-v2.6` — Pre-1960 Print Editions)**
   - **Included Editions:**
     - **Śārṅgadhara Saṃhitā (`SG`) — *Dīpikā*** by Āḍhamalla (`sg_dipika`, **Public Domain — Nirṇaya Sāgar Press, 1931**, `900` rows)
     - **Śārṅgadhara Saṃhitā (`SG`) — *Gūḍhārthadīpikā*** by Kāśīrāma (`sg_gudharthadipika`, **Public Domain — Nirṇaya Sāgar Press, 1931**, `844` rows)
     - **Suśruta Saṃhitā (`SS.SU` Ch. 1–46) — *Bhānumatī*** by Cakrapāṇidatta (`ss_bhanumati`, **Public Domain — Nirṇaya Sāgar Press, 1939**, `769` rows)
   - **Modifications Made by BJBT Labs:** Digitized, normalized to Unicode NFC, transliterated via SLP1 to IAST, and indexed for offline multi-commentator reading and FTS5 search.

## Scope Separation

This CC BY-SA 4.0 license applies strictly to the adapted CC BY-SA 4.0 textual and lexical database assets hosted in `ayurveda-corpus-data` (the pre-1960 classical commentary print editions listed above are Public Domain). The SutraScan mobile application source code (`com.bjbt.sutrascan`), UI design, artwork, and proprietary study tools by **BJBT Labs** (`bjbtlabs@gmail.com`) remain separate copyrighted software.
