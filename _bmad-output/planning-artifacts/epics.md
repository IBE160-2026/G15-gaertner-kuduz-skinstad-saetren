---
stepsCompleted: [step-01-validate-prerequisites, step-02-design-epics, step-03-create-stories, step-04-final-validation]
inputDocuments:
  - _bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/prd.md
  - _bmad-output/planning-artifacts/architecture/architecture-ibe160-turnusprosjekt-2026-09-29/ARCHITECTURE-SPINE.md
  - _bmad-output/planning-artifacts/ux-designs/ux-ibe160-turnusprosjekt-2026-09-26/DESIGN.md
  - _bmad-output/planning-artifacts/ux-designs/ux-ibe160-turnusprosjekt-2026-09-26/EXPERIENCE.md
  - _bmad-output/planning-artifacts/briefs/brief-ibe160-turnushjelperen-2026-09-08/addendum.md
  - _bmad-output/planning-artifacts/ux-designs/ux-ibe160-turnusprosjekt-2026-09-26/mockups/key-vaktvalg.html
---

# Turnushjelperen - Epic-oppdeling

## Oversikt

Dette dokumentet deler kravene fra PRD, UX-kontrakten (DESIGN.md + EXPERIENCE.md) og arkitektur-spinen opp i epics og stories som kan implementeres. Lovgrunnlaget i addendum §2 er brukt for grensetilfellene i regelmotoren. Mockupen `key-vaktvalg.html` er brukt for detaljene på Vaktvalg-flaten.

## Kravoversikt

### Funksjonelle krav

FR1: Turnusansvarlig kan velge én Vakt fra en eksisterende Turnus som må bemannes på nytt. Ved valg vises Vaktens tidspunkt og kompetansekrav, og valget starter filtrering og Rangering (FR2–FR9, FR14) uten ytterligere handling.
FR2: Systemet utelukker en Kandidat hvis Kandidatens Kompetansenivå er under Vaktens definerte minstekrav. 100 % av slike Kandidater filtreres bort i definerte testscenarioer. Kompetansenivå påvirker bare filtreringen og gir ingen poeng i Rangeringen (FR9).
FR3: Systemet utelukker en Kandidat som allerede har en Vakt som overlapper i tid med Vakten som skal bemannes. 100 % filtreres bort i definerte testscenarioer.
FR4: Systemet utelukker en Kandidat som ville fått mindre enn 11 timer sammenhengende hvile per 24 timer ved å ta Vakten. 100 % filtreres bort i testscenarioer, og samme Kandidat + Vakt gir samme resultat hver gang.
FR5: Systemet utelukker en Kandidat som ville fått mindre enn 35 timer sammenhengende fri per 7 dager ved å ta Vakten. 100 % filtreres bort i testscenarioer.
FR6: Når ingen Kandidater er gyldige, viser systemet en eksplisitt melding i stedet for en tom liste. Meldingen er tekstlig og visuelt forskjellig fra laste- og feiltilstand.
FR7: Systemet beregner en forenklet kostnad per Gyldig kandidat (ordinær sats vs. overtidssats). Samme Kandidat + Vakt gir samme kostnad hver gang, og beregningen er uavhengig av KI. Full lønnskostnad med tillegg, avgifter og tariff er utenfor omfang.
FR8: Systemet viser Timebelastningen for hver Gyldig kandidat: planlagte timer i kalenderuken Vakten starter i, uten Vakten, som andel av 36 timer, konsistent med Kandidatens øvrige Vakter i Turnusen. 90 %-grensen er bare en visuell indikator.
FR9: Systemet rangerer alle Gyldige kandidater etter et definert sett Myke faktorer (kostnad 40 %, arbeidsbelastning 35 % fordelt på Timebelastning 20 % og Ulempebelastning 15 %, Ansattpreferanse 25 %, PRD §4.4). Kompetanse vurderes bare som Hard regel (FR2) og gir ingen rangeringspoeng. Minst ett scenario viser at billigste Kandidat ikke rangeres høyest. Samme input gir samme rekkefølge hver gang.
FR10: Systemet bruker en språkmodell til å tolke tekstbaserte Ansattpreferanser til strukturert input for Rangeringen. Språkmodellen utfører ikke selve rangeringsberegningen.
FR11: Systemet genererer en KI-forklaring (Avveining) per Kandidat i Rangeringen: hvorfor Kandidaten kan ta Vakten, hva som trekker opp og ned, kostnadsvurdering og relevante Ansattpreferanser. Forklaringen nevner aldri en utelukket Kandidat. Ved feil, tomt eller ubrukelig svar vises en forhåndsdefinert reservetekst eller feilmelding, og systemet fortsetter uten å krasje.
FR12: Turnusansvarlig kan velge en hvilken som helst Gyldig kandidat, ikke nødvendigvis den øverste, og gi eksplisitt Godkjenning. Ingen endring i Turnusen anses gjennomført før Godkjenning er gitt, og systemet kan ikke gjennomføre Godkjenning automatisk.
FR13: Turnusansvarlig kan logge inn med brukernavn og passord. Ingen funksjonalitet i FR1–FR12 er tilgjengelig uten gyldig innlogging. Flere roller, tilgangsnivåer og SSO er utenfor omfang.
FR14: Systemet beregner Ulempepoeng for hver Gyldig kandidat ut fra Kandidatens Vakter i de 672 faktiske timene før Vaktens start (AV-09) (hverdag 06–18 = 0, hverdag 18–22 = 1, helg 06–22 = 2, natt 22–06 = 3 poeng per time, hver time telles én gang). Poengene regnes om til Ulempescore = maks(0, 100 × (1 − Ulempepoeng / tak)), med konfigurerbart tak på 300. Ulempebelastningen vises separat fra Timebelastningen, med poengsum og fordeling på kveld, helg og natt. Samme input gir samme resultat hver gang, og beregningen er uavhengig av KI (PRD §4.3, lagt til 2026-10-30).

### Ikke-funksjonelle krav

NFR1 (Reproduserbarhet): Harde regler, kostnad, Timebelastning, Ulempebelastning og Rangering er deterministiske: samme strukturerte input gir samme resultat hver gang (SM-5).
NFR2 (Lekkasje-invariant): En Kandidat utelukket av en Hard regel kan aldri forekomme i Rangeringen eller nevnes i KI-forklaringen. Dette er en testbar invariant (SM-2, PRD §4.2).
NFR3 (KI-grense): KI beregner aldri Harde regler, arbeidstid, kostnad eller Rangering. KI mottar allerede filtrerte og beregnede data og kan ikke endre dem (PRD §4.5, §5).
NFR4 (Robusthet ved KI-feil): Feil, tomt eller ubrukelig svar fra språkmodellen, inkludert fartsgrense, gir reservetekst eller feilmelding i stedet for Avveining, aldri en anbefaling uten grunnlag. Systemet krasjer ikke (FR11).
NFR5 (Menneskelig sluttbeslutning): Ingen endring gjennomføres automatisk. Godkjenning krever alltid Turnusansvarliges eksplisitte handling (SM-8).
NFR6 (Tilgangskontroll): Alle funksjoner utenom innlogging krever gyldig sesjon (FR13).
NFR7 (Hemmeligheter): API-nøkler (OpenRouter) leses fra miljøvariabler og skrives aldri i kildekode. JWT-signeringsnøkkelen lages ved oppstart og holdes i minnet (OP-10). Miljøvariabler dokumenteres uten verdi i `.env.example` (AGENTS.md).
NFR8 (Testdekning av harde regler): Hver Hard regel har egen testmodul som dekker grensetilfellene. En regel er ikke ferdig uten slike tester. Testdekning per regel prioriteres over antall regler (SM-C1, AGENTS.md).
NFR9 (Kjørbar fra rent repo): Systemet kan bygges og kjøres fra en ren klone uten manuelle unntak eller udokumenterte oppsettsteg (SM-9, addendum §6).
NFR10 (Korrekthet foran hastighet): Rask KI-respons optimeres ikke på bekostning av at forklaringen er korrekt og aldri nevner en utelukket Kandidat (SM-C2).
NFR11 (Fiktive data): Bare fiktive data, ingen ekte personopplysninger og ingen integrasjon mot reelle HR-, lønns- eller turnussystemer (PRD §5).
NFR12 (Omfang): Én Vaktendring om gangen. Ingen generering eller optimalisering av hel Turnus, ingen vaktbytte og ingen ansattportal i v1 (PRD §5).
NFR13 (Språk): Brukergrensesnittet er bare på norsk bokmål, uten i18n i v1 (EXPERIENCE.md § Foundation).
NFR14 (Kjørbar uten gruppens nøkkel): Appen kan kjøres i demo-modus uten API-nøkkel. Grensesnittet viser alltid om en Avveining er live, forhåndsgenerert eller malbasert. En feil i live-modus gir reservetekst, ikke stille overgang til demo-modus (PRD §4.5, SM-9, AD-6).

### Tilleggskrav

**Oppstart (påvirker Epic 1 Story 1):** Arkitekturen angir ingen starter-mal. Prosjektet er greenfield og må stilles opp fra bunnen etter kildetreet i ARCHITECTURE-SPINE.md § Structural Seed: `backend/` (Python, FastAPI 0.141.1, SQLAlchemy/SQLite, pytest) og `frontend/` (React 19.3.0, Vite 8.3.1, TypeScript 7.0.2), `docs/ki-logg/` og `.env.example`. Når prosjektfilene finnes, skal de faktiske kommandoene for installasjon, kjøring og test føres inn i AGENTS.md § Kjøring og verifisering.

**Arkitekturstruktur**
- Heksagonal arkitektur (lett): `domene/regelmotor` og `domene/porter` er domenekjernen, ren Python uten avhengighet til rammeverk, database eller KI. Adaptere: `adaptere/api` (FastAPI), `adaptere/web` (React SPA), `adaptere/ki` (OpenRouter, eller demo-modus etter AD-6) og `adaptere/lagring` (SQLAlchemy/SQLite).
- AD-1/AD-2: `domene/*` importerer aldri fra noen `adaptere/*`-pakke. Dette håndheves statisk med en import-linter-kontrakt og en test som feiler ved brudd.
- AD-1: En kjøretidstest i `tester/` verifiserer at forklaringsporten og forklaringens output ikke inneholder utelukkede kandidater, og skiller dette fra tolkingsportens behandling av Ansattpreferanse før filtrering.
- Porter (frosne dataklasser, eid av `domene/porter`, AV-18):
  - Bare `adaptere/ki` fastsetter en ny semantisk `TolketPreferanse`; `adaptere/lagring` kan rekonstruere en tidligere lagret, validert verdi uten ny tolkning (AD-1).
  - `RangertKandidat` konstrueres bare av `domene/regelmotor`. Minimumsfelt: kandidat-referanse (id/navn), Kompetansenivå, kostnadstype + beløp, Timebelastning (timer + prosent av terskel), Ulempebelastning (Ulempepoeng, Ulempescore og timer fordelt på kveld, helg og natt), rangeringsplass og tilhørende `TolketPreferanse`.
  - `UtelukkelsesOppsummering` konstrueres bare av `domene/regelmotor` og gir antall per Hard regel til Ekskludert-boksen.
- KI-adapteren har to ensrettede roller som begge orkestreres av `adaptere/api`: tolk (tekst → `TolketPreferanse`) før Rangering, og forklar (`RangertKandidat` → Avveining) etter Rangering. Domenekjernen kaller aldri KI.
- Vellykket preferansetolkning lagres per Ansatt/preferansetekst av `adaptere/lagring`. Regelmotoren får lagret tolkning når den finnes; ved venting eller feil får den midlertidige 50 poeng med egen status (P-05), aldri et live KI-kall under Rangering.
- Komposisjon og avhengighetsinjeksjon skjer i oppstartslaget til `adaptere/api`.

**API og sesjon**
- AD-3: Vellykket innlogging gir ett JWT i en `httpOnly`-cookie, ikke `localStorage`. Det er ingen stille fornyelse: når tokenet utløper, må brukeren logge inn på nytt. Passordhashing eies alene av `adaptere/lagring`.
- AD-4: Alle faktiske feilresponser har formen `{ "kode": string, "melding": string }`. `melding` vises aldri i UI. Frontend slår opp `kode` i sin egen norske tekstliste.
- AD-4: «Ingen gyldige kandidater» og «Avveining feilet» er ikke HTTP-feil. De er 200-svar med `status`-diskriminator (`"ok" | "ingen_gyldige_kandidater" | "avveining_feilet"`), og frontend styrer teksten ut fra `status`.
- Datoer i API-kontrakten følger ISO 8601.
- Tilstanden i Turnus/Vakt endres aldri uten eksplisitt Godkjenning. Dette håndheves i `adaptere/api`, ikke bare i frontend.

**Lagring og data**
- AD-5: `adaptere/lagring` eier SQLAlchemy-modeller og databaseskjema alene. Domenet kjenner bare egne Pydantic- og Python-typer, og konvertering skjer i lagringsadapteren.
- AD-5: Det finnes én enkelt skrivefunksjon for Godkjenning. Den krever et fullstendig Godkjenning-objekt og er den eneste kodeveien som kan markere en Vakt som bemannet.
- Lagrede entiteter: Turnus, Vakt, Ansatt (med Kompetansenivå og tolket preferanse), bruker med passordhash og planlagt Godkjenning (hvem, hvilken Vakt, når; story 3.2). Innloggingssesjonen lagres ikke: API-et utsteder JWT, og nettleseren lagrer og sender cookien (AD-3, OP-10).
- Vist Avveining lagres ikke historisk ved Godkjenning (P-12). Ny forklaring ved senere visning bygger på nytt beslutningsgrunnlag; P-12B er ikke v1-krav.
- Vakt-tidspunkt lagres som ISO 8601 i UTC og leses med tidssone. Kalendergrenser og visning følger `Europe/Oslo`; varighet, hvile, overlapp og intervallsammenligning beregnes fra faktiske tidspunkter i UTC, også ved sommertidsskifte (AV-04, P-02).
- Primærnøkler tildeles av `adaptere/lagring`. ID-formatet er ikke fastsatt.
- Testdata: én fiktiv Turnus med 20–30 ansatte (PRD §6.1). Ansattpreferanser er forhåndsdefinert for kjerneflyten (P-10/ÅB-4), med redigering planlagt i story 5.9. Testdataene må dekke scenarioene som suksesskriteriene krever: billigste Kandidat er ikke øverst (SM-6), ingen gyldige kandidater (FR6, Vakt #4189), tekstbaserte preferanser (SM-7) og kjente utelukkelser per Hard regel (SM-1). Historikk og Ulempebelastning følger story 1.2/4.7; KS-04 gjelder #4127/#4189, mens P-08 krever stopp på ufullstendig grunnlag ved #4261–#4265.
- Rangeringsparametere: vektene (PRD §4.4) og taket for Ulempescore (300) ligger samlet som navngitte parametere i `domene/regelmotor`. De sendes inn som argumenter, slik at testene kan variere dem. De er ikke miljøvariabler, fordi samme input da kunne gitt ulikt resultat på ulike maskiner (NFR1).

**KI-integrasjon**
- OpenRouter, med `openai/gpt-6-luna` som standardmodell i `OPENROUTER_MODEL` (valgt 2026-10-16, se `docs/ki-logg/2026-10-16-beslutningstest-haiku-luna.md`). Strukturert output brukes, og resonnering er av. Fartsgrense (429) og tom kreditt (402) gir `avveining_feilet`, ikke krasj.
- AD-7: `adaptere/ki` holder seg under 18 kall per minutt og 5 samtidige og venter til `X-RateLimit-Reset` ved 429. En live Avveining gir faktakontrollert svar eller reservetekst innen 90 s fra første kall (AV-15); tolkningens eget feilbudsjett avklares før story 5.1. Lukkede Avveininger hentes når raden åpnes.
- AD-6: `KI_MODUS=openrouter|demo`. Uten `OPENROUTER_API_KEY` starter appen i demo-modus. Valget skjer bare i oppstartslaget til `adaptere/api`.
- Norskkvaliteten er testet før story 5.1 (`docs/ki-logg/2026-10-15-*` og `2026-10-16-*`). Luna tolket alle 15 fasittekstene i PRD §4.5 riktig i 5 av 5 runder.

**Kvalitetssikring (emnekrav, gjelder alle stories)**
- pytest på backend, med én testmodul per Hard regel under `tester/regelmotor/`.
- KI-generert kode logges i `docs/ki-logg/<dato>-<tema>.md` (oppgave, prompt, leveranse, rettelser og kvalitetssikring), jf. AGENTS.md og addendum §5.
- Kjøres bare lokalt. Hosting er ikke besluttet.

**Utsatte beslutninger som påvirker enkelte stories** (de tre som blokkerer implementering står under § Åpne beslutninger)
- Migreringsverktøy og ID-format. Gjeldende SQLAlchemy-versjon står i `backend/requirements.txt`; JWT-utløpstiden er avklart i AD-3.
- Preferansetolkningens feilbudsjett og klientbibliotek mot OpenRouter. Avveiningens takt og nye forsøk er avklart i AD-7.
- Eksakte feilkoder og responsskjema per endepunkt.
- Historisk lagring av vist Avveining og beregningsgrunnlag er utsatt utenfor v1 (P-12).
- Runtime-logging.

Story 5.5 avklarte transporten for progressiv lasting. Hver åpnet rad henter sin Avveining med et eget GET-kall. [AD-4](architecture/architecture-ibe160-turnusprosjekt-2026-09-29/ARCHITECTURE-SPINE.md#ad-4--én-feilresponsform-i-api-et).

### Åpne beslutninger

> **Status 2026-11-10:** ÅB-1–ÅB-6 er avklart som produktvalg, inkludert P-01–P-04/P-10 og AV-04. ÅB-7 (mobil/nettbrett) er avklart 2026-11-14 (AV-17); ÅB-8 (sensornøkkel) er avklart 2026-11-28 (AV-21), og nøkkelleveransen er bortfalt 2026-12-09 etter krav fra faglærer. Avklarte krav er ikke dermed implementert eller testet.

> **Gjennomføringsstatus 2026-12-13:** Story 2.3, 2.4 og 4.6 er ferdige. Grensetester og kontroll av smale vinduer er dokumentert i [sprintstatus](../implementation-artifacts/sprint-status.yaml) og [beslutningsreferatet §14](../../docs/beslutninger/avklaringspunkter.md#14-statuskontroll-2026-11-29). ÅB-8s opprinnelige nøkkelvalg bortfalt 09.12; sensor lager sin egen nøkkel.

| ID | Beslutning | Kilde | Blokkerer | Status |
|---|---|---|---|---|
| **ÅB-1** | ~~Innbyrdes vekting mellom Myke faktorer i Rangeringen~~ — **løst 2026-10-06, oppdatert 2026-10-15 og 2026-10-30.** Poengbasert modell (0–100 poeng per faktor, vektet sum): Kostnad 40 %, Arbeidsbelastning 35 %, Ansattpreferanse 25 %. Arbeidsbelastningen er delt i Timebelastning 20 % og Ulempebelastning 15 % (2026-10-30, se ÅB-3). Kompetanse vurderes bare som et hardt minstekrav og gir ingen rangeringspoeng. Se PRD §4.4 for full tabell og poengsettingsregler. | Product brief og PRD §4.4 (oppdatert) | FR9 og alle stories som implementerer Rangering | **Løst 2026-10-06, oppdatert 2026-10-15 og 2026-10-30** |
| **ÅB-2** | ~~Kostnadsmodellen: hvilke satser og betingelser som skiller ordinær sats fra overtidssats~~ — **løst 2026-10-06.** Individuell timelønn per Ansatt. Ordinær terskel 36 t/uke (addendum §2). Timer utover: 150 % sats. Se PRD §4.3. | PRD §4.3 (oppdatert) | FR7 og stories som implementerer kostnadsberegning | **Løst 2026-10-06** |
| **ÅB-3** | 36-timers normaluke; eksisterende timer i startuken uten vurdert Vakt ÷ 36. «Høy belastning» fra minst **32,4 t** før visningsavrunding (P-04/K-02). Ulempemodellen og vektene følger AV-11. | PRD §4.3, §4.4 | FR8, FR14, UX-DR9/28, story 4.2/4.7 | **Løst; presisert 2026-11-09** |
| **ÅB-4** | Faste preferanser i testdata for kjerneflyten. P-10B er story 5.9 etter fungerende kjerneflyt; manuell kategorioverstyring er ikke valgt. | PRD §2.2, P-10 | Kjerneflyten blokkeres ikke. | **Avklart 2026-11-09; B implementert i story 5.9 (PR #42, merget 2026-11-28)** |
| **ÅB-5** | Avgrenset prototypetolkning: minst 11 t hvile både før og etter vurdert Vakt. | AV-04, PRD FR-4 | Opprinnelig: grensetester i story 2.3. | Vedtatt 2026-11-02; implementasjon og grensetester levert i 2.3. |
| **ÅB-6** | Avgrenset prototypetolkning: minst 35 t sammenhengende fri i hver berørt kalenderuke. | AV-04, PRD FR-5 | Opprinnelig: grensetester i story 2.4. | Vedtatt 2026-11-02; implementasjon og grensetester levert i 2.4. |
| **ÅB-7** | ~~Responsiv tilpasning: breakpoints og stablingsmønster for nettbrett og mobil~~ — **avklart 2026-11-14 (AV-17).** Mobil og nettbrett er v2. V1 skal fungere godt i smale nettleservinduer på en datamaskin (skjerm på høykant, flere vinduer side om side). Story 4.6 er skrevet om tilsvarende. | DESIGN.md, EXPERIENCE.md § Responsive & Platform, arkitektur § Deferred, referatet §11 | Ingenting. | **Avklart 2026-11-14; story 4.6 er levert og kontrollert.** |
| **ÅB-8** | Opprinnelig valg: felles utviklingsnøkkel eller egen sensornøkkel med kredittgrense. | Faglærers tilbakemelding pkt. 3, PRD §8 | Nøkkelleveranse er bortfalt. | AV-21 valgte utviklingsnøkkelen 2026-11-28. Faglærer avklarte 2026-12-09 at ingen nøkkel skal leveres; sensor lager sin egen. Se referatet §11. |

### UX-designkrav

UX-DR1: Designtokens. Farger (`bg-app`, `bg-panel`, `bg-header`/`accent`, `border`, `text-main`, `text-mute`, `ok`, `warn`, `danger`, `row-alt`, `tag-bg`), typografiroller (`brand` 14,5/700, `heading` 15/700, `section-label` 12/700 versaler, `column-header` 10,5/700 versaler, `body` 12,5/400/1,55, `meta` 11/400), spacing-skala (4/8/12/16/22/32, `content-padding` 22px, `row-padding` 9px 12px) og radius (`sm` 3px, `DEFAULT` 4px, `full`) implementeres som CSS-variabler etter DESIGN.md. Skriftstørrelser skrives i `rem`, resten i `px`, og komponentene bruker ingen rå størrelser utenfor tokenene (AV-13, 2026-11-06). Innholdet får `max-width: 1180px` under en appbar over hele bredden (AV-14). Systemfont `Segoe UI, Arial, sans-serif`. Ingen skygger (bare 1px kantlinjer), ingen gradienter, ingen farger utover paletten og ikke dark-mode-først.
UX-DR2: Appbar. Bakgrunn `bg-header` med hvit tekst. Til venstre står «TURNUSHJELPEREN» i `brand`-typografi. Til høyre står innlogget bruker + avdeling, eller «Ikke innlogget» på innloggingssiden. Innholdet endres bare ved inn- og utlogging.
UX-DR3: Brødsmulesti ligger fast under appbar på alle skjermer etter innlogging. Etter mockupene er den `Turnus > Avdeling > Periode` på Vaktvalg (for eksempel «Uke 39–40, 2026»), `Turnus > Avdeling > Vakt #<nr> — <vakttype> <dato>` på kandidatflaten og `Turnus > Avdeling > Vakt #<nr> > Kandidater > Godkjenning` på Godkjenning. Det finnes ingen sidemeny eller fanenavigasjon, og flyten er lineær.
UX-DR4: Innloggingsflate. Sentrert `login-card` på 360px (`min(360px, 100% - 32px)`, AV-14) på tom `bg-app`-flate, med felt for brukernavn og passord og et rollenotat om at bare turnusansvarlig har tilgang. Mislykket innlogging gir inline «Feil brukernavn eller passord.» (FR-13). Ingen kontosperring er spesifisert. Det finnes ingen registrering og ingen passordgjenoppretting.
UX-DR5: Vaktvalg-flate etter `mockups/key-vaktvalg.html`. Seksjonen «Krever handling» (`section-label`) ligger øverst. Hver vakt som mangler bemanning, vises i en `alert-box` med 4px venstrekant i `danger` og sirkulært «!»-ikon. Boksen har overskriften «Vakt #<nr> — <vakttype>, <avdeling>» og en linje med dato, tidsrom og varighet, «Mangler bemanning» i fet `danger` og hvem som meldte fra og når (for eksempel «Silje Amundsen meldt fra sykemeldt kl. 06:14»). Primærknappen «Velg vakt — finn erstatter →» er eneste vei inn i kandidatrangeringen for vakten. Under står seksjonen «Øvrige vakter denne perioden — bemannet» som tabell med kolonnene Vakt (#nr i `accent`, fet), Dato, Tid (tidsrom og varighet, med vakttype som undertekst), Ansatt (navn, med stilling og ansiennitet som `meta`) og Status (tag «Bemannet»). En fotnote nederst til høyre viser når Turnusen sist ble oppdatert og antall ansatte i avdelingen. Mockupens «Se detaljer»-lenke og grønne «Bemannet»-tag er ikke tatt med (se story 1.5).
UX-DR6: Tilstanden «Ingen vakter krever handling» på Vaktvalg. Seksjonen skjules, eller den viser nøytral tekst («Ingen vakter krever handling nå»), aldri en tom «!»-boks [ASSUMPTION].
UX-DR7: Rangeringstabell. Kolonnene er rangeringsnummer, kandidat (navn + `meta`-undertekst), Kompetansenivå (+ tag), kostnad, timebelastning, ulempe (UX-DR28), preferanse (tag) og ekspander-lenke. Én rad per Gyldig kandidat, sortert etter rangering, med `row-alt` på annenhver rad. Nøkkeltallene er synlige direkte i raden, uten klikk. Kompetansenivå vises som informasjon og påvirker ikke rekkefølgen (FR9).
UX-DR8: Rangeringsnummer (`rank-badge`) i `accent`, fet og 14px.
UX-DR9: Arbeidsbelastningslinje på 110×7px, fylt proporsjonalt. Linjen viser bare eksisterende Timebelastning i startuken (FR8). Fyllet er `accent` under 32,4 t og `warn` ved og over 32,4 t før avrunding (P-04). Vis tilstrekkelig timepresisjon nær grensen. Aldri rød. Ulempebelastningen står separat (UX-DR28).
UX-DR10: Kostnadsindikator (P-01/P-03). Vaktkostnad med to desimaler; «Ordinær» i `ok` eller «Inkluderer overtid» i `warn`. Detaljer viser ordinære/overtidstimer × satser. En blandet Vakt vises aldri med én kr/t som om den gjelder alle timer.
UX-DR11: Tag. Bakgrunn `tag-bg`, kant `border` og radius `sm`. Den viser nøytral informasjon: kompetansenivå og preferanse, for eksempel «Ønsker flere vakter», «Fleksibel» eller «Ingen registrert».
UX-DR12: Forklaringspanel (Avveining). Panelet har bakgrunn `#f2f6f9` og viser «▲ Trekker opp» i `ok` og «▼ Trekker ned» i `danger`. Den topprangerte Kandidatens panel er utvidet ved sideinnlasting, og de øvrige er kollapset bak «Vis begrunnelse ▾» / «Skjul begrunnelse ▴». Radene ekspanderes uavhengig, så å åpne én lukker ingen annen. Panelet brukes både i tabellen og i kandidatkortet på Godkjenning.
UX-DR13: Tilstanden «Beregner rangering». Radene vises med en gang regelmotoren er ferdig, mens hver Avveining lastes progressivt per rad uten å blokkere tabellen [ASSUMPTION].
UX-DR14: Tilstanden «Avveining feilet/tom/ubrukelig eller faktakontroll feilet». En tydelig merket reservetekst vises i forklaringspanelet, slik at turnusansvarlig ser at KI-forklaringen ble forkastet; rangering og godkjenning fungerer fortsatt (P-06).
UX-DR15: Ekskludert-boks. Boksen har stiplet kant og bakgrunn `#f7f9fb`. Den oppsummerer antall og årsak per Hard regel (for eksempel «9 under kompetanse-minstekrav · 7 kolliderende vakt») og har «Vis full liste ▾» for detaljer på forespørsel. Den skjuler ikke at 20+ ansatte finnes.
UX-DR16: Tomtilstand «Ingen gyldige kandidater» (`empty-state`) med utelukkelsesoppsummering og «Innleie av personell kan vurderes», uten knapp. Den er visuelt og tekstlig forskjellig fra lasting og datafeilen i P-08, som stopper vurdering og godkjenning. Andre handlingsforslag i eldre mockuper er illustrative, uten funksjon (P-11).
UX-DR17: Godkjenning-flate. Egen flate med egen URL, ikke en dialog. Kandidatkortet viser navn (`heading`), Kompetansenivå, kostnadsindikator, arbeidsbelastningslinje, ulempeindikator (UX-DR28) og forklaringspanel.
UX-DR18: Avviksnotat. Notatet vises bare når valgt Kandidat ≠ topprangert. Det gir en side-om-side-sammenligning av kostnad, Kompetansenivå, Timebelastning og Ulempebelastning mellom valgt og topprangert Kandidat. Stilen er nøytral (stiplet kant, «Avvik fra anbefalt rangering», «Turnushjelperen anbefaler, den bestemmer aldri selv.»), og notatet blokkerer ikke godkjenningen.
UX-DR19: Bekreftelsesboks med to-stegs godkjenning. Boksen viser hvem som settes inn i hvilken vakt, med «Avbryt» (sekundær) og «Godkjenn erstatning» (primær). Statuslinjen «Ikke gjennomført — venter på eksplisitt godkjenning» vises til brukeren bekrefter. «Avbryt» fører tilbake uten tilstandsendring.
UX-DR20: Vellykket godkjenning. En kort bekreftelse vises øverst på Vaktvalg (for eksempel «Erstatning bekreftet — Jonas Bakke er satt opp på Vakt #4127»), og vakten vises ikke lenger under «Krever handling».
UX-DR21: Utløpt eller manglende sesjon. Alle flater unntatt Logg inn sender brukeren til Logg inn.
UX-DR22: Knapper. `button-primary` (fylt `accent`, hvit tekst) brukes for hovedhandlingen per skjerm, og `button-secondary` (hvit med kant) for avbryt. Det finnes ingen tertiær- eller ghost-variant.
UX-DR23: Mikrotekst og tone. All brukertekst ligger i en norsk tekstliste i frontend, slått opp på API-ets `kode`/`status`. Teksten skal være kort, presis og tallbasert, uten utropstegn, formaning, feiring eller gamification, og uten språk som antyder at systemet har valgt eller utført noe.
UX-DR24: Tilgjengelighetsgulv. Kontrasten skal være tilstrekkelig for tekst og fargekodede statuser. Alle knapper, ekspander-lenker og skjemafelt skal kunne nås og aktiveres med tastatur (tab/enter), og HTML-en skal være semantisk. Det finnes ikke noe utvidet WCAG- eller ARIA-program.
UX-DR25: Desktop og gjeldende tilgjengelighetskrav er bindende (P-13). Mobil og nettbrett er v2 (AV-17, 2026-11-14). V1 skal fungere godt i smale nettleservinduer på en datamaskin, for eksempel på en skjerm på høykant eller med flere vinduer side om side. Siden ruller aldri vannrett, og brede tabeller ruller i sin egen beholder (AV-14). Vaktoversiktens kontroll ved 360 px beviser ikke kandidatflatens tilpasning. Planlagt arbeidsmål, uten eget gruppevedtak om frist: dokumenter den oppgavebaserte forståelsestesten før story 4.6 ferdigstilles, med én testperson og ett operativsystem og én skjermflate. Akseptmålet står i referatet §12 (P-13).
UX-DR26: Bevisst utelatt. Det finnes ingen SMS eller automatisk varsling til valgt Kandidat etter godkjenning, ingen tastatursnarveier utover tab/enter, ingen swipe- eller dra-mønstre, ingen egen mobil- eller nettbrettvisning (AV-17) og ingen PWA-forpliktelse i v1.
UX-DR27: Merking av KI-kilde. Hvert forklaringspanel har en kildelinje i `meta`: «KI-generert · <modellnavn>» (godkjent live-forklaring), «Forhåndsgenerert KI-forklaring · <modellnavn>, <dato>», «Satt sammen fra beregnede tall, ikke KI-generert» (mal), eller «Reservetekst · KI-forklaring utilgjengelig» ved `avveining_feilet` (story 5.4). Et forkastet svar merkes aldri som godkjent KI-forklaring. I demo-modus viser appbaren også en nøytral tag, «Demo-modus». Ingen `warn`- eller `danger`-farge, fordi demo-modus er en normaltilstand (NFR14, AD-6).
UX-DR28: Ulempeindikator (lagt til 2026-10-30). Egen kolonne i rangeringstabellen, rett etter timebelastning, med overskriften «Ulempe». Samlet poengsum står i `body`, for eksempel «182 p», og fordelingen står under i `meta`, for eksempel «kveld 16 t · helg 32 t · natt 34 t». Fordelingen bruker samme prioritet som poengene (natt > helg > kveld), så en nattetime i helgen vises som natt. En Kandidat uten Vakter i måleperioden viser «0 p», ikke tom. Indikatoren har ingen terskel, ingen linje og ingen fargeskifte, og bruker aldri `warn` eller `danger`. Den brukes i rangeringstabellen, kandidatkortet på Godkjenning og avviksnotatet (FR14).

### FR-dekningskart

FR1: Epic 1 - Velge vakt som må bemannes på nytt, med tidspunkt og kompetansekrav (filtreringen den starter, leveres i Epic 2)
FR2: Epic 2 - Filtrere på kompetanse-minstekrav
FR3: Epic 2 - Filtrere på kolliderende vakt
FR4: Epic 2 - Filtrere på 11-timersregelen
FR5: Epic 2 - Filtrere på 35-timersregelen
FR6: Epic 2 - Eksplisitt melding når ingen kandidater er gyldige
FR7: Epic 4 - Forenklet kostnad per kandidat (kostnadsmodell løst, ÅB-2)
FR8: Epic 4 - Timebelastning per kandidat (terskel løst, ÅB-3)
FR9: Epic 4 - Rangering av gyldige kandidater (vekting løst, ÅB-1)
FR14: Epic 4 - Ulempebelastning per kandidat (ÅB-3 utvidet 2026-10-30, story 4.7)
FR10: Epic 5 - KI-tolkning av tekstbaserte ansattpreferanser
FR11: Epic 5 - KI-forklaring (Avveining) per kandidat, med reservetekst ved feil
FR12: Epic 3 - To-stegs godkjenning av valgt kandidat
FR13: Epic 1 - Innlogging som turnusansvarlig

## Epic-liste

> **Utkast til gjennomgang i gruppa (2026-09-29).** Strukturen er godkjent som arbeidsgrunnlag, men kan endres etter at gruppa har sett over den.

Rekkefølgen er 1 → 2 → 3 → 4 → 5. Hvert epic fungerer uten de senere. Godkjenning (Epic 3) ligger bevisst før rangeringen, så hele flyten fra innlogging til godkjenning virker uavhengig av rekkefølgen epicene bygges i. **Alle tre åpne beslutninger (ÅB-1, ÅB-2, ÅB-3) er løst 2026-10-06** — se § Åpne beslutninger.

### Epic 1: Innlogging og vaktoversikt
Turnusansvarlig logger inn, ser avdelingens vakter i perioden med vakten som mangler bemanning øverst under «Krever handling», og kan velge den. Epicet setter også opp prosjektet fra bunnen, fordi arkitekturen ikke angir noen starter-mal. I tillegg kommer fiktive testdata, designtokens, appbar og brødsmulesti.
**FR-er som dekkes:** FR13, FR1

### Epic 2: Gyldige kandidater for en vakt
Etter vaktvalg ser turnusansvarlig hvem som faktisk kan ta vakten. De fire harde reglene filtrerer bort resten, med én story per regel. Ekskludert-boksen oppsummerer utelukkelsene, og tomtilstanden vises når ingen er gyldige. Grensen mellom domene og adaptere håndheves fra dette epicet. Ikke blokkert.
**FR-er som dekkes:** FR2, FR3, FR4, FR5, FR6

### Epic 3: Godkjenning av erstatter
Turnusansvarlig velger en gyldig kandidat og godkjenner i to steg. Vakten blir bemannet gjennom én eneste skrivevei, og bekreftelsen vises på vaktoversikten. Ikke blokkert.
**FR-er som dekkes:** FR12

### Epic 4: Rangering etter kostnad, arbeidsbelastning og ansattpreferanser
De gyldige kandidatene rangeres etter kostnad, arbeidsbelastning og ansattpreferanser. Arbeidsbelastningen består av timebelastning og ulempebelastning, som vises hver for seg. Tabellen viser kandidatens kompetanse, kostnad, timebelastning, ulempebelastning og preferanse. Avviksnotatet vises når turnusansvarlig velger en annen enn nr. 1. Alle tre åpne beslutninger (ÅB-1 vekting, ÅB-2 kostnadsmodell, ÅB-3 arbeidsbelastningsterskel) er løst 2026-10-06. ÅB-3 ble utvidet med ulempebelastning 2026-10-30 — se PRD §4.3, §4.4.
**FR-er som dekkes:** FR7, FR8, FR9, FR14

### Epic 5: KI-forklaring av avveininger
Preferansetekstene tolkes én gang og lagres. Hver rangert kandidat får en Avveining, med reservetekst hvis modellen feiler og kjøretidstest for lekkasje. Tolkingen (FR10) kan startes parallelt med Epic 4. Forklaringen (FR11) krever `RangertKandidat` fra Epic 4. Epicet leverer også demo-modus uten nøkkel og oppsettet som lar sensor kjøre live KI (NFR14, AD-6).
**FR-er som dekkes:** FR10, FR11 + NFR14

## Epic 1: Innlogging og vaktoversikt

Turnusansvarlig logger inn, ser avdelingens vakter i perioden med vakten som mangler bemanning øverst under «Krever handling», og kan velge den. Epicet setter også opp prosjektet fra bunnen, fordi arkitekturen ikke angir noen starter-mal.

### Story 1.1: Prosjektoppsett som kjører fra en ren klone

As a utvikler i gruppa,
I want et backend- og frontend-skjelett som kan installeres, kjøres og testes med dokumenterte kommandoer,
So that alle i gruppa bygger på samme struktur og systemet kan kjøres fra en ren klone (NFR9, SM-9).

**Acceptance Criteria:**

**Given** en ren klone av repoet
**When** en utvikler følger kommandoene i AGENTS.md § Kjøring og verifisering
**Then** backend (FastAPI 0.141.1) starter lokalt og svarer på et helsesjekk-endepunkt
**And** frontend (React 19.3.0, Vite 8.3.1, TypeScript 7.0.2) starter lokalt og viser en tom side med produktnavnet
**And** ingen udokumenterte eller manuelle oppsettsteg er nødvendig

**Given** kildetreet i ARCHITECTURE-SPINE.md § Structural Seed
**When** skjelettet er opprettet
**Then** mappene `backend/domene/regelmotor`, `backend/domene/porter`, `backend/adaptere/{api,ki,lagring}`, `backend/tester/` og `frontend/src/` finnes
**And** ingen database-tabeller eller domenetyper er opprettet ennå, fordi de kommer i storiene som trenger dem

**Given** testoppsettet
**When** utvikleren kjører testkommandoen for backend
**Then** pytest kjører og rapporterer minst én grønn test (helsesjekk)

**Given** at prosjektet trenger konfigurasjon
**When** skjelettet leses
**Then** `.env.example` finnes og viser hver miljøvariabel uten verdi (NFR7)
**And** `.env` er gitignorert
**And** installasjons-, kjøre- og testkommandoene er ført inn i AGENTS.md, der TODO-punktene erstattes med de faktiske kommandoene
**And** KI-bruken i storien er logget i `docs/ki-logg/<dato>-<tema>.md`

### Story 1.2: Fiktiv turnus med ansatte og vakter

As a turnusansvarlig,
I want at systemet inneholder en fiktiv turnus for én avdeling med 20–30 ansatte og deres vakter,
So that jeg har en realistisk turnus å finne erstattere i, uten ekte personopplysninger (NFR11).

> **Endret 2026-10-19:** Story 1.2 eier feltet for individuell timelønn på Ansatt. Story 4.3 bruker feltet og legger ikke til egne satsfelt. Grunnen er at migreringsverktøy ikke er valgt, så en ny kolonne senere ville krevd migrering eller ny database. Se readiness-funnet i `implementation-artifacts/sprint-status.yaml`.

> **Endret 2026-10-30 (ÅB-3 utvidet, FR14):** Story 1.2 eier også periodefeltene på Turnus og vakthistorikken som Ulempebelastningen i **story 4.7** trenger. Begrunnelsen er den samme som for timelønnen: migreringsverktøy er ikke valgt, så nye felt eller en annen datadekning senere ville krevd migrering eller ny database. Ulempen beregnes fra vaktenes start- og sluttidspunkt, så Vakt får ingen nye felt. Story 4.7 kan ikke ferdigstilles før historikken finnes.

**Acceptance Criteria:**

**Given** en tom database
**When** utvikleren kjører den dokumenterte kommandoen for testdata
**Then** databasen inneholder én Turnus for én avdeling med 20–30 Ansatte og deres Vakter over en periode (i mockupen Kirurgisk sengepost, uke 39–40 2026)
**And** Turnusen har periodestart og periodeslutt (i mockupen mandag 21.09.2026 til søndag 04.10.2026), slik at Vaktvalg kan skille Vaktene i perioden fra historikken (story 1.5)
**And** Turnusen har et tidspunkt for sist oppdatert
**And** kommandoen kan kjøres flere ganger uten å lage duplikater

**Given** lagringsadapteren
**When** tabellene opprettes
**Then** bare tabellene for Turnus, Vakt og Ansatt opprettes i denne storien
**And** SQLAlchemy-modellene ligger i `adaptere/lagring`, som eier skjemaet alene (AD-5)

**Given** en Vakt i testdataene
**When** den leses
**Then** den har vaktnummer, vakttype (dag, mellom, kveld eller natt; mellomvakten bruker Kompetansenivået for dag), start- og sluttidspunkt lagret som ISO 8601 i UTC og lest med tidssone for visning i `Europe/Oslo`, et kompetansekrav og en tildelt Ansatt eller markering som «mangler bemanning»
**And** en Vakt som mangler bemanning, har hvem som var satt opp og tidspunktet det ble meldt fra (UX-DR5)

**Given** en Ansatt i testdataene
**When** den leses
**Then** den har et fiktivt navn, stilling, ansiennitet i år, et Kompetansenivå per vakttype, en individuell timelønn (ordinær sats, ÅB-2 løst 2026-10-06, se PRD §4.3) og eventuelt en forhåndsdefinert tekstbasert Ansattpreferanse (ÅB-4)

**Given** testdataene
**When** de brukes i demo
**Then** minst én Vakt (#4127) mangler bemanning og har gyldige kandidater etter planen
**And** minst én Vakt (#4189, nattevakt) mangler bemanning og er satt opp slik at alle Ansatte vil bli utelukket av Harde regler
**And** minst én gyldig Kandidat i et testscenario har nok planlagte timer denne uken til at Vakten ville gitt overtid (over 36 t/uke, PRD §4.3), slik at kostnadsmodellens overtidssats faktisk testes

**Given** testdataene
**When** de lastes
**Then** hver Ansatt har tildelte Vakter fra minst 672 timer før periodestart (i mockupen fra og med mandag 24.08.2026) fram til periodestart, i tillegg til Vaktene i perioden, slik at måleperioden for Ulempebelastningen er dekket for alle Vakter i perioden (FR14, story 4.7)
**And** historikkvaktene har de samme feltene som andre Vakter, er tildelt en Ansatt og har aldri markeringen «mangler bemanning»
**And** vakttidene er faste per vakttype: dag 07:00–15:00, mellom 10:00–18:00, kveld 15:00–23:00 og natt 23:00–07:00. Dag, kveld og natt er som i mockupene og story 1.5. Alle tidene er besluttet av gruppa 2026-11-02. Ulempepoengene avhenger av disse tidene (PRD §4.3).
**And** de Ansatte har ulike turnusprofiler, fra bare dagvakter på hverdager til natt-tung turnus, slik at Ulempepoengene sprer seg omtrent fra 0 til over 250 over fire uker
**And** minst ett testscenario har to Gyldige kandidater for samme Vakt med identisk kostnad, Timebelastning og preferansepoeng, men ulik Ulempebelastning. Forventet forskjell i totalscore er beregnet på forhånd og dokumentert (AV-12) (FR9, story 4.4)
**And** historikken lages av den samme dokumenterte kommandoen og blir lik hver gang

### Story 1.3: Innlogging for turnusansvarlig

As a turnusansvarlig,
I want å logge inn med brukernavn og passord,
So that Turnushjelperen ikke er åpen for alle (FR13).

**Acceptance Criteria:**

**Given** at jeg ikke er innlogget
**When** jeg åpner appen
**Then** jeg ser innloggingsflaten: et sentrert kort på 360px med felt for brukernavn og passord og et rollenotat om at bare turnusansvarlig har tilgang (UX-DR4)
**And** appbaren viser «TURNUSHJELPEREN» til venstre og «Ikke innlogget» til høyre (UX-DR2)

**Given** gyldig brukernavn og passord
**When** jeg logger inn
**Then** API-et utsteder ett JWT som settes i en `httpOnly`-cookie, ikke i `localStorage` (AD-3)
**And** jeg sendes videre til en foreløpig innlogget startside
**And** appbaren viser «Innlogget: <navn> (turnusansvarlig) · Avdeling <avdeling>» (UX-DR2)

**Given** feil brukernavn eller passord
**When** jeg prøver å logge inn
**Then** skjemaet viser «Feil brukernavn eller passord.» inline (FR-13, UX-DR4)
**And** API-et svarer med feilformen `{ "kode", "melding" }` (AD-4), og frontend henter teksten fra sin egen norske tekstliste, ikke fra `melding` (UX-DR23, NFR13)

**Given** brukerkontoen for turnusansvarlig
**When** den opprettes av testdatakommandoen
**Then** passordet hentes fra miljøvariabelen `TURNUSHJELPEREN_PASSORD` (personlig passord, varianten ved innlevering), eller lages tilfeldig og skrives ut når variabelen mangler (testpassord for gruppa). Variabelen er dokumentert uten verdi i `.env.example`, og passordet står aldri i kildekoden (NFR7). Utskriften og innloggingskortet sier hvilken variant som gjelder, uten å vise passordet (OP-10, 2026-11-06)
**And** passordet lagres bare som hash, og hashingen skjer i `adaptere/lagring` (AD-3)
**And** utløpstiden leses fra `TURNUSHJELPEREN_JWT_MINUTTER`, med 480 minutter (én vakt) som standard. JWT-signeringsnøkkelen lages tilfeldig ved hver oppstart og holdes bare i minnet, uten miljøvariabel, så alle logges ut ved omstart. Endret 2026-11-06 (OP-10): opprinnelig skulle nøkkelen leses fra miljøet, men en fast nøkkel gir bare at sesjonen overlever en omstart, og en nøkkel som aldri skrives ned, kan ikke lekke

**Given** innloggingsflaten
**When** jeg bruker bare tastatur
**Then** jeg kan nå begge feltene og innloggingsknappen med tab og logge inn med enter (UX-DR24)
**And** farger, typografi, spacing og radius kommer fra designtokens i CSS-variabler etter DESIGN.md (UX-DR1), og knappen følger `button-primary` (UX-DR22)

**Given** designtokenene og appskallet (lagt til 2026-11-06, AV-13 og AV-14)
**When** jeg setter nettleserens standard skriftstørrelse til 20px
**Then** teksten vokser uten å klippes, mens spacing og kanter er uendret, og testen er dokumentert som manuell test
**And** ingen komponent bruker rå størrelser utenfor tokenene, også 360px for `login-card`
**And** appbaren går over hele bredden, innholdet har `max-width: 1180px`, og siden ruller ikke vannrett ned til 360px bredde

**Avklart i spesifikasjonen 2026-11-06 (OP-10), se `docs/beslutninger/avklaringspunkter.md` §11:** Vite-proxy for `/api`, personlig passord fra `TURNUSHJELPEREN_PASSORD` eller et tilfeldig testpassord, ingen nøkkelvariabel (nøkkelen lages ved oppstart), PyJWT 2.15.1 og `hashlib.scrypt`, og tabellen `bruker`. Opprinnelig tekst: ~~Avklares i spesifikasjonen (OP-10, 2026-11-06): hvordan cookien når API-et (Vite-proxy for `/api` eller CORS med credentials), hvordan sensor får en testbruker fra en ren klone og hva som skjer når passord- eller nøkkelvariabelen mangler, bibliotek for JWT og passordhashing (eksakte versjonslåser er et åpent punkt), og ny brukertabell i skjemaet.~~

### Story 1.4: Beskyttede flater og utløpt sesjon

As a turnusansvarlig,
I want at ingen funksjon er tilgjengelig uten gyldig innlogging, og at jeg sendes til innlogging når sesjonen er utløpt,
So that turnusdata bare kan ses av den som har tilgang (FR13, NFR6).

**Acceptance Criteria:**

**Given** at jeg ikke har gyldig JWT
**When** jeg kaller et hvilket som helst API-endepunkt utenom innlogging og helsesjekk
**Then** API-et avviser kallet med feilformen `{ "kode", "melding" }` (AD-4)
**And** `GET /api/innloggingsinfo` er et bevisst unntak og forblir åpent (story 1.3, OP-10): innloggingsflaten trenger det før innlogging, og det viser bare `passord_kilde`, aldri passordet

**Given** at jeg ikke har gyldig sesjon
**When** jeg åpner en hvilken som helst flate utenom Logg inn direkte med URL
**Then** jeg sendes til Logg inn (UX-DR21)

**Given** at JWT-et mitt har utløpt
**When** jeg gjør en handling
**Then** jeg sendes til Logg inn, uten stille fornyelse (AD-3)

**Given** at jeg er innlogget
**When** jeg logger ut
**Then** cookien fjernes, og appbaren viser «Ikke innlogget»

### Story 1.5: Vaktoversikt med «Krever handling»

As a turnusansvarlig,
I want å se avdelingens vakter i perioden med vakter som mangler bemanning flagget øverst,
So that jeg straks ser hva som må håndteres.

**Acceptance Criteria:**

**Given** at jeg er innlogget
**When** jeg kommer til Vaktvalg
**Then** jeg ser brødsmulestien `Turnus > <avdeling> > <periode>`, for eksempel «Turnus > Kirurgisk sengepost > Uke 39–40, 2026», fast under appbar (UX-DR3)
**And** seksjonen «Krever handling» ligger øverst, og seksjonen «Øvrige vakter denne perioden — bemannet» ligger under (UX-DR5)

**Given** en Vakt som mangler bemanning
**When** den vises under «Krever handling»
**Then** den står i en varselboks med 4px venstrekant i `danger` og sirkulært «!»-ikon (UX-DR5)
**And** overskriften er «Vakt #<nr> — <vakttype>, <avdeling>», for eksempel «Vakt #4127 — Dagvakt, Kirurgisk sengepost»
**And** linjen under viser dato, tidsrom og varighet, «Mangler bemanning» i fet `danger` og hvem som meldte fra og når, for eksempel «Søndag 27.09.2026 · 07:00–15:00 (8 t) · Mangler bemanning — Silje Amundsen meldt fra sykemeldt kl. 06:14»
**And** boksen har primærknappen «Velg vakt — finn erstatter →» (UX-DR5, UX-DR22)

**Given** de bemannede vaktene i perioden
**When** de vises
**Then** de står i en tabell med kolonnene Vakt, Dato, Tid, Ansatt og Status (UX-DR5)
**And** vaktnummeret vises i `accent` og fet, tiden vises med varighet og vakttype som undertekst, og den Ansatte vises med navn og stilling og ansiennitet som `meta`
**And** annenhver rad har `row-alt`
**And** statusen «Bemannet» vises som nøytral tag, uten `ok`-farge. Mockupen bruker grønn her, men DESIGN.md reserverer `ok` for ordinær sats, og spine-dokumentet vinner ved konflikt (EXPERIENCE.md § Information Architecture)
**And** mockupens «Se detaljer»-lenke tas ikke med, fordi ingen FR beskriver en detaljvisning for en bemannet vakt

**Given** vakthistorikken før Turnusens periodestart (story 1.2)
**When** Vaktvalg vises
**Then** bare Vakter innenfor Turnusens periode vises, og historikken vises ikke (lagt til 2026-10-30, FR14)

**Given** Vaktvalg-flaten
**When** den vises
**Then** en fotnote nederst til høyre viser når Turnusen sist ble oppdatert og antall ansatte i avdelingen, for eksempel «Turnus oppdatert 26.09.2026 06:20 · 25 ansatte totalt i avdelingen» (UX-DR5)

**Given** at ingen vakter mangler bemanning
**When** jeg kommer til Vaktvalg
**Then** jeg ser ingen tom «!»-boks, men enten ingen seksjon eller den nøytrale teksten «Ingen vakter krever handling nå» [ASSUMPTION, UX-DR6]

**Given** Vaktvalg-flaten
**When** jeg bruker bare tastatur
**Then** jeg kan nå og aktivere hver «Velg vakt»-knapp med tab og enter (UX-DR24)
**And** teksten følger tonen i UX-DR23 (ingen utropstegn, «Mangler bemanning», ikke «FEIL»)

### Story 1.6: Velge vakten som skal bemannes

As a turnusansvarlig,
I want å velge en vakt som mangler bemanning og se tidspunktet og kompetansekravet for den,
So that jeg vet nøyaktig hvilken vakt jeg finner en erstatter for (FR1).

**Acceptance Criteria:**

**Given** en Vakt under «Krever handling»
**When** jeg trykker «Velg vakt — finn erstatter →»
**Then** jeg kommer til kandidatflaten for vakten, med egen URL (i mockupene `/vakt/<nr>/kandidater`)
**And** brødsmulestien viser `Turnus > <avdeling> > Vakt #<nr> — <vakttype> <dato>`, for eksempel «Turnus > Kirurgisk sengepost > Vakt #4127 — Dagvakt 27.09.2026» (UX-DR3)
**And** flaten viser vaktens start- og sluttidspunkt og kompetansekrav (FR1)

**Given** at knappen er den eneste veien inn
**When** jeg ser på en normalt bemannet vakt
**Then** den har ingen «Velg vakt»-knapp (UX-DR5)

**Given** en vakt-ID som ikke finnes, eller en vakt som ikke mangler bemanning
**When** jeg åpner kandidatflaten direkte med URL
**Then** API-et svarer med feilformen `{ "kode", "melding" }`, og frontend viser en nøytral melding fra tekstlisten (AD-4, UX-DR23)

**Given** kandidatflaten i denne storien
**When** den vises
**Then** den har en tydelig plass der kandidatene kommer i Epic 2, men viser ingen kandidater eller falske data ennå

## Epic 2: Gyldige kandidater for en vakt

Etter vaktvalg ser turnusansvarlig hvem som faktisk kan ta vakten. De fire harde reglene filtrerer bort resten, med én story per regel. Ekskludert-boksen oppsummerer utelukkelsene, og tomtilstanden vises når ingen er gyldige. Alle regler er deterministiske og beregnes i `domene/regelmotor`, uten KI (NFR1, NFR3). Hver regel har egen testmodul under `tester/regelmotor/` som dekker grensetilfellene (NFR8).

### Story 2.1: Gyldige kandidater filtrert på kompetanse-minstekrav

As a turnusansvarlig,
I want å se hvilke ansatte som har kompetanse nok til den valgte vakten,
So that jeg slipper å sjekke kompetansen til alle 20–30 manuelt (FR2).

**Acceptance Criteria:**

**Given** en valgt Vakt på kandidatflaten fra story 1.6
**When** flaten lastes
**Then** filtreringen starter automatisk, uten ytterligere handling (FR1)
**And** jeg ser en liste over Gyldige kandidater med navn og Kompetansenivå som tag (UX-DR11)
**And** listen er sortert alfabetisk etter navn for å være deterministisk, fordi Rangering kommer i Epic 4

**Given** en Vakt med ufullstendig nødvendig turnusgrunnlag, for eksempel #4261–#4265 etter seedgrensen 05.10 kl. 00:00
**When** kandidatvurdering forsøkes
**Then** appen viser datafeil og opplyser om datagrensen, uten rangert liste eller Godkjenning. Ukjent historikk regnes ikke som fri; #4127/#4189 beholder KS-04s avgrensede godkjenning (P-08)

**Given** kandidatgrunnlaget
**When** regelmotoren kjører
**Then** alle Ansatte i Turnusen vurderes som Kandidater, bortsett fra den Ansatte som var satt opp på Vakten (AV-06, PRD §4.2)

**Given** en Kandidat med Kompetansenivå lik Vaktens minstekrav
**When** regelen kjører
**Then** Kandidaten er gyldig

**Given** en Kandidat med Kompetansenivå ett trinn under minstekravet
**When** regelen kjører
**Then** Kandidaten er utelukket med årsaken «kompetanse-minstekrav»

**Given** en Kandidat uten registrert Kompetansenivå for vakttypen
**When** regelen kjører
**Then** Kandidaten er utelukket med samme årsak

**Given** domenekjernen
**When** storien er ferdig
**Then** domenetypene (for eksempel Vakt og Kandidat) er rene Pydantic- eller Python-typer i `domene/`, og konvertering fra SQLAlchemy skjer i `adaptere/lagring` (AD-5)
**And** en import-linter-kontrakt forbyr at `domene/regelmotor` og `domene/porter` importerer fra noen `adaptere/*`-pakke, og kontrakten kjøres som del av testkommandoen (AD-1, AD-2)
**And** `tester/regelmotor/test_kompetanse.py` dekker grensetilfellene over, og samme input gir samme resultat ved gjentatt kjøring (NFR1)

**Given** API-svaret for kandidatflaten
**When** det returneres
**Then** det er et 200-svar med `status: "ok"` og listen over Gyldige kandidater (AD-4)
**And** ingen utelukket Kandidat finnes i listen (NFR2)

### Story 2.2: Filtrere bort kandidater med kolliderende vakt

As a turnusansvarlig,
I want at ansatte som allerede jobber i samme tidsrom, er filtrert bort,
So that jeg ikke foreslår noen som er dobbeltbooket (FR3).

**Acceptance Criteria:**

**Given** en Kandidat med en Vakt som overlapper Vakten som skal bemannes med minst ett minutt
**When** regelen kjører
**Then** Kandidaten er utelukket med årsaken «kolliderende vakt»

**Given** en Kandidat med en Vakt som slutter nøyaktig når Vakten som skal bemannes starter, eller starter nøyaktig når den slutter
**When** regelen kjører
**Then** Kandidaten er **ikke** utelukket av denne regelen, fordi vakter behandles som halvåpne intervall [start, slutt)

**Given** en Kandidat med en Vakt som helt omslutter, eller helt ligger inne i, Vakten som skal bemannes
**When** regelen kjører
**Then** Kandidaten er utelukket

**Given** en nattevakt som krysser midnatt
**When** overlapp sjekkes
**Then** overlappen beregnes på faktiske tidspunkt i `Europe/Oslo`, ikke på kalenderdato

**Given** testmodulen
**When** storien er ferdig
**Then** `tester/regelmotor/test_kolliderende_vakt.py` dekker alle grensetilfellene over, og resultatet er reproduserbart (NFR1, NFR8)
**And** kandidatlisten på kandidatflaten er filtrert på både kompetanse og kolliderende vakt

### Story 2.3: Filtrere på 11-timersregelen (daglig hvile)

As a turnusansvarlig,
I want at ansatte som ville fått for lite hvile mellom vaktene, er filtrert bort,
So that jeg ikke foreslår en erstatning som bryter kravet om daglig hvile (FR4).

**Acceptance Criteria:**

> **Vedtatt AV-04:** Prototypen krever minst 11 timer mellom forrige Vakts slutt og vurdert Vakts start, og mellom vurdert Vakts slutt og neste Vakts start. Dette er ikke full juridisk kontroll. Grensetestene som opprinnelig gjensto, er levert i story 2.3.

**Given** en Kandidat hvis forrige vakt slutter nøyaktig 11 timer 0 minutter før Vakten starter
**When** regelen kjører
**Then** Kandidaten er **ikke** utelukket av denne regelen

**Given** en Kandidat hvis forrige vakt slutter 10 timer 59 minutter før Vakten starter
**When** regelen kjører
**Then** Kandidaten er utelukket med årsaken «11-timersregelen»

**Given** en Kandidat hvis neste vakt starter 10 timer 59 minutter etter at Vakten slutter
**When** regelen kjører
**Then** Kandidaten er utelukket med samme årsak

**Given** en hvileperiode som krysser overgangen til sommertid, der klokka hoppes fram en time
**When** hviletiden beregnes
**Then** den beregnes i faktisk forløpt tid (for eksempel regnes veggklokketid 11 timer som 10 faktiske timer, som gir utelukkelse)
**And** tilsvarende gjelder overgangen til vintertid, der veggklokketid 10,5 timer regnes som 11,5 faktiske timer, som ikke gir utelukkelse

**Given** en Kandidat uten andre vakter nær Vakten
**When** regelen kjører
**Then** Kandidaten er ikke utelukket av denne regelen

**Given** testmodulen
**When** storien er ferdig
**Then** `tester/regelmotor/test_11_timersregelen.py` dekker alle grensetilfellene over, inkludert begge sommertidsovergangene
**And** samme Kandidat og Vakt gir samme resultat ved gjentatt kjøring (FR4, NFR1)

### Story 2.4: Filtrere på 35-timersregelen (ukentlig fri)

As a turnusansvarlig,
I want at ansatte som ville mistet sin ukentlige fritid, er filtrert bort,
So that jeg ikke foreslår en erstatning som bryter kravet om ukentlig fri (FR5).

**Acceptance Criteria:**

> **Vedtatt AV-04:** Prototypen krever minst 35 timer sammenhengende fri i hver berørt kalenderuke (mandag 00:00 til neste mandag 00:00 i `Europe/Oslo`). Dette er ikke full juridisk kontroll. Grensetestene som opprinnelig gjensto, er levert i story 2.4.

**Given** en Kandidat som etter at Vakten er lagt til, har en lengste sammenhengende friperiode i uka på nøyaktig 35 timer 0 minutter
**When** regelen kjører
**Then** Kandidaten er **ikke** utelukket av denne regelen

**Given** en Kandidat som etter at Vakten er lagt til, har en lengste sammenhengende friperiode i uka på 34 timer 59 minutter
**When** regelen kjører
**Then** Kandidaten er utelukket med årsaken «35-timersregelen»

**Given** en Vakt som krysser ukeskiftet (nattevakt fra søndag til mandag)
**When** regelen kjører
**Then** begge ukene sjekkes, og brudd i én av dem gir utelukkelse

**Given** en uke med sommertidsovergang (167 eller 169 timer)
**When** friperioden beregnes
**Then** den beregnes i faktisk forløpt tid

**Given** at Vakten ligger nær kanten av Turnusens periode
**When** regelen kjører
**Then** testdataene dekker hele kalenderuker, slik at regelen ikke må gjette på vakter utenfor perioden [ASSUMPTION]

**Given** testmodulen
**When** storien er ferdig
**Then** `tester/regelmotor/test_35_timersregelen.py` dekker alle grensetilfellene over, og resultatet er reproduserbart (FR5, NFR1, NFR8)

### Story 2.5: Ekskludert-boks med oppsummering av utelukkelser

As a turnusansvarlig,
I want å se hvor mange ansatte som ble utelukket og hvorfor,
So that jeg kan stole på at listen ikke bare skjuler folk (UX-DR15).

**Acceptance Criteria:**

**Given** en Vakt der noen Kandidater er utelukket
**When** kandidatflaten vises
**Then** under kandidatlisten vises en Ekskludert-boks med stiplet kant og bakgrunn `#f7f9fb`
**And** boksen viser totalt antall utelukkede og antall per Hard regel, for eksempel «21 utelukket av harde regler · 9 under kompetanse-minstekrav · 7 kolliderende vakt · …» (UX-DR23)

**Given** en Kandidat som bryter flere Harde regler
**When** oppsummeringen lages
**Then** Kandidaten telles én gang i totalen og én gang under hver regel den bryter, så summen per regel kan være større enn totalen

**Given** Ekskludert-boksen
**When** jeg trykker «Vis full liste ▾»
**Then** jeg ser hver utelukkede Ansatt med alle årsaker, og kan lukke listen igjen
**And** lenken kan nås og aktiveres med tastatur (UX-DR24)

**Given** API-et
**When** oppsummeringen returneres
**Then** den bygges som porten `UtelukkelsesOppsummering` i `domene/porter`, og konstrueres bare av `domene/regelmotor` (AD-1)

### Story 2.6: Tydelig melding når ingen kandidater er gyldige

As a turnusansvarlig,
I want en tydelig forklaring når ingen ansatte kan ta vakten,
So that jeg ikke tror at listen er tom på grunn av en feil eller treg lasting (FR6).

**Acceptance Criteria:**

**Given** en Vakt der alle Kandidater er utelukket (Vakt #4189 i testdataene)
**When** kandidatflaten lastes
**Then** API-et svarer med 200 og `status: "ingen_gyldige_kandidater"`, ikke en HTTP-feil (AD-4)
**And** flaten viser tomtilstanden med sirkulært «!»-ikon og teksten «Ingen gyldige kandidater for denne vakten. Dette er ikke en feil eller en lastefeil — regelmotoren har kjørt ferdig og funnet null treff.» (UX-DR16)
**And** Ekskludert-boksen vises fortsatt, slik at jeg ser hvorfor alle er utelukket

**Given** kandidatflatens tre tilstander: laster, feil og ingen gyldige kandidater
**When** de vises
**Then** de har ulik tekst og ulikt visuelt uttrykk, og en test verifiserer at ingen to av dem er like (FR6)

**Given** tomtilstanden
**When** den vises
**Then** utelukkelsesoppsummeringen og teksten «Innleie av personell kan vurderes» vises uten knapp eller innleiefunksjon (P-11), og datafeil etter P-08 vises som egen feiltilstand

## Epic 3: Godkjenning av erstatter

Turnusansvarlig velger en gyldig kandidat og godkjenner i to steg. Vakten blir bemannet gjennom én eneste skrivevei, og bekreftelsen vises på vaktoversikten. Etter dette epicet fungerer hele flyten fra innlogging til godkjenning. (ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06.)

### Story 3.1: Velge kandidat og se godkjenningsflaten

As a turnusansvarlig,
I want å velge en hvilken som helst gyldig kandidat og se et bekreftelsesbilde før noe endres,
So that jeg har kontroll over beslutningen og ingenting skjer før jeg bekrefter (FR12, NFR5).

**Acceptance Criteria:**

**Given** listen over Gyldige kandidater på kandidatflaten
**When** jeg velger en Kandidat, uansett plassering i listen
**Then** jeg kommer til Godkjenning-flaten, som er en egen flate med egen URL og ikke en dialog (UX-DR17)
**And** brødsmulestien viser `Turnus > <avdeling> > Vakt #<nr> > Kandidater > Godkjenning` (UX-DR3)

**Given** Godkjenning-flaten
**When** den vises
**Then** kandidatkortet viser navnet (`heading`) og Kompetansenivået (UX-DR17)
**And** bekreftelsesboksen viser hvem som settes inn i hvilken Vakt, med knappene «Avbryt» (`button-secondary`) og «Godkjenn erstatning» (`button-primary`) (UX-DR19, UX-DR22)
**And** statuslinjen «Ikke gjennomført — venter på eksplisitt godkjenning» vises (UX-DR19)

**Given** at jeg har åpnet Godkjenning-flaten
**When** jeg ikke har trykket «Godkjenn erstatning»
**Then** Turnusen og Vakten er uendret i databasen, og en test verifiserer dette (FR12)

**Given** Godkjenning-flaten
**When** jeg trykker «Avbryt»
**Then** jeg kommer tilbake til kandidatflaten, og ingen tilstand er endret (UX-DR19)

**Given** en URL til Godkjenning for en Ansatt som er utelukket av en Hard regel, eller som ikke finnes
**When** jeg åpner den
**Then** API-et svarer med feilformen `{ "kode", "melding" }`, og flaten viser en nøytral melding fra tekstlisten, ikke et bekreftelsesbilde (AD-4, NFR2)

**Given** Godkjenning-flaten
**When** jeg bruker bare tastatur
**Then** jeg kan nå og aktivere begge knappene (UX-DR24)

### Story 3.2: Gjennomføre godkjenning og bemanne vakten

As a turnusansvarlig,
I want å bekrefte erstatteren eksplisitt og se at vakten er bemannet,
So that vaktendringen blir gjennomført, men bare når jeg har bestemt det (FR12).

**Acceptance Criteria:**

**Given** Godkjenning-flaten for en Gyldig kandidat
**When** jeg trykker «Godkjenn erstatning»
**Then** API-et kjører de Harde reglene på nytt for Kandidaten før noe lagres
**And** hvis Kandidaten fortsatt er gyldig, lagres en Godkjenning (hvem, hvilken Vakt, når), og Vakten blir bemannet med Kandidaten
**And** kontroll av vist beslutningsgrunnlag, ny regelkontroll og skriving skjer mot én konsistent databasetilstand i en godkjenningsoperasjon eid av `adaptere/lagring` (AD-5, P-09)

**Given** lagringsadapteren
**When** storien er ferdig
**Then** tabellen for Godkjenning er opprettet i denne storien
**And** `adaptere/lagring` har én eneste skrivefunksjon for Godkjenning som krever et fullstendig Godkjenning-objekt, og den er den eneste kodeveien som kan markere en Vakt som bemannet (AD-5)
**And** operasjonen mottar identiteten til beslutningsgrunnlaget som ble vist, og databasen håndhever høyst én Godkjenning per Vakt
**And** en test verifiserer at ingen andre API-endepunkter endrer bemanningen av en Vakt

**Given** at Kandidaten ikke lenger er gyldig når jeg trykker «Godkjenn erstatning», for eksempel fordi data er endret siden flaten ble åpnet
**When** API-et kjører reglene på nytt
**Then** ingenting lagres, og jeg får en nøytral melding om at Kandidaten ikke lenger er gyldig (AD-4, NFR2)

**Given** endret kostnad, timer, preferansetolkning eller annet beslutningsgrunnlag siden visningen
**When** Godkjenning forsøkes
**Then** nye beregninger vises og jeg må bekrefte på nytt før lagring; et sent svar for en tidligere Vakt/Kandidat forkastes (P-09)
**And** et samtidig kall eller en endring mellom visning, kontroll og skriving kan ikke lagre en foreldet eller dobbelt Godkjenning; tester dekker begge tilfellene
**And** API-et skiller konflikten fra Datafeil og `ingen_gyldige_kandidater` (AD-4)

**Given** ufullstendig nødvendig datagrunnlag (P-08)
**When** Godkjenning forsøkes
**Then** ingenting lagres og datafeilen vises separat fra «ingen gyldige»

**Given** en Vakt som allerede er bemannet
**When** det sendes en ny godkjenning for den, for eksempel ved dobbeltklikk
**Then** den andre godkjenningen avvises med en feilkode, og det finnes bare én Godkjenning for Vakten

**Given** en vellykket godkjenning
**When** den er lagret
**Then** jeg sendes til Vaktvalg, der en kort bekreftelse vises øverst, for eksempel «Erstatning bekreftet — Jonas Bakke er satt opp på Vakt #4127» (UX-DR20)
**And** Vakten vises ikke lenger under «Krever handling», men blant de bemannede vaktene

**Given** hele systemet
**When** det brukes
**Then** det finnes ingen kodevei der en Godkjenning gjennomføres automatisk eller uten at turnusansvarlig trykker «Godkjenn erstatning» (FR12, NFR5)
**And** ingen SMS eller annen varsling sendes til den valgte Kandidaten (UX-DR26)

## Epic 4: Rangering etter kostnad, arbeidsbelastning og ansattpreferanser

De gyldige kandidatene rangeres etter kostnad, arbeidsbelastning og ansattpreferanser. Arbeidsbelastningen består av timebelastning (story 4.1–4.2) og ulempebelastning (story 4.7), som vises hver for seg. Tabellen viser kandidatens kompetanse, kostnad, timebelastning, ulempebelastning og preferanse. Avviksnotatet vises når turnusansvarlig velger en annen enn nr. 1. Alle beregninger er deterministiske og ligger i `domene/regelmotor`, uten KI (NFR1, NFR3).

> ✅ **Epicet er ikke lenger blokkert.** ÅB-1 (vekting), ÅB-2 (kostnadsmodell) og ÅB-3 (arbeidsbelastningsterskel) er alle løst 2026-10-06 — se PRD §4.3, §4.4 og § Åpne beslutninger. ÅB-3 ble utvidet med ulempebelastning 2026-10-30.

> **Rekkefølge og avhengigheter (2026-10-30):** Story 4.7 bygger på vakthistorikken fra story 1.2. Story 4.4 bruker Ulempescoren fra 4.7 og kan ikke ferdigstilles før 4.7 er ferdig. Story 4.5 og 4.6 viser ulempeindikatoren fra 4.7. Anbefalt rekkefølge: 4.1 → 4.2 → 4.3 → 4.7 → 4.4 → 4.5 → 4.6. Nummeret 4.7 er valgt for å unngå omnummerering av storyene og nøklene i `sprint-status.yaml`.

### Story 4.1: Timer i perioden per kandidat

> **Presisert 2026-11-10 (P-02):** «Perioden» er kalenderuken (mandag 00:00 til neste mandag 00:00, `Europe/Oslo`) som Vakten starter i for FR8. Kostnadsberegningen i story 4.3 kan omfatte **begge** berørte uker ved ukeskifte. Tittelen er beholdt fordi den inngår i nøkkelen i `sprint-status.yaml`.

As a turnusansvarlig,
I want å se hvor mange timer hver gyldig kandidat allerede er satt opp på i uken,
So that jeg ser hvem som allerede har mye å gjøre (FR8).

**Acceptance Criteria:**

**Given** kandidatlisten
**When** den vises
**Then** hver Gyldig kandidat har en kolonne med antall timer Kandidaten er satt opp på i kalenderuken Vakten starter i, uten Vakten som skal bemannes

**Given** Kandidatens øvrige Vakter i Turnusen
**When** timene beregnes
**Then** summen er konsistent med faktisk overlapp mellom eksisterende Vakter og startuken, også når en Vakt begynte forrige søndag eller krysser sommertid (P-02, FR8)
**And** en testmodul dekker vanlige vakter, nattevakt over midnatt og begge sommertidsovergangene, og resultatet er reproduserbart (NFR1)

**Given** en Kandidat uten andre Vakter i perioden
**When** timene vises
**Then** verdien er 0, ikke tom

### Story 4.2: Arbeidsbelastningslinje med terskel

ÅB-3 er løst 2026-10-06 — se PRD §4.3, FR-8 for terskelen brukt i akseptansekriteriene under.

> **Presisert 2026-10-30:** Linjen viser bare Timebelastningen. Ulempebelastningen vises i egen kolonne (story 4.7, UX-DR28) og påvirker ikke linjen. 90 %-grensen er en visuell indikator og gir ingen poeng i Rangeringen.

As a turnusansvarlig,
I want en linje som viser timebelastningen i forhold til en terskel,
So that jeg ser med et blikk hvem som nærmer seg for mye (FR8).

**Acceptance Criteria:**

**Given** terskelen i PRD §4.3 (planlagte timer i kalenderuken Vakten starter i, uten vurdert Vakt, ÷ 36 timer)
**When** timebelastningen beregnes
**Then** domenekjernen regner ut prosent av terskel deterministisk (NFR1)

**Given** en Kandidat med under 32,4 timer før visningsavrunding (f.eks. 32:23 eller Ingrid med 32:00)
**When** linjen vises
**Then** den er 110×7px, fylt proporsjonalt og i `accent` (UX-DR9)

**Given** en Kandidat med minst 32,4 timer før visningsavrunding (f.eks. 32:24)
**When** linjen vises
**Then** fyllet er `warn`, aldri rødt; visningen gir nok timepresisjon til at fargeskiftet kan forstås (P-04, UX-DR9)

**Given** testmodulen
**When** storien er ferdig
**Then** grensetilfellene rett under, nøyaktig på og over terskelgrensen er dekket

### Story 4.3: Forenklet kostnad per kandidat

ÅB-2 er løst 2026-10-06 — se PRD §4.3 for kostnadsmodellen brukt i akseptansekriteriene under.

> **Endret 2026-10-19:** Timelønnen lagres i story 1.2, ikke her. Storien legger ikke til satsfelt i lagringen.

As a turnusansvarlig,
I want å se samlet merkostnad for vakten og hvordan ordinære og overtidstimer inngår,
So that jeg kan ta hensyn til kostnaden i valget (FR7).

**Acceptance Criteria:**

**Given** kostnadsmodellen i PRD §4.3 (individuell timelønn, ordinær terskel 36 t/uke, 150 % sats utover)
**When** kostnaden beregnes for en Gyldig kandidat
**Then** domenekjernen fordeler faktisk arbeidstid fra både eksisterende og ny Vakt på berørte kalenderuker i `Europe/Oslo`, og beregner forskjellen i modellert lønnskostnad før og etter tildelingen med 36-timersgrense i hver uke (P-01/P-02, FR7)
**And** beregningen er uavhengig av KI (NFR3)
**And** beregningen bruker den individuelle timelønnen fra story 1.2, og overtidssatsen (150 %) regnes ut og lagres ikke (NFR11)

**Given** kandidatlisten
**When** kostnaden vises
**Then** samlet Vaktkostnad vises med to desimaler, «Ordinær» eller «Inkluderer overtid» og detaljer for timer × sats; ingen enkelt kr/t-verdi fremstilles som sats for en blandet Vakt (P-03, UX-DR10)

**Given** testmodulen
**When** storien er ferdig
**Then** grensetilfellene nøyaktig 36 t, ukeskifte og begge sommertidsskiftene er dekket; 32 + 8 t ved 300 kr/t gir 3 000 kr og 36/20 t før søndag 23–mandag 07 gir 2 550 kr uten sommertidsskifte (P-01/P-02)
**And** samme Kandidat og Vakt gir samme kostnad ved gjentatt kjøring (FR7, NFR1)

### Story 4.4: Rangering av gyldige kandidater

ÅB-1 (vekting), ÅB-2 (kostnadsmodell) og ÅB-3 (arbeidsbelastningsterskel) er alle løst 2026-10-06. Vektingen ble oppdatert 2026-10-15, og kompetansenærhet ble tatt ut — se PRD §4.3 og §4.4 for de fullstendige modellene, brukt i akseptansekriteriene under.

> **Avhengighet (2026-10-30):** Arbeidsbelastningen er delt i Timebelastning 20 % og Ulempebelastning 15 %. Storien bruker Ulempescoren fra **story 4.7** og kan ikke ferdigstilles før 4.7 er ferdig. Scenarioet for Ulempebelastning krever testdataene fra **story 1.2**.

> **Kostnad som `float` (2026-11-15):** Rangeringen bruker kostnaden som `float`, ikke `Decimal`. Johannes avgjorde det på vegne av gruppa, se referatet §11. Avklar i spesifikasjonen hvordan lik totalscore sjekkes. Matematisk like totaler kan skille seg i siste siffer, og da slår ikke AV-05 (stigende ansatt-ID) inn.

As a turnusansvarlig,
I want at de gyldige kandidatene er rangert, med nøkkeltallene synlige i hver rad,
So that jeg ser hvem som passer best uten å sammenligne alle manuelt (FR9, SM-3).

**Acceptance Criteria:**

**Given** poengmodellen i PRD §4.4 (Kostnad 40 %, Timebelastning 20 %, Ulempebelastning 15 %, Ansattpreferanse 25 %, hver 0–100 poeng)
**When** Rangeringen kjører
**Then** alle Gyldige kandidater får totalscore = 0,40 × kostnadspoeng + 0,20 × timebelastningspoeng + 0,15 × Ulempescore + 0,25 × preferansepoeng, og rangeres synkende etter den (FR9)
**And** vektene hentes fra de navngitte rangeringsparameterne i `domene/regelmotor`, sammen med taket for Ulempescore
**And** Rangeringen skjer bare i `domene/regelmotor` og er deterministisk: samme input gir samme rekkefølge, også ved likhet mellom kandidater (NFR1)

**Given** porten `RangertKandidat` i `domene/porter`
**When** Rangeringen produserer resultatet
**Then** hver `RangertKandidat` har minst kandidat-referanse, Kompetansenivå, kostnadstype og beløp, Timebelastning (timer og prosent av terskel), Ulempebelastning (Ulempepoeng, Ulempescore og timer fordelt på kveld, helg og natt), rangeringsplass og eventuell `TolketPreferanse` (AD-1)
**And** bare `domene/regelmotor` konstruerer `RangertKandidat`

**Given** at KI-tolkningen av preferanser ikke er på plass ennå (Epic 5)
**When** Rangeringen kjører uten `TolketPreferanse` for en Kandidat
**Then** preferansefaktoren bidrar midlertidig med 50 poeng med egen vente-/feilstatus for registrert tekst, mens manglende tekst merkes «Ingen registrert» (P-05)

**Given** testscenarioet der billigste Kandidat har klart dårligere verdier på de andre Myke faktorene
**When** Rangeringen kjører
**Then** billigste Kandidat er ikke rangert øverst (FR9, SM-6)

**Given** testscenarioet fra story 1.2 med to Gyldige kandidater med identisk kostnad, Timebelastning og preferansepoeng, men ulik Ulempebelastning (Jonas og Mette på #4127, AV-12)
**When** Rangeringen kjører
**Then** Kandidaten med lavere Ulempebelastning er rangert over den andre, med den forskjellen i totalscore som fasiten i story 1.2 har beregnet på forhånd (7,0 poeng) (FR9, FR14, AV-12)

**Given** to Gyldige kandidater med samme kostnad, Timebelastning, Ulempebelastning og Ansattpreferanse, men ulikt Kompetansenivå over Vaktens minstekrav
**When** Rangeringen kjører
**Then** kandidatene får samme totalscore, fordi kompetanse bare vurderes som Hard regel og ikke gir rangeringspoeng (FR2, FR9)

**Given** kandidatflaten
**When** Rangeringen vises
**Then** rangeringstabellen har kolonnene rangeringsnummer, kandidat (navn og `meta`-undertekst), Kompetansenivå med tag, kostnad, timebelastning, ulempe (fra story 4.7, UX-DR28), preferanse med tag og en tom kolonne for ekspander-lenken fra Epic 5 (UX-DR7)
**And** rangeringsnummeret vises i `accent`, fet og 14px (UX-DR8)
**And** annenhver rad har `row-alt` (UX-DR7)
**And** den alfabetiske listen fra story 2.1 er erstattet av tabellen

**Given** at nødvendig turnusgrunnlag er komplett
**When** kandidatberegningen er ferdig etter vaktvalg
**Then** vises inntil fem høyest rangerte Gyldige kandidater og antall utelukkede per Hard regel uten flere handlinger (SM-3, AV-15)
**And** null Gyldige kandidater gir FR-6s tomtilstand

**Given** at nødvendig turnusgrunnlag mangler eller er ugyldig
**When** kandidatvurderingen stopper med Datafeil
**Then** vises ingen Rangering eller Godkjenning (FR-1, P-08)

### Story 4.5: Avviksnotat og nøkkeltall på godkjenningsflaten

ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06. Storien bygger på Rangeringen i 4.4 og nøkkeltallene i 4.2 og 4.3, og kan implementeres når de er ferdige.

> **Avhengighet (2026-10-30):** Storien viser også ulempeindikatoren fra **story 4.7** (UX-DR28), og krever at 4.7 er ferdig.

As a turnusansvarlig,
I want å se nøkkeltallene for valgt kandidat, og en nøytral sammenligning når jeg velger en annen enn nr. 1,
So that jeg tar et bevisst valg når jeg avviker fra anbefalingen (FR12).

**Acceptance Criteria:**

**Given** Godkjenning-flaten
**When** kandidatkortet vises
**Then** det viser kostnadsindikator, arbeidsbelastningslinje (Timebelastning) og ulempeindikator med poengsum og fordeling (UX-DR28), i tillegg til navn og Kompetansenivå (UX-DR17)

**Given** at valgt Kandidat er den topprangerte
**When** Godkjenning-flaten vises
**Then** det vises ikke noe avviksnotat (UX-DR18)

**Given** at valgt Kandidat ikke er den topprangerte
**When** Godkjenning-flaten vises
**Then** avviksnotatet «Avvik fra anbefalt rangering» vises med stiplet kant, med kostnad, Kompetansenivå, Timebelastning og Ulempebelastning side om side for valgt og topprangert Kandidat (UX-DR18)
**And** notatet inneholder «Turnushjelperen anbefaler, den bestemmer aldri selv.»
**And** notatet blokkerer ikke godkjenningen, og teksten antyder ikke at valget er feil (UX-DR23)

### Story 4.6: Rangeringstabellen på smalere skjermer

> **Skrevet om 2026-11-14 (AV-17):** Mobil og nettbrett er v2. Appen kjører lokalt og krever en datamaskin, så storien gjelder smale nettleservinduer, ikke telefon eller nettbrett. De tidligere kriteriene om nettbrettrader og mobilkort er fjernet; forslaget står som v2-innspill i EXPERIENCE.md § Responsive & Platform. Kontrollbreddene under er avledet fra gruppas eksempler og kan justeres i spesifikasjonen.

> **P-13/OP-02:** Desktop og gjeldende tilgjengelighetskrav er bindende. Planlagt arbeidsmål, uten eget gruppevedtak om frist: dokumenter den oppgavebaserte forståelsestesten før denne storien ferdigstilles. Den er enkel: én testperson og ett operativsystem og én skjermflate holder, og akseptmålet er at testpersonen løser alle tre oppgavene uten hint (referatet §12, P-13); vaktoversikt kontrollert ved 360 px er ikke bevis for kandidatflaten.

> **Avhengighet (2026-10-30):** Tabellen har fått ulempekolonnen fra **story 4.7** (UX-DR28), som også må vises på smalere skjermer. Storien krever at 4.4 og 4.7 er ferdige.

As a turnusansvarlig,
I want at Turnushjelperen fungerer godt i et smalt nettleservindu,
So that jeg kan ha den på en skjerm på høykant eller ved siden av andre vinduer mens jeg finner en erstatter.

**Acceptance Criteria:**

**Given** en bred skjerm (desktop)
**When** kandidatflaten vises
**Then** hele rangeringstabellen vises med alle kolonner (UX-DR25)

**Given** alle flatene (Logg inn, Vaktvalg, kandidatflaten og Godkjenning)
**When** vinduet er 1080 px (Full HD på høykant), 960 px (halv Full HD-skjerm) eller 680 px (halv bærbar skjerm på 1366 px) bredt
**Then** siden som helhet ruller ikke vannrett, ingen tekst klippes eller overlapper, og alle handlinger kan nås med mus og tastatur (UX-DR24, UX-DR25, AV-14)

**Given** at rangeringstabellen er bredere enn vinduet
**When** brukeren ruller tabellen vannrett i beholderen
**Then** er det hele tiden synlig hvilken Kandidat hver rad gjelder (rangering og navn), også i ulempekolonnen fra story 4.7 (UX-DR25, UX-DR28)

**Given** at brukeren gjør vinduet smalere eller bredere mens kandidatflaten er åpen
**When** layouten tilpasser seg
**Then** beholder flaten valgt vakt, åpne begrunnelser og valgt Kandidat

**Given** at storien er implementert
**When** den kontrolleres manuelt
**Then** finnes skjermbilder av kandidatflaten og Godkjenning ved de tre kontrollbreddene, lenket fra vurderingsmatrisen

### Story 4.7: Ulempebelastning per kandidat

> **Lagt til 2026-10-30 (ÅB-3 utvidet, FR14).** Ny funksjonalitet: arbeidsbelastningen får en del for ubekvem arbeidstid i tillegg til timene. Se PRD §4.3 (Ulempemodell) og §4.4.
>
> **Avhengigheter:**
> - **Bygger på story 1.2:** vakthistorikk fra minst 672 timer før periodestart, faste vakttider og turnusprofiler med spredning. Datamodellen får ingen nye felt i denne storien. Alt beregnes fra vaktenes start- og sluttidspunkt.
> - **Brukes av story 4.4:** Ulempescoren inngår i totalscoren med 15 %. 4.4 kan ikke ferdigstilles før denne storien er ferdig.
> - **Brukes av story 4.5:** ulempeindikatoren vises på kandidatkortet og i avviksnotatet.
> - **Brukes av story 4.6:** ulempekolonnen må fungere i smale nettleservinduer (AV-17).
> - **Påvirker story 5.3 og 5.7:** feltene i `RangertKandidat` endres, så forklaringen og demo-malen kan vise til ulempe. Forhåndsgenererte Avveininger må lages etter denne storien, fordi hele forklaringsgrunnlaget, inkludert `RangertKandidat` og referansefakta, inngår i identiteten (AD-6).

As a turnusansvarlig,
I want å se hvor mye kveld, helg og natt hver gyldig kandidat har hatt de siste fire ukene,
So that jeg ikke legger ubekvemme vakter på de samme personene igjen og igjen (FR14).

**Acceptance Criteria:**

**Given** Ulempemodellen i PRD §4.3 (hverdag 06–18 = 0, hverdag 18–22 = 1, helg 06–22 = 2, natt 22–06 = 3 Ulempepoeng per time)
**When** Ulempebelastningen beregnes for en Gyldig kandidat
**Then** domenekjernen summerer Ulempepoeng for Kandidatens Vakter i de 672 faktiske timene før Vaktens starttidspunkt, som halvåpent intervall (AV-09), uten Vakten selv (FR14)
**And** hver arbeidstime telles bare én gang, i kategorien med høyest poeng (natt > helg > kveld > dag)
**And** tiden regnes i faktisk forløpt tid i `Europe/Oslo` med minuttoppløsning, og poengene avrundes først ved visning
**And** en Vakt som krysser grensen for måleperioden, telles bare for delen innenfor
**And** helligdager regnes som vanlige ukedager (bekreftet av gruppa 2026-11-02, PRD §4.3)
**And** beregningen skjer bare i `domene/regelmotor`, er deterministisk og bruker ikke KI (NFR1, NFR3)

**Given** taket for Ulempescore i de navngitte rangeringsparameterne (standard 300 Ulempepoeng)
**When** Ulempescoren beregnes
**Then** Ulempescore = maks(0, 100 × (1 − Ulempepoeng / tak))
**And** taket sendes inn som argument, slik at det kan justeres ett sted og varieres i testene, og det leses ikke fra en miljøvariabel
**And** lik poengsum gir lik Ulempescore, uavhengig av hvilke andre Kandidater som er gyldige

**Given** porten `RangertKandidat`
**When** Ulempebelastningen er beregnet
**Then** Ulempepoeng, Ulempescore og timer fordelt på kveld, helg og natt er tilgjengelige for Rangeringen i story 4.4 (AD-1)
**And** fordelingen følger samme prioritet som poengene, slik at kveldstimer × 1 + helgetimer × 2 + nattetimer × 3 = Ulempepoeng

**Given** kandidatlisten
**When** den vises
**Then** hver Gyldig kandidat har en ulempekolonne rett etter timebelastningen, med samlet poengsum i `body` (for eksempel «182 p») og fordelingen i `meta` (for eksempel «kveld 16 t · helg 32 t · natt 34 t») (UX-DR28)
**And** kolonnen har ingen terskel, ingen linje og ingen fargeskifte. 90 %-grensen gjelder bare timebelastningslinjen (UX-DR9).

**Given** en Kandidat uten Vakter i måleperioden
**When** ulempekolonnen vises
**Then** verdien er «0 p» og Ulempescoren 100, ikke tom

**Given** testmodulen `tester/regelmotor/test_ulempebelastning.py`
**When** storien er ferdig
**Then** den dekker:
- grensene 05:59/06:00, 17:59/18:00 og 21:59/22:00 på hverdag
- natt fra fredag til lørdag, natt fra søndag til mandag, og lørdag 05:00–07:00 (natt går over til helg)
- en kveldsvakt fredag 15:00–23:00 (kveld, deretter natt) og en kveldsvakt lørdag (helg, deretter natt)
- nattevakt over begge sommertidsovergangene, med riktig antall faktisk forløpte timer
- en Vakt som krysser grensen for måleperioden, og en Vakt som starter nøyaktig på grensen
- at Vakten som vurderes, ikke telles
- Ulempepoeng lik 0, lik taket og over taket, og et annet tak enn 300
- to Kandidater med lik poengsum, og at resultatet er likt ved gjentatt kjøring (NFR1)

## Epic 5: KI-forklaring av avveininger

Preferansetekstene tolkes én gang og lagres. Hver rangert kandidat får en Avveining, med reservetekst hvis modellen feiler og kjøretidstest for lekkasje. KI beregner aldri Harde regler, arbeidstid, kostnad eller Rangering (NFR3). `adaptere/ki` kalles bare fra `adaptere/api` og ser bare det portene definerer (AD-1). Epicet leverer også demo-modus uten nøkkel og oppsettet som lar sensor kjøre live KI (NFR14, AD-6).

> ✅ **Epicet er ikke lenger blokkert.** Story 5.1 kan implementeres parallelt med Epic 4. Story 5.2 til 5.6 bygger på `RangertKandidat` fra story 4.4 — ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06, så Epic 4 kan ferdigstilles og levere den porten.

### Story 5.1: Tolke tekstbaserte ansattpreferanser med KI

> **Avklart 2026-11-16 (AV-19, tidligere åpent før start):** Felles takt og 429-venting er bestemt (AD-7). For tolkningen er ventetrinn ved 5xx/nettverksfeil (3 nye forsøk etter 2, 4 og 8 s), tidsbudsjett (90 s per tekst, målt fra første forsøk på å få plass i begrenseren) og sluttstatus (`kunne_ikke_tolkes` med feiltype) fastsatt i AV-19 i `avklaringspunkter.md` §11. Brukerutløst «Prøv igjen» er ikke en del av vedtaket og er utsatt. Avveiningens 2/4/8 sekunder, 90 sekunder og `avveining_feilet` er ikke automatisk tolkningens kontrakt.

> **Delvis levert 2026-11-16 (utsatt «Prøv igjen», gjennomgang av PR #30):** Brukerutløst nytt forsøk etter endelig feil (siste ledd i det tredje akseptansekriteriet) er ikke bygget. Utsettelsen er dokumentert i `deferred-work.md`, og Ragnhild Sætren beholdt den 2026-11-16. Kriteriet er ikke endret og er ikke oppfylt. Story 5.1 står derfor som `in-progress` også etter at PR #30 er merget, til knappen og endepunktet er levert eller gruppa endrer kriteriet. Til da prøves feilede tekster på nytt ved neste oppstart.
>
> **Ferdigstilt 2026-11-19 (PR #33):** Brukerutløst «Prøv igjen» (API-endepunkt og knapp) er levert og godkjent av Mithad Kuduz etter uavhengig gjennomgang, inkludert en egen live-test av samtidighet mot en kjørende backend (`.logs/mithad-kuduz/979-2026-11-19-22-00-00-gjennomgang-pr-33.md`). Alle akseptansekriteriene i story 5.1 er oppfylt. Story 5.1 er `done`.

> **Lagt til 2026-11-15 (P-09, gjennomgang av PR #23):** Grunnlagsmerket fra story 3.2 hasher alle kolonner i tabellene i `GRUNNLAGSTABELLER` (`backend/adaptere/lagring/kandidatgrunnlag.py`). Lagres `TolketPreferanse` og tolkestatus som kolonner på `ansatt`, dekkes de automatisk. Får de en egen tabell, feiler `backend/tester/lagring/test_grunnlagsmerke.py` til tabellen er ført i `GRUNNLAGSTABELLER`, fordi den påvirker Rangeringen. `UTENFOR_GRUNNLAG` er bare for tabeller uten beslutningsdata. Tolkningen skjer i bakgrunnen. En tolkning som blir ferdig mellom visning og godkjenning, skal derfor endre merket og gi `endret_grunnlag` og ny bekreftelse (story 5.2, P-05/P-09). Dekk dette med en API-test.

> **Lagt til 2026-11-16 (AV-18, gjennomgang av PR #29 og #30):** Akseptansekriteriet under sier «Pydantic-modellen i `domene/porter`». Portene er frosne dataklasser (AV-18), så valideringen skjer i `adaptere/ki` ved svar og i `adaptere/lagring` ved lesing. Kriteriet er ikke endret; avviket er dokumentert i KI-loggen `docs/ki-logg/2026-11-16-preferansetolkning.md`.

As a turnusansvarlig,
I want at de skrevne preferansene til de ansatte blir tolket til noe systemet kan bruke,
So that ønsker som «vil gjerne ha flere vakter» kan tas hensyn til (FR10).

**Acceptance Criteria:**

**Given** en Ansatt med forhåndsdefinert preferansetekst (ÅB-4)
**When** tolkningen kjøres
**Then** `adaptere/ki` sender teksten til språkmodellen via OpenRouter, med JSON-skjema for strukturert output, og returnerer en `TolketPreferanse` validert mot Pydantic-modellen i `domene/porter` (AD-1)
**And** bare `adaptere/ki` fastsetter en ny semantisk `TolketPreferanse` fra råteksten; `adaptere/lagring` kan deserialisere og validere en tidligere lagret, vellykket verdi til porttypen uten ny tolkning eller nytt KI-kall (AD-1)
**And** tolkningen kan skje per Ansatt før filtrering, uten kandidatstatus for en bestemt Vakt; den er ikke en anbefaling av den Ansatte (AD-1)
**And** kall med `openai/gpt-6-luna` bindes til leverandøren `openai` uten leverandørfallback, kontrollert i en test med falsk HTTP-klient (AD-7)

**Given** en tolket preferanse
**When** den er laget
**Then** den lagres av `adaptere/lagring` knyttet til Ansatt, og feltene som trengs, legges til i denne storien (AD-1, AD-5)
**And** tolkningen kjøres bare én gang per Ansatt og preferansetekst, og kjøres på nytt bare når teksten endres
**And** Rangeringen kaller aldri KI live, men leser alltid den lagrede verdien (AD-1, NFR1)
**And** den lagrede verdien brukes bare for samme Ansatt og preferansetekst; nødvendige lagringsfelt og eventuell formatversjon fastsettes og testes i denne storien (AD-1)

**Given** at språkmodellen svarer med feil, tomt eller ugyldig svar under tolkning
**When** tolkningen kjøres
**Then** ingen oppdiktet `TolketPreferanse` lagres; råteksten og feilstatus beholdes, og Kandidaten får midlertidig 50 poeng merket «Preferanse kunne ikke tolkes» (P-05)
**And** forbigående feil får avgrensede automatiske nye forsøk, mens brukeren kan be om nytt forsøk etter endelig feil; et vellykket forsøk oppdaterer rangeringen før bekreftelse

**Given** registrert tekst som venter på første tolkning
**When** Kandidaten vises
**Then** preferansen merkes «Preferanse venter på tolkning» med midlertidig 50 poeng; manglende tekst og reell nøytral tolkning har andre statuser (P-05)

**Given** konfigurasjonen
**When** storien er ferdig
**Then** `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` og `KI_MODUS` leses fra miljøvariabler og er dokumentert uten verdi i `.env.example` (NFR7)
**And** testene bruker en falsk KI-adapter og krever verken nettverk eller API-nøkkel

**Given** kandidatlisten
**When** den vises
**Then** preferanse-taggen viser den tolkede preferansen, for eksempel «Ønsker flere vakter» eller «Fleksibel», eller «Ingen registrert» (UX-DR11)

### Story 5.2: Rangeringen bruker tolkede preferanser

> ✅ **ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06 (se § Åpne beslutninger).** Storien bygger på Rangeringen i story 4.4.

As a turnusansvarlig,
I want at de ansattes preferanser påvirker rangeringen,
So that den som ønsker flere vakter, kan få dem når alt annet er likt (FR10, SM-7).

**Acceptance Criteria:**

**Given** lagrede `TolketPreferanse`-verdier
**When** `adaptere/api` orkestrerer Rangeringen
**Then** verdiene sendes inn i `domene/regelmotor` som vanlig input, og domenekjernen kaller aldri KI (AD-1)

**Given** to Kandidater som er like på alle andre Myke faktorer, der bare den ene ønsker flere vakter
**When** Rangeringen kjører
**Then** Kandidaten som ønsker flere vakter, rangeres høyere (SM-7)

**Given** samme lagrede preferanser og samme øvrige input
**When** Rangeringen kjøres flere ganger
**Then** rekkefølgen er lik hver gang (NFR1, SM-5)

**Given** en ny gyldig tolkning etter venting eller feil
**When** den lagres for gjeldende råtekst
**Then** rangeringen beregnes på nytt før turnusansvarlig kan bekrefte; gammel tolkning av endret tekst brukes aldri (P-05/P-09)

### Story 5.3: Avveining per kandidat

> ✅ **ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06 (se § Åpne beslutninger).** Storien bygger på `RangertKandidat` fra story 4.4.

> **Lagt til 2026-11-15 (P-09, gjennomgang av PR #23):** Avveiningen skal ikke inn i grunnlagsmerket fra story 3.2. Den er ikke deterministisk, så merket ville aldri stemt ved godkjenning. Bind i stedet hver Avveining til grunnlaget den ble laget fra: svaret bærer et merke for rangeringen, og frontend viser bare Avveininger med samme merke som gjeldende visning. Kandidatlisten har ikke merke i dag. Formen fastsettes i storien, og den kan gjenbruke `grunnlagsmerke` i `adaptere/lagring`. En Avveining for et eldre merke forkastes og vises aldri som gjeldende (P-09, Epic 3-konteksten: «foreldede forklaringer skal ikke brukes etter endret grunnlag»).

As a turnusansvarlig,
I want en forklaring i klartekst av hva som trekker opp og ned for hver kandidat,
So that jeg forstår hvorfor én er rangert over en annen og kan stå inne for valget (FR11, SM-4).

**Acceptance Criteria:**

**Given** en `RangertKandidat`
**When** `adaptere/api` ber `adaptere/ki` om en forklaring
**Then** `adaptere/ki` får bare beregnede fakta for `RangertKandidat` og én angitt gyldig referanse: nr. 1 mot nr. 2, øvrige mot nr. 1, ingen referanse ved én kandidat (P-07/AD-1)
**And** forklaringen inneholder hvorfor Kandidaten kan ta Vakten, hva som trekker opp, hva som trekker ned, kostnadsvurderingen og relevante preferanser (FR11)
**And** forklaringen kan vise til Timebelastning og Ulempebelastning med fordeling på kveld, helg og natt, men bare med tallene i `RangertKandidat`. KI regner dem aldri ut selv (NFR3, story 4.7).
**And** KI returnerer strukturerte begrunnelser fra et avgrenset sett; koden validerer faktareferanser og retning mot uavrundede beregninger og setter inn navn/tall, uten at KI beregner dem (P-06)
**And** kontrakten tillater bare påstandstypene i PRD FR-11: oppfyller de fire prototypereglene, navngitt faktor trekker opp/ned, eller faktor/totalscore er høyere/lavere/lik den angitte referansens. Navn, tall og sammenligningsretning kommer fra kontrollert grunnlag; «lik» krever lik uavrundet verdi
**And** hver gyldige forklaring har minst én relevant, faktakontrollert påstand om en Myk faktor; ved én Gyldig kandidat brukes kandidatens egne faktorer uten referansesammenligning (SM-4, AV-15)
**And** samme faktakontroll gjelder forhåndsgenererte forklaringer i Demo-modus (P-06, AD-6)
**And** Vaktkostnad, Timebelastning, Ulempebelastning og preferansekategori/-status med poeng vises ved forklaringen, også når den erstattes med reservetekst

**Given** rangeringstabellen
**When** siden lastes
**Then** den topprangerte Kandidatens Avveining er utvidet, og de andre er kollapset bak «Vis begrunnelse ▾» (UX-DR12)
**And** «▲ Trekker opp» vises i `ok` og «▼ Trekker ned» i `danger`, på bakgrunn `#f2f6f9`
**And** å åpne én rad lukker ingen andre, og lenken skifter til «Skjul begrunnelse ▴»
**And** lenkene kan nås og aktiveres med tastatur (UX-DR24)

**Given** Godkjenning-flaten
**When** kandidatkortet vises
**Then** Avveiningen for valgt Kandidat vises i forklaringspanelet (UX-DR12, UX-DR17)
**And** hvert panel med en godkjent live-forklaring, både i tabellen og på Godkjenning, viser kildelinjen «KI-generert · <modellnavn>» (UX-DR27)

**Given** en Avveining
**When** den er generert
**Then** den lagres ikke historisk ved Godkjenning; eventuell ny visning lager en ny forklaring fra aktuelt grunnlag (P-12)

### Story 5.4: Reservetekst når KI-forklaringen feiler

> ✅ **ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06 (se § Åpne beslutninger).** Storien bygger på story 5.3.

As a turnusansvarlig,
I want at systemet fortsetter å virke og sier fra tydelig når KI-forklaringen mangler,
So that jeg aldri får en anbefaling uten grunnlag, og aldri står fast (FR11, NFR4).

**Acceptance Criteria:**

**Given** at språkmodellen svarer med feil, tidsavbrudd, fartsgrense (429), tom kreditt (402), tomt svar eller et svar som ikke kan brukes
**When** Avveiningen hentes
**Then** API-et svarer med 200 og `status: "avveining_feilet"` for den Kandidaten, ikke en HTTP-feil (AD-4)
**And** forklaringspanelet viser tydelig merket reservetekst fra frontendens tekstliste i stedet for Avveiningen (P-06, UX-DR14/23)
**And** kildelinjen for `avveining_feilet` merker innholdet som Reservetekst og ikke som en godkjent KI-forklaring (UX-DR27)
**And** resten av raden, Rangeringen og godkjenningen fungerer som normalt

**Given** at OpenRouter svarer 429 under en live Avveining
**When** `adaptere/ki` henter forklaringen
**Then** adapteren venter til `X-RateLimit-Reset` og prøver igjen innen tidsbudsjettet; innen 90 s fra første live-kall vises faktakontrollert forklaring eller tydelig merket reservetekst (AD-7, SM-C2, AV-15)
**And** en felles begrenser holder adapteren under 18 kall per minutt og 5 samtidige

**Given** en Avveining som nevner navnet på en Ansatt som er utelukket av en Hard regel
**When** svaret valideres i `adaptere/ki`
**Then** det forkastes og behandles som ubrukelig, så reserveteksten vises i stedet (NFR2, NFR10)

**Given** et strukturert svar med feil kandidat/faktor, omvendt sammenligning eller påstand om lik uavrundet score som ikke stemmer
**When** svaret faktakontrolleres
**Then** hele forklaringen forkastes og tydelig merket reservetekst vises, mens beregnet rangering og Godkjenning er tilgjengelig (P-06)
**And** testene dekker ukjent kandidat, feil kostnad/preferanse, omvendt sammenligning, feil påstand om lik uavrundet score og feil faktareferanse; begge KI-moduser prøves

**Given** testene
**When** storien er ferdig
**Then** en falsk KI-adapter dekker hver feiltype over, og testene verifiserer at systemet ikke krasjer og at reserveteksten vises (FR11)

### Story 5.5: Rader vises før forklaringene er ferdige

> ✅ **ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06 (se § Åpne beslutninger).** Storien bygger på story 5.3.

> **Lagt til 2026-11-15 (P-09, gjennomgang av PR #23):** Avveiningene kommer etter at radene vises, og kan derfor komme etter at grunnlaget er endret. Uansett om storien velger streaming, polling eller separate kall, må hver Avveining ha med merket fra story 5.3. Frontend forkaster svar med et annet merke enn gjeldende visning, slik sene GET- og POST-svar forkastes i story 3.2. Dekk dette med en komponenttest der grunnlaget endres mens en Avveining venter.

As a turnusansvarlig,
I want å se rangeringen med en gang, mens forklaringene lastes etter hvert,
So that jeg kan begynne å vurdere kandidatene uten å vente på KI (UX-DR13).

**Acceptance Criteria:**

**Given** at regelmotoren og Rangeringen er ferdige
**When** kandidatflaten lastes
**Then** alle rader med nøkkeltall vises med en gang, uten å vente på noen Avveining [ASSUMPTION, UX-DR13]
**And** hver Avveining lastes inn i sin rad etter hvert, med en lastetilstand som er ulik både reserveteksten og tomtilstanden
**And** lukkede Avveininger hentes først når raden åpnes, slik at vanlig bruk gir ett KI-kall per vakt (AD-7)

**Given** at transporten for progressiv lasting er en utsatt beslutning (arkitektur § Deferred)
**When** storien implementeres
**Then** valget mellom streaming, polling og separate kall per Kandidat tas i storien og dokumenteres i KI-loggen

**Given** at én Avveining feiler
**When** de andre lastes
**Then** de andre radene påvirkes ikke (NFR4)

### Story 5.6: Test av at utelukkede kandidater aldri når KI-laget

> ✅ **ÅB-1, ÅB-2 og ÅB-3 er alle løst 2026-10-06 (se § Åpne beslutninger).** Storien bygger på story 5.3.

As a turnusansvarlig,
I want bevis for at en utelukket ansatt aldri kan bli anbefalt eller nevnt av KI,
So that jeg kan stole på at de harde reglene alltid gjelder (NFR2, SM-2).

**Acceptance Criteria:**

**Given** et testscenario med kjente utelukkelser for hver av de fire Harde reglene
**When** hele flyten kjøres gjennom `adaptere/api` med en falsk KI-adapter som registrerer alt den mottar
**Then** ingen utelukket kandidat-ID sendes til forklaringsporten i `adaptere/ki`, og forklaringens output nevner eller anbefaler ingen utelukket Kandidat (AD-1, SM-2)
**And** testen skiller forklaringsporten fra tolkingsporten, som kan behandle Ansattpreferanse før filtrering uten kandidatstatus for en bestemt Vakt
**And** ingen utelukket Kandidat finnes i Rangeringen eller i API-svaret til frontend

**Given** den statiske import-linter-kontrakten fra story 2.1
**When** testkommandoen kjøres
**Then** både kontrakten og kjøretidstesten kjøres, og en av dem feiler hvis grensen brytes (AD-1, AD-2)

**Given** begge KI-adapterne (`OpenRouterKiAdapter` med falsk HTTP-klient, og `DemoKiAdapter`)
**When** kjøretidstesten kjøres
**Then** invarianten holder for begge (AD-6)

**Given** kvalitetssikringen i emnet
**When** storien er ferdig
**Then** testen og hva den beviser, er beskrevet i KI-loggen, slik at den kan brukes som dokumentasjon av kvalitetssikring

### Story 5.7: Demo-modus uten API-nøkkel

> Lagt til 2026-10-14 (sprint-change-proposal-2026-10-14.md). Bygger på story 5.1 og 5.3.

As a sensor eller ny utvikler,
I want at appen kan kjøres og vise hele flyten uten API-nøkkel,
So that jeg kan vurdere Turnushjelperen uten gruppens tjenester (NFR14, SM-9).

**Acceptance Criteria:**

**Given** at `OPENROUTER_API_KEY` mangler eller `KI_MODUS=demo`
**When** backend starter
**Then** oppstartslaget kobler inn `DemoKiAdapter` og logger at appen kjører i demo-modus, uten krasj (AD-6)
**And** valget skjer bare i oppstartslaget til `adaptere/api` (AD-2)

**Given** demo-modus
**When** preferanser tolkes
**Then** forhåndsgenererte `TolketPreferanse`-verdier fra testdataene brukes; ukjent registrert tekst får status manglende/feilet tolkning og midlertidig 50 poeng, ikke «Ingen registrert» (P-05)

**Given** demo-modus og en `RangertKandidat`
**When** Avveiningen hentes
**Then** en forhåndsgenerert Avveining brukes bare når identiteten for hele faktagrunnlaget finnes i testdataene og svaret består samme faktakontroll som live-svar; identiteten omfatter Vakt, Kandidat, `RangertKandidat`, referansens ID og beregnede sammenligningsfakta (eller ingen referanse), samt forklaringskontraktens versjon (AD-6, P-06/P-07)
**And** ellers lages en maltekst fra gjeldende beregnede fakta, med `ki_kilde: "mal"`, eller en tydelig merket Reservetekst ved ugyldig svar
**And** en test endrer referansen uten å endre kandidatens egen `RangertKandidat` og verifiserer at den gamle sammenligningen ikke vises

**Given** de forhåndsgenererte svarene
**When** de lages
**Then** de genereres med `OpenRouterKiAdapter` og samme prompt som live-modus, via en dokumentert kommando
**And** modell, dato og kommando logges i `docs/ki-logg/`
**And** vakt #4127 dekkes, så demoflyten viser forhåndsgenererte Avveininger fra start til slutt
**And** de genereres etter at story 4.7 er ferdig, fordi feltene for Ulempebelastning inngår i hashen av `RangertKandidat`. Svar generert før det, ville gitt maltekst (lagt til 2026-10-30).

**Given** live-modus og en feil fra OpenRouter
**When** Avveiningen hentes
**Then** svaret er `avveining_feilet` (story 5.4), ikke en overgang til demo-modus

**Given** demo-modus
**When** en flate etter innlogging vises
**Then** appbaren viser «Demo-modus», og hvert forklaringspanel viser sin kildelinje (UX-DR27)

**Given** testene
**When** de kjøres
**Then** de dekker valg av modus, oppslag, at endret hash gir maltekst, og at begge adapterne holder invarianten i story 5.6

### Story 5.8: Sensor kan kjøre live KI

> Lagt til 2026-10-14 (sprint-change-proposal-2026-10-14.md). Bygger på story 5.7. Den opprinnelige nøkkelleveransen avhang av ÅB-8 og er senere bortfalt.

> **Historisk vedtak 2026-11-28 (AV-21):** Sensor skulle få den felles utviklingsnøkkelen med egen kredittgrense, og Johannes W. Gaertner skulle eie og bytte den etter sensur. Presisert 2026-12-02: prosjektet hentes fra repoet og har ingen innleveringstekst; nøkkelen skulle sendes på e-post og i Teams. Dette opplegget bortfalt 09.12 (§11 i avklaringspunktene).

> **Nøkkelleveransen er bortfalt 2026-12-09:** Faglærer krever at ingen API-nøkler leveres. Sensor lager sin egen OpenRouter-nøkkel, og README dokumenterer hvilken nøkkel som trengs. Kriteriene om å levere nøkkelen og bytte den etter sensur gjelder derfor ikke. Sjekken av git-historikken og testen fra ren klone gjelder fortsatt (§11 i avklaringspunktene, 2026-12-09).

> **Historikk og status:** Etter AV-22 ble innleveringsoppgavene 28.11 delt ut til `deferred-work.md` mens storyen ble satt til `done`. Nøkkelleveranse og bytte bortfalt 09.12. Historikksøk og ren klone med demo og live er kontrollert 13.12 på dokumenterte versjoner; se [sjekklisten](../../docs/innlevering/sjekkliste-live-ki.md). Siste commit før fristen er ennå ikke kjent.

> **Historisk storytekst:** Brukerhistorien og akseptkriteriene under beskriver det opprinnelige opplegget. Kravene om å gi sensor nøkkel gjelder ikke etter avklaringen 09.12.

As a sensor,
I want en nøkkel med kreditt og en README som forklarer hvordan jeg bruker den,
So that jeg kan se live KI-forklaringer uten egen konto og uten å spørre gruppa.

**Acceptance Criteria:**

**Given** utviklingsfasen
**When** gruppa bruker live KI
**Then** gruppa bruker én felles utviklingsnøkkel med kredittgrense, og ingen nøkler ligger i repoet

**Given** at ÅB-8 er avgjort før innlevering
**When** innleveringen forberedes
**Then** sensor får enten utviklingsnøkkelen eller en egen sensornøkkel, med den kreditten gruppa har vurdert som nok
**And** nøkkelen står i innleveringsteksten, aldri i repoet, i git-historikken eller i en committet `.env`
**And** historikken er sjekket for nøkler før innlevering, og sjekken er notert

**Given** README
**When** sensor følger den
**Then** README forklarer: sett nøkkelen fra innleveringen som `OPENROUTER_API_KEY` i terminalen (PowerShell og bash), og start backend i samme terminal
**And** README sier at backend ikke leser `.env`, slik at en nøkkel lagt der ikke brukes (AV-20, 2026-11-23)
**And** README forklarer at appen uten nøkkel starter i demo-modus, og at sensor ser hvilken modus som er aktiv i appbaren («Demo-modus»)
**And** README sier hva sensor ser hvis kreditten er brukt opp: reservetekst, ikke krasj

**Given** innleveringsfristen
**When** gruppa gjør sluttkontroll
**Then** én person installerer fra en ren klone kun etter README, kjører flyten både med nøkkelen sensor skal få og i demo-modus, og noterer resultatet

**Given** at sensuren er ferdig
**When** gruppa rydder opp
**Then** nøkkelen sensor fikk, slettes eller byttes ut i OpenRouter, og den ansvarlige personen er navngitt i innleveringen

### Story 5.9: Redigere preferansetekst etter fungerende kjerneflyt (P-10B)

**Prioritet:** Planlagt v1-tillegg etter at kjerneflyten fra vaktvalg til Godkjenning virker. Storien blokkerer ikke kjerneflyten; hvis tiden ikke rekker, dokumenteres den som utsatt. Manuell overstyring av tolket kategori er utenfor denne storien.

As a innlogget turnusansvarlig,
I want å endre en ansatts preferansetekst i appen,
So that jeg kan prøve hvordan ny tekst tolkes og påvirker rangeringen (P-10B).

**Acceptance Criteria:**

**Given** en innlogget turnusansvarlig og en Ansatt
**When** ny preferansetekst lagres
**Then** råteksten lagres varig, gammel tolkning og forklaring ugyldiggjøres, ny tekst tolkes etter P-05, og rangeringen beregnes på nytt før Godkjenning

**Given** en bruker uten gyldig sesjon
**When** vedkommende prøver å endre teksten
**Then** endringen avvises og ingen råtekst eller tolkning endres (FR-13)

**Given** en uendret eller endret preferanse under aktiv vurdering
**When** et gammelt KI-svar ankommer etter endringen
**Then** svaret forkastes; godkjenning av tidligere vist grunnlag krever ny bekreftelse (P-09)
