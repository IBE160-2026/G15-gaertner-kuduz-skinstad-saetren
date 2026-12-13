# Liveprøve ved innlevering

## 2026-12-13 kl. 17:49 — Kimsk81

### Oppgave

Prøv demo og live KI fra en ren klone. Dokumenter hvilke manuelle kontroller som består før innlevering.

### Plan

- Klon lokal `main` til en egen mappe. Installer etter README og bruk klonens SQLite-database.
- Kontroller demo i Chrome, stopp backend og last inn testdata på nytt før én live-oppstart med brukerens nøkkel.
- Følg #4127 i Chrome mot ekte backend under oppstart, rediger en preferanse og godkjenn første kandidat i den oppdaterte listen. Les tilbake resultatene fra klonens database.

### Resultat

Codex kontrollerte `e6c364e730995306d3103d7fa8b7f27b69a02ee8` på Windows NT 10.0.26300 i Windows PowerShell 5.1.26100.10248. Python 3.14.7 og Node 24.19.0. Ren klone, nytt virtuelt miljø og npm-installasjon. Chrome 158.0.8127.108 viste «Demo-modus» og forhåndsgenerert Luna-forklaring for Jonas Bakke på #4127. Etter stopp og ny innlasting viste en lesespørring i prøvebasen 19 preferansetekster, null tolkede kategorier og null tolkefeil.

Kimsk81 satte sin egen nøkkel skjult i backendterminalen og bekreftet startlinjen med 19 ventende tekster og fremdrift per ansatt. Codex fulgte den kjørende appen med nettleserautomatisering. Prøvebasen viste først 17 tolkninger og to ventende, deretter 19 ferdigbehandlede tekster før redigeringen. Ingen demomerking i appbaren. Forklaringen var merket «KI-generert · openai/gpt-6-luna». Etter redigering av Jonas Bakkes preferanse viste raden ny tolkning, og Jonas rykket fra første- til andreplass. Alle 19 tekstene hadde da lagret Luna-kategori uten feil. Godkjenning av Mette Solberg for #4127 ble bekreftet både i appen og ved lesing av prøvebasen. Begge serverne ble stoppet.

Demoobservasjonen er lagret i `27c3f69` og livebeviset i `8c940b0`. [Sjekklisten](../../docs/innlevering/sjekkliste-live-ki.md) skiller denne nettleserprøven fra tidligere tester og øvrige manuelle oppgaver. Ingen automatisk testsuite ble kjørt. Kontrollert med `git diff --check`.

### Åpne punkter

- T2 står åpent. Alle fire kandidatrader viste ventende preferanse ved oppstart. Ingen viste «Prøv igjen», så meldingen og tabellens oppførsel etter klikk ble ikke observert.
