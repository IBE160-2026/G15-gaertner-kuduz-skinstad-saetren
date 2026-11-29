---
title: 'Retro 5, T2 og T3: forventede svar fra «Prøv igjen», feilvern i avveiningsruten og testhull'
type: 'bugfix'
created: '2026-11-28'
status: 'done'
baseline_commit: '5b546e026129382570004f541ace8759fa359985'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/implementation-artifacts/epic-5-retro-2026-11-28.md'
  - '{project-root}/docs/testing.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Når «Prøv igjen» får et forventet svar (409 `tolkning_paagar`, 409 `ikke_feilet` eller 503 `ki_utilgjengelig`), erstattes hele rangeringen med et feilpanel (R2 i retroen). Avveiningsruten gir 500 ved uventede unntak og logger ingenting når `forklar` gir `None` (R5). Tre grenser mellom storiene er ikke testet (R6).

**Approach:** Rangeringen blir stående. Svaret vises som melding i statuslinjen og ved raden, og listen hentes på nytt. Avveiningsruten fanger uventede unntak, logger dem og svarer `avveining_feilet`. `forklar` logger feiltypen uten innhold. Testhullene tettes. Hver ny test vises å kunne feile med en mutasjon (T7).

## Boundaries & Constraints

**Always:**
- Sent svar etter vaktbytte eller ny sesjon vises ikke. Bruk samme `gyldig()`-mønster som i dag.
- Nettverksfeil og andre koder enn de i matrisen gir feilpanelet som før. Testen «nettverksfeil etter forsøk krever oppdatert rangering før valg» skal bestå uendret.
- 401 går fortsatt til sesjonsvarsleren («Sesjonen er utløpt»).
- Logglinjer har bare ID-er og feiltype. Ingen preferansetekst, påstand, prompt eller KI-svar (AD-4, AV-19).
- Tekster ligger i `src/tekster.ts`, og testene finner dem derfra.
- Ingen betalte kall. KI-testene bruker falsk transport.

**Never:**
- Ingen endring av kontrakten (statuskoder, felt) for POST, PUT eller avveining. Ingen ny pakke.
- Ikke T4 (egen tilstand for endret grunnlag) og ikke T5 (refaktorering av tolkningsflyten).
- `ki_kilde: "mal"` skal ikke kreve modell.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Tolkes allerede | POST gir 409 `tolkning_paagar` | Tabellen blir stående. Listen hentes på nytt. Statuslinje og rad viser at preferansen tolkes allerede. | Feiler GET-en, vises feilpanelet som i dag |
| Ikke lenger feilet | POST gir 409 `ikke_feilet` | Som over, med en melding om at preferansen er endret og rangeringen oppdatert | Som over |
| KI utilgjengelig | POST gir 503 `ki_utilgjengelig` | Som over, med en melding om at tolkning ikke er tilgjengelig nå | Som over |
| Ikke lenger gyldig | POST gir 404 `ikke_funnet` | Som PUT i 5.9: listen hentes på nytt, og statuslinjen viser `rp.ikkeGyldig`. Ingen radmelding, fordi kandidaten ikke lenger står i tabellen. | Som over |
| Uventet unntak | `forklar`, `forklar_med_oppslag` eller `forklaringsnøkkel` kaster | 200 `avveining_feilet` med identitet, og én `logger.error`-linje med vakt, kandidat og unntakstypen, uten unntakstekst og traceback | — |
| `forklar` gir `None` | Tolkefeil, ubrukelig JSON, avvist av faktakontrollen, ingen myk faktor | Én logglinje med kandidat-ID og feiltype (`4xx`, `ubrukelig`, `faktakontroll` …). Ingen myk faktor logges på INFO, resten på WARNING. | — |

**Decisions (Johan, 2026-11-28):**
- Spesifikasjonen holdes samlet, med én PR for T2 og T3, selv om den er på omtrent 2400 tokens.
- 404 tas med (raden «Ikke lenger gyldig»).
- Tekstene. Statuslinjen bruker `feiltekst("tolkning_paagar")` og `feiltekst("ki_utilgjengelig")`. For `ikke_feilet` brukes `t.tolkEndret`, fordi listen nå lastes automatisk. Raden viser «Tolkes allerede.», «Endret nå.» og «Tolkning er ikke tilgjengelig nå.»

</frozen-after-approval>

## Code Map

