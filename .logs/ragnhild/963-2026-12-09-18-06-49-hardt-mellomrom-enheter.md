# Hardt mellomrom mellom tall og enhet

## 2026-12-09 kl. 18:06 — Ragnhild

### Oppgave
I avveiningspanelet kunne enheten havne alene på neste linje («natt 2» og så «t»).
Ragnhild ba først om omfanget, deretter om retting for alle tall med enhet, og om
at testene ble tilpasset uten å svekke kontrollen. Gruppa vurderte også å skjule
fordelingen på kveld, helg og natt. Det ble ikke gjort, fordi fordelingen er
vedtatt i PRD §4.3, UX-DR28 og story 4.5, 4.7 og 5.3.

### Plan
- Bytte vanlig mellomrom med hardt mellomrom (NBSP) mellom tall og enhet i
  `tekster.ts`, `Avveiningspanel.tsx` og `Kostnadsvisning.tsx`.
- Tilpasse testene med en hjelper som bare gjelder forventet tekst, og gjøre
  `textContent`-kontrollene strengere, slik at de krever NBSP.
- Kjøre bygg og hele testsuiten, vise en mutasjon og kontrollere den bygde appen.

### Resultat
- Endret: `frontend/src/tekster.ts` (ny `NBSP`, åtte tekstmaler),
  `komponenter/Avveiningspanel.tsx`, `komponenter/Kostnadsvisning.tsx`,
  `tester/komponenter/hjelpere.ts` (`somSammenlignet`), `kandidatflate.test.tsx`
  og `avveining.test.tsx` (blant annet en ny NBSP-kontroll for faktalinjene i panelet).
- Bygg grønt. 52 av 52 modultester og 147 av 147 komponenttester bestått.
- Mutasjon: vanlig mellomrom foran «t» etter «natt» gir seks røde komponenttester.
- Den bygde appen har NBSP (`c2 a0`) foran enhetene.
- KI-logg: [docs/ki-logg/2026-12-09-hardt-mellomrom-enheter.md](../../docs/ki-logg/2026-12-09-hardt-mellomrom-enheter.md).
- Kodeendringene er ikke committet. Ragnhild velger mellom `main` og branch.

### Åpne punkter
- Visuell kontroll i nettleser i et smalt vindu: enheten skal ikke stå alene i
  avveiningspanelet, ulempekolonnen, kostnad og timebelastning. Ingen nettleser
  kunne styres i økten.
- Komponenttesten «forsinket svar etter sesjonsbytte vises aldri» feilet én gang
  i en hel kjøring, men besto i fem senere kjøringer. Den kan være ustabil.
