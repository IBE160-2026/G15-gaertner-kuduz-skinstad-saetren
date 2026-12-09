# API-nøkkel-dokumentasjon

## 2026-12-09 kl. 19:53 — Ragnhild

### Oppgave
Faglærer ga beskjed 2026-12-09: Gruppa skal ikke levere API-nøkler, men dokumentere hvilke
nøkler som trengs for å kjøre appen lokalt. Sensor lager sine egne. Ragnhild ba om en
kontroll av om README sier dette, og deretter om alle endringene som trengtes.

### Plan
- Sjekket README og `.env.example`. README forklarte hvordan nøkkelen settes, men ikke
  hvordan den skaffes. Fant motstrid med AV-21: sensor skulle bruke utviklingsnøkkelen,
  og Johannes skulle sende den.
- Viste forslag i chatten: tekst til README og en liste over berørte filer. Ragnhild
  godkjente det.
- Oppdaterte gjeldende dokumenter. Daterte logger, retroen, spesifikasjonene og
  sprint-change-forslaget er beholdt som historikk.

### Resultat
- Committet `b036177` på `main`. README: «Forutsetninger» og «Live mot OpenRouter» sier nå
  at det trengs én OpenRouter-nøkkel (`sk-or-v1-…`), og at ingen andre nøkler trengs. De
  sier hvordan nøkkelen lages, at kostnaden er lav (218 kall kostet USD 0,021, se
  KI-loggen for robusthetstesten), og at nye kontoer kan ha en grense på 20 kall i minuttet.
- `avklaringspunkter.md`: AV-21 er markert «Bortfalt 2026-12-09». ÅB-8 i §13 og raden i
  §14.2 er oppdatert. Det er lagt inn en ny logg i §11 med sitatet fra faglærer, og en
  oppdateringslinje øverst. Det er et krav fra emnet, ikke et nytt gruppevedtak.
- Disse er også oppdatert: `sjekkliste-live-ki.md` (avsnittet «Nøkkelen til sensor» er
  erstattet, «Etter sensur» er fjernet, og klonetesten bruker «en OpenRouter-nøkkel»),
  `AGENTS.md`, `epics.md`, `deferred-work.md`, PRD §8, `refleksjonsrapport.md`,
  `vurderingsmatrise.md` og `e-02-proposal-sammenligning.md`.
- Ingen kodeendringer, så det trengs ingen tester eller KI-logg for kode.

### Åpne punkter
Ingen.
