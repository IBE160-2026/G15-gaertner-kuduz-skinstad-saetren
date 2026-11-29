# Retro 5, T4: endret grunnlag i forklaringspanelet

## 2026-11-29 kl. 13:28 — johagartnerHiMolde

### Oppgave
Johan ba om å bygge T4 fra retroen for epic 5 som variant A, bare i frontend. Et forklaringspanel som får et svar med et annet grunnlagsmerke, skal si at grunnlaget er endret og tilby å laste på nytt, i stedet for å vise «Reservetekst · KI-forklaring utilgjengelig» (R1). Arbeidet går i branch med PR, som vedtatt 2026-11-29.

### Plan
- `bmad-build` i branchen `retro-5-t4-endret-grunnlag`. Anbefalt modell var Sonnet med gjennomgang med Opus, men Johan valgte å fortsette på Opus.
- Spesifikasjon: [spec-retro-5-t4-endret-grunnlag.md](../../_bmad-output/implementation-artifacts/spec-retro-5-t4-endret-grunnlag.md). Johan avgjorde tre spørsmål: tekstene etter forslaget, gjenbruk av det forkastede svaret under sitt eget merke, og spesifikasjonen samlet (omtrent 2000 tokens).
- En implementeringsagent bygde fra spesifikasjonen. Tre uavhengige gjennomgangsagenter på Opus (Blind Hunter, Edge Case Hunter og Verification Gap) gikk gjennom diffen. Rettelsene gikk tilbake til implementeringsagenten.

### Resultat
- **Frontend:**
  - `avveiningsoppslag.tsx` gir `endret` for et svar med riktig vakt og kandidat, men et annet, ikke-tomt merke (også det viste merket må være ikke-tomt). Det forkastede svaret gjenbrukes under sitt eget merke når det er gyldig for det.
  - `Avveiningspanel` viser teksten, kildelinjen og knappen «Last på nytt».
  - Kandidatlisten henter listen på nytt med tabellen stående og fokus på statuslinjen. Raden som ba om omlastingen, åpnes igjen.
  - Godkjenningsflaten laster på nytt som ved 409, men ikke mens POST pågår eller etter et usikkert POST.
- **Dokumentasjon:**
  - Planverk: AD-4 i spinen, en ny rad i State Patterns i EXPERIENCE.md og README-linjen under «Feilsøking».
  - Testing og KI-logg: `docs/testing.md` og [KI-loggen](../../docs/ki-logg/2026-11-29-retro-5-t4.md) med mutasjonene M1–M11 og N1–N6.
  - Status og oversikter: `modellvalg-stories.md`, sjekklisten for live KI, sprintstatus (T4 `in-progress` til merge) og vurderingsmatrisen.
- **Gjennomgangen:** Bekreftet og rettet:
  - usikkert-sperren ble opphevet
  - `endret` ble liggende i oppslaget selv om merket kan komme tilbake (A–B–A via `tolkefeil`)
  - et tomt vist merke ga `endret`
  - en annen rad enn nr. 1 kom tilbake lukket
  - to testhull
  
  Sju funn ble avvist med begrunnelse (Review Triage Log). Hovedøkten rettet selv at `omlastetId` ikke ble nullstilt av «Prøv igjen» og lagring. Det er ikke testet, og står i KI-loggen.
- **Verifisert:** `npm run build`, 147 av 147 komponenttester og 945 av 945 backendtester (Windows).
- Committet i `3a74754` i branchen. Ikke pushet, og ingen PR.
- Punktet om T4 variant A fra [sluttspurt-rydding](964-2026-11-29-10-50-57-sluttspurt-rydding.md) er løst. README-linjen er oppdatert i samme commit.

### Åpne punkter
- Manuell kontroll av T4 mot ekte backend i demo-modus:
  - to faner: endre preferansen i fane 2 og åpne en lukket rad i fane 1
  - det samme på godkjenningsflaten
  - fokus på knappen og layout ved 680 px
  
  Står i `docs/innlevering/sjekkliste-live-ki.md`.
- Johan avgjør om T4 settes til `done` ved merge med den manuelle kontrollen utsatt, slik T3 ble, eller først etter kontrollen (AV-22).

## 2026-11-29 kl. 13:40 — johagartnerHiMolde

### Oppgave
Johan avgjorde statusen for T4 og ba om at arbeidet pushes og at PR opprettes.

### Plan
- Før avgjørelsen inn i sprintstatus og vurderingsmatrisen.
- Push branchen og opprett PR med instruksen om å merge ved godkjenning.

### Resultat
- T4 settes til `done` i sprintstatus. Det gjelder fra merge, med eventuelle endringer fra PR-gjennomgangen. Den manuelle kontrollen gjøres i de avsluttende testene. Vurderingsmatrisen sier det samme.
- Punktet om status for T4 i `issues.md` er løst.

### Åpne punkter
- Manuell kontroll av T4 i de avsluttende testene (`docs/innlevering/sjekkliste-live-ki.md`).
