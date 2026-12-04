# Refleksjonsrapport: Ragnhilds punkter

## 2026-12-02 kl. 12:23 — Ragnhild

### Oppgave
Ragnhild begynner på sine punkter i refleksjonsrapporten, etter forslaget til fordeling hun har sendt gruppa: 7.5 spm. 1 (taket på 300 Ulempepoeng), 3.1 utfordring A (tid og sommertid), 4.2 begrensninger, 5.3 læring, 5.5 datasikkerhet og 6.2 standarder. Refleksjonen skal være hennes egen. Agenten samler fakta, kontrollerer og foreslår språk.

### Plan
- Lese `docs/emne/refleksjonsrapport.md` og `refleksjonsrapport-stoffgrunnlag.md` og kartlegge stoffet for hvert punkt.
- Ett punkt om gangen, og 7.5 først. Fakta hentes fra K-01, AV-07, KI-loggen `docs/ki-logg/2026-11-02-ab-3-ulempebelastning.md`, `scripts/ulempe_regneeksempler.py` og `backend/tester/regelmotor/test_ulempebelastning.py`.
- Ragnhild skriver svaret. Agenten kontrollerer fakta og foreslår små språkendringer uten å endre meningen.

### Resultat
- Skriptet er kjørt (profil E gir 182 p), og summen er kontrollert for hånd: 4 × 7 + 2 × 21 + 2 × 16 + 2 × 17 + 2 × 23 = 182.
- Funn: ingen test sammenligner regneeksemplene i skriptet med domenekoden fra story 4.7. Domenetesten kontrollerer taket separat (100 natttimer gir 300 p og score 0).
- AV-07 kontrollert: fasiten skal være «forhåndsberegnet» og ikke kopieres fra programresultatet. Det stemmer med Ragnhilds tekst.
- 7.5 spm. 1 i `docs/emne/refleksjonsrapport.md` er fylt ut med Ragnhilds tekst («Skrevet av Ragnhild Sætren»). Agenten foreslo endringene og Ragnhild godkjente dem: flyttet én setning, la til AV-07, skrev «Ulempepoeng» og satte inn regnestykket 151/136. Rapportendringen er ikke committet.
- 3.1 utfordring 1 (tid og sommertid) er fylt ut. Fakta kommer fra KI-loggene for 1.2, 2.2, 2.3 og 2.4 (03.11 og 11.11). Refleksjonen er Ragnhilds. Agenten skrev setningene om problem og løsning og de to første setningene under «KI sin rolle», med kilde, og Ragnhild godkjente dem. Rapportendringen er ikke committet.
- 6.2 er fylt ut. Agenten kontrollerte de seks eksemplene i stoffgrunnlaget 6.2 mot KI-loggene, og alle stemmer. At Ragnhild testet fra en ren klone, er bekreftet i hennes logg 991 og OP-05. Teksten er Ragnhilds. Agenten la til Node-eksempelet (alfaversjon i CI, `2026-11-08-ci-backend-tester.md`) og «der alle testene ble bestått», og Ragnhild godkjente det.
- 5.5 er fylt ut med Ragnhilds tekst. Agenten la til «Filene inneholdt ingen hemmeligheter» (fra commit `e759d41`) og setningen om AV-21, og byttet «Claude» med «KI-agenten», fordi `e759d41` ikke sier hvilken agent som laget Playwright-filene. Ragnhild godkjente endringene. Kontrollert i koden (`backend/adaptere/ki/openrouter.py`): tolkningen sender bare preferanseteksten, og avveiningen sender bare kandidat-ID, plass og poeng, ikke navn. Ingen test sjekker eksplisitt at navn aldri sendes i avveiningskallet.
- 4.2 er fylt ut med Ragnhilds tekst. PR #16-funnet er kontrollert i `2026-11-12-godkjenningsflaten.md` («Retting etter PR-gjennomgang»). Agenten hadde først skrevet at Ragnhild oppdaget at ulempeforslaget ville fjerne preferansen. Loggene viser at Claude oppdaget det, og det ble rettet før teksten ble lagt inn. Hvem som laget forslaget 40/35/25 (time/ulempe/kostnad), står ikke i repoet, og Ragnhild husker det ikke. Teksten er derfor nøytral. Spørsmålet om KI hindret læring er utsatt til 5.3.
- 5.3 er fylt ut med Ragnhilds tekst og svarer også på spørsmålet fra 4.2 om KI hindret læring. Agenten gjorde bare språkrettinger og snudde én setning, slik at den ikke gjentar 4.2. Ingen tillegg. Alle seks punktene er dermed ferdige. Etter Ragnhilds ønske er `docs/emne/refleksjonsrapport.md` ikke committet.
- **Omarbeidet til gruppetekst.** Ragnhild påpekte at malen er en gruppesrapport uten «Skrives av»-felt. Feltene ble lagt til i skjelettet (`7a29a52`), og bare 7.4 er individuell. Agenten skrev først forslagene rett inn i filen i stedet for å vise dem. Ragnhild stoppet det, og ingenting ble endret (lagret som tilbakemelding i minnet). Deretter ble forslagene vist i chat, ett om gangen, og godkjent:
  - 3.1, 4.2, 5.3, 5.5, 6.2 og 7.5 er skrevet om til vi-form. Ragnhild er nevnt med navn der det forklarer hvem som gjorde hva (6.2, 5.5, 4.2 og 7.5). Setningen om henne er tatt ut av problemet i 3.1.
  - Det personlige er samlet i hennes del av 7.4, med hennes egne formuleringer.
  - Merknaden «Til gruppa» i 4.2 og 5.3 ber medlemmene med programmeringsbakgrunn legge til sin erfaring.
  - Alle «Skrevet av Ragnhild Sætren» og alle 20 «Skrives av: ______» er fjernet. Stoffhenvisningene er beholdt, og kommentaren øverst er oppdatert.
