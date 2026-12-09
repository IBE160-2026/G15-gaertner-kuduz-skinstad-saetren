# Tidsløp i testen for sesjonsbytte

## 2026-12-09 kl. 18:45 — Ragnhild

### Oppgave
Komponenttesten «forsinket svar etter sesjonsbytte vises aldri» feilet én gang i
[hardt-mellomrom-enheter](963-2026-12-09-18-06-49-hardt-mellomrom-enheter.md).
Ragnhild spurte om økten hadde påvirket testen og hva som kunne gjøres, og ba om
retting på `main`.

### Plan
- Prøve å framkalle feilen, også under full CPU-belastning.
- Lese testen og panelkoden for mulige tidsløp.
- Rette testen og vise rettingen med mutasjoner.

### Resultat
- Feilen lot seg ikke framkalle (0 av 12 hele kjøringer, 0 av 8 under belastning).
  Økten har trolig ikke påvirket testen. Den er fra `7baa427` og bruker ingen
  endrede tekster.
- Sannsynlig årsak: testen byttet sesjon i luka mellom at «Henter …» vises og at
  panelet ber om forklaringen.
- Rettet i `frontend/tester/komponenter/avveining.test.tsx`: venter på kallet før
  sesjonsbyttet, og `forsinkFørste` gir en tydelig feilmelding. Committet på `main`
  i `08633d9` med KI-logg
  [docs/ki-logg/2026-12-09-tidslop-test-sesjonsbytte.md](../../docs/ki-logg/2026-12-09-tidslop-test-sesjonsbytte.md).
- 52/52 modultester og 147/147 komponenttester bestått. Med 30 ms forsinket kall
  feiler den gamle testen, og den nye består. Uten sesjonssjekk etter svaret blir
  testen rød gjennom fellessjekken for uventede kall i `oppsett.ts`, ikke gjennom
  sin egen `queryByText`-kontroll.

### Åpne punkter
Ingen.
