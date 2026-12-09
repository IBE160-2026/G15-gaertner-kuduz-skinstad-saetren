# KI-logg: tidsløp i testen «forsinket svar etter sesjonsbytte vises aldri»

Dato: 2026-12-09. Utført av: Ragnhild Sætren med Claude Code (Claude Opus 5.5).

## Oppgave og prompt

Under arbeidet med harde mellomrom (se
[2026-12-09-hardt-mellomrom-enheter.md](2026-12-09-hardt-mellomrom-enheter.md))
feilet komponenttesten «forsinket svar etter sesjonsbytte vises aldri» én gang i
en hel kjøring og besto i alle senere kjøringer. Ragnhild spurte om økten hadde
påvirket testen og hva som kunne gjøres, og ba deretter om å

> rett testen og commit på main

## Hva modellen fant

- Feilen lot seg ikke framkalle: 0 feil i 12 hele kjøringer av komponenttestene,
  og 0 feil i 8 kjøringer av testfila med alle seks kjernene i full belastning.
  Feilmeldingen fra den ene feilen ble ikke lagret.
- Testen og koden den tester er fra story 5.3 (`7baa427`, 2026-11-21) og er ikke
  endret i dag. Testen bruker ingen av tekstene som ble endret. Økten har derfor
  trolig ikke påvirket den.
- Sannsynlig årsak er et tidsløp i testen. Den venter på «Henter …» og bytter så
  sesjon. «Henter …» vises før panelet ber om forklaringen. Byttes sesjonen i
  den luka, sender panelet aldri kallet. Det er riktig oppførsel av appen, men da
  har ikke `forsinkFørste` noe svar å sende, og testen krasjer
  («send is not a function»).

## Hva modellen leverte

Bare `frontend/tester/komponenter/avveining.test.tsx`:

- Testen venter med `waitFor` til forklaringen faktisk er bedt om
  (`kallTil(fetch, forklaring(JONAS))` er 1), før sesjonen byttes.
- `forsinkFørste` gir en tydelig feilmelding hvis testen sender svaret før appen
  har bedt om det, i stedet for «send is not a function». Mange tester i fila
  bruker hjelperen.

## Kvalitetssikring

- `npm run build` er grønn. 52 av 52 modultester og 147 av 147 komponenttester
  består.
- Luka finnes: Med `setTimeout(last, 30)` i stedet for
  `Promise.resolve().then(last)` i `Avveiningspanel.tsx`, altså at panelet ber
  om forklaringen 30 ms senere, består den nye testen. Uten den nye ventingen
  feiler testen med
  `Error: GET /api/vakter/4127/kandidater/6/avveining er ikke kalt ennå, så det forsinkede svaret kan ikke sendes.`
- Hva testen kontrollerer: Med `if (aktiv) settSvar(...)` i stedet for
  `if (gjelder()) settSvar(...)`, altså uten sesjonssjekk etter svaret, blir
  testen rød. Den blir det gjennom fellessjekken i `tester/komponenter/oppsett.ts`:
  `kall uten svar satt opp i testen … "GET /api/vakter/4127/kandidater/6/avveining"`.
  Testens egen kontroll (`queryByText("Svar fra gammel sesjon.")` er `null`)
  består likevel. Panelet tegnes på nytt med ny sesjon og henter på nytt, så det
  gamle svaret er erstattet før kontrollen. Slik var det også før denne
  endringen.
- Alle mutasjoner er tilbakestilt. Siden den opprinnelige feilen ikke lot seg
  framkalle, er det ikke bevist at rettingen fjerner den. Det er vist at luka
  er stengt.
