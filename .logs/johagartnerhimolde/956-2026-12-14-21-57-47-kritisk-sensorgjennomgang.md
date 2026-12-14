# Kritisk sensorgjennomgang før innlevering

## 2026-12-14 kl. 21:57 — johagartnerHiMolde

### Oppgave
Johannes spurte om repoet er klart til innlevering, og hva resultatet ville blitt med en
kritisk sensor. Gjennomgangen fulgte fremgangsmåten i
[sensorveiledningen](../../docs/emne/sensorveiledning-del-1.md) §3 på `main` = `83fafb0`.

### Plan
- Klone `83fafb0` fra GitHub til en ren mappe og følge README: venv, `pip install`,
  testdata med valgt passord, backend, `npm install`, `npm run dev`.
- Kjøre testene slik README beskriver, og prøve to mutasjoner i regelmotoren.
- Prøve kjerneflyten og feil input mot API-et med curl, og i Chrome i demo-modus.
- Gå gjennom historikk, PR-er, CI, KI-logger, `issues.md`, kodestruktur og ryddighet.
  Søke etter nøkler og `.env` i historikken.
- Sette en karakter per kriterium etter skjemaet i §6.

### Resultat
- **Ren klone (Windows, Python 3.15.2, Node 26.7.0):** installasjon etter README virket
  uten avvik. Bestått: `pytest` 945 av 945 (4 min 6 s), `npm run build`,
  `node --test` 52 av 52 og `vitest` 151 av 151. Klonen var fortsatt ren etterpå
  (`git status` tom). `npm install` melder 1 high (Vite-devserver), slik README sier.
- **Mutasjoner, tilbakestilt etterpå:**
  - `<` ble `<=` ved 11-timersgrensen i `elleve_timer.py`. 3 tester feilet, blant dem
    `test_nøyaktig_11_timer_før_er_gyldig`.
  - 35-timersterskelen ble 34 t i `trettifem_timer.py`. 10 tester feilet, blant dem
    `test_fasit_4127_med_tolkede_preferanser`.
- **API, med curl:** feil passord gir 401. Tom body gir 422 med norsk melding, og det
  gjør ugyldig vakt-id også. Uten sesjon gir 401, ukjent vakt 404 og utelukket kandidat
  (avveining) 404. Godkjenning av en utelukket kandidat gir 409 `ugyldig_kandidat`, endret
  grunnlagsmerke 409 `endret_grunnlag` og dobbel godkjenning 409 `allerede_bemannet`.
  En preferansetekst på 20 000 tegn gir 422, og utlogging gir 204 og deretter 401.
  #4127 har 4 gyldige kandidater og 20 utelukkede (8, 7, 4 og 1 per regel). #4189 har
  0 gyldige.
- **Nettleser (Chrome, demo):** innlogging, vaktvalg, rangert liste med avveining,
  avviksnotat, godkjenning med kvittering og tomtilstanden for #4189 virket.
- **Historikk:** 996 commits på `main`. 508 av 886 commits uten merge er `Logg:`, og 69
  rører `backend/` eller `frontend/`. Kodecommitene er på storystørrelse: median 132
  linjer, de største 1 000–1 660. 43 PR-er er merget. 31 har en review fra et annet
  medlem, men ingen har innebygde kodekommentarer. 12 er uten formell review, blant dem
  #30 (story 5.1) og #25, #27 og #34. 2 GitHub-issues finnes. CI er grønn på `83fafb0`
  (3 av 3). Mønsteret `sk-or-v1-` ga ingen ekte nøkler i historikken, og ingen `.env` er
  noen gang lagt til.
- **Karakter, kritisk sensor:** 1 A, 2 B, 3 A, 4 B, 5 B, 6 A, 7 B gir 4,55, altså en svak
  A. Settes kriterium 1 til B, blir det 4,25 og B. Den reelle marginen ligger i
  kriterium 1 og 2.
- **Funn som trekker:**
  - Retningspilene i avveiningen er relative til kandidatens egen totalscore. Samme
    kostnad (2 960 kr, 84,8 poeng) står som «Trekker ned» for Jonas og «Trekker opp» for
    Mette.
  - Ulempe vises både som poeng (40,0 p) og som score (86,7), og det er lett å blande.
  - KI-teksten i forklaringen er få og malpregede setninger.
  - Kodecommitene er store.
  - `adaptere/api/main.py` har 802 linjer med skjemaer, ruter og oppstartslogikk.
    `Kandidatflate.tsx` har 636 linjer.
  - Frontend har ingen ESLint, og ingen av delene har en formatterer.
  - Skills ligger to ganger, i `.claude/` og `.agents/`, og det er 175 loggfiler.
- **Hendelse:** `OPENROUTER_API_KEY` er satt i miljøet på maskina. Den første
  backendstarten i klonen gikk derfor live og rakk 15 tolkekall, anslagsvis under
  USD 0,002, før den ble stoppet. Prøvene etterpå ble kjørt med
  `env -u OPENROUTER_API_KEY`. Prøvedatabasen lå i scratchpad, ikke i
  `backend/turnushjelperen.db`.
- **Små observasjoner:** Johannes ba om at de ikke føres som åpne punkter.
  - README «KI: demo-modus eller live» har bare demo-punktet igjen etter `12f7dad`.
  - AGENTS.md linje 27 sier at innleveringsoppgavene for 5.8 gjenstår, selv om ren
    klone og nøkkelsjekk er gjort 13.–14.12.
- **Rettet etterpå, etter Johannes' valg:** Begge observasjonene er rettet i `8e92137`.
  - README fikk et live-punkt i KI-avsnittet, som viser til steg 3 og 4 uten nye
    lenker. Det er fortsatt 34 lenker.
  - AGENTS.md sier nå at prøven fra ren klone og nøkkelsjekken er gjort 13.–14.12.
  - Etiketten «KI-generert · openai/gpt-6-luna» er kontrollert mot
    `frontend/src/tekster.ts`.
  - Endringen er bare tekst, så det trengs ingen ny prøve fra ren klone. Pushet til
    `main` sammen med loggcommiten. Alle tre CI-workflows var grønne på `8e92137`.

### Åpne punkter
Ingen.