- `frontend/src/komponenter/Kandidatflate.tsx:153-177` -- `provPreferanseHandling`. `catch` sender i dag alt til `tilstandFraFeil`. Gjenbruk `setRadmelding({id, tekst})` og `hentKandidater` → `tilstandFraSvar`, som `lagrePreferanseHandling` (:188-232) gjør ved 404.
- `frontend/src/komponenter/Kandidatflate.tsx:436-439` -- radmeldingen vises når `redigering.melding.id === r.id` og raden ikke redigeres. Den passer også for «Prøv igjen».
- `frontend/src/tekster.ts:13-15, 173-202` -- `feiltekst`-kodene og `kandidatflate`-tekstene (`tolker`, `tolkEndret`, `redigerPreferanse.rad`).
- `frontend/src/kandidater.ts:34-45` -- `gyldigAvveining`. `mal` godtas uten modell (:42).
- `frontend/tester/komponenter/kandidatflate.test.tsx:62-113` -- mønster for «Prøv igjen» med `falskFetch`, `feil(status, kode)` og `kallTil`.
- `frontend/tester/komponenter/avveining.test.tsx:313-334` -- `test.each` over `forhandsgenerert`/`mal` i begge flater. `live()` setter `modell: "test/modell"`.
- `frontend/tester/komponenter/app.test.tsx:16-29` -- mønster for 401 → innlogging med `TEKSTER.sesjonUtlopt`.
- `frontend/src/api.ts:241-252` -- `provPreferanse` og `lagrePreferanse`, begge `beskyttet` (deferred-work 2026-11-28).
- `backend/adaptere/api/main.py:627-654` -- avveiningsruten. KI-delen etter lesetransaksjonen skal få feilvern. `logger` finnes i modulen.
- `backend/adaptere/ki/openrouter.py:255-268` -- `forklar`. De tre `None`-veiene: ingen myk faktor (:257), `Tolkefeil` (:267, `svar.feiltype`), og `les_jsoninnhold`/`avveining.valider` (:268). Skill «ubrukelig» (JSON) fra «faktakontroll» (`valider` avviser).
- `backend/adaptere/ki/demo.py:100-101` -- datafil som mangler, gir `modell = ""`.
- `backend/tester/api/test_avveining.py` -- mønster med `lag_app(engine=engine, ki=...)`, `logg_inn` og `caplog`. `TestClient` uten `with` starter ikke tolketråden.
- `backend/tester/ki/test_openrouter.py` -- `FalskTransport`, `FalskKlokke`, `adapter`, `innhold`, `status`.

## Tasks & Acceptance

**Execution:**
- [x] `frontend/src/tekster.ts` -- de tre radtekstene fra Decisions -- i `kandidatflate`, nær `provPreferanse`.
- [x] `frontend/src/komponenter/Kandidatflate.tsx` -- i `provPreferanseHandling`: `ApiFeil` med de fire kodene i matrisen gir statusmelding, radmelding og ny GET. Alt annet gir `tilstandFraFeil` som før.
- [x] `frontend/tester/komponenter/kandidatflate.test.tsx` -- `test.each` over de fire kodene: tabellen står, meldingene vises, og `kallTil(GET) === 2`. For 409/503 er raden valgbar. Ved `ikke_feilet` har raden ny status uten «Prøv igjen», men med radmeldingen. Ved 404 er kandidaten borte fra den nye listen. 500 med ukjent kode, 500 med en kode fra matrisen og en GET som feiler etter et forventet nei, gir feilpanelet (gjennomgangen).
- [x] `frontend/tester/komponenter/avveining.test.tsx` -- en rad for `mal` med `modell: ""` i `test.each`.
- [x] `frontend/tester/komponenter/app.test.tsx` -- 401 på POST og på PUT `…/preferanse` gir innloggingen med `sesjonUtlopt` (`test.each`).
- [x] `backend/adaptere/api/main.py` -- `try/except Exception` rundt KI-delen av `avveining`. `logger.error` med vakt, kandidat og unntakstypen, uten unntakstekst og traceback (Always, AD-4; endret i gjennomgangen), og svaret er `AvveiningFeiletUt(**identitet)`.
- [x] `backend/adaptere/ki/openrouter.py` -- én logglinje per `None`-vei i `forklar`, med kandidat-ID og feiltype.
- [x] `backend/tester/api/test_avveining.py` -- `ki=None` og en ren `Tolker` gir `avveining_feilet`. En `Forklarer` som kaster, og en `forklaringsnøkkel` som kaster (monkeypatch), gir 200 `avveining_feilet` og en ERROR-post uten `exc_info` og uten unntaksteksten. Demo uten datafil gir `mal` med `modell == ""`.
- [x] `backend/tester/ki/test_openrouter.py` -- `caplog` per `None`-vei: riktig nivå og feiltype, og ingen påstandstekst eller modellsvar i meldingen.
- [x] `docs/testing.md`, `deferred-work.md`, `docs/ki-logg/2026-11-28-retro-5-t2-t3.md` -- testtabellen, punktet om 401 er løst, og KI-loggen med mutasjonene (T7).

