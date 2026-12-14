# Funksjonstest demo og live, README-rekkefølge

## 2026-12-14 kl. 20:44 — johagartnerHimolde

### Oppgave
Johannes ville sjekke funksjonaliteten i appen i både demo-modus og live mot
OpenRouter, og gikk deretter gjennom README som en sensor ville gjort. Funnene ga to
README-endringer: tydeligere skallvarianter og en ny rekkefølge der API-nøkkelen
settes før backend startes.

### Plan
- Laste testdata, starte backend med `KI_MODUS=demo` og frontend, og gå gjennom
  flytene i Chrome (Claude i Chrome).
- Live: Johannes setter nøkkelen og starter backend i egen terminal (AV-20). Claude
  leser ikke `.env`.
- README: merke skallvariantene, deretter flytte live-instruksjonene inn i «Kom i
  gang» uten å endre innholdet. Forslaget ble vist med sammenligning før det ble
  lagt inn.

### Resultat
- **Lokal database:** Den var eldre enn story 5.1 (`no column named tolket_kategori`).
  Den ble slettet og testdataene lastet på nytt, slik README og AGENTS.md beskriver.
- **Demo-modus, kontrollert i Chrome på `23f7a3b`:**
  - Appbaren viste «Demo-modus», og alle 19 tekster ble tolket ved oppstart.
  - #4127 viste 4 gyldige kandidater og 20 utelukkede (8 + 7 + 4 + 1).
  - Forklaringene var merket «Forhåndsgenerert KI-forklaring», og tallene stemte med
    tabellen.
  - «Endre» med en forhåndsdefinert tekst flyttet Thomas Nygård fra 59,0 til 84,0
    poeng (fra nr. 3 til nr. 2). Det tilsvarer 25 % preferansevekt.
  - Endre med en ny tekst ga «kunne ikke tolkes», midlertidig 50 poeng (Ingrid 37,0 →
    24,5) og «Prøv igjen».
  - Godkjenningsflaten viste avviksnotatet, og «Godkjenn erstatning» bemannet vakten.
  - #4189 viste «Ingen gyldige kandidater» og foreslo innleie.
  - Ingen konsollfeil fra appen. Den eneste feilen kom fra en passordbehandler-utvidelse.
  - Faktorvektene regnet ut fra de viste tallene: kostnad 0,40, timebelastning 0,20,
    ulempe 0,15 og preferanse 0,25. Det er internt konsistent.
- **Live:**
  - Første forsøk startet i demo-modus, fordi nøkkelen ikke var satt i terminalen der
    backend ble startet. Ingen variabler var satt permanent i Windows (sjekket for
    bruker og maskin, uten å lese nøkkelverdien).
  - Etter ny innlasting av testdata og ny oppstart gjennomførte Johannes livetestene i
    terminalvinduet og bekreftet at de gikk som ønsket. Claude kontrollerte ikke selv
    live-merkingen i nettleseren.
- **Testpassord i chatten:**
  - Claude skrev to tilfeldige testpassord fra testdatakommandoen i chatten. Det skulle
    ikke skjedd.
  - Et mønstersøk fant dem bare i det lokale transkriptet for økten under `~/.claude/projects/`.
    Søket dekket `~/.claude`, repoet, Claudes temp-mapper, PowerShell-historikken og
    `.bash_history`. Alle 10 treffene ble maskert på stedet med like mange stjerner,
    og fila var fortsatt gyldig JSONL.
  - Johannes lastet deretter testdataene på nytt med eget passord (README 2A), så
    begge passordene er ugyldige.
  - Passordene står ikke i denne loggen.
- **README, skallvarianter (`ad7d4f6`):** Etikettene er nå «Windows (PowerShell):» og
  «macOS og Linux (bash/zsh):», og kodeblokkene er merket `powershell` og `bash`.
  Utløst av at bash-linjen ble kjørt i PowerShell (`&&` ugyldig). Git Bash er ikke
  nevnt i etiketten, fordi bash-blokkene bruker `.venv/bin/python`.
- **README, rekkefølge (`12f7dad`):**
  - «Live mot OpenRouter» er nå steg 3, «Legg inn API-nøkkel (valgfritt)». Avsnittet om
    oppstart og hvordan man ser at live er aktiv står under steg 4, «Start backend».
    Frontend er steg 5.
  - Uvicorn-linjen ble fjernet fra nøkkelblokkene, fordi den allerede står i steg 4.
  - Stegnumre og lenker er rettet i README, AGENTS.md, `docs/testing.md` og
    `docs/innlevering/sjekkliste-live-ki.md`.
  - En sortert linjesammenligning bekreftet at ingen andre linjer er endret.

### Åpne punkter
- Når redigeringsfeltet for preferanse er åpent, kuttes kolonnen «Valg» delvis til
  høyre i et vindu på 1280 px (#4127). Det er bare et lite layoutavvik og er ikke
  undersøkt videre.
- Skykopien av Claude-økten (claude.ai/code) inneholder fortsatt de to testpassordene.
  De er ugyldige, men Johannes kan slette økten der ved behov.
