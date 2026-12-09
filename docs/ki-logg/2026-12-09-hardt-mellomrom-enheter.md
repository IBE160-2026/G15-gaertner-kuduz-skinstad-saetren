# KI-logg: hardt mellomrom mellom tall og enhet

Dato: 2026-12-09. Utført av: Ragnhild Sætren med Claude Code (Claude Opus 5.5).

## Oppgave og prompt

Gruppa så at enheten kunne havne alene på neste linje i avveiningspanelet
(«40 ulempepoeng · Kveld 4 t · helg 15 t · natt 2» og så «t» på egen linje).
Ragnhild sendte et skjermbilde og ba først om å få vite hvor omfattende en
retting var. Deretter ba hun om å

> rett linjebruddet på alle tall med enhet

og senere om å

> rett testene som foreslått, men sørg for at hjelpefunksjonen kun brukes i testene og ikke svekker kontrollen av selve innholdet. kjør hele testsuiten etterpå og sjekk at harde mellomrommene fortsatt kjører som tiltenkt i appen

Etter den første nettlesertesten ba hun om å

> hold natt 2 t samlet, det må gjøres for alle kategoriene

Gruppa vurderte også å skjule fordelingen på kveld, helg og natt for å få
mindre støy. Modellen pekte på at fordelingen er vedtatt i PRD §4.3, UX-DR28,
EXPERIENCE.md og akseptkriteriene i story 4.5, 4.7 og 5.3. Ragnhild valgte å
bare rette linjebruddet.

## Hva modellen leverte

- `frontend/src/tekster.ts`: konstanten `NBSP = "\u00a0"`, brukt mellom tall og
  enhet i `timerIUka`, `kostnadDetalj` (t:min og kr/t), `ulempePoeng`,
  `preferansePoeng`, `ansattMeta` og `kandidatMeta` (år) og poengnavnet
  «i ulempescore». I `ulempeFordeling` står NBSP også etter kategorien, så
  «natt 2 t» holdes samlet.
- `frontend/src/format.ts`: NBSP i vaktens varighet, «(8 t)», i vaktoversikten
  og på godkjenningsflaten.
- `frontend/src/komponenter/Avveiningspanel.tsx`: NBSP foran «t:min», «%»,
  «ulempepoeng» og poengnavnene i retningslinja (for eksempel «84,8
  kostnadspoeng»).
- `frontend/src/komponenter/Kostnadsvisning.tsx`: NBSP foran «kr». Beløpet i
  avveiningspanelet formateres med `Intl` som valuta, og der står det allerede NBSP.
- `frontend/tester/komponenter/hjelpere.ts`: `somSammenlignet`, som bytter bare
  NBSP med vanlig mellomrom i *forventet* tekst til `getByText`. Testing Library
  normaliserer skjermteksten (`\s+` blir til ett mellomrom), men ikke den
  forventede teksten.
- Testene i `kandidatflate.test.tsx` og `avveining.test.tsx` bruker hjelperen der
  de bygger forventet tekst fra TEKSTER. Der testene leser `textContent`
  direkte, krever mønstrene nå `\u00a0`. Det er en strengere kontroll enn før.
  `format.test.mjs` forventer «(8\u00a0t)». Det er en ny forventning i
  `avveining.test.tsx` om NBSP i faktalinjene for timebelastning og ulempe.

Skjermleserteksten «32 timer og 0 minutter i uka» er ikke endret, fordi den er
skjult og ikke brytes visuelt.

## Hva som ble rettet og hvorfor

1. Første versjon av `Avveiningspanel.tsx` mistet mellomrommet etter «·»
   («ulempepoeng ·Kveld»). Redigeringen kuttet et etterfølgende mellomrom. Det ble
   oppdaget fordi en komponenttest ble rød, og så rettet.
2. Modellen antok først at testene ville bestå uendret, fordi Testing Library
   normaliserer mellomrom. Det gjelder bare skjermteksten, så 11 tester feilet.
   Testendringene ble vist og godkjent før de ble gjort.
3. Totalscoren («85,7 poeng») fikk først NBSP. Nettlesertesten viste at
   nummerkolonnen har fast bredde og `overflow-wrap: anywhere`, så ordet ble delt
   som «poe» + «ng». Det var verre enn før. Totalscoren har derfor vanlig
   mellomrom igjen, med en kommentar som forklarer hvorfor.
4. Varigheten «(8 t)» i `format.ts` ble oversett i første runde, fordi enheten
   hentes fra TEKSTER. Nettlesertesten fant den.
5. Poengnavnene i retningslinja («100,0 timebelastningspoeng») ble oversett,
   fordi React rendrer tall, NBSP og navn som separate tekstnoder og den første
   versjonen av nettlesersjekken bare så på én node om gangen. De ble funnet på
   et skjermbilde og rettet. Sjekken ble utvidet til å slå sammen nabonoder.
6. Redigeringsverktøyet skrev noen steder usynlige NBSP-tegn og tegnkoder (som
   `\u00e5` og `Â·`) inn i kilde- og testfiler. Linjene ble skrevet på nytt med
   eksplisitt UTF-8, og filene ble kontrollert for løse NBSP-tegn og «Â».

## Kvalitetssikring

- `npm run build`: grønn. `npm run test`: 52 av 52 modultester og 147 av 147
  komponenttester bestått. I én kjøring tidlig i økten feilet «forsinket svar
  etter sesjonsbytte vises aldri» én gang. Den besto i alle senere kjøringer og
  berører ikke tekstene.
- Mutasjoner i testene, hver tilbakestilt etterpå:
  - `natt ${natt}${NBSP}t` endret til `natt ${natt} t`: seks røde
    komponenttester, blant dem «én forklaring feiler, den andre lykkes …» med
    `expected '40 ulempepoeng · Kveld 4 t · helg 15 …' to match /40\u00a0ulempepoeng · Kveld\u00a04\u00a0t …/`.
  - `natt${NBSP}${natt}` endret til `natt ${natt}`: seks røde komponenttester
    med samme melding.
  - NBSP foran poengnavnet i `Avveiningspanel.tsx` endret til vanlig mellomrom:
    én rød test, `expected '2 960,00 kr ▲ Trekker opp · 84,4 kost…' to contain '▲ Trekker opp · 84,4 kostnadspoeng'`.
- Nettlesertest i hodeløs Chrome 159 mot appen i demo-modus (frontend med
  `npm run dev`, backend med `KI_MODUS=demo`). Et skript i en midlertidig mappe
  utenfor repoet målte linjeposisjonen til hvert tegn i vaktoversikten,
  kandidatlisten med åpent avveiningspanel og godkjenningsflaten, i bredder fra
  1440 til 320 piksler. Skriptet er ikke en del av repoet.
  - Med vanlige mellomrom (koden på `main`) fant det «natt 2» + «t» i 1280
    piksler, «helg 15» + «t» i 768 piksler og «85,7» + «poeng» i alle bredder.
  - Med endringen står ingen enhet alene i noen bredde. Unntaket er de fire
    totalscorene, der bruddet er valgt med vilje. Ord som deles, er de samme før
    og etter endringen (bindestrek og tankestrek, for eksempel «35-timersregelen»),
    og ingen gruppe med hardt mellomrom deles.
- Skjermbilder i 1280, 1024, 768 og 390 piksler er sett over.
