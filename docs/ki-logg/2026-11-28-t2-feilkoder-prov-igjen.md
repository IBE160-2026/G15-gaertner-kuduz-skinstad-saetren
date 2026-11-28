# KI-logg: T2 – feilkoder ved «Prøv igjen»

Dato: 2026-11-28. Koden er skrevet av Claude (Sonnet 5) i Claude Code for Mithad
Kuduz, direkte på `main` (ikke i egen branch, se Kvalitetssikring).

## Oppgave og prompt

Oppgaven kommer fra retrospektivet for epic 5 (`epic-5-retro-2026-11-28.md`,
funn R2, tiltak T2):

> T2: «Prøv igjen»: vis 409 `tolkning_paagar`/`ikke_feilet` og 503
> `ki_utilgjengelig` som melding ved raden og hent listen på nytt, i stedet for
> å erstatte tabellen. Komponenttest med `test.each` over de tre kodene.

Brukeren valgte dette punktet eksplisitt blant de fem åpne tiltakene (T2–T6) via
et spørsmål med svaralternativer, ordrett:

> T2: Feilkoder for «Prøv igjen»

## Hva som var galt (R2 i retroen)

`provPreferanseHandling` i `frontend/src/komponenter/Kandidatflate.tsx` sendte
*hver* feil fra `POST …/preferanse` til `setTilstand(tilstandFraFeil(feil))`,
som erstatter hele rangeringstabellen med et feilpanel. Det er riktig for en
reell feil (nettverksfeil, 401, 500), men 409 `tolkning_paagar` (en annen
tolkning pågår allerede), 409 `ikke_feilet` (preferansen er endret siden
visningen) og 503 `ki_utilgjengelig` (KI er av) er forventede, forbigående
tilstander — oppstartstråden og «Prøv igjen» deler faktisk lås
(`main.py:486`, `:668`). Konsekvensen var at brukeren mistet hele oversikten
over kandidatene for en tilstand som ikke er en feil i vanlig forstand.

## Leveranse

- **`frontend/src/komponenter/Kandidatflate.tsx`**, `provPreferanseHandling`:
  omstrukturert med et indre try/catch om selve `provPreferanse()`-kallet, etter
  samme mønster som `lagrePreferanseHandling` (story 5.9) bruker for 422/404.
  Er feilen en `ApiFeil` med status 409 eller 503, vises `feiltekst(feil.kode)`
  både i statuslinjen og ved raden (`radmelding`), og listen hentes på nytt med
  `hentKandidater` — tabellen erstattes aldri. Andre feil (nettverksfeil, 401,
  404, 500 …) kastes videre til det ytre catch-blokken og gir samme
  feilpanel-oppførsel som før.
- **`frontend/tester/komponenter/kandidatflate.test.tsx`**: ny `test.each` over
  `[409, "tolkning_paagar"]`, `[409, "ikke_feilet"]`, `[503, "ki_utilgjengelig"]`.
  Hver test kontrollerer at raden og «Velg»-knappen fortsatt finnes, at
  `feiltekst(kode)` vises både ved raden og i statuslinjen (skilt fra
  avveiningspanelets eget `role="status"` med en filtrering på `closest("table")`,
  siden begge bruker samme rolle), og at kandidatlisten er hentet to ganger.

Ingen backend-endring. De tre tekstene (`FEILTEKSTER.tolkning_paagar`,
`.ikke_feilet`, `.ki_utilgjengelig`) fantes allerede i `tekster.ts` fra før —
problemet var bare at de aldri ble vist ved raden.

## Rettelser underveis

- Første utkast satte samme `feiltekst(feil.kode)` i både statuslinjen og
  radmeldingen, og testen brukte `screen.findByRole("status")` for å lese
  statuslinjen. Det traff tilfeldigvis også `Avveiningspanel`s egen
  `<div role="status" aria-live="polite">` (reserveteksten for nr. 1, som åpnes
  automatisk), og ble flertydig — testen tømte ut i tidsavbrudd. Rettet ved å
  filtrere bort elementer inni en `<table>` når statuslinjen leses i testen,
  i stedet for å endre komponentens tekst.
- `toHaveTextContent` (jest-dom) finnes ikke i dette oppsettet (ingen
  `@testing-library/jest-dom`); rettet til `.textContent` direkte, samme mønster
  som resten av filen.

## Kvalitetssikring

- **Mutasjon (T7, policy i AGENTS.md):** `git stash` av bare produksjonsfilen
  (testen urørt) ga alle tre nye tester røde med riktig feilmelding —
  `TestingLibraryElementError: Unable to find an element with the text:
  Jonas Bakke, which matches selector '.ansattnavn'` fordi hele tabellen var
  erstattet med feilpanelet «Preferansetolkning er ikke tilgjengelig nå. /
  Prøv igjen», nøyaktig R2s funn. `git stash pop` gjenopprettet fiksen, og alle
  tre ble grønne igjen.
- `npm run build`: bestått (typesjekk inkludert testfilene).
- `npm run test`: **95 av 95** bestått (92 fra før + 3 nye).
- Ingen backendtester kjørt på nytt, siden ingen backendfil er endret.
- Branch og PR: dette er en avgrenset, lett etterprøvbar rettelse av én funksjon
  pluss én testfil, direkte fra et vedtatt retrotiltak (T2, «rett nå»), uten nye
  avgjørelser som binder gruppa. Vurdert mot Policy i AGENTS.md og lagt rett på
  `main` med denne loggen og commit-meldingen som spor, etter avklaring med
  brukeren.
