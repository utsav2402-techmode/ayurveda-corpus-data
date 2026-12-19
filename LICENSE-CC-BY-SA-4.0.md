# Classical Corpus & Sanskrit Dictionary License (CC BY-SA 4.0)

The compiled SQLite database releases hosted in this repository (`ayurveda_prod.db` Wave 2 additions and `sanskrit_dict.db`) are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**:  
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

## Scope Separation

This CC BY-SA 4.0 license applies strictly to the adapted textual and lexical database files hosted in `ayurveda-corpus-data`. The SutraScan mobile application source code (`com.bjbt.sutrascan`), UI design, artwork, and proprietary study tools by **bjbtlabs** remain separate copyrighted software.