---
title: 'Retro 5, T4: egen tilstand for endret grunnlag i forklaringspanelet'
type: 'feature'
created: '2026-11-29'
status: 'done'
baseline_commit: '68aff7f2b6038a72eff5a8efee9f2922da79f9db'
route: 'dispatch'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/implementation-artifacts/epic-5-retro-2026-11-28.md'
  - '{project-root}/docs/testing.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Når grunnlaget endres i bakgrunnen (oppstartstolkning, «Prøv igjen», redigering), får et åpent forklaringspanel et svar med nytt grunnlagsmerke. Frontend forkaster svaret og viser «Reservetekst · KI-forklaring utilgjengelig», som sier at KI feilet når årsaken er at visningen er foreldet (R1). Mest synlig når sensor prøver appen rett etter oppstart.

**Approach:** Variant A, bare frontend (Johan 2026-11-29, S4). Et svar for samme vakt og kandidat med et annet, ikke-tomt grunnlagsmerke gir en egen paneltilstand med tekst og en knapp som laster flaten på nytt. Alt annet som i dag gir reservetekst, gjør det fortsatt. README-linjen under «Feilsøking» (variant C) og AD-4 oppdateres til den nye atferden.

## Boundaries & Constraints

**Always:**
- Gjelder begge flater: knappen henter kandidatlisten på nytt i `Kandidatliste` og godkjenningsgrunnlaget på nytt i `Godkjenningsflate`.
- Sent svar etter vaktbytte eller ny sesjon vises ikke (samme `gyldig()`-mønster som T2).
- Nøkkeltallene vises også i den nye tilstanden, og godkjenningsknappen er aktiv (som ved reservetekst).
- Tekster i `src/tekster.ts`. Testene finner dem derfra.

**Never:**
- Ingen endring i backend eller API-kontrakten (variant B er valgt bort). Ingen ny pakke.
- Ikke ny tilstand for transportfeil, `datafeil`, 404, feil vakt eller feil kandidat. De gir reservetekst som før.
- Ingen automatisk omlasting uten at brukeren trykker.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Endret grunnlag | `ok` eller `avveining_feilet` med riktig vakt og kandidat, merke ≠ vist merke | Panelet viser endret-teksten og knappen, ikke reserveteksten og ikke påstandene | — |
| Last på nytt i listen | Trykk på knappen | Tabellen blir stående til ny GET er ferdig, statuslinjen får fokus og meldingen, nye rader med nytt merke | GET feiler → feilpanelet som i dag |
| Last på nytt ved godkjenning | Trykk på knappen | Grunnlaget hentes på nytt (`setForsok`), og meldingen `godkjenning.endret` vises | Som ved 409 i dag |
| Tomt eller manglende merke | Riktig vakt og kandidat, `grunnlagsmerke` tom eller ikke streng | Reservetekst | — |
| Feil vakt eller kandidat | Uansett merke | Reservetekst som i dag | — |

**Decisions (Johan, 2026-11-29):**
- Tekstene. Panelet (`role="status"`): «Grunnlaget er endret etter at visningen ble hentet. Last på nytt for å se en oppdatert forklaring.» Kildelinjen i `meta`: «Grunnlaget er endret · forklaringen er ikke vist». Knappen: «Last på nytt». Statuslinjen i listen etterpå: «Listen er lastet på nytt.» Godkjenningsflaten gjenbruker `godkjenning.endret`.
- Gjenbruk. Svaret som forkastes, legges i oppslaget under sitt eget merke når det er gyldig for det merket (`gyldigAvveining`, eller bekreftet `avveining_feilet` for det merket), og bare hvis nøkkelen ikke finnes fra før. Etter omlasting vises forklaringen uten nytt KI-kall.
- Spesifikasjonen holdes samlet i én PR (omtrent 2000 tokens).

</frozen-after-approval>

## Code Map

- `frontend/src/avveiningsoppslag.tsx:7-17` -- `lastKontrollert`. `Panelresultat` får `"endret"`. Riktig vakt og kandidat, status `ok`/`avveining_feilet` og et ikke-tomt merke som ikke er det viste, gir `"endret"`. `AvveiningerForVakt` sletter i dag bare `null` fra kartet. `"endret"` kan ligge i kartet, fordi merket ikke kommer tilbake (`preferanseversjon` øker, 5.9).
- `frontend/src/kandidater.ts:35-46` -- `gyldigAvveining`. Uendret. Brukes fortsatt for `ok` med riktig merke.
- `frontend/src/komponenter/Avveiningspanel.tsx:20-68` -- nye props `onLastPaaNytt: () => void` og `opptatt?: boolean` (knappen er deaktivert mens listen har en handling i gang). Den nye grenen ved siden av `svar === "reserve"`.
- `frontend/src/komponenter/Kandidatflate.tsx:171-207` -- `provPreferanseHandling` er mønsteret for den nye `lastPaaNyttHandling`: `opptatt`, `gyldig()`, `statusRef.current?.focus()`, `hentKandidater` → `tilstandFraSvar`, `tilstandFraFeil` ved feil. Send den gjennom `Rangeringstabell` (:342) og `Kandidatrad` (:440, panelet på :487).
- `frontend/src/komponenter/Godkjenningsflate.tsx:66-68, 168-169` -- 409-veien (`setMelding(t.endret); setForsok`) er mønsteret. Panelet får en `onLastPaaNytt` som gjør det samme.
- `frontend/src/tekster.ts:157-170` -- `kandidatflate.avveining`. `godkjenning.endret` på :253.
- `frontend/tester/komponenter/avveining.test.tsx:449-463` -- `test.each` «godkjenning forkaster svar med feil identitet». Raden `{ grunnlagsmerke: METTE.grunnlagsmerke }` skal nå gi endret-tilstanden. Flytt den til en egen test. `forsinkFørste`, `live()`, `kallTil` og `falskFetch` med lister av svar finnes.
- `README.md:257-262` -- Feilsøkingslinjen fra `68aff7f`.
- `_bmad-output/planning-artifacts/architecture/architecture-ibe160-turnusprosjekt-2026-09-29/ARCHITECTURE-SPINE.md:87` -- AD-4: «Ved transportfeil eller svar med feil identitet får panelet reservetekst.»
- `_bmad-output/planning-artifacts/ux-designs/ux-ibe160-turnusprosjekt-2026-09-26/EXPERIENCE.md:83` -- State Patterns, raden for Avveining feilet.

## Tasks & Acceptance

**Execution:**
- [x] `frontend/src/tekster.ts` -- tekstene fra Decisions, i `kandidatflate.avveining` (panelet) og `kandidatflate` (statuslinjen).
- [x] `frontend/src/avveiningsoppslag.tsx` -- `"endret"` i `Panelresultat` og `lastKontrollert`, og gjenbruk etter Decisions.
- [x] `frontend/src/komponenter/Avveiningspanel.tsx` -- den nye tilstanden med knapp.
- [x] `frontend/src/komponenter/Kandidatflate.tsx` -- `lastPaaNyttHandling`, og send den ned til panelet.
- [x] `frontend/src/komponenter/Godkjenningsflate.tsx` -- `onLastPaaNytt` som ved 409.
- [x] `frontend/tester/komponenter/avveining.test.tsx` -- matriseradene i begge flater, den flyttede raden, `kallTil` for liste, grunnlag og forklaring, fokus på statuslinjen, at sent svar etter vaktbytte ikke vises, og at forklaringen etter omlasting kommer uten nytt kall (`kallTil(forklaring) === 1`). Et gjenbrukt svar skal ikke overskrive en forespørsel som finnes fra før.
- [x] `README.md`, `ARCHITECTURE-SPINE.md` (AD-4), `EXPERIENCE.md` (State Patterns), `docs/testing.md` (tabellen), `docs/modellvalg-stories.md` (T4: Sonnet, gjennomgang med Opus; bygget på Opus), `sprint-status.yaml` (T4 `done`), `docs/emne/vurderingsmatrise.md` (T4), `docs/ki-logg/2026-11-29-retro-5-t4.md` (med mutasjonene, T7).

**Acceptance Criteria:**
- Gitt en åpen rad når en tolkning lagres i bakgrunnen, når svaret kommer med nytt merke, så viser panelet endret-tilstanden, og etter «Last på nytt» viser raden forklaringen for det nye merket.
- Gitt en ny test, når koden den vokter brytes, så blir testen rød. Mutasjonen og den røde meldingen står i KI-loggen.

## Verification

**Commands:**
- `npm.cmd run build` og `npm.cmd run test` (fra `frontend/`, én kjøring om gangen) -- forventet: grønt.
- `.venv\Scripts\python -m pytest` (fra `backend/`) -- forventet: uendret og grønt (ingen backendendring).

**Manual checks (if no CLI):**
- Ekte backend i demo-modus: åpne vakt #4127 i to faner. Endre preferanseteksten til en kandidat i fane 2 (5.9). Åpne en lukket rad i fane 1. Panelet skal vise endret-tilstanden, ikke reserveteksten, og «Last på nytt» skal gi forklaringen. Gjør det samme på godkjenningsflaten. Kontroller fokusmarkeringen på knappen og layout i et vindu på 680 px (AV-17). Lar det seg ikke gjenskape, føres det som åpent punkt.

## Implementation Notes

- Koden, testene og mutasjonene M1–M11 står i `docs/ki-logg/2026-11-29-retro-5-t4.md`.
- Etter gjennomgangen: rettelsene og mutasjonene N1–N6 står i KI-loggen under «Gjennomgang og rettelser». Raden som ba om omlastingen åpnes igjen (`omlastetId`), og ID-en nullstilles av «Prøv igjen» og lagring, så den ikke gir nye kall senere.
- T4 står `in-progress` i sprintstatus til PR-en er merget. Den manuelle kontrollen er ført i `docs/innlevering/sjekkliste-live-ki.md`.

## Spec Change Log

## Review Triage Log

Tre lag: Blind Hunter (BH), Edge Case Hunter (EC) og Verification Gap (VG), på diffen mot `68aff7f` uten spesifikasjonen. Iterasjon 0.