**Acceptance Criteria:**
- Gitt «Prøv igjen» med en av kodene i matrisen, når svaret kommer, så står rangeringen, statuslinjen har fokus og meldingen, og knappene er aktive igjen.
- Gitt en hvilken som helst ny test, når koden den vokter tilbakestilles, så blir testen rød. Mutasjonen og den røde meldingen står i KI-loggen.

## Implementation Notes

- `PROV_AVVIST` i `Kandidatflate.tsx` krever både status og kode. En annen status med samme kode gir feilpanelet.
- `forklar` logger `ubrukelig` når `les_jsoninnhold` gir `None`, og `faktakontroll` for alt `valider` avviser.
- Eksisterende test endret: `test_direkte_sertifikatfeil_logger_årsaken_uten_feiltekst` forventer nå også oppsummeringslinjen fra `forklar` (`… ga reservetekst (nettverk).`). Endringen er tilsiktet.
- Testen uten forklaringsport krever ingen ERROR-linje. Ellers ville feilvernet skjult at `isinstance(ki, Forklarer)` var fjernet (mutasjon B3).
- Feilvernet logger med `logger.error` og unntakstypen, ikke `logger.exception`, fordi `logger.exception` skriver unntaksteksten og tracebacken, som kan ha påstander eller modellsvar (Always, AD-4). Matriseraden ble rettet etter dette 2026-11-29 (Spec Change Log).
- Mutasjonene (M1–M11, B1–B13) og de røde meldingene står i `docs/ki-logg/2026-11-28-retro-5-t2-t3.md`.
- Manuell kontroll mot ekte backend er utsatt til gruppas siste kontroll før innlevering (Johan 2026-11-29). Den står i `docs/innlevering/sjekkliste-live-ki.md` under «Test fra en ren klone».

## Spec Change Log

- 2026-11-29, etter gjennomgangen (iterasjon 0, ingen loopback). Utløser: Blind Hunter og Edge Case Hunter fant at `logger.exception` kan skrive påstander eller modellsvar til loggen gjennom unntaksteksten og tracebacken, for eksempel en `ValidationError` fra `AvveiningUt` med `input_value`. Endret: Tasks-punktet for `main.py` og testpunktet for `test_avveining.py` (ikke frosset) sier nå `logger.error` med unntakstypen. Unngått: et feilvern som bryter AD-4 i nettopp de uventede tilfellene. KEEP: feilvernet, identiteten i svaret, at testen uten forklaringsport krever null ERROR-linjer (B3), og alt i frontend. Matriseraden i den frosne delen hadde fortsatt `logger.exception`.
- 2026-11-29, Johan reforhandlet den frosne delen: matriseraden «Uventet unntak» sier nå «én `logger.error`-linje med vakt, kandidat og unntakstypen, uten unntakstekst og traceback». Raden og «Logglinjer har bare ID-er og feiltype» (Always) kunne ikke begge oppfylles, og Johan valgte å fjerne motsigelsen fremfor å forklare den. Koden er uendret. Manuell kontroll er utsatt til gruppas siste kontroll før innlevering.
- 2026-11-29: `main` med Mithads T2 (`01e07e9`) er merget inn i branchen. Koden for T2 er beholdt, og Mithads test er fjernet. Krysstestene står i KI-loggen.

## Review Triage Log

Tre lag: Blind Hunter (BH), Edge Case Hunter (EC) og Verification Gap (VG), på diffen mot `origin/main` etter mergen.

