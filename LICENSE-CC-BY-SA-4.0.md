# Classical Corpus & Sanskrit Dictionary License (CC BY-SA 4.0)

The compiled SQLite database releases hosted in this repository (`ayurveda_prod.db` Wave 1, Wave 2 & Wave 3 CC BY-SA 4.0 texts and `sanskrit_dict.db`) are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**:  
https://creativecommons.org/licenses/by-sa/4.0/

## Current Corpus Release Metadata

- **Release Tag / Version:** `db-v2026.12.26-v2.2` (`2026.12.26-wave3-v2.2`, `schema_version = 2`)
- **Scope:** `24` classical texts (Wave 1: `19` texts, Wave 2: `4` texts, Wave 3: `1` text), `10` commentators, `72,192` passages, `24,327` commentary rows, `0` Non-Commercial (`NC`) licenses
- **`ayurveda_prod.db` SHA-256:** `616cbecec9ff5d1bd3cb1cbc0e6703509e83947762d51c54f3b4178c6ffb12ca`
- **Excluded Sources:** GRETIL `CC-BY-NC-SA-4.0` XML sources remain explicitly excluded from all distributed releases.

## Source Attributions & Modifications Statement

1. **Wave 1 & Wave 2 Classical Ayurveda Treatises (`ayurveda_prod.db`)**
   - **Wave 1 Corpus:** `19` commercial-safe classical texts carried forward into `db-v2026.12.26-v2.2` (`0` Non-Commercial `NC` licenses).
   - **Wave 2 Included Texts:** *Śārṅgadhara Saṃhitā* (`SG`), *Bhāvaprakāśa Saṃhitā* (`BPS`), *Bhela Saṃhitā* (`BH`), and *Rasaratna Samuccaya* Ch. 1–18 (`RRS`).
   - **Original Source (Wave 2):** Sanskrit Wikisource Contributors (https://sa.wikisource.org), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped wiki markup, normalized Devanagari to Unicode NFC, converted deterministically via lossless SLP1 to Unicode NFC IAST, segmented passages into 1:1 verse records with canonical IDs, and compiled FTS5 and vocabulary indexes into SQLite (`ayurveda_prod.db`).

2. **Offline Sanskrit Dictionary (`sanskrit_dict.db`, `dict-v2026.12.15`)**
   - **Included Lexicons:** *Monier-Williams Sanskrit-English Dictionary* (1899, `mw`) and *Vaman Shivram Apte Practical Sanskrit-English Dictionary* (1890, `ap90`).
   - **Original Source:** Cologne Digital Sanskrit Lexicon (`sanskrit-lexicon/csl-orig`), University of Cologne (https://www.sanskrit-lexicon.uni-koeln.de), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped XML/markup artifacts, normalized headwords (SLP1, Devanagari, IAST, and phonetic keys), structured grammatical tags, and compiled 321,407 entries into an offline read-only SQLite database (`sanskrit_dict.db`).

3. **Wave 3 Classical Ayurveda Treatise (`ayurveda_prod.db`, `db-v2026.12.26-v2.2`)**
   - **Included Text:** **Kāśyapa Saṃhitā (`KS` — *Vṛddhajīvakīya Tantra*)** — 8 Sthānas, 72 extant chapters, 3,704 passages.
   - **Original Source:** Sanskrit Wikisource (https://sa.wikisource.org), licensed under **CC BY-SA 4.0**.
   - **Modifications Made by bjbtlabs:** Normalized to Unicode NFC, converted via SLP1 to IAST, segmented into passages with canonical records, and compiled into offline SQLite FTS5 databases (`ayurveda_prod.db`).

4. **Public Domain Classical Commentaries (`ayurveda_prod.db`, `db-v2026.12.26-v2.2` — Pre-1960 Print Editions)**
   - **Included Editions:**
     - **Śārṅgadhara Saṃhitā (`SG`) Dual Commentaries:** Āḍhamalla's *Dīpikā* (`sg_dipika`) & Kāśīrāma's *Gūḍhārthadīpikā* (`sg_gudharthadipika`), digitized from the **1931 Nirṇaya Sāgar Press edition** (**Public Domain**).
     - **Suśruta Saṃhitā (`SS.SU` Ch. 1–46) Commentary:** Cakrapāṇidatta's *Bhānumatī* (`ss_bhanumati`), digitized from the **1939 Nirṇaya Sāgar Press edition** (**Public Domain**).
   - **Modifications Made by bjbtlabs:** Digitized, normalized to Unicode NFC, transliterated via SLP1 to IAST, and indexed for offline multi-commentator reading and FTS5 search.

## Scope Separation

This CC BY-SA 4.0 license applies strictly to the adapted CC BY-SA 4.0 textual and lexical database assets hosted in `ayurveda-corpus-data` (the pre-1960 classical commentary print editions listed above are Public Domain). The SutraScan mobile application source code (`com.bjbt.sutrascan`), UI design, artwork, and proprietary study tools by **bjbtlabs** remain separate copyrighted software.
