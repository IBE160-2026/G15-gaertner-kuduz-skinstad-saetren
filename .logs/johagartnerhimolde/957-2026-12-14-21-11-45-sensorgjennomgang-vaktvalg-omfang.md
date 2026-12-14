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

## 2026-12-14 kl. 21:16 — johagartnerHimolde

### Oppgave
Johannes ba om de to README-endringene. Han presiserte at gruppa allerede har avklart at
registrering av fravær er utenfor v1 (OP-01). Det sto bare ikke tydelig nok.

### Plan
- Presiser omfanget øverst i «Slik bruker du appen».
- Si at datafeil ikke kan vises med testdataene og er dekket av tester (P-08).

### Resultat
- `README.md`, innledningen til «Slik bruker du appen»: sykemeldingene er lagt inn i
  testdataene. Appen kan ikke registrere fravær eller gjøre en bemannet vakt ledig, fordi
  v1 ikke har noen fraværsmodell (OP-01). Bare vakter som mangler bemanning, kan velges.
- `README.md`, avsnittet om manglende turnusgrunnlag: ingen av de to vaktene gir
  meldingen, så den vises ikke når man prøver appen. Den er dekket av automatiske tester
  (P-08), med lenke til `docs/testing.md`.
- Påstandene er kontrollert mot story 1.6 (bemannet vakt gir 404 og har ingen knapp),
  mot `MANGLER_BEMANNING` i `testdata.py` (begge vaktene har grunnen «sykemeldt») og mot
  P-08 i `docs/testing.md`.
- Etterpå ba Johannes om å fjerne «(valgfritt)» fra overskriften i steg 3, «Legg inn
  API-nøkkel». Gruppa ønsker at sensor tester live, og demo-modus er en reserve.
  Ankerlenkene i README («Forutsetninger») og i `docs/innlevering/sjekkliste-live-ki.md`
  er oppdatert til `#3-legg-inn-api-nøkkel`. Den gamle overskriften i logg 958 er
  historikk og står uendret.
- Committet og pushet til `main` etter Johannes' ønske.

### Åpne punkter
- «Forutsetninger» i README sier fortsatt «Ingen API-nøkkel er nødvendig. Uten nøkkel
  kjører appen i demo-modus …», og brief og PRD omtaler demo-modus som standard for
  sensor (brief linje 140). Det står i motsetning til ønsket om at sensor skal teste
  live. Vurder om teksten bør gjøre live til hovedveien og demo-modus til reserve.

## 2026-12-14 kl. 21:30 — johagartnerHimolde

### Oppgave
Johannes ba om at «Forutsetninger» i README skrives om, slik at live KI er hovedveien og
demo-modus er løsningen når live ikke virker.

### Plan
- Erstatt punktet «Ingen API-nøkkel er nødvendig» med to punkter: først nøkkelen for
  live, deretter demo-modus som reserve.

### Resultat
- `README.md`, «Forutsetninger»: første punkt er nå en OpenRouter-nøkkel for live KI
  (egen nøkkel, lav kostnad, lenke til steg 3). Andre punkt sier at demo-modus kan brukes
  når live ikke virker: backend startes uten nøkkel (lenke til «Feilsøking»), og svarene er
  laget på forhånd med samme modell, uten betalte kall.
- Teksten er kontrollert mot «Feilsøking». Appen bytter ikke selv til demo-modus ved feil
  nøkkel, så teksten sier at backend må startes uten nøkkel. Steg 4 («Uten API-nøkkel
  skriver backend …») og avsnittet «KI: demo-modus eller live» beskriver fortsatt riktig
  hvordan appen oppfører seg, og er ikke endret.
- Brief linje 140 er ikke endret. Den beskriver en egenskap i omfanget, at appen kan starte
  i demo-modus, og ikke hvilken vei sensor bør velge.
- Committet og pushet til `main`.

### Åpne punkter
Ingen.

## 2026-12-14 kl. 21:43 — johagartnerHimolde

### Oppgave
Johannes ba om en kontroll av lenkene i README på GitHub og av testene. Deretter ba han
om at vurderingsmatrisen og E-02 får et tillegg om dagens endringer, og at det committes
og pushes.

### Plan
- Hente README slik GitHub viser den fra `main` (contents-API med HTML-visning), og
  kontrollere ankere og filstier mot overskriftene og `git ls-files`.
- Kjøre pytest, `npm run build` og `npm run test`, og lese CI-statusen på `main`.
- Bruke E-02s kriterium for senere endringer på commitene etter `076b959`.

### Resultat
- **Lenker:** Alle 34 lenkene i README traff. Ankrene `#3-legg-inn-api-nøkkel`,
  `#feilsøking` og `#2-last-testdata-og-velg-passord` finnes i GitHubs visning.
  `docs/teknisk-referanse.md#ki-integrasjonen` og ankeret fra sjekklisten for live KI
  traff også, og openrouter.ai svarte 200. Markdown-API-et lager ikke anker-id-er og ble
  derfor ikke brukt.
- **Tester på `fe5c4e4`:** Backend ga 945 av 945, frontend 52 av 52 og 151 av 151, og
  bygget gikk gjennom. Alle tre CI-workflows var grønne.
- **E-02:** Etter `076b959` er backend, frontend, `.github` og `scripts` uendret
  (`git diff`). `12f7dad` endret installasjonsstegene og krever derfor ny kontroll etter
  E-02. Kims prøve fra en ren kopi av `ca5a0d1` dekker den.
- `docs/emne/vurderingsmatrise.md` og `docs/emne/e-02-proposal-sammenligning.md` har
  fått avsnittet «Oppfølging 2026-12-14, kveld» med lenke til begge sesjonsloggene.
  Tabellen i matrisen er ikke endret.
- Committet og pushet til `main`.

### Åpne punkter
Ingen.
