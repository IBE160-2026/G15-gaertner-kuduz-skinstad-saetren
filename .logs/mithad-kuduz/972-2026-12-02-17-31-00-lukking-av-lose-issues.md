# Lukking av løste issues

## 2026-12-02 kl. 17:31 — Mithad Kuduz

### Oppgave
Brukeren spurte om noen av de åpne punktene i `.logs/mithad-kuduz/issues.md` var løst
og kunne lukkes. Gikk gjennom alle `- [ ]`-linjene og kontrollerte hver mot
git-historikken (merge-commits, commit-meldinger, PR-kommentarer via `gh`) og
`docs/testing/2026-11-22/kontroll.md`. Brukeren ba deretter om å lukke de som faktisk
var løst.

### Plan
- Søke i git-loggen (`git log --all --oneline --grep` på PR-numre og stikkord) for hvert
  punkt.
- Lese PR #30s kommentarer med `gh pr view 30 --json comments` for Ragnhils
  walkthrough/live-kontroll av story 5.1.
- Lese AV-19 og AV-20 i `docs/beslutninger/avklaringspunkter.md` for vedtak knyttet til
  feilregler og `.env`.
- Oppdatere `issues.md`: sette `[x]` og legge til «(løst …, sett 2026-12-02: …)» med
  commit-hash/kilde for hvert punkt med funnet bevis. Punkter uten bevis ble latt stå
  åpne.

### Resultat
Ni punkter lukket med dokumentert bevis:
- Story 1.5: tomtilstand/feiltilstand kontrollert — `docs/testing/2026-11-22/kontroll.md`.
- PR #15 (story 2.3) gjennomgang — `eecebd0`/`f12c2ce`.
- PR #18 (PRD etter Bårds tilbakemelding) gjennomgang — `1e24843` (to uavhengige
  dokumentkontroller), merget `1d31ea7`.
- technology.md lagt med vilje — `a284263`: teknologioversikt fra faglærer, til
  referanse.
- 5.1: feilregler vedtatt — AV-19, `e027554`.
- 5.1: «Prøv igjen» levert — `1e66378`, `769b3fb`.
- 5.1: PR #30 gjennomgang — Ragnhilds walkthrough og live-kontroll, merget `8210278`.
- 5.1: valgfri live-kontroll (19 kall) — samme PR #30-kommentar, 19/19 i samsvar med
  PRD §4.5.
- 5.1: forslag om `.env` for backend — avgjort i AV-20 (2026-11-23): «Backend leser
  fortsatt ikke `.env`».

Tre punkter sto igjen som reelt åpne (ingen bevis funnet, eller eksplisitt tildelt
noen andre): lesing av Ragnhilds `loggoppsett-backend`-leveranse i detalj, og de to
punktene fra dagens tidligere økt om sjekklisten for live KI (gjenta git-/`.env`-sjekk
på innleveringscommiten, og resten av sjekklisten med Johannes som ansvarlig).

Committet: `.logs/mithad-kuduz/issues.md` og denne fila.

### Åpne punkter
- De tre gjenværende punktene i `issues.md` er uendret av denne økten (se over).
