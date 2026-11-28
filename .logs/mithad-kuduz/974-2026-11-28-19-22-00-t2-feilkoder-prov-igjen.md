# T2: feilkoder ved «Prøv igjen»

## 2026-11-28 kl. 19:22 — Mithad Kuduz

### Oppgave

Rette T2 fra epic 5-retrospektivet (`epic-5-retro-2026-11-28.md`, funn R2,
disposisjon «rett nå»): «Prøv igjen» viste 409 `tolkning_paagar`/`ikke_feilet`
og 503 `ki_utilgjengelig` som om de var reelle feil og erstattet hele
rangeringstabellen, i stedet for å vise en melding ved raden og hente listen på
nytt. Jeg valgte dette punktet blant de fem åpne tiltakene (T2–T6) etter at
brukeren ba om å se på et av dem.

### Plan

- Lest R2 og T2 i retrospektivet, og koden i `provPreferanseHandling`
  (`Kandidatflate.tsx`) og den tilsvarende 409/404-håndteringen i
  `lagrePreferanseHandling` (story 5.9), som allerede løser samme problem for
  redigering.
- Omstrukturert `provPreferanseHandling` med samme indre try/catch-mønster: 409
  og 503 vises ved raden og i statuslinjen, og lista hentes på nytt. Andre feil
  er uendret.
- Ny `test.each`-test i `kandidatflate.test.tsx` over de tre kodene.
- Mutasjonskontroll (T7-policyen i AGENTS.md): `git stash` av bare
  produksjonsfilen ga alle tre nye tester røde med riktig feilmelding, `stash
  pop` gjenopprettet dem grønne.
- Spurte brukeren om branch+PR eller rett på `main`. Brukeren spurte hvordan
  Johannes hadde gjort T1 samme dag; fant at han la den rett på `main`
  (`036791c`, ingen PR, dokumentrettelse). Brukeren valgte samme mønster for
  T2.

### Resultat

Committet rett på `main`, `01e07e9`: `Kandidatflate.tsx`,
`tester/komponenter/kandidatflate.test.tsx`, ny KI-logg
(`docs/ki-logg/2026-11-28-t2-feilkoder-prov-igjen.md`), og `sprint-status.yaml`
(T2 satt til `done` med lenke til KI-loggen). `npm run build` grønt, `npm run
test`: 95 av 95 bestått (92 fra før + 3 nye). Ingen backendendring.

### Åpne punkter

T3–T6 fra retrospektivet står fortsatt åpne (ikke en del av denne oppgaven).
