# Classical Corpus & Sanskrit Dictionary License (CC BY-SA 4.0)

The compiled SQLite database releases hosted in this repository (`ayurveda_prod.db` Wave 2 & Wave 3 CC BY-SA 4.0 additions and `sanskrit_dict.db`) are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**:  
https://creativecommons.org/licenses/by-sa/4.0/

## Source Attributions & Modifications Statement

1. **Wave 2 Classical Ayurveda Treatises (`ayurveda_prod.db`)**
   - **Included Texts:** *Śārṅgadhara Saṃhitā* (`SG`), *Bhāvaprakāśa Saṃhitā* (`BPS`), *Bhela Saṃhitā* (`BH`), and *Rasaratna Samuccaya* Ch. 1–18 (`RRS`).
   - **Original Source:** Sanskrit Wikisource Contributors (https://sa.wikisource.org), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped wiki markup, normalized Devanagari to Unicode NFC, converted deterministically via lossless SLP1 to Unicode NFC IAST, segmented passages into 1:1 verse records with canonical IDs, and compiled FTS5 and vocabulary indexes into SQLite (`ayurveda_prod.db`).

2. **Offline Sanskrit Dictionary (`sanskrit_dict.db`)**
   - **Included Lexicons:** *Monier-Williams Sanskrit-English Dictionary* (`mw`) and *V. S. Apte Practical Sanskrit-English Dictionary* (`ap90`).
   - **Original Source:** Cologne Digital Sanskrit Lexicon, University of Cologne (https://www.sanskrit-lexicon.uni-koeln.de), licensed under CC BY-SA 4.0.
   - **Modifications Made by bjbtlabs:** Stripped XML/markup artifacts, normalized headwords (SLP1, Devanagari, IAST, and phonetic keys), structured grammatical tags, and compiled 321,407 entries into an offline read-only SQLite database (`sanskrit_dict.db`).

3. **Wave 3 Classical Ayurveda Treatise (`ayurveda_prod.db`, `db-v2026.12.25-v2`)**
   - **Included Text:** **Kāśyapa Saṃhitā (`KS`, *Vṛddhajīvakīya Tantra*)** — 8 Sthānas, 72 extant chapters, 3,704 passages.
   - **Original Source:** Sanskrit Wikisource Contributors (https://sa.wikisource.org), licensed under `CC-BY-SA-4.0`.
   - **Modifications Made by bjbtlabs:** Normalized to Unicode NFC, converted deterministically via lossless SLP1 to Unicode NFC IAST, segmented passages into canonical records, and compiled into offline SQLite FTS5 databases (`ayurveda_prod.db`).

4. **Public Domain Classical Commentaries (`ayurveda_prod.db`, `db-v2026.12.25-v2` — Pre-1960 Print Editions)**
   - **Included Editions:**
     - *Śārṅgadhara Saṃhitā* — Āḍhamalla (*Dīpikā*) & Kāśīrāma (*Gūḍhārthadīpikā*), Nirṇaya Sāgar Press (1931), Public Domain.
     - *Suśruta Saṃhitā* (Sūtrasthāna) — Cakrapāṇidatta (*Bhānumatī*), Nirṇaya Sāgar Press (1939), Public Domain.
   - **Modifications Made by bjbtlabs:** Digitized, normalized to Unicode NFC, transliterated via SLP1 to IAST, and indexed for offline multi-commentator reading and FTS5 search.

## Scope Separation

This CC BY-SA 4.0 license applies strictly to the adapted CC BY-SA 4.0 textual and lexical database assets hosted in `ayurveda-corpus-data` (the pre-1960 classical commentary print editions listed above are Public Domain). The SutraScan mobile application source code (`com.bjbt.sutrascan`), UI design, artwork, and proprietary study tools by **bjbtlabs** remain separate copyrighted software.