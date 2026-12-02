# Status og lukking av punkter

## 2026-12-02 kl. 09:46 — Ragnhild

### Oppgave
Ragnhild ville vite hva som gjenstår i prosjektet etter pullen 2026-12-02. Deretter ba hun om å få lukket punktene i sin egen `issues.md` som er dokumentert løst. Johan hadde bedt om det samme i [sluttspurt-rydding](../johagartnerhimolde/964-2026-11-29-10-50-57-sluttspurt-rydding.md).

### Plan
- Lese ikke-ferdige punkter i `sprint-status.yaml`, de åpne punktene i alle fire `issues.md` og de siste punktene i `deferred-work.md`.
- Kontrollere hvert av de 12 åpne punktene i egen `issues.md` mot sprintstatus, beslutningsreferatet, GitHub-PR-er, git-historikken, `ARCHITECTURE-SPINE.md`, `docs/testing.md` og sjekklisten for live KI.
- Lukke bare punkter med en kilde som kan etterprøves.

### Resultat
Status per 2026-12-02: alle stories er ferdige (5.8 og 5.9 er `done`). Det som gjenstår:
- refleksjonsrapporten
- T6 (innlevering med sensornøkkel, nøkkelsjekk og test fra ren klone)
- E-02-sammenligningen med proposalen
- den samlede manuelle kontrollen før innlevering etter `docs/innlevering/sjekkliste-live-ki.md`

Den foreslåtte fristen er 2026-12-15 (Johannes).

Lukket i `issues.md` (4 av 12):
- **Spinen om runtime-logging:** løst av T1 i retroen for epic 5 (`done` 2026-11-28, `ARCHITECTURE-SPINE.md` Deferred og Consistency Conventions).
- **Ta opp sensornøkkelen (ÅB-8):** løst ved AV-21 2026-11-28.
- **PR for 5.8 ikke åpnet:** løst, PR #41 er godkjent av Mithad og merget 2026-11-23.
- **Brutt lenke i `til-sensor-innlogging.md`:** bortfalt, filen er slettet i `b664432`.

Etter avgjørelse fra Ragnhild er også punktet om å si fra til Kim om INFO-meldingen for demo lukket, fordi PR #38 er merget.

To punkter er overført til `docs/innlevering/sjekkliste-live-ki.md` og lukket, slik at de samles i den siste kontrollrunden:
- Nøkkelsjekk i PowerShell står nå under «Sjekk git-historikken for nøkler», med eget felt for operativsystem og skall.
- Farger og fokusramme for redigering i 5.9 er nytt underpunkt under «Test fra en ren klone». «Endret grunnlag» i to faner sto der fra før under T4.

Etter Ragnhilds ønske er også resten av punktene, som gruppa har felles ansvar for, flyttet til sjekklisten. Sjekklisten har fått tittelen «Sjekkliste for innlevering: live KI for sensor (story 5.8) og andre oppgaver». Filnavnet er det samme.
- **Live-kontroll av terminalfremdriften:** står nå under live-punktet i «Test fra en ren klone».
- **Refleksjonsrapporten, septemberpromptene og samarbeidsverktøyene:** står i den nye seksjonen «Andre oppgaver før innlevering».
- **Git Bash-testen av `read -rs`:** står i samme seksjon.
- **Innleveringsoppgavene for 5.8:** sto allerede i sjekklisten og følges opp som T6.

ÅB-8-punktet fikk en «løst»-merknad tidligere i økten, men ble ikke krysset av. Det er rettet. Ingen punkter står åpne i `issues.md`.

Søk etter promptene fra planleggingen i september:
- **Lokale Claude Code-økter:** den eldste økten på Ragnhilds Mac er fra 2026-11-21. Claude Code sletter økter som er eldre enn 30 dager, så øktene fra september finnes ikke lenger.
- **Chathistorikk:** Ragnhild har ingen chatlogger fra september, heller ikke fra arbeidet med epics og stories 29.09 (`9e810ba`, `c48e044`).
- **Repoet:** promptene ligger ikke der. Planleggingsmappene har memlog-filer, som er sammendrag av stegene og beslutningene.
- **Videre:** i refleksjonsrapporten vises det til memlog-filene, og det står ærlig at promptene fra september ikke ble lagret. Kim, Johannes og Mithad kan fortsatt sjekke sin egen historikk. Punktet står i sjekklisten for innlevering.

### Åpne punkter
Ingen nye. Åpne punkter fra tidligere økter står i `issues.md`.
