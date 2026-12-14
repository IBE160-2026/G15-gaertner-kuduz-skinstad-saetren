# Sensorprøve i ren kopi: demo og live

## 2026-12-14 kl. 21:17 — Kimsk81

### Oppgave
Kim ønsket å prøve installasjon og oppstart etter README slik en sensor ville gjort,
og deretter kontrollere både demo og live KI. Først ba han om ingen loggføring;
etter gjennomgangen ba han om at arbeidet ble loggført, committet og pushet.

### Plan
- Les README og sensorveiledningen, og prøv kommandoene på en separat ren kopi av
  siste lokale commit. Følg kjerneflytene sammen med Kim og kjør README-testene.
- Tilbakestill bare testkopiens database, og la Kim selv sette API-nøkkelen i en
  PowerShell-terminal for liveprøven. Ikke les eller lagre nøkkelen.
- Dette supplerer [Johannes' tidligere kontroll](../johagartnerhimolde/958-2026-12-14-20-44-30-funksjonstest-demo-live-readme.md).

### Resultat
- Kopien ble klonet lokalt fra `ca5a0d1cf83417d7022091868f7b049120ed9f9b` på
  Windows med Python 3.14.7 og Node 24.19.0. Nytt virtuelt Python-miljø,
  `pip install -r requirements-dev.txt` og `npm.cmd install` lyktes. Pip varslet
  at kontroll av nyeste pip-versjon feilet; installasjonen lyktes likevel.
- Testdata ble opprettet med tilfeldig passord. Backend og frontend startet i
  demo-modus; helsesjekken svarte `{"status":"ok"}`. Demo-oppstarten rapporterte
  at 19 preferanser ble tolket. Testdataene ble senere tilbakestilt for nye prøver.
- Kim bekreftet i nettleseren innlogging, to vakter som krevde handling, fire
  kandidater på #4127, demoforklaring og liste over utelukkede. Valg av en annen
  enn førsterangerte viste avviksnotat; godkjenningen ble lagret og vakten forsvant
  fra «Krever handling». #4189 viste ingen gyldige kandidater og innleiealternativ.
- Kim bekreftet feilmelding ved feil passord og at visningen og knappene fungerte i
  smalt vindu. Endret preferansetekst ble lagret i demo; Kim opplyste at den ikke
  var KI-generert. Eksakt vindusbredde og faktisk skjermleser ble ikke kontrollert.
- Etter ny innlasting av testdata startet Kim live-backend med nøkkelen i egen
  terminal. Han rapporterte vellykket preferansetolkning gjennom ansatt 24,
  bekreftet merkelappen «KI-generert · openai/gpt-6-luna» på en forklaring og at
  en endret preferanse ble lagret og tolket korrekt. Fullstendig terminallogg,
  antall betalte kall og tolkningen for ansatt 25 ble ikke selvstendig verifisert.
- I den rene kopien bestod 945 backendtester, 52 frontend-logikktester og 151
  komponenttester; frontendbygget bestod. Vitest ga en fremtidsadvarsel om
  konfigurasjonslasteren. Testene ble ikke mutert i denne installasjonskontrollen.
- Dette er en lokal Windows-prøve fra en lokal klone, ikke en ny kontroll på
  macOS/Linux eller av nedlasting fra GitHub. READMEs variant med personlig
  passord ble ikke prøvd her. Resultatet gjelder den testede commiten, ikke
  automatisk senere endringer. Testkopien ble ikke lagt i Git.

### Åpne punkter
Ingen.
