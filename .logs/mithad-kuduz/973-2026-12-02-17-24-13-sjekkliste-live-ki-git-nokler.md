# Sjekkliste-live-ki: git-nøkler og sporet .env

## 2026-12-02 kl. 17:24 — Mithad Kuduz

### Oppgave
Fortsatte arbeidet med turnushjelperen. Status viste at alt kodearbeid (stories
1.1–5.9, epic 5-retroens T1–T8 unntatt T6) er ferdig, og at T6 («Innlevering 5.8»,
`sprint-status.yaml`) fortsatt er `open`. Av de gjenstående punktene i
[docs/innlevering/sjekkliste-live-ki.md](../../docs/innlevering/sjekkliste-live-ki.md)
valgte jeg de to objektive, maskinkontrollerbare: sjekk git-historikken for lekkede
OpenRouter-nøkler, og sjekk at ingen `.env` er sporet. De andre punktene (ren klone-test,
innleveringstekst, nøkkelbytte) krever navngitt ansvarlig eller tilgang jeg ikke har.

### Plan
- Hente alle PR-branches fra GitHub (`git fetch origin "+refs/pull/*/head:refs/remotes/origin/pr/*"`)
  for å få med også umergede PR-er, slik sjekklisten ber om.
- Kjøre de tre kommandoene i sjekklisten: søk i diff-innhold, i alle brancher
  (`-m --text -E -G`), og i commit-meldinger, etter mønsteret `sk-or-v1-[0-9a-f]{32}`.
- Kjøre `git ls-files | grep -i "\.env"` og kontrollere at bare `.env.example` er sporet.
- Fylle inn resultatet i sjekklisten med dato og commit, og krysse av punktene.

### Resultat
- Ingen treff i noen av de tre git-søkene (diff-innhold på tvers av brancher og
  merge-commits, binærfiler, eller commit-meldinger). PR 5–9 ble hentet; ingen flere
  åpne PR-er fantes å hente.
- `git ls-files` viser bare `.env.example`, ingen sporet `.env`.
- Oppdatert [docs/innlevering/sjekkliste-live-ki.md](../../docs/innlevering/sjekkliste-live-ki.md):
  krysset av «Sjekk git-historikken for nøkler» og «Sjekk at ingen `.env` er sporet»,
  med Ansvarlig: Mithad Kuduz og resultatet notert (dato 2026-12-02, commit `4830213`
  på `main`).
- **Viktig forbehold notert i fila selv:** dette er en interimssjekk på dagens `main`
  (`4830213`), ikke innleveringscommiten. Sjekklisten ber eksplisitt om at sjekken gjøres
  «på innleveringscommiten» — den må derfor gjentas rett før fristen 2026-12-15, siden
  historikken kan endre seg fram til da.
- Committet: `.logs/mithad-kuduz/` (denne fila og `issues.md`) committes separat fra
  `docs/innlevering/sjekkliste-live-ki.md` per skillens regel om path-avgrenset commit;
  sjekklisteendringen committes for seg i samme økt.

### Åpne punkter
- Gjenta git-nøkkel- og `.env`-sjekken på selve innleveringscommiten rett før
  2026-12-15 (ikke bare på dagens `main`).
- De resterende punktene i sjekklisten står fortsatt åpne: ren klone-test (Windows/
  PowerShell), nøkkelsjekkene kjørt i PowerShell spesifikt (se
  `.logs/ragnhild/issues.md` 2026-11-23: «Nøkkelsjekkene i sjekklisten er ikke kjørt i
  PowerShell» — denne økten kjørte dem i Git Bash, ikke PowerShell, så det punktet er
  fortsatt åpent), innleveringstekst med nøkkel, og nøkkelbytte etter sensur. Alle har
  navngitt ansvarlig (Johannes W. Gaertner) i sjekklisten.
- T6 i `sprint-status.yaml` («Innlevering 5.8») forblir `open` — denne økten løste bare
  to av flere delpunkter.
