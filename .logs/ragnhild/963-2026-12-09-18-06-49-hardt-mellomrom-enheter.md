# Hardt mellomrom mellom tall og enhet

## 2026-12-09 kl. 18:06 — Ragnhild

### Oppgave
I avveiningspanelet kunne enheten havne alene på neste linje («natt 2» og så «t»).
Ragnhild ba først om omfanget, deretter om retting for alle tall med enhet, om at
testene ble tilpasset uten å svekke kontrollen, og om at «natt 2 t» holdes samlet
for alle kategoriene. Hun installerte Chrome, slik at rettingen kunne kontrolleres
i nettleser og README-bildene tas på nytt. Gruppa vurderte også å skjule
fordelingen på kveld, helg og natt. Det ble ikke gjort, fordi fordelingen er
vedtatt i PRD §4.3, UX-DR28 og story 4.5, 4.7 og 5.3.

### Plan
- Bytte vanlig mellomrom med hardt mellomrom (NBSP) mellom tall og enhet, og
  etter kategorien i ulempefordelingen.
- Tilpasse testene med en hjelper som bare gjelder forventet tekst, og gjøre
  `textContent`-kontrollene strengere, slik at de krever NBSP.
- Kjøre bygg og hele testsuiten, vise mutasjoner, og måle linjebrudd i hodeløs
  Chrome i flere bredder, før og etter endringen.

### Resultat
- Endret: `frontend/src/tekster.ts`, `format.ts`,
  `komponenter/Avveiningspanel.tsx`, `komponenter/Kostnadsvisning.tsx`,
  `tester/komponenter/hjelpere.ts` (`somSammenlignet`), `kandidatflate.test.tsx`,
  `avveining.test.tsx` og `tester/format.test.mjs`.
- Totalscoren («85,7 poeng») har vanlig mellomrom med vilje. Med NBSP ble ordet
  delt som «poe» + «ng» i nummerkolonnen, som har fast bredde.
- Bygg grønt. 52 av 52 modultester og 147 av 147 komponenttester bestått. Tre
  mutasjoner ga røde tester.
- Chrome 159, hodeløst, demo-modus, 1440–320 piksler: ingen enhet står alene og
  ingen gruppe med NBSP deles. Før endringen ble «natt 2» + «t» og «helg 15» + «t»
  brutt.
- Lokal database lastet på nytt med testdata (gjelder bare Ragnhilds maskin).
- KI-logg: [docs/ki-logg/2026-12-09-hardt-mellomrom-enheter.md](../../docs/ki-logg/2026-12-09-hardt-mellomrom-enheter.md).
- Nye README-bilder er tatt, men ligger foreløpig utenfor repoet og venter på
  Ragnhilds godkjenning.
- Kodeendringene er ikke committet. Ragnhild velger mellom `main` og branch.

### Åpne punkter
- Bytte README-bildene `docs/figurer/kandidatliste-4127.png` og
  `avveining-4127.png`. Det gamle avveiningsbildet viser selve feilen.
- Komponenttesten «forsinket svar etter sesjonsbytte vises aldri» feilet én gang
  i en hel kjøring, men besto i alle senere kjøringer. Den kan være ustabil.