- `docs/emne/refleksjonsrapport.md` er fortsatt ikke committet.
- Rapporten er committet i `0b31635` og pushet.
- **Fire nye punkter i gruppetekst (vist i chat og godkjent før de ble lagt inn):**
  - 2.2: samarbeid (Teams-møter og -chat, GitHub og brancher, sesjonslogg) og opplevelsen av arbeidsformen med KI-agenter.
  - 3.2: flettekonflikter, avhengige stories (1.2 og 4.7), operativsystemer (`npm` i PowerShell) og justerte regler (AV-08).
  - 4.1: effektivitet (30 stories og 1 144 tester på omtrent seks uker), læring og kvalitet, med innloggingseksempelet (25 funn, 13 rettet).
  - 5.2: KI-logger, sesjonslogger, merking av commits og merkingen av KI-tekst i appen (`frontend/src/tekster.ts:166-174`).
  - Agenten kontrollerte tallene: 945 + 52 + 147 tester, innlogging 25/13/1/11, vaktoversikt 10 mangler, 546 av 865 commits merket med Claude og 59 KI-logger.
  - Disse endringene er ikke committet.
- 2.4 (KI i planleggingen) er lagt inn i rapporten. Funnet om når kravet om prompter kom: Johannes innførte det i AGENTS.md 23.09 (`98f3536`), men det gjaldt bare kode. Sensorveiledningen kom i repoet 12.10, den første KI-loggen 15.10, og Bårds sesjonslogg-skill 26.10 (`592b8c3`). Sesjonsloggen krever ikke prompter. Ikke committet.
- **PRD §8 avstemt (K-06):** Sensornøkkelen (AV-21) og feilreglene (AV-19) står som avgjort. §8.1 har en statuslinje, og punkt 3–5 er rettet (Epic 3 og 2.6, 5.9 i PR #42, P-13 gjennomført). `updated` er satt til 2026-12-02, og det er ført en linje i PRD-memlogen. I beslutningsreferatet er K-06 oppdatert i tabellen, i oppfølgingen og i §14.2, og øverst. Vurderingsmatrisen og E-02 gjenstår. PRD-en er omtrent 7 300 ord, mot cirka 6 600 da Bård ga tilbakemeldingen. Den er ikke kortet ned, og det er et bevisst valg som tas opp i 7.5 spm. 2. Ikke committet.
- 7.5 spm. 2 (KI-forslag i PRD-en, med ordtallet 6 500 → 7 300), 5.1 (ansvar og eierskap; repoet har ingen lisensfil) og 5.4 (arbeidsmarkedet) er lagt inn som gruppetekst etter godkjenning i chat. Ikke committet.
- 3.1 utfordring 2 (grensen på 20 kall per minutt), 3.3 (KI-spesifikke utfordringer, der D fra stoffgrunnlaget 3.1 brukes) og 6.1 (kodekvalitet og vedlikehold, med en merknad til gruppa) er lagt inn etter godkjenning i chat. Merknaden «Velg 2–3» i 3.1 er fjernet. Ragnhild valgte å holde 3.1 på to utfordringer. Tallene er kontrollert: 63/340 og 218/218 i robusthetstesten, `main.py` er nå 802 linjer, og Haiku tolket «ønsker ikke flere» som `faerre`.
- 2.4 fase 2: «Hvordan vi brukte KI» er erstattet med arbeidsflyten i sju steg (branch, spesifikasjon, implementering, tre gjennomgangsagenter, mutasjon, PR-gjennomgang av et gruppemedlem, KI-logg og sesjonslogg) og Johannes' første prompt til gjennomgangen av PR #34, ordrett, med resultatet. Merknaden er fjernet. Opplevelsen står i 2.2. Ikke committet.
- 4.3, 4.4, 6.3 og 7.1–7.3 er lagt inn som gruppetekst etter godkjenning i chat. 7.1 har lærdommene 1, 2, 4, 7 og 11 fra kandidatlisten, med henvisninger. 6.3 viser til 5.4 for ferdigheter, for å unngå gjentakelse. Committet og pushet sammen med 2.4 fase 2.
- Gruppenavnet i seksjon 1 er rettet fra «G15 – Turnushjelperen» til «G15 – Prompt Patrol» (`9d549d7`, pushet). Seksjon 1 ber om student-ID eller e-post, ikke roller. Agenten hadde skrevet «rolle» i et utkast til Teams-melding, og det er rettet. Ordtellingen viser rundt 6 100 ord uten merknader, mens malen sier 3 000–5 000. Nedkortingen venter til gruppa har gått gjennom teksten. Skjermbildene tas til slutt.
- Observasjon: stoffgrunnlaget 5.5 sier fortsatt at ÅB-8 (sensornøkkelen) er åpen. Den ble avgjort med AV-21 (28.11).

### Åpne punkter
- Ingen av Ragnhilds punkter i refleksjonsrapporten gjenstår (5.3 ferdig 2026-12-02).
- Valgfritt, og gruppa avgjør: en test som viser at domenekoden gir samme Ulempepoeng som regneeksemplene, for eksempel at profil E gir 182 p.

## 2026-12-04 kl. 08:31 — Ragnhild

### Oppgave
Rydde i de åpne punktene om refleksjonsrapporten: tre gruppeoppgaver som ikke kan
lukkes av Ragnhild alene, skal samles til ett oppfølgingspunkt. Punktet om en test av
Ulempepoeng skal lukkes.

### Plan
- Sjekket status i `docs/emne/refleksjonsrapport.md` etter pull til `71c5c28`.
- Samlet punktene i `issues.md` og lukket det om testen etter Ragnhilds avgjørelse.

### Resultat
- Status i rapporten: Mithad og Kim har skrevet refleksjonene sine i 7.4, og Johannes'
  refleksjon er tom. «Skrives av»-feltene finnes ikke lenger. De tre merknadene
  «Til gruppa» (4.2, 5.3, 6.1) står fortsatt.
- Tre punkter (fordeling og 7.4, gruppa leser faktadelene, merknadene «Til gruppa») er
  krysset av og samlet i ett nytt punkt om å sjekke at rapporten er komplett før
  innlevering. Ragnhild følger opp, fordi hun laget skjelettet.
- Punktet om en test av at domenekoden gir 182 Ulempepoeng for profil E er lukket.
  Ragnhild regner med at gruppa ikke gjør flere endringer i applikasjonen før innlevering.
- Mithads eget punkt om tomme felt i seksjon 1 og 8 er ikke tatt med i det nye punktet.

### Åpne punkter
- Før innlevering: sjekk at refleksjonsrapporten er komplett (Johannes' 7.4, faktadelene
  lest, merknadene «Til gruppa» fylt inn og fjernet).
