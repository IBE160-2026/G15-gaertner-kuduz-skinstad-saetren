# Gjennomgang av egne åpne punkter

## 2026-12-02 kl. 10:19 — johagartnerHiMolde

### Oppgave
Johan ba om en gjennomgang av alle sine åpne punkter, og om å lukke dem som nå står i den
felles sjekklisten for innlevering. Han presiserte at han er ansvarlig for å sende
API-nøkkelen, at det ikke finnes noen innsending (faglærer henter hele prosjektet fra
repoet, så bare nøkkelen leveres utenom), og at de siste punktene ikke trenger fast
ansvarlig.

### Plan
- Gå gjennom de 16 åpne punktene i `issues.md` mot `docs/innlevering/sjekkliste-live-ki.md`
  etter Ragnhilds utvidelse 2026-12-02 (`104bca3`).
- Rette sjekklisten og dokumentene som forutsatte en innleveringstekst: AV-21 i
  referatet, `deferred-work.md` og merknaden under story 5.8 i `epics.md`.
- Lukke overførte og løste punkter, og legge frem de som gjenstår.

### Resultat
- `docs/innlevering/sjekkliste-live-ki.md`: ny innledning om at det ikke er noen
  innsending, og at «innleveringscommiten» er siste commit på `main` før 2026-12-15.
  «Ansvarlig: ______» er fjernet fra de felles punktene. «I innleveringsteksten» er
  erstattet av «Nøkkelen til sensor» (send på e-post og Teams, stopp utviklingsbruken
  ved fristen, med meldingstekst uten relative lenker). Punktet om refleksjonsrapporten
  sier at nøkkeltallene fra 23.11 må oppdateres.
- `docs/beslutninger/avklaringspunkter.md`: AV-21 i §2 presisert, ny dato-oppføring
  2026-12-02 i §11 og en presiseringslinje i dokumenthodet. Vedtaket er ellers uendret.
  Akseptkriteriene i 5.8 er ikke skrevet om, men «innleveringsteksten» leses som
  meldingen med nøkkelen.
- `deferred-work.md` (begge 5.8-punktene) og merknaden under 5.8 i `epics.md` sier det
  samme.
- `issues.md`: 7 punkter lukket (5 overført til sjekklisten, 1 løst av Ragnhild, 1
  bortfalt etter Johans avgjørelse om ansvarlige). Punktet om at de andre krysser av,
  er delvis løst (Ragnhild har gjort det). 9 punkter står åpne. Ingen av dem hindrer
  innleveringen.
- Dokumentendringene ble ikke committet i første runde, bare loggfilene.

**Oppfølging samme økt:** Johan godkjente anbefalingene for de åtte gjenstående
punktene. Ført inn slik:
- Bårds to refleksjonsspørsmål besvares i refleksjonsrapporten: lagt inn i punktet om
  rapporten i sjekklisten, og stoffgrunnlaget §7 viser dit.
- At en lagret tolkning gjelder etter bytte av modell, er ny kjent begrensning i
  stoffgrunnlaget §6.1.
- At etikettene i `tekster.ts` ikke er testbundet til `PREFERANSEPOENG`, er ny kjent
  gjeld i `deferred-work.md`.
- S2 og S3 er besvart («ikke endret i v1») i retroen for epic 5, §14 i referatet og
  stoffgrunnlaget §6.1.
- Lukket uten dokumentendring: modellanbefalingen (bortfalt), nøkkelen for 5.9 i
  sprintstatus (bortfalt), Kims ettergjennomgang av PR #37 og fokus etter 404 (står
  allerede i `deferred-work.md`).
- Det siste punktet, at Kim og Mithad krysser av sine løste punkter, er også lukket:
  hver enkelt har ansvar for egne punkter og er klar over det (Johan). Ingen punkter
  står åpne i `issues.md`.
- Dokumentendringene er committet på `main` og pushet sammen med loggene.

### Åpne punkter
Ingen nye. Åpne punkter fra tidligere økter står i `issues.md`.
