# Classical Corpus & Sanskrit Dictionary License (CC BY-SA 4.0)

The compiled SQLite database releases hosted in this repository (`ayurveda_prod.db` Wave 1, Wave 2 & Wave 3 CC BY-SA 4.0 texts and `sanskrit_dict.db`) are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**:  
https://creativecommons.org/licenses/by-sa/4.0/

## Current Corpus Release Metadata

- **Release Tag / Version:** `db-v2026.12.28-v2.5` (`2026.12.28-wave3-v2.5`, `schema_version = 2`)
- **Scope:** `24` commercial-safe classical texts (Wave 1: `19` texts, Wave 2: `4` texts, Wave 3: `1` text), `69` sthānas, `1,194` chapters, `50,304` segments, `71,845` passages, `10` commentators, `23,998` commentaries, `71,845` Padaccheda rows, `0` Non-Commercial (`NC`) licenses
- **`ayurveda_prod.db` SHA-256:** `31dfbc5ac1bcdbeff15c3fb795bef0178f3c872aab724ff940acf7b0f592a162`
- **Excluded Sources:** GRETIL `CC-BY-NC-SA-4.0` XML sources remain explicitly excluded from all distributed releases.

## Source Attributions & Modifications Statement

1. **Wave 1 & Wave 2 Classical Ayurveda Treatises (`ayurveda_prod.db`)**
   - **Wave 1 Corpus:** `19` commercial-safe classical texts carried forward into `db-v2026.12.28-v2.5` (`0` Non-Commercial `NC` licenses).
   - **Wave 2 Included Texts:** *Śārṅgadhara Saṃhitā* (`SG`), *Bhāvaprakāśa Saṃhitā* (`BPS`), *Bhela Saṃhitā* (`BH`), and *Rasaratna Samuccaya* Ch. 1–18 (`RRS`).
   - **Original Source (Wave 2):** Sanskrit Wikisource Contributors (https://sa.wikisource.org), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped wiki markup, normalized Devanagari to Unicode NFC, converted deterministically via lossless SLP1 to Unicode NFC IAST, segmented passages into 1:1 verse records with canonical IDs, and compiled FTS5 and vocabulary indexes into SQLite (`ayurveda_prod.db`).

2. **Offline Sanskrit Dictionary (`sanskrit_dict.db`, `dict-v2026.12.15`)**
   - **Included Lexicons:** *Monier-Williams Sanskrit-English Dictionary* (1899, `mw`) and *Vaman Shivram Apte Practical Sanskrit-English Dictionary* (1890, `ap90`).
   - **Original Source:** Cologne Digital Sanskrit Lexicon (`sanskrit-lexicon/csl-orig`), University of Cologne (https://www.sanskrit-lexicon.uni-koeln.de), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped XML/markup artifacts, normalized headwords (SLP1, Devanagari, IAST, and phonetic keys), structured grammatical tags, and compiled 321,407 entries into an offline read-only SQLite database (`sanskrit_dict.db`).

3. **Wave 3 Classical Ayurveda Treatise (`ayurveda_prod.db`, `db-v2026.12.28-v2.5`)**
   - **Included Text:** **Kāśyapa Saṃhitā (`KS` — *Vṛddhajīvakīya Tantra*)** — `8` Sthānas, `72` extant chapters, `3,704` passages.
   - **Original Source:** Sanskrit Wikisource (https://sa.wikisource.org), licensed under **`CC-BY-SA-4.0 (Sanskrit Wikisource)`**.
   - **Modifications Made by bjbtlabs:** Normalized to Unicode NFC, converted via SLP1 to IAST, segmented into passages with canonical IDs, indexed into offline SQLite FTS5 databases (`ayurveda_prod.db`), and processed for Padaccheda segmentation.

4. **Public Domain Classical Commentaries (`ayurveda_prod.db`, `db-v2026.12.28-v2.5` — Pre-1960 Print Editions)**
   - **Included Editions:**
     - **Śārṅgadhara Saṃhitā (`SG`) — *Dīpikā*** by Āḍhamalla (`sg_dipika`, **Public Domain — Nirṇaya Sāgar Press, 1931**, `900` rows)
     - **Śārṅgadhara Saṃhitā (`SG`) — *Gūḍhārthadīpikā*** by Kāśīrāma (`sg_gudharthadipika`, **Public Domain — Nirṇaya Sāgar Press, 1931**, `844` rows)
     - **Suśruta Saṃhitā (`SS.SU` Ch. 1–46) — *Bhānumatī*** by Cakrapāṇidatta (`ss_bhanumati`, **Public Domain — Nirṇaya Sāgar Press, 1939**, `769` rows)
   - **Modifications Made by bjbtlabs:** Digitized, normalized to Unicode NFC, transliterated via SLP1 to IAST, and indexed for offline multi-commentator reading and FTS5 search.

## Scope Separation

This CC BY-SA 4.0 license applies strictly to the adapted CC BY-SA 4.0 textual and lexical database assets hosted in `ayurveda-corpus-data` (the pre-1960 classical commentary print editions listed above are Public Domain). The SutraScan mobile application source code (`com.bjbt.sutrascan`), UI design, artwork, and proprietary study tools by **bjbtlabs** remain separate copyrighted software.
