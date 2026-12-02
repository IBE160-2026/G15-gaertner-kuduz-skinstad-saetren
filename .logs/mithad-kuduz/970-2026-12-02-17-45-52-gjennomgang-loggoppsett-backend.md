# Gjennomgang: loggoppsett-backend

## 2026-12-02 kl. 17:45 — Mithad Kuduz

### Oppgave
Et gammelt åpent punkt fra 2026-11-23 (`976-...gjennomgang-pr-39-og-synk-etter-pr-38.md`):
jeg hadde bare observert at Ragnhilds `loggoppsett-backend`-leveranse kom inn med en
pull, uten å lese den i detalj selv. Brukeren ba om å se på gjenstående punkter, og
dette var det mest konkrete jeg selv kunne gjøre noe med akkurat nå (refleksjonsrapporten
er allerede dekket i en tidligere økt i dag, og resten av sjekkliste-live-ki er tildelt
Johannes).

### Plan
- Lese spesifikasjonen (`spec-loggoppsett-backend.md`), KI-loggen
  (`docs/ki-logg/2026-11-23-loggoppsett-backend.md`) og testfila
  (`backend/tester/api/test_terminallogg.py`) i sin helhet.
- Lese den faktiske koden (`vis_applogg_i_terminalen`, `_Terminalhandler` i
  `backend/adaptere/api/main.py`) og sammenligne med det spesifikasjonen og KI-loggen
  hevder er levert.
- Kjøre `test_terminallogg.py` og `test_preferansetolkning.py` selv.
- Gjøre en egen mutasjon av idempotens-sjekken (fjerne `TERMINALMERKE`-kontrollen som
  hindrer en ny handler ved gjentatt kall) for å bekrefte at testen faktisk fanger
  regresjonen, slik AGENTS.md ber om for påstander om at en test «beviser noe».
  Tilbakestilt etterpå.
- Kontrollere at README- og `deferred-work.md`-oppdateringene spesifikasjonen og
  KI-loggen hevder, faktisk står der.

### Resultat
- Koden stemmer med beskrivelsen: `vis_applogg_i_terminalen` i
  `backend/adaptere/api/main.py:98` gir loggeren `adaptere` én `_Terminalhandler` på
  INFO, merket med `TERMINALMERKE`, kalt rett før `app = lag_app(...)` på linje 801.
  Rot- og uvicorn-loggerne røres ikke, `propagate` er fortsatt `True`.
- `pytest tester/api/test_terminallogg.py tester/api/test_preferansetolkning.py`:
  **46 av 46 bestått**, som i KI-loggens egen kontroll.
- Egen mutasjon: fjernet løkka som returnerer en eksisterende handler før en ny
  lages. `test_gjentatt_oppsett_gir_én_handler_og_én_linje` feilet umiddelbart
  (`assert andre is første` — to ulike handlerobjekter), de sju andre testene i fila
  fortsatt grønne. Tilbakestilt med en ny `Edit`; `git diff` bekreftet ingen rest.
  Dette bekrefter at testen faktisk beviser idempotensen, ikke bare ser ut til å
  gjøre det.
- README (`README.md:179-181`) viser nå fremdriften som `INFO:`-linjer og viser til
  «Prøv igjen» i stedet for å si at knappen mangler, som beskrevet.
- `deferred-work.md` har punktet markert «Løst 2026-11-23» med lenke til KI-loggen, og
  oppfølgingspunktet om `ARCHITECTURE-SPINE.md` er i tillegg allerede markert «Løst
  2026-11-28» (T1 i retroen for epic 5) — allerede fullført siden.
- Spesifikasjonens eget Review Triage Log viser en uavhengig gjennomgang (Blind
  Hunter, Edge Case Hunter, Verification Gap) som fant og rettet fire reelle hull før
  merge (subprosess-test av ekte stderr, feil meldingsformat i advarselstesten,
  manglende test av at `tolk_ventende` faktisk logger, og unøyaktige påstander i
  README).
- **Konklusjon: ingen nye funn.** Leveransen er godt dokumentert, allerede uavhengig
  gjennomgått, og alle påstander i spesifikasjon og KI-logg holder ved egen
  etterprøving.

### Åpne punkter
- Ingen nye. Det opprinnelige punktet («les Ragnhilds loggoppsett-backend-leveranse i
  detalj») er løst av denne gjennomgangen.
