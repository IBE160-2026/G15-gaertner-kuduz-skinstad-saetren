# Sensorgjennomgang av README og omfanget av vaktvalget

## 2026-12-14 kl. 21:11 — johagartnerHimolde

### Oppgave
Johannes gikk gjennom README som sensor: installasjon, testdata, live KI og frontend.
Deretter ba han om en kritisk kontroll av to spørsmål mot dokumentasjonen. Skal
turnusansvarlig kunne velge en person eller en bemannet vakt fra vaktlisten og finne
erstattere? Og stemmer det med planen at bare to vakter mangler bemanning?

### Plan
- Veiledning steg for steg etter README, i arbeidsmappa og ikke i en ren klone, med live
  KI før demo-modus.
- Kontroll mot den godkjente proposalen (`ee6d798`), `product-brief.md`, PRD (UJ-1,
  FR-1, §4.2, §5), epics (story 1.2, 1.5 og 1.6), EXPERIENCE.md, addendum §3,
  avklaringspunktene (AV-07, OP-01, KS-04, P-08), spesifikasjonene for 1.6 og P-08,
  `testdata.py` og `e-02-proposal-sammenligning.md`.

### Resultat
- **Flyten virket.** Testdata, live backend og frontend virket. Johannes sjekket flyten
  og fant den tilfredsstillende. Varselet fra `npm audit` (Vite 8.3.x, seks varsler
  samlet) er det samme som Johannes vurderte 2026-11-14 (referatet linje 809). Det er
  ikke nytt.
- Én pip-feil skyldtes en avkuttet kommando ved kopiering, ikke README.
- **Spørsmål 1: velge en bemannet vakt eller en person.** Dette er ikke et krav, og det er
  eksplisitt avgrenset bort:
  - Story 1.6: en bemannet vakt har ingen «Velg vakt»-knapp, og direkte URL gir 404.
  - EXPERIENCE.md: knappen er eneste vei inn.
  - Story 1.5: «Se detaljer» er fjernet fordi ingen FR beskriver det.
  - Proposal og brief bruker «vakten som må bemannes på nytt».
  - OP-01: ingen fraværsmodell.

  Implementasjonen følger kontraktene.
- **Svakhet i dokumentasjonen.** Ingen ikke-mål sier at markering av vakt som ubemannet
  eller registrering av sykemelding er utenfor v1. I UJ-1 «får Kari beskjed» om
  sykemeldingen, men appen har ingen vei for å registrere den. Markeringen finnes bare i
  `MANGLER_BEMANNING` i `testdata.py`. FR-1 er formulert løsere («velge én Vakt fra en
  eksisterende Turnus») enn story 1.6.
- **Spørsmål 2: to ubemannede vakter.** Dette stemmer:
  - Story 1.2 krever minst #4127, med gyldige kandidater, og minst #4189, uten gyldige.
  - AV-07 vedtok faste seeddata med fasit for nettopp disse to.
  - KS-04 godkjente datadekningen for dem.

  Konsekvens: etter godkjenning av #4127 må testdataene lastes på nytt for å teste
  hovedflyten igjen. README sier dette.
- **Nytt funn.** README (linje 193–194) beskriver meldingen om manglende turnusgrunnlag
  (datafeil) som noe brukeren kan se. Ingen vakt sensor kan velge, gir datafeil:
  #4261–#4265 er bemannet og gir 404 i brukergrensesnittet. Datafeilvisningen ble
  kontrollert med en manuelt markert vakt i en egen database (`kontroll.md:141`).
  EXPERIENCE.md sitt edge case for #4261–#4265 kan heller ikke nås i appen.
- Ingen filer i prosjektet ble endret.

### Åpne punkter
- README «Slik bruker du appen» (linje 193–194) antyder at sensor kan se datafeil, men
  ingen valgbar vakt gir datafeil. Vurder å si at tilstanden dekkes av tester (P-08) og
  ikke av testdataene.
- Det står ikke uttrykkelig i noe ikke-mål at registrering av fravær eller markering av
  vakt som ubemannet er utenfor v1. Vurder én setning i README eller PRD §5 før fristen.