| # | Funn | Vurdering | Rute | Begrunnelse |
|---|---|---|---|---|
| VG3, BH4, EC1 | «Last på nytt» på godkjenningsflaten etter et usikkert POST opphever `usikkert` og gjør Godkjenn aktiv igjen | medium | patch | Bekreftet: effekten for `forsok` kjører `setUsikkert(false)`, og knappen sperres bare av `venter`. Sperren fra 3.2 (kontroll i Vaktvalg før nytt forsøk) omgås. |
| EC2, EC8, BH9 | `endret` blir liggende i oppslaget, men merket kan komme tilbake | medium | patch | Bekreftet: `lagre_resultat` skriver `tolkefeil` uten å øke `preferanseversjon`, så to «Prøv igjen» med feiltypene X, Y og X gir merkene A, B og A. Er listen lastet med A igjen, gir oppslaget `endret` hver gang, og «Last på nytt» går i ring. Kommentaren og KI-loggens valg 5 bygger på en antakelse som ikke holder. |
| EC6, BH7 | En annen rad enn nr. 1 kommer tilbake lukket etter «Last på nytt» | medium | patch | Bekreftet: `Kandidatrad` monteres på nytt (merket står i nøkkelen) og åpner bare plass 1. Akseptkriteriet sier at raden viser forklaringen. Testene bruker en liste med én kandidat. Rettingen: raden som ba om omlastingen, åpnes igjen. Det er intern tilstand uten nye kall, fordi svaret er gjenbrukt. |
| VG1, VG4 | Ingen test viser at gjenbruk krever et gyldig svar for det nye merket | medium | patch | Gap fra VG. Uten testen kan `forMerke` for det nye merket fjernes uten at noe blir rødt. |
| VG2 | Ingen test for at «Last på nytt» er sperret mens POST pågår | medium | patch | Gap fra VG. Et klikk under POST ville forkastet et vellykket `godkjent` via `gjelder()`. |
| EC7 | Tomt vist merke gir nå `endret` i stedet for reservetekst | low | patch | Bekreftet: `gyldigAvveining` krever `!!merke`, men den nye grenen gjør det ikke. Intensjonen sier at det som ga reservetekst, fortsatt skal gjøre det. Rettingen er `!!merke`. |
| BH8 | EXPERIENCE.md sier «nyere» merke, men koden sjekker bare at det er et annet | low | patch | Bekreftet. Frontend kan ikke vite hva som er nyest. Ordet rettes til «annet», som i AD-4. |
| BH13 | Gjenbrukskoden sjekker `gjenbruk` to ganger | low | patch | Bekreftet. Rettingen er en ren forenkling. |
| BH10 | KI-loggen mangler rettelsene og grunnen til Opus. «Bygget på Opus» står i begrunnelseskolonnen | low | patch | Policy krever at rettelser logges. Johan valgte Opus ved oppstart. |
| BH1 | Sprintstatus og vurderingsmatrisen sier `done` mens gjennomgang, merge og manuell kontroll gjenstår | low | patch | Bekreftet. T4 står `in-progress` til PR-en er merget. Den manuelle kontrollen føres i sjekklisten for live KI, som for T3. Johan avgjør om T4 settes `done` med kontrollen utsatt. |
| BH12 | Den manuelle kontrollen står bare som prosa | low | patch | Føres i `docs/innlevering/sjekkliste-live-ki.md` (samme sted som T2/T3) og i `issues.md` via sesjonsloggen. |
| BH2, EC3 | «Last på nytt» mens et preferansefelt er åpent, sletter utkastet | low | avvist | Bekreftet, men det er samme oppførsel som R8 godtok for «Prøv igjen» etter 5.5-identitetsregelen. Det skjer sjelden, og rettingen endrer redigeringsflyten fra 5.9. |
| BH3, EC5 | Fokus går til `body` etter «Last på nytt» på godkjenningsflaten | low | avvist | Samme vei som 409 `endret_grunnlag` fra 3.2 (`setForsok` gir «laster»). Meldingen står i `role="status"`. Skjermleser er v2. |
| EC4 | Når omlastingen gir tomtilstand eller datafeil, går fokus til `body` | low | avvist | Allerede ført i `deferred-work.md` (T2, EC1/EC7). Ikke nytt i denne endringen. |
| BH6 | «Last på nytt» har ikke kandidatnavnet i det tilgjengelige navnet | low | avvist | Knappen står inne i en region med navnet til kandidaten. Rettingen gir ny tekstfunksjon og endrede oppslag. Skjermleser er v2. |
| BH4 (tekst) | `godkjenning.endret` sier «godkjenner på nytt» også når brukeren ikke har prøvd | low | avvist | Teksten er Johans valg (Decisions, frosset). |
| BH5 | Ingen test for Godkjenn trykket mens panelet viser `endret`, eller for GET som feiler etter omlasting på godkjenningsflaten | low | avvist | Begge går gjennom eksisterende veier som er testet: 409 (`409 henter nytt grunnlag …`) og `lastGodkjenning` med feil (`godkjenningsflate.test.tsx`). |
| BH7 (del) | Rader som allerede har vist forklaringen for det gamle merket, beholder den uten varsel | false | – | Ikke nytt. Forklaringen var gyldig for merket raden viser (5.5). Raden viser ikke tall fra et nyere grunnlag. |
| BH11 | Spesifikasjonen er ikke med i diffen | false | – | Det er med vilje. Spesifikasjonen går bare til Edge Case Hunter, som claims-fil. |
