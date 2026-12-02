# Konflikt ved push: to parallelle refleksjonsrapporter

## 2026-12-02 kl. 18:27 — Mithad Kuduz

### Oppgave
Brukeren ba om å pushe sesjonens commits til GitHub. Pushen ble avvist fordi
`origin/main` hadde fått 49 nye commits mens økten pågikk. En fersk `git fetch` viste
at Ragnhild hadde startet sin egen `docs/emne/refleksjonsrapport.md` kl. 10:24 samme
dag — flere timer før jeg laget en uavhengig versjon med samme filnavn kl. 17:38,
uten å sjekke `origin` på nytt først. `docs/innlevering/sjekkliste-live-ki.md` var i
tillegg restrukturert betydelig av gruppa samme dag.

### Plan
- Stoppet før pushforsøk nummer to, og la fram situasjonen for brukeren i stedet for
  å løse den selv: hvilke to filer som kolliderte, hvorfor, og hva jeg anbefalte
  (forkaste min `refleksjonsrapport.md` til fordel for Ragnhilds, som var klart det
  gruppegodkjente, aktive dokumentet — gruppenavn valgt, egen personlig refleksjon
  skrevet, 713 linjer mot mine 580).
- Brukeren bekreftet etter å ha snakket med Ragnhild direkte.
- Kjørte `git merge origin/main`, som ga to konflikter: `add/add` på
  `refleksjonsrapport.md` og innholdskonflikt på `sjekkliste-live-ki.md`.
- `refleksjonsrapport.md`: tok Ragnhilds versjon i sin helhet (`git show
  origin/main:... > fila`), satt deretter inn Mithads personlige refleksjon (skrevet
  av brukeren selv, språkvasket tidligere i denne økten) i den tomme
  «**Mithad Kuduz:**»-plassen i hennes § 7.4, uten å røre resten av dokumentet.
- `sjekkliste-live-ki.md`: beholdt gruppas nye struktur (ingen «Ansvarlig»-felt
  lenger, «I innleveringsteksten» fjernet), og flyttet mine to fullførte
  sjekkresultater (git-nøkkel-søk og `.env`-sjekk, begge uten treff, commit
  `4830213`, Git Bash) inn i det nye formatet, inkludert det nye feltet for
  operativsystem/skall.
- Kontrollerte at ingen konfliktmarkører (`<<<<<<<`, `=======`, `>>>>>>>`) sto igjen
  i noen av filene før commit.

### Resultat
- Mergecommit `236113b`, pushet til `origin/main` (`98e61ac..236113b`).
- `docs/emne/refleksjonsrapport.md` er nå utelukkende Ragnhilds versjon pluss
  Mithads 7.4-tekst. Min egen faktadel (PR-tall, testtall osv.) i den forkastede
  versjonen er ikke brukt — Ragnhilds versjon har egne, nyere tall.
- `docs/innlevering/sjekkliste-live-ki.md` har gruppas nye struktur, med mine to
  avkryssede punkter bevart i riktig format.
- Mine øvrige commits fra økten (lukkede issues i egen `issues.md`, gjennomgangen av
  loggoppsett-backend) rørte ikke de omstridte filene og kom inn uendret i mergen.

### Åpne punkter
- Jeg bør sjekke `origin/main` *før* jeg starter et nytt, større dokumentutkast i
  framtiden, i stedet for å stole på at lokal `main` fortsatt er à jour etter en
  lang økt — det var root cause her.
- De to sjekkpunktene jeg utførte, er fortsatt bare interimssjekker på `main`
  (`4830213`), ikke på innleveringscommiten, og bare i Git Bash, ikke PowerShell.
  Gjenstår som før.