| # | Funn | Vurdering | Rute | Begrunnelse |
|---|---|---|---|---|
| VG1, BH4 | Ingen test for at en `ApiFeil` utenfor matrisen, eller en kode fra matrisen med feil status, gir feilpanelet | medium | patch | Bekreftet: bare nettverksfeilen (ikke `ApiFeil`) gikk til feilpanelet. Ny `test.each` med 500 `intern_feil` og 500 `tolkning_paagar`. M7 og M8 gir rødt. |
| VG2 | Ingen test for at en GET som feiler etter et forventet nei, gir feilpanelet | low | patch | Matrisen krever det. Ny test, og M9 (egen `try` som beholder tabellen) gir rødt. |
| BH1, EC3 | `logger.exception` kan logge innhold | medium | patch | Bekreftet: tracebacken og unntaksteksten følger med. Nå `logger.error` med unntakstypen. Testen krever `exc_info is None` og at markøren i unntaksteksten ikke står i loggen. B10 gir rødt. |
| BH5 | Testdataene for `ikke_feilet` er urealistiske | low | patch | Bekreftet: den andre GET-en ga fortsatt `kunne_ikke_tolkes`. Nå `tolket`, uten «Prøv igjen» og med radmeldingen. M11 (radmelding bare ved `kunne_ikke_tolkes`) gir rødt. |
| BH6 | Fokussjekken kan ikke feile | false | – | M10 (fjern `statusRef.current?.focus()` i `provPreferanseHandling`) gjør alle fire radene røde (`expected <button> to be <p role="status">`). |
| BH7, EC6 | Mutasjonene for `ubrukelig`-veien og for at en godkjent forklaring ikke logges, er ikke prøvd | low | patch | B11 (logg rå `svar`), B12 (fjern linjen for `ubrukelig`) og B13 (INFO-linje ved godkjent forklaring) gir rødt. Står nå i KI-loggen. |
| BH8 | `docs/teknisk-referanse.md` er ikke oppdatert | medium | patch | Bekreftet: avsnittet om avveiningen og logglinjene manglet de nye tilfellene. |
| BH9 | Statusene er oppdatert før gjennomgangen | low | patch | T3 settes til `done` i `sprint-status.yaml` etter verifiseringen. `deferred-work.md` følger samme PR. |
| BH10 | KI-loggen mangler rettelser og gjennomgang | low | patch | Avsnittet «Gjennomgang og rettelser» er lagt til. |
| BH11 | `EksaktePoeng` bygges etter feltrekkefølge | low | patch | Nå `replace` med feltnavnene fra `SCORENAVN`. Importen fra `test_rangering` følger et mønster som finnes fra før (`tester/ki/test_avveining.py`). |
| BH2 | R5-målet (andel som stryker) er ikke nådd uten logging av vellykkede forklaringer | false | – | Uvicorns tilgangslogg har én linje per `GET …/kandidater/{id}/avveining`, med vakt og kandidat i stien. Den gir nevneren. Å logge vellykkede forklaringer er et nytt valg, og testen forbyr det med vilje. |
| BH3 | `faktakontroll` slår sammen alle avvisninger | low | avvist | Lite i daglig bruk, og rettingen gir nye grener. |
| EC1, EC7 | 404 som fjerner den siste gyldige kandidaten, eller datafeil: statuslinjen forsvinner, `rp.ikkeGyldig` vises ikke, og fokus går til `body` | low | defer | Bekreftet ved lesing: tomtilstanden og datafeilen har ikke statuslinjen. Samme vei finnes for PUT fra 5.9, så det er ikke nytt i denne endringen. Ført i `deferred-work.md`. |
| EC2 | «Prøv igjen» på en rad med åpent redigeringsfelt skjuler radmeldingen | low | avvist | Statuslinjen viser meldingen. Rettingen ville endret redigeringsflyten fra 5.9. |
| EC4 | Demoveien uten myk faktor logger ikke | low | avvist | Intensjonen gjelder `forklar` i OpenRouter. Demo kaller aldri modellen. |
| EC5 | `kilde` som er `None` i demo gir `avveining_feilet` uten logg | low | avvist | `siste_kilde` settes av alle veiene i `forklar_med_oppslag` som gir påstander. Ingen kjent vei når dit. |

## Verification

**Commands:**
- `.venv\Scripts\python -m pytest` (fra `backend/`) -- forventet: alle grønne, også arkitektur og ruff.
- `npm.cmd run build` og `npm.cmd run test` (fra `frontend/`, én kjøring om gangen) -- forventet: grønt.

**Manual checks (if no CLI):**
- Ekte backend i demo-modus: «Prøv igjen» mens oppstartstolkningen pågår, skal gi «tolkes allerede» uten at tabellen forsvinner. Hvis det ikke lar seg gjenskape, føres det som åpent punkt. Utsatt til gruppas siste kontroll før innlevering (Johan 2026-11-29), se `docs/innlevering/sjekkliste-live-ki.md`.
