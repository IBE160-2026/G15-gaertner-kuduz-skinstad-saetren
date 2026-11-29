# Retro-5-t2-t3-feilhandtering

## 2026-11-29 kl. 10:04 — johagartnerHiMolde

### Oppgave
Hente siste endringer og fortsette `bmad-build` for T2 og T3 fra retroen for epic 5 der vi slapp: steg 04, gjennomgangen. Mithad hadde lagt T2 rett på `main` (`01e07e9`) parallelt med branchen. Johan ville beholde versjonen som dekker mest, og ville at sluttilstanden skulle stemme med dokumentasjonen og ha grønne tester. Johan godkjenner PR-en selv.

### Plan
- Sammenligne de to T2-versjonene, med krysstester i begge retninger.
- Merge `origin/main` inn i branchen, beholde T2 fra branchen og fjerne Mithads test.
- Kjøre steg 04 med tre uavhengige gjennomgangsagenter, vurdere funnene og rette.
- Kjøre mutasjoner (T7), full verifisering, steg 05 og PR.
- Spesifikasjonen: [spec-retro-5-t2-t3-feilhandtering.md](../../_bmad-output/implementation-artifacts/spec-retro-5-t2-t3-feilhandtering.md). Forrige logg: [retro-5-tiltak](966-2026-11-28-11-38-36-retro-5-tiltak.md).

### Resultat
- **Krysstester:**
  - Mithads tre tester mot koden på branchen ble røde bare på grunn av tekstene. Med tekstene fra spesifikasjonen bestod de.
  - Testene på branchen mot Mithads kode, kjørt i en midlertidig worktree, ble røde av tre grunner:
    - ved 404 erstattet feilpanelet fortsatt tabellen;
    - ved `ikke_feilet` sto det «Last kandidatene på nytt» etter at listen var hentet;
    - ved 409/503 sto samme lange tekst to steder.
- **Merge:** `6a21cbb`. Konflikten i `Kandidatflate.tsx` er løst med versjonen fra branchen, og Mithads test er fjernet. Mithads KI-logg er uendret, og merknaden om T2 i `sprint-status.yaml` viser til branchen.
- **Gjennomgang** (Blind Hunter, Edge Case Hunter, Verification Gap). Alle funnene står i Review Triage Log i spesifikasjonen. Rettet i `3478fdc`:
  - `logger.exception` i avveiningsruten kunne logge innhold (AD-4). Nå brukes `logger.error` med unntakstypen.
  - Første utkast til rettingen ga `UnboundLocalError`, fordi variabelen het `feil`. Den heter nå `unntak`.
  - Nye frontendtester:
    - status og kode som ikke er i matrisen, gir feilpanelet;
    - en GET som feiler etter et forventet nei, gir feilpanelet.
  - Realistiske testdata for `ikke_feilet`.
  - `EksaktePoeng` bygges med feltnavn.
  - `docs/teknisk-referanse.md`, `testing.md`, KI-loggen og `deferred-work.md` er oppdatert. T3 står som `done`.
- **Mutasjoner:** M7–M11 og B10–B13 ga røde tester og ble tilbakestilt. BH6 («fokussjekken kan ikke feile») ble motbevist med M10.
- **Verifisering:**
  - `pytest`: 945 bestått.
  - `npm run build`: grønt.
  - `npm run test`: 52 modultester og 102 komponenttester bestått.
- **PR:** [#43](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/pull/43).
- **Punktet lukket i issues.md:** «T2 og T3 bygges med `bmad-build` i en branch med PR».
- **Oppfølging samme dag:** Johan valgte å fjerne motsigelsen i stedet for å forklare den.
  - Matriseraden «Uventet unntak» i spesifikasjonen sier nå `logger.error` med unntakstypen. Johan reforhandlet den låste delen.
  - Spec Change Log, KI-loggen og `sprint-status.yaml` er oppdatert. Koden er uendret.
  - Den manuelle kontrollen er utsatt til gruppas siste kontroll før innlevering. Den står nå i `docs/innlevering/sjekkliste-live-ki.md` under «Test fra en ren klone», og i spesifikasjonen, KI-loggen og `testing.md`.
  - Punktet om bekreftelse er lukket i issues.md.

### Åpne punkter
- Manuell kontroll i demo-modus mot ekte backend: «Prøv igjen» mens oppstartstolkningen pågår, skal gi «tolkes allerede» uten at tabellen forsvinner. Utsatt til gruppas siste kontroll før innlevering (sjekklisten for live KI).
- Utsatt (`deferred-work.md`): 404 eller datafeil etter «Prøv igjen» eller «Lagre» som tømmer listen, viser ikke statuslinjen, og fokus går til `body`. Gjelder også PUT fra 5.9.
