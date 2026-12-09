# Avklaringspunkter og beslutningsreferat – Turnushjelperen

> **Prosjekt:** IBE160 Programmering med KI – Turnushjelperen  
> **Gruppe:** G15 – Prompt Patrol  
> **Møtedato:** 2026-11-02  
> **Deltakere:** Johannes W. Gaertner, Mithad Kuduz, Kim O. Skinstad og Ragnhild Sætren  
> **Beslutningsgrunnlag:** [IBE160_Beslutningsgrunnlag_PR4_Story12_OPPDATERT.pdf](IBE160_Beslutningsgrunnlag_PR4_Story12_OPPDATERT.pdf) (oppdatert 2026-10-31, 6 sider)  
> **Dokumentstatus:** Beslutningsreferat; vedtatte beslutninger og åpne oppfølgingspunkter  
> **Sist oppdatert:** 2026-12-09. Gjeldende gjennomføring, bevis og rester står i [§14](#14-statuskontroll-2026-11-29). Oversikten i §2 og henvisningene er oppdatert; daterte vedtak, møtesvar og historiske arbeidslister er bevart.
> **Oppdatert 2026-12-09:** Faglærer krever at ingen API-nøkler leveres. Sensor lager sine egne, og README dokumenterer hvilken nøkkel som trengs. Nøkkelleveransen i AV-21 er bortfalt (§11).
> **Oppdatert 2026-12-04:** Kim bekreftet på vegne av gruppa eksakte versjonslåser (AV-23) og dagens begrensede behovsbevis som tilstrekkelig for prototypen (AV-24). Begge punktene er lukket; E-02 venter til sluttkontrollen (§11, §14.2).
> **Presisert 2026-12-02:** AV-21 — det finnes ingen innsending eller innleveringstekst, og nøkkelen sendes bare på e-post og i Teams (§11).
> **Oppdatert 2026-12-02:** K-05 er kvittert med avgrenset kontroll og dokumenterte hull (§14.3). K-06s aktuelle PRD-/matrise-/T4-status er avstemt; E-02s sluttkontroll gjenstår (§4, §14.2).
> **Tidligere oppdateringer:** 2026-11-28 (AV-22: regel for delvis levering av en story, T6 i retroen for epic 5, ført i §2 og §11); 2026-11-28 (AV-21: sensor bruker utviklingsnøkkelen, ÅB-8 avgjort, ført i §2, §11 og §13); 2026-11-25 (P-13 lukket etter ekstern forståelsestest og gruppas designvurdering, ført i §11 og §12); 2026-11-19 (story 5.1 ferdigstilt med «Prøv igjen», PR #33, OP-03 løst, statuslinjen i AGENTS.md, ført i §11); 2026-11-16 (story 5.1 står som `in-progress`, «Prøv igjen» utsatt, statuslinjen i AGENTS.md, ført i §11); 2026-11-16 (AV-19: feilregler for preferansetolkning, ført i §2, §11 og §13); 2026-11-16 (story 4.4 ferdig, statuslinjen i AGENTS.md, ført i §11); 2026-11-16 (AV-18: porttyper som frosne dataklasser, ført i §2 og §11); 2026-11-15 (lik totalscore med eksakt `Fraction` og statuslinjen i AGENTS.md etter story 4.4, ført i §11); 2026-11-15 (faktarettelser i AGENTS.md, ført i §11); 2026-11-14 (AV-17: mobil og nettbrett er v2, smale nettleservinduer gjelder i v1; OP-16: komponenttester for frontend og manuell kontroll etter alternativ A, ført i §2 og §11); 2026-11-13 (AV-15/AV-16: målbare suksessmål og beslutningseiere ført i §13); 2026-11-12 (OP-05: test på macOS og fra ren klone ført i §11; K-01 løst og OP-09 bortfalt, ført i §11); 2026-11-11 (avgrensning og akseptmål for forståelsestesten i P-13 ført i §12; 2026-11-10: P-01–P-13 og E-01/E-02 fra beslutningsgrunnlaget 2026-11-07 ført i §12, dokumentvedtak skilt fra implementasjon og utestående kontroll)
> **Plassering:** `docs/beslutninger/avklaringspunkter.md`

## 1. Formål, status og leseveiledning

Dette dokumentet gjengir beslutningene fra gruppemøtet 2. november 2026 om PR #4, Story 1.2 og førsteversjonen (`v1`) av Turnushjelperen. Det skal gjøre beslutningene tydelige og etterprøvbare for gruppemedlemmene og KI-agentene Codex og Claude. Innholdet er basert på beslutningsgrunnlaget fra 31. oktober 2026 og gruppens etterfølgende, eksplisitte avklaringer.

**Hva statusene betyr:**

- **Vedtatt:** Gruppen har eksplisitt besluttet dette. Skal legges til grunn for videre utviklingsarbeid innenfor eksisterende prosjektinstruksjoner.
- **Åpent:** Ingen endelig løsning eller oppfølging er vedtatt. En anbefaling på et åpent punkt er **ikke** et vedtak.
- **Utsatt:** En konkret avklaring eller aktivitet er flyttet til en senere milepæl. Det betyr ikke at den er ferdigstilt.
- **Forslag, ikke vedtatt:** Kan brukes som innspill i planlegging, men må ikke behandles som bindende beslutning.
- **Kontroll gjenstår:** En beslutning om å kontrollere noe er tatt, men selve kontrollen er **ikke** utført eller dokumentert her.

**Viktig skille ved utarbeidelsen 02.11:** At alle de 12 nummererte beslutningspunktene er gjennomgått, betyr ikke at alle korrigeringer er utført, at PR #4 er godkjent eller at Story 1.2 er `done`. Repoet var ikke kontrollert mot sitt siste innhold ved utarbeidelsen av dette referatet. Senere godkjenninger står i §11, og oppdatert gjennomføringsstatus står i [§14](#14-statuskontroll-2026-11-29).

**Godkjenningstrinn:** Godkjent spesifikasjon av Story 1.2 betyr `ready-for-dev`; `done` forutsetter data, implementasjon og nødvendige tester i samsvar med gjeldende ferdigkriterier. En teknisk mergebar PR er ikke automatisk faglig godkjent. Åpne korrigeringspunkter kan bli stående etter merge (KS-01), men eksisterende PR-godkjenningskrav gjelder fortsatt.

## 2. Beslutningsoversikt

Statuskolonnene er avstemt 04.12.2026. «Vedtatt» beskriver beslutningen;
gjennomføring og restarbeid står i [§14](#14-statuskontroll-2026-11-29). Datoer og
ansvar fra de opprinnelige meldingene er bevart i §3–§13 og vedtaksloggen i §11.

### 2.1 Hovedbeslutninger (nummereringen følger PDF-en)

| ID | Tema | Status | Kort beslutning | Ansvarlig |
|---|---|---|---|---|
| AV-01 | Story 4.7 i v1 | Vedtatt | Behold ulempbelastning i v1. | Ikke bestemt |
| AV-02 | Vakttider | Vedtatt | Dag 07–15, mellom 10–18, kveld 15–23, natt 23–07 neste dag. | Ikke bestemt |
| AV-03 | Visningsperiode | Vedtatt | Vaktens starttid bestemmer visningsperioden. | Ikke bestemt |
| AV-04 | Hvilekontroll | Vedtatt | Avgrenset prototypetolkning: 11 t daglig og 35 t i berørt kalenderuke. | Ikke bestemt |
| AV-05 | Rangering ved like verdier | Vedtatt | Min–maks for kostnad/timer; 50 faktorpoeng hvis alle er like; lik totalscore brytes med stigende ansatt-ID. | Ikke bestemt |
| AV-06 | Tilgjengelighet/preferanser | Vedtatt | Faste demoforutsetninger; opprinnelig ansatt utelukkes; preferanser gjelder demoperioden. | Ikke bestemt |
| AV-07 | Testdata og fasit | Vedtatt | Faste seeddata og eksplisitt fasit for #4127/#4189 og rangering. | Ikke bestemt |
| AV-08 | Beslutningssporbarhet | Vedtatt | Navngitte, sporbare gruppevedtak; logg- og agentinstruksjoner endres bare når endringen registreres i §11 (fra 2026-11-08). | Ikke bestemt |
| AV-09 | Målevindu ulempe | Vedtatt | 672 faktiske timer, halvåpent vindu, lokal kategorisering i Europe/Oslo. | Ikke bestemt |
| AV-10 | Historikk | Vedtatt | Fast, reproduserbar historisk seeddata; ingen turnusgenerator i v1. | Ikke bestemt |
| AV-11 | Ulempmodell | Vedtatt | Vekter 40/20/15/25; 0/1/2/3 poeng/t; tak 300; ingen helligdagsmodell eller innstillingsside. | Ikke bestemt |
| AV-12 | Test av ulempens effekt | Vedtatt | Test kandidater med like øvrige faktorer og ulik ulempe; forventet scoreforskjell dokumenteres. | Ikke bestemt |

### 2.2 Korrigeringer og oppfølging (separat fra AV-01–AV-12)

| ID | Tema | Status | Kort registrering | Ansvarlig |
|---|---|---|---|---|
| K-01 | Feil regneeksempel | Løst 2026-11-02 (registrert 2026-11-12) | `22 + 2 × 21 + 3 × 29 = 151`, ikke 136. Eksempelet er byttet til 182 p = kveld 16 t · helg 32 t · natt 34 t i `1a7ad04`, før merge av PR #4 (§11). | Ragnhild Sætren |
| K-02 | Høy timebelastning | Gjennomført i story 4.2, kontrollert 2026-11-15 | Vedtaket 09.11 (P-04) er innarbeidet: terskel minst 32,4 t før visningsavrunding. Ingrid beholdes på 32 t og er under grensen. Visning, grensetester og nettleserkontroll er dokumentert i §4 og §14.1. | Gruppen |
| K-03 | Avrunding | Vedtatt | Beregn/sorter uavrundet; vis én desimal. | Ikke bestemt |
| K-04 | `RangertKandidat`/KI-kontrakt | Gjennomført i 4.4 og 5.3/5.4 | Produktvalgene 09.11 (P-06/P-07) er levert: strukturerte, faktakontrollerte begrunnelser og én forhåndsberegnet referansekandidat. Porttypen følger AV-18. Se §14.1. | Gruppen |
| K-05 | KI-sporbarhet | Kontrolloppgaven lukket 2026-12-02 med dokumenterte begrensninger | §14.3 angir utvalg, prompt-/leveranse-/rettings-/gjennomgangs-/kontrollspor, nytt regneresultat for tak 300 og kjente hull. Dette er ikke en fullstendighetsgaranti for alle KI-økter. Ingen nye loggregler er innført. | Kontroll utført av Codex på oppdrag fra Kim O. Skinstad |
| K-06 | Dokumentkvalitet | Aktuell statussamordning utført 2026-12-02; E-02 gjenstår | De tre beslutningsdokumentene, PRD §8 og vurderingsmatrisens nåstatus er avstemt med levert arbeid. T4 er levert; avtalt manuell sluttkontroll gjenstår. E-02s endelige dokument-/leveransekontroll beholdes (§14.2). | Gruppen |
| OP-01 | Avgrensninger i v1 | Vedtatt | Ingen omfattende tariff-, fraværs-, stillingsprosent-, helligdags- eller juridisk modell. | Ikke bestemt |
| OP-02 | UX og mobil | Avgrensning vedtatt i AV-17; P-13 lukket 2026-11-25 | Mobil/nettbrett er v2. Smale skrivebordsvinduer er kontrollert i 4.6. Ekstern forståelsestest og gruppas designvurdering er gjennomført; den nye datafeilteksten er ikke prøvd på en ny deltaker (§11 og §14.1). | Hele gruppa |
| OP-03 | KI-feil ved preferansetolkning | Løst 2026-11-19 (P-05 2026-11-09, AV-19 2026-11-16, «Prøv igjen» PR #33) | Midlertidig 50 poeng med egen vente-/feilstatus, avgrensede nye forsøk og brukerutløst nytt forsøk. Ventetrinn, antall forsøk, tidsbudsjett og sluttstatus er fastsatt i AV-19. Brukerutløst nytt forsøk er levert og godkjent (§11). | Gruppen |
| OP-04 | Agentoppsett/underagenter | Vedtatt 2026-11-04 | Gjennomgått og godkjent: `bmad-build` kjøres med underagenter, som i AGENTS.md fra PR #5 (§11). | Johannes W. Gaertner (godkjent på vegne av gruppa) |
| OP-05 | Ren klone/plattformtesting | Delvis vedtatt 2026-11-07; macOS og ren klone testet 2026-11-11 og 2026-11-12 | Koden skrives for å virke på tvers av operativsystem og testes fysisk først og fremst på Windows. Begrunnelsen 07.11 om at ingen i gruppa har Mac, var feil: Ragnhild har Mac. Appen er testet på macOS (275 av 275 backendtester 11.11) og fra ren klone på macOS (337 av 337 backendtester og 26 av 26 frontendtester 12.11). Linux kjøres bare i CI (§11). | Johannes W. Gaertner |
| OP-06 | Arbeidsrekkefølge | Forslag, ikke vedtatt | Codex-rekkefølgen beholdes kun som forslag. | Ikke bestemt |
| OP-07 | PR #4 | Vedtatt | Ragnhild Sætren ansvarlig for oppfølging og retting av PR #4. | Ragnhild Sætren |
| OP-08 | Story 1.2 | Vedtatt | Mithad Kuduz ansvarlig for oppdatering av Story 1.2. | Mithad Kuduz |
| OP-09 | Frist PR-review | Bortfalt 2026-11-02 (registrert 2026-11-12) | Ingen frist avtalt. PR #4 ble merget 02.11 (`7eabb81`) uten ny review etter rettingen (§11). | Ikke bestemt (PR-ansvar: Ragnhild) |
| KS-01 | Åpne punkter ved merge | Vedtatt | K-01/K-02/K-04/K-06 kan være åpne etter merge; øvrige godkjenningskrav gjelder. | Ikke bestemt |
| KS-02 | Kontroller rangeringsformel | Utført for fasiten i Story 1.2 (2026-11-04) | Fasiten for #4127 er kontrollert og godkjent med PR #5 (§11). Gjelder ny fasit på nytt. | Mithad Kuduz (kontroll), Johannes W. Gaertner (godkjenning) |
| KS-03 | Kontroller tidskategorier | Utført 2026-11-15 for fire vakttyper | Uavhengig tabell og sommertidsregning i [KS-03-kontrollen](ks-03-tidskategorier-2026-11-15.md). Kode og ny rangeringsfasit kontrolleres særskilt. | Ikke bestemt |
| KS-04 | Kontroller datadekning | Utført 2026-11-04 | Dekket for #4127 og #4189 og låst med test; begrensningen etter 05.10 er godtatt (§11). | Mithad Kuduz (kontroll), Johannes W. Gaertner (godkjenning) |

### 2.3 Vedtak etter møtet (ikke i PDF-en)

| ID | Tema | Status | Kort beslutning | Ansvarlig |
|---|---|---|---|---|
| AV-13 | Enhet i designtokens | Vedtatt 2026-11-06 | Skriftstørrelser i `rem`; spacing, kanter, radius, sporing og faste bredder i `px`. Ingen rå størrelser i komponentene (§11). | Johannes W. Gaertner (vedtatt på vegne av gruppa) |
| AV-14 | Layoutbredde | Vedtatt 2026-11-06 | Appbar over hele bredden; innholdet får `max-width: 1180px`. Fast bredde på 1180px forkastes (§11). | Johannes W. Gaertner (vedtatt på vegne av gruppa) |
| AV-15 | Målbare suksessmål i PRD §7 | Vedtatt 2026-11-13 | SM-3 etter ferdig kandidatberegning uten ekstra handling; SM-4 med faktakontrollert relevant myk faktor og særtilfeller; SM-C2 med faktakontroll og 90 s for live avveining (§13). | Hele gruppa; Kim O. Skinstad bekreftet på vegne av gruppa |
| AV-16 | Beslutningseiere i PRD §8 | Vedtatt 2026-11-13; valgene senere avgjort | Hele gruppa eier valgene om mobil/nettbrett og sensors OpenRouter-nøkkel. Mobilvalget er avgjort i AV-17 og nøkkelvalget i AV-21. Gjennomføring og rester står i §13–§14. | Hele gruppa; Kim O. Skinstad bekreftet på vegne av gruppa |
| AV-17 | Mobil, nettbrett og smale vinduer | Vedtatt 2026-11-14 | Mobil og nettbrett er v2. V1 skal fungere godt i smale nettleservinduer, for eksempel på en skjerm på høykant eller med flere vinduer side om side. Story 4.6 skrives om (§11). | Johannes W. Gaertner, Mithad Kuduz og Ragnhild Sætren |
| AV-18 | Porttyper i `domene/porter` | Vedtatt ved godkjenning av PR #29 den 16.11.2026 (Ragnhild Sætren), gjennom gruppas vanlige PR-prosess der ett medlem gjennomgår og godkjenner på vegne av gruppa. Arkitekturvalget bygger på tidligere beslutning og implementasjon. Krever ingen separat gruppegodkjenning. | Portene `TolketPreferanse` og `RangertKandidat` er frosne dataklasser uten logikk, ikke Pydantic-modeller som arkitekturen opprinnelig sa. Pydantic brukes i `adaptere/api` (§11). | Ragnhild Sætren (godkjent på vegne av gruppa i PR #29) |
| AV-19 | Feilregler for preferansetolkning (P-05/OP-03) | Vedtatt 2026-11-16 (Ragnhild Sætren, på vegne av gruppa) | Ved 5xx og nettverksfeil 3 nye forsøk etter 2, 4 og 8 s. 429 teller ikke som forsøk og venter til `X-RateLimit-Reset` (minst 1 s; 60 s uten lesbar verdi). All venting for én tekst er begrenset til 90 s. 402, andre 4xx og ubrukelige svar prøves ikke på nytt. Sluttstatus er `kunne_ikke_tolkes` med feiltype lagret. Se §11. «Prøv igjen»-knappen er ikke en del av dette vedtaket. | Ragnhild Sætren (verdiene er Mithad Kuduz' forslag i PR #30) |
| AV-20 | Nøkkel til live KI for sensor (story 5.8) | Vedtatt 2026-11-23 | Sensor setter `OPENROUTER_API_KEY` i terminalen før backend startes, slik README viser. Backend leser fortsatt ikke `.env`. Akseptkriteriet i 5.8 er rettet. Selve nøkkelvalget ble senere avgjort 28.11 i AV-21 (§11). | Hele gruppa; Ragnhild Sætren bekreftet på vegne av gruppa |
| AV-21 | Hvilken nøkkel sensor bruker for live KI (ÅB-8, story 5.8) | Vedtatt 2026-11-28 | Sensor bruker den felles utviklingsnøkkelen (utfall 1 i ÅB-8). Nøkkelen har en egen kredittgrense i OpenRouter. Johannes W. Gaertner eier nøkkelen. Han sender den til sensor på e-post og i direktemelding i Teams, aldri i repoet. Utviklingsbruken på nøkkelen stopper ved innlevering, og Johannes bytter nøkkelen etter sensur (§11). Presisert 2026-12-02: det finnes ingen innleveringstekst, fordi faglærer henter prosjektet fra repoet. **Bortfalt 2026-12-09:** Faglærer krever at ingen API-nøkler leveres, og sensor lager sine egne. Det gjelder også nøkkelleveransen og at sensor skal bruke utviklingsnøkkelen. README dokumenterer hvilken nøkkel som trengs (§11). | Hele gruppa; Johannes W. Gaertner bekreftet på vegne av gruppa |
| AV-22 | Delvis levering av en story (T6 og S1 i retroen for epic 5) | Vedtatt 2026-11-28 | En story kan settes til `done` med akseptkriterier delt ut til `deferred-work.md` («Del opp») bare når kriteriene ikke kan oppfylles før innleveringsfristen, fordi de hører til innleveringen eller sensuren. Kriteriene endres ikke. Kriterier som kan oppfylles før fristen, holder storyen `in-progress`, som story 5.1. Story 5.8 blir stående `done` (§11). | Hele gruppa; Johannes W. Gaertner bekreftet på vegne av gruppa |
| AV-23 | Generell versjonslåsepolicy | Vedtatt 2026-12-04; avklaringspunktet lukket | Eksakte avhengighetslåser videreføres i sporede filer. Oppdateringer gjøres kontrollert med relevante tester, bygg og CI på støttede versjoner. Ingen pakkeoppdatering kreves av dette vedtaket (§11). | Hele gruppa; Kim O. Skinstad bekreftet på vegne av gruppa |
| AV-24 | Behovsbevis for prototypen | Vedtatt 2026-12-04; avklaringspunktet lukket | Dagens bevisomfang godtas: behovssamtalen med MJ er ett begrenset lokalt behovssignal fra en person med turnuserfaring. P-13 og positive regelkontroller foreligger. Ingen bred problemvalidering eller målt tidsbesparelse hevdes (§11). | Hele gruppa; Kim O. Skinstad bekreftet på vegne av gruppa |
| OP-10 | Story 1.3 | Ferdig; ansvar og oppsett avklart 2026-11-06 | Johannes tok storyen. Vite-proxy, personlig eller tilfeldig testpassord, PyJWT 2.15.1 og `hashlib.scrypt`, tabellen `bruker`. JWT-nøkkelen lages tilfeldig ved oppstart, avviket er dokumentert i §11. Se sprintstatus via §14. | Johannes W. Gaertner |
| OP-11 | Story 1.5 | Ferdig; ansvar meldt 2026-11-08 | Mithad tok Vaktoversikt med «Krever handling», etter PR #8. Den opprinnelige meldingen står i §11; ferdigstatus i sprintstatus via §14. | Mithad Kuduz |
| OP-12 | Story 2.3 | Ferdig; ansvar meldt 2026-11-11 | Mithad tok 11-timersregelen etter PR #14. Overlapp og periodekant er avklart og gjennomført (§11 og §14.1). | Mithad Kuduz |
| OP-13 | Story 3.1 | Ferdig; ansvar meldt 2026-11-12 | Johannes tok godkjenningsflaten parallelt med 2.4, siden flaten bruker regelmotorens gyldige liste. Historikken står i §11; ferdigstatus i sprintstatus via §14. | Johannes W. Gaertner |
| OP-14 | Story 2.4 | Meldt 2026-11-11; implementert 2026-11-12; PR #17 godkjent og merget av Mithad 2026-11-13 | Ragnhild Sætren tar Story 2.4, 35-timersregelen (ukentlig fri). Beslutning A (overlapp telles med i unionen, som fasiten) og B (nøytral tekst ved tom liste til 2.6) er avgjort i storyen (§11). | Ragnhild Sætren |
| OP-15 | Story 2.5 | Ferdig; ansvar meldt 2026-11-13 | Mithad leverte Ekskludert-boksen med oppsummering av utelukkelser. Bygget med Sonnet 5 etter anbefalingen i docs/modellvalg-stories.md (§11 og §14). | Mithad Kuduz |
| OP-16 | Komponenttester for frontend | Vedtatt og merget i PR #20, 2026-11-14 (`388f1fb`) | Vitest 5.1.0 med Testing Library og jsdom 28.1.0 ved siden av `node --test`, én kommando (`npm run test`). De fem utsatte punktene fra 1.5, 2.1, 2.4, 2.5 og 3.1 er dekket. Manuell kontroll følger fortsatt alternativ A og [testveiledningen](../testing.md) (§11 og §14.1). | Johannes W. Gaertner |
| OP-17 | Story 4.5 | Ferdig; ansvar meldt 2026-11-17 | Mithad leverte avviksnotat og nøkkeltall på godkjenningsflaten etter 4.2/4.3/4.4/4.7. Bygget med Sonnet 5 etter anbefalingen i docs/modellvalg-stories.md (§11 og §14). | Mithad Kuduz |
| OP-18 | Story 5.2 | Meldt 2026-11-20; implementert, gjennomgått (PR #34) og merget av Kim O. Skinstad 2026-11-20 | Mithad Kuduz tar Story 5.2, Rangeringen bruker tolkede preferanser. Avhengighetene (4.4, 5.1) er begge `done`. Bygget med Sonnet 5, gjennomgang med Opus, etter anbefalingen i docs/modellvalg-stories.md. | Mithad Kuduz |
| OP-19 | Story 5.7 | Ferdig; PR #38 merget 2026-11-23 (`8a9bdfc`) | Mithad leverte demo-modus uten API-nøkkel etter 5.1/5.3/4.7. Bygget med Sonnet 5 etter anbefalingen i docs/modellvalg-stories.md. Kildemerking og demooppslag ble fulgt opp i PR-en (§14.1). | Mithad Kuduz |
| OP-20 | Story 5.8 | Dokumentasjonsdelen levert; PR #41 merget 2026-11-23 (`2c466ca`) | Ragnhild leverte sensoroppsettet etter AV-20. ÅB-8 er avgjort i AV-21; faktisk nøkkellevering og sluttkontroller gjenstår. Storyen står `done` etter AV-22 (§14.2). | Ragnhild Sætren |

## 3. Detaljerte hovedbeslutninger

Problemstillinger, anbefalinger og «Åpent»-felt nedenfor gjengir møtet 02.11 og
eventuelle daterte tillegg. For dagens gjennomføring brukes [§14](#14-statuskontroll-2026-11-29);
historiske kontrollbehov er ikke automatisk fortsatt åpne.

### AV-01 – Story 4.7 skal inngå i v1

- **Problemstilling:** Skal ulempbelastning (Story 4.7) implementeres i førsteversjonen eller utsettes?
- **Alternativer:** A: Utsett; enklere v1, opprinnelig vekting 40/35/25. B: Behold; vekting 40/20/15/25 og behov for historikk og tidstester.
- **Codex:** Ny gjennomgang anbefalte A; tidligere gjennomgang anbefalte B. Ingen av dem var gruppevedtak.
- **Gruppens beslutning:** **B. Story 4.7 beholdes i v1.**
- **Begrunnelse:** Gruppen ønsker funksjonaliteten nå og vil videreføre påbegynt arbeid i stedet for å utsette og senere ta opp arbeidet igjen.
- **Teknisk konsekvens:** Rangering og data må støtte ulempbelastning, men dette innebærer **ikke** at Story 4.7 er implementert. Story 1.2 etablerer nødvendige data; selve beregningen implementeres senere i Story 4.7 innenfor v1. Vektingen og metoden er konkretisert i AV-11.
- **Berørte områder:** Product Brief, PRD, epics, arkitektur, DESIGN, EXPERIENCE, sprintstatus, Story 1.2, Story 4.7 og PR #4.
- **Åpent:** Detaljert implementasjonsstatus må avstemmes mot repoet; KS-02 og KS-03 krever kontroll.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-02 – Fire vakttyper, inkludert mellomvakt

- **Problemstilling:** Hvilke standardvakttider brukes i demonstrasjonsgrunnlaget?
- **Alternativer i PDF:** A: Dag 07–15, kveld 15–23, natt 23–07; B: Dag 07–15, kveld 15–22:30, natt 22–07:30. Gruppen vedtok A **med eget tillegg**.
- **Codex:** Ny rapport anbefalte A; eldre rapport B.
- **Gruppens beslutning:** **Dag 07:00–15:00; mellom 10:00–18:00; kveld 15:00–23:00; natt 23:00–07:00 neste dag.** Alle varer åtte timer på døgn uten klokkeomstilling. Ved overgang til/fra sommertid regnes faktisk forløpt tid; nattevakten over overgangen varer henholdsvis 7 og 9 timer, se [KS-03-kontrollen](ks-03-tidskategorier-2026-11-15.md). Presiseringen er godkjent av Kim 2026-11-22 som samordning med KS-03; vakttidene og beslutnings-ID-en er beholdt.
- **Begrunnelse:** Mellomvakten gir flere mulige vaktkombinasjoner når hvilebestemmelsene ellers begrenser valg av erstatter. Eksempel: Etter kveldsvakt til 23:00 gir neste dags dagvakt 07:00 bare 8 timers hvile; mellomvakt 10:00 gir 11 timer (forutsatt at øvrige regler også er oppfylt).
- **Teknisk konsekvens:** Seeddata, testfasit, vaktmaler og mockuper må støtte fire vakttyper. Regelmotoren må kontrollere hvile og kollisjon ut fra faktiske start/sluttidspunkt. Overlapp mellom **forskjellige** ansattes vakter er ikke i seg selv en regelbrudd.
- **Berørte områder:** Story 1.2/1.5, mockuper, DESIGN/EXPERIENCE, scenarioene #4127/#4189, rangerings-/tidsberegning, Story 4.7.
- **Åpent:** Eksakt eksisterende tidskategorisering for ulempoeng må kontrolleres (KS-03).
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-03 – Starttid bestemmer visningsperiode

- **Problemstilling:** Skal vakter vises etter starttid eller etter enhver overlapp med valgt periode?
- **Alternativer:** A: Starttid avgjør; entydig plassering. B: Overlapp avgjør; også vakter som starter før perioden kan vises.
- **Codex:** Anbefalte A, med halvåpent visningsintervall og grensekryssende vakter tilgjengelige som beregningsgrunnlag.
- **Gruppens beslutning:** **A. En vakt vises i perioden som inneholder vaktens starttidspunkt.** Visningsperioden er halvåpen: `[fra, til)`.
- **Begrunnelse:** Unngå økt kompleksitet.
- **Teknisk konsekvens:** Eksempelperioden er `[2026-09-21 00:00, 2026-10-05 00:00)`. En nattvakt som starter 20.09 kl. 23:00, vises ikke i denne perioden selv om den avsluttes 21.09. Den skal likevel kunne brukes til relevant hvile- og historikkberegning.
- **Berørte områder:** Story 1.2/1.5, visningsspesifikasjon, seeddata og tester.
- **Åpent:** Kontroll av nødvendige data ved periodegrensene gjennom KS-04.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-04 – Forenklet hvilekontroll i v1

- **Problemstilling:** Skal kontrollen være en avgrenset prototypetolkning eller en mer omfattende, rullerende regelkontroll?
- **Alternativer:** A: Kontroller 11 timers daglig hvile før/etter og 35 timers sammenhengende hvile innenfor hver berørte kalenderuke. B: Mer omfattende rullerende kontroll.
- **Codex:** Anbefalte A med relevante nabovakter og komplette berørte kalenderuker.
- **Gruppens beslutning:** **A.** Regelmotoren skal håndheve den avgrensede prototypetolkningen: minst 11 timer hvile før og etter aktuell vakt, samt minst 35 timers sammenhengende hvile innenfor hver berørte kalenderuke.
- **Begrunnelse:** Begrense kompleksiteten.
- **Teknisk konsekvens:** Kontrollene skal være deterministiske; KI avgjør ikke om en kandidat er gyldig. Regelmotoren trenger relevante vakter utenfor visningsperioden, inklusive etterfølgende vakter og komplette berørte uker. Kandidater som bryter harde regler, utelukkes før rangering.
- **Berørte områder:** ÅB-5/6, PRD, epics, Story 1.2, regelmotor og tester.
- **Avgrensning:** **Ikke** markedsfør som full juridisk arbeidsmiljølovkontroll. Omfattende lovtolkning er utenfor v1 (OP-01).
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.
- **Oppdatering 2026-11-12 (Story 2.4, ikke merget):** Begge delene av vedtaket er nå implementert i regelmotoren: 11 t i Story 2.3 og 35 t i berørt kalenderuke i Story 2.4. Grensetestene for 35 t finnes i `backend/tester/regelmotor/test_35_timersregelen.py`. Se §11.

### AV-05 – Min–maks-normalisering og håndtering av like verdier

- **Problemstilling:** Hvordan håndteres identiske faktorverdier og lik totalscore?
- **Alternativer:** A: Min–maks med særregel ved like verdier. B: Fast skala med ny kalibrering.
- **Codex:** Anbefalte A, 50 faktorpoeng hvis alle kandidater har lik verdi, og stigende ansatt-ID ved helt lik totalscore.
- **Gruppens beslutning:** **A.** Bruk min–maks-normalisering for kostnad og timebelastning. Hvis **samtlige kandidater** har identisk verdi for en slik faktor, får alle **50 faktorpoeng** for den faktoren. Ved identisk totalscore sorteres på **stigende ansatt-ID**.
- **Begrunnelse:** Ikke oppgitt.
- **Teknisk konsekvens:** Min–maks er kandidatavhengig. Likeverdissærregelen gjelder per faktor når alle i kandidatsettet har samme verdi. Lik totalscore vurderes på **uavrundet** verdi (K-03), ikke likt visningstall. Bare gyldige kandidater deltar i rangering.
- **Berørte områder:** PRD §4.4, Story 4.4, Story 1.2 og testfasit.
- **Åpent:** Detaljert normalisering for ulempbelastning kontrolleres særskilt (KS-02); AV-05 bestemmer ikke denne formelen.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-06 – Faste tilgjengelighets- og preferanseantakelser

- **Problemstilling:** Bruke enkle demonstrasjonsantakelser eller utvikle fraværsmodell og daterte preferanser?
- **Alternativer:** A: Faste demonstrasjonsdata. B: Fravær og preferanser som varierer over tid.
- **Codex:** Anbefalte A.
- **Gruppens beslutning:** **A.** Den opprinnelig oppsatte ansatte utelukkes fra erstatningslisten. Øvrige ansatte antas tilgjengelige med mindre planlagte vakter eller harde regler utelukker dem. Registrerte preferanser gjelder hele demonstrasjonsperioden.
- **Begrunnelse:** Unngå for kompleks løsning.
- **Teknisk konsekvens:** Ingen separat fraværsmodell eller daterte preferanser i v1. Antatt tilgjengelighet er **ikke** garanti for faktisk tilgjengelighet. Kompetansekrav, hvile og kollisjoner håndheves fortsatt.
- **Berørte områder:** Product Brief, PRD, Story 1.2 og epic-kontekst.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-07 – Faste seeddata og eksplisitt testfasit

- **Problemstilling:** Illustrative eksempler eller faste testdata med kjent fasit?
- **Alternativer:** A: Illustrative eksempler. B: Faste, reproduserbare seeddata med forventede resultater.
- **Codex:** Anbefalte B med scenarioene `#4127` og `#4189`, gyldige/utelukkede kandidater og scenario der billigste ikke rangeres først.
- **Gruppens beslutning:** **B.** Lag faste, reproduserbare seeddata og **eksplisitt, forhåndsberegnet testfasit** for `#4127`/`#4189`, gyldige og utelukkede kandidater, begrunnelser for utelukkelse og forventet rangering. Inkluder ett tilfelle der billigste kandidat **ikke** rangeres først.
- **Begrunnelse:** Sikrere og reproduserbare tester.
- **Teknisk konsekvens:** Data og forventet fasit skal kunne gjenskapes; fasiten må ikke bare kopieres fra programresultatet. Alle fire vakttyper, vedtatte regler og nødvendig historikk må testes. Ulempen kan beregnes/testes i Story 4.7 selv om historikken legges inn i Story 1.2.
- **Berørte områder:** Story 1.2, epics, seeddata, testfasit og tester.
- **Åpent:** Formelverifikasjon (KS-02), tidskategorier (KS-03), datadekning (KS-04).
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-08 – Sporbare vedtak uten å endre logging

- **Problemstilling:** Implisitt faglig godkjenning ved merge eller eksplisitte gruppevedtak?
- **Alternativer:** A: Implisitt ved merge. B: Navngitte, etterprøvbare vedtak.
- **Codex:** Anbefalte B med dato, ansvar, bekreftelse av konsekvenser for Story 1.2 og bare faktiske avklaringer lukket.
- **Gruppens beslutning:** **B.** Gruppevedtak dokumenteres eksplisitt og sporbarhet ivaretas gjennom `avklaringspunkter.md`. Registrer beslutnings-ID, innhold, møtedato og ansvarlig der det er avtalt. **Behold eksisterende `AGENTS.md`, `CLAUDE.md`, KI-logging, sesjonslogger og andre loggregler uendret.**
- **Begrunnelse:** Ingen særskilt begrunnelse oppgitt; gruppen presiserte at tidligere avklart logging skal videreføres.
- **Teknisk konsekvens:** PR-er og stories kan vise til beslutnings-ID-er uten å kopiere all teksten. Dokumentet oppretter ikke et parallelt loggsystem og overstyrer ikke andre prosjektinstruksjoner. Motstrid skal meldes til gruppen.
- **Berørte områder:** Beslutningsfil, PR #4, Story 1.2, prosjektstyring (referanser); eksisterende logger beholdes.
- **Ansvarlig/frist:** Ikke bestemt for selve beslutningsdokumentet.
- **Status:** Vedtatt.
- **Oppdatering 2026-11-04:** Regelen om underagenter i `AGENTS.md` (PR #5) er godkjent under OP-04. Dermed er det et vedtatt unntak fra «behold `AGENTS.md` uendret». Loggreglene er ikke endret. Se §11.
- **Oppdatering 2026-11-06:** Nytt vedtatt unntak fra «behold loggreglene uendret»: rene git-operasjoner logges ikke i sesjonsloggen. Endringen gjelder skillen `sesjonslogg` og avsnittet Sesjonslogg i `AGENTS.md`. Se §11.
- **Endring vedtatt 2026-11-08 (foreslått 2026-11-06, godkjent i PR #6, se §11):** Første del av vedtaket står uendret: gruppevedtak dokumenteres sporbart. Andre del, «behold eksisterende `AGENTS.md`, `CLAUDE.md`, KI-logging, sesjonslogger og andre loggregler uendret», erstattes av:
  - Disse filene og reglene kan endres når endringen registreres i §11 med dato, innhold og hvem som godkjente den.
  - Endringer i en branch godkjennes i PR-gjennomgangen.
  - Agenter endrer dem ikke uten uttrykkelig beskjed fra et gruppemedlem.
  - Kravene til KI-logg i `docs/ki-logg/` gjelder fortsatt.
  - **Begrunnelse:** Fryseregelen fikk to unntak på tre dager (OP-04 og sesjonsloggen), og den hindret vanlig vedlikehold, som å rette utdaterte tall og legge inn CI. Sporbarheten er den samme, fordi hver endring fortsatt registreres og gjennomgås. Se §11.

### AV-09 – Målevindu på 672 faktiske timer

- **Problemstilling:** 672 faktiske timer eller 28 lokale kalenderdager for historisk ulempbelastning?
- **Alternativer:** A: 672 faktiske timer. B: 28 lokale kalenderdager (kan bli 671/673 faktiske timer ved sommertidsskifte).
- **Codex:** Anbefalte A, halvåpent intervall og lokal kategorisering i `Europe/Oslo`.
- **Gruppens beslutning:** **A.** Bruk de siste **672 faktiske timene** før starttidspunktet for vakten som skal dekkes. Målevinduet er **halvåpent** `[start, vaktstart)`; lokal kategorisering skjer i `Europe/Oslo`.
- **Begrunnelse:** Unngå økt kompleksitet i v1.
- **Teknisk konsekvens:** Beregn vinduet fra faktiske tidspunkter, ikke ved å anta konstant lokal klokketid gjennom sommertidsskifter. Tell bare **overlappende del** av historiske vakter som krysser målevinduets grenser. Visningsperiode (AV-03) og beregningsvindu (AV-09) er forskjellige.
- **Berørte områder:** PRD, Story 1.2/4.7, seedhistorikk og tidstester.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-10 – Fast, reproduserbar historikk

- **Problemstilling:** Fast historikk i seeddata eller automatisk turnusgenerator?
- **Alternativer:** A: Fast seedhistorikk. B: Automatisk realistisk turnusgenerator.
- **Codex:** Anbefalte A, gjerne samme seedkommando som øvrige demodata, og historikk etablert før Story 1.2 blir `done`.
- **Gruppens beslutning:** **A.** Bruk et fast, forhåndsdefinert og reproduserbart sett med historiske vakter. **Ingen automatisk turnusgenerator for historikk i v1.**
- **Begrunnelse:** Reproduserbarhet og forenkling.
- **Teknisk konsekvens:** Historiske vakter må være gjenskapbare og dekke nødvendig målevindu, også delvis overlappende vakter. Gjenbruk av eksisterende seedkommando er **Codex sin implementasjonsanbefaling**, ikke et særskilt vedtatt teknisk valg. Story 1.2 må ha data på plass før `done`; Story 4.7 implementerer senere ulempberegningen.
- **Berørte områder:** Story 1.2, seeddata, testfasit og sprintstatus.
- **Åpent:** Datadekning kontrolleres i KS-04.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-11 – Behold eksisterende ulempmodell i v1

- **Problemstilling:** Beholde poengmodell 0/1/2/3 med tak 300 eller utvikle en mer fleksibel modell?
- **Alternativer:** A: Beholde foreslått modell. B: Mer fleksibel modell som krever ny spesifikasjon og tester.
- **Codex:** Anbefalte A.
- **Gruppens beslutning:** **A.** Vekter: **40 % kostnad, 20 % timebelastning, 15 % ulempbelastning, 25 % preferanser**. Ulempbelastning: **0/1/2/3 poeng per time** etter gjeldende tidskategorier, med **beregningstak 300**. Helligdager behandles som vanlige ukedager i v1. **Ingen innstillingsside** for vekter/poengsatsene.
- **Begrunnelse:** Ikke oppgitt.
- **Teknisk konsekvens:** Regelmotoren beregner poengene deterministisk; KI forklarer resultater. Taket innebærer at råbelastning over 300 ikke skilles videre av denne beregningsverdien. Eksakt mapping fra klokkeslett/dager til 0/1/2/3 og eksakt normaliseringsformel er **ikke fullstendig angitt i PDF-en** og må kontrolleres mot faktisk PRD/Story 4.7 (KS-02/KS-03), ikke oppfinnes her.
- **Berørte områder:** PRD, ÅB-1/3, Story 4.7, Story 4.4, arkitektur, memlog og KI-input.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

### AV-12 – Isoler effekten av ulempbelastning i testfasit

- **Problemstilling:** Hvordan dokumentere at ulempfaktoren faktisk påvirker rangering?
- **Alternativer:** A: «Nesten like» kandidater. B: Like øvrige faktorer og ulik ulempe.
- **Codex:** Anbefalte B, for eksempel 100 ulempoeng i forskjell og mulig utslag på 5 totalpoeng ved 15 % vekt og 300 som tak.
- **Gruppens beslutning:** **B.** Et reproduserbart testscenario skal ha minst to **gyldige** kandidater med identisk kostnad, timebelastning og preferansepoeng, men ulik historisk ulempbelastning. **Forventet totalscoreforskjell skal beregnes på forhånd og dokumenteres.**
- **Begrunnelse:** Ikke oppgitt.
- **Teknisk konsekvens:** Testen skal isolere ulempfaktorens effekt. Dersom faktoren omregnes lineært fra 0–300 til 0–100, vil 100 poeng forskjell gi `100 / 300 * 100 * 0,15 = 5` totalpoeng. **Dette er et betinget regneeksempel, ikke bekreftet testfasit:** KS-02 krever kontroll av faktisk formel først. Like øvrige verdier må behandles konsekvent med AV-05 og K-03.
- **Berørte områder:** PRD, Story 1.2/4.4/4.7, seeddata og testfasit.
- **Ansvarlig/frist:** Ikke bestemt.
- **Status:** Vedtatt.

## 4. Korrigeringspunkter (K-01–K-06)

Disse punktene kommer fra teknisk opprydding på side 5 av PDF-en. At de er **registrert**, betyr ikke at de er rettet. KS-01 tillater at K-01, K-02, K-04 og K-06 står åpne etter merge, **men** fraviker ikke eksisterende krav til PR-godkjenning.

### K-01 – Bekreftet regnefeil

- **Funn:** `22 + 2 × 21 + 3 × 29 = 151`, **ikke 136**.
- **Status:** Åpent. Det er ikke avtalt ansvarlig, frist eller konkret retting.
- **Codex-/faglig kontrollbehov:** Undersøk hvor 136 brukes i PR #4, PRD, Story 4.7, eksempler og eventuell fasit; vurder konsekvens av feilverdien.
- **Ikke vedtatt:** Ingen automatisk retting eller ny merge-blokkering er besluttet gjennom K-01.
- **Oppdatering 2026-11-12 – Løst:** Rettet 2026-11-02 i `1a7ad04`, før merge av PR #4. Statusen over ble skrevet etter rettingen, men fulgte møtet. Se §11.

### K-02 – Terskel for høy timebelastning

**Senere vedtak 2026-11-09 (P-04, gjeldende status):** Minst 32,4 timer før visningsavrunding. Ingrid beholdes på 32 timer og ligger under grensen. Story 1.2s dokumentforventning er rettet 2026-11-10. Visning og grensetester er implementert i story 4.2 (2026-11-15, [KI-logg](../ki-logg/2026-11-15-arbeidsbelastningslinje.md)): 32:23 og 32:23:59 er under, 32:24 og 32:25 er på og over grensen, og Ingrid (32:00) er under. Manuell nettleserkontroll er gjort 2026-11-15 (Safari på macOS): 32:23 `accent`, 32:24 og 32:25 `warn`, ingen avvik i layout. Linjene nedenfor gjengir den historiske statusen fra 02.11.

- **Funn:** Codex anbefaler nøyaktig `0,90 × 36 = 32,4 timer`; Ingrid med 32 timer ligger under **den anbefalte** terskelen.
- **Status:** Åpent. **32,4 timer er en Codex-anbefaling, ikke et gruppevedtak.**
- **Kontrollbehov:** Avklar om feilen gjelder eksempel, visning eller faktisk beregningslogikk. Ikke gjør «høy belastning» til en ekstra hard regel uten vedtak.
- **Ansvarlig/frist:** Ikke bestemt.

### K-03 – Avrunding

- **Status:** Vedtatt.
- **Gruppens beslutning:** Beregn faktorpoeng og totalscore og sorter kandidater ut fra **uavrundede** verdier; avrund **kun til visning**, med **én desimal**.
- **Konsekvens:** Lik visningsscore er ikke nødvendigvis lik uavrundet totalscore. Stigende ansatt-ID (AV-05) brukes kun ved reelt lik totalscore. Testfasit må kontrollere dette.
- **Åpent teknisk detaljspørsmål:** Eksakt avrundingsregel ved verdier midt mellom to tideler er ikke uttrykkelig avtalt. Følg eksisterende prosjektkontrakt eller forelegg motstrid for gruppen; ikke oppfinn en ny produktregel.
- **Ansvarlig/frist:** Ikke bestemt.

### K-04 – Datakontrakten `RangertKandidat` og KI-input

**Senere vedtak 2026-11-09 (P-06/P-07, gjeldende status):** Produktkravene om strukturerte, faktakontrollerte begrunnelser og én forhåndsberegnet gyldig referanse er fastsatt. Kontrakt og negative tester gjenstår i story 5.3/5.4. Linjene nedenfor er historisk status fra 02.11.

**Oppfølging 2026-11-29:** Gjennomført i story 4.4 og 5.3/5.4. Porttypen følger
AV-18; kontrakt, faktakontroll, referanseregel og reservetekst er levert med
kontrollbevis i [§14.1](#141-gjennomført-arbeid-og-bevis). Setningen om gjenstående
kontrakt/test over beskriver status 09.11.

- **Status:** Åpent; ingen konkret endring godkjent.
- **Codex-anbefaling:** Samordne `RangertKandidat` i epics, arkitektur og KI-input med vedtatt rangeringsmodell og ulempfelt. Domenet/regelmotoren beregner faktor- og totalscore, KI forklarer.
- **Kontrollbehov:** Finn faktiske forskjeller før forslag til retting legges frem. Ingen agent får gjennom K-04 alene mandat til å endre kontrakten eller lage ny funksjonalitet.
- **Ansvarlig/frist:** Ikke bestemt.

### K-05 – Sporbarhet og eksisterende KI-logging

**Oppfølging 2026-11-29:** [KI-loggen for ÅB-3](../ki-logg/2026-11-02-ab-3-ulempebelastning.md)
inneholder prompt, leveranse, rettinger etter review og begrunnelse for tak 300;
[regneeksemplene](../../scripts/ulempe_regneeksempler.py) er bevart i repoet.
Dette er en avgrenset kontroll av tilgjengelig bevis, ikke en full revisjon av alle
KI-logger. Samlet sluttkvittering for K-05 er fortsatt åpen. Punktene nedenfor
gjengir møtets prinsipp; senere endringer i loggregler følger AV-08 og §11.

**Sluttkvittering 2026-12-02:** Kontrolloppgaven er utført og lukket innenfor
omfanget i [§14.3](#143-k-05-kontroll-og-kvittering-2026-12-02). Utvalget dekker
alle fem epics og planleggingsgrunnlaget for tak 300. Kjente hull er dokumentert,
blant annet manglende originalprompter fra september og forkortede instruksjoner.
Lukkingen betyr at sporbarheten og begrensningene er kontrollert og rapportert;
den betyr ikke at manglende historiske kilder er gjenfunnet. Følgende punkter
bevarer prinsippet og kontrolloppdraget fra møtet 02.11.

- **Status:** Prinsipp vedtatt; dekning skal kontrolleres senere.
- **Gruppens beslutning:** **Ingen endring** i eksisterende logging, `AGENTS.md`, `CLAUDE.md` eller andre loggregler. Kontroller senere om eksisterende logg/dokumentasjon ivaretar prompt-, rettings-, review- og kontrollsporbarhet, inklusive grunnlag for tak på 300.
- **Konsekvens:** Rapporter eventuelle mangler uten automatisk å opprette parallelle logger eller nye rutiner.
- **Ansvarlig/frist:** Ikke bestemt.

### K-06 – Dokumentkvalitet og status

**Oppfølging 2026-11-10:** De identifiserte P-vedtakene er samordnet i PRD og berørte dokumenter, med [valideringsrapport](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/validation-report-2026-11-10.md). Dette lukker ikke generell dokumentkontroll ved senere implementasjon. Linjene nedenfor beskriver status 02.11.

**Oppfølging 2026-11-29:** Dette referatet, [avklaringsrunden 22.11](avklaringsrunde-2026-11-22.md)
og [PRD-beslutningsgrunnlaget](prd-beslutningsgrunnlag-2026-11-07.md) har oppdatert
nåstatus og henvisninger, med bevart historikk. Gjeldende PRD §8.1 og eldre
storyavsnitt i vurderingsmatrisen har fortsatt foreldet status. Disse og E-02s
sluttkontroll følges i [§14.2](#142-åpne-punkter-og-vedtatte-avgrensninger);
K-06 lukkes ikke generelt ved denne oppdateringen.

**Oppfølging 2026-12-02:** PRD §8 er avstemt. De to spørsmålene i tabellen står som
avgjort (AV-19 og AV-21), og §8.1 har en statuslinje. Punkt 3–5 er rettet: Epic 3 og
story 2.6 er levert, story 5.9 er ferdig (PR #42), og forståelsestesten i P-13 er
gjennomført. Eldre storyavsnitt i vurderingsmatrisen og E-02s sluttkontroll gjenstår,
så K-06 er fortsatt åpent.

**Supplerende kontroll 2026-12-02:** Vurderingsmatrisen skiller nå uttrykkelig
daterte milepæler fra dagens leveransestatus. Historiske `review`-/gjenstår-tekster
skal derfor beholdes som historikk. Restomtalene av matrisen og T4 i dette referatet
er avstemt; T4 variant A og C er levert i PR #44 (`f5a83f4`), mens den avtalte
manuelle kontrollen følger innleveringssjekklisten. K-06s aktuelle statussamordning
er utført. Den generelle dokument-/leveransekontrollen ved innlevering står fortsatt
i E-02 og skal ikke lukkes gjennom denne kontrollen.

- **Status:** Åpent; Codex-anbefalingen er **ikke** et gruppevedtak om korrigering.
- **Codex-funn:** Utdatert beskrivelse av kostnadsmodell, feil lenker og misvisende status som «løst» uten godkjenning.
- **Kontrollbehov:** Finn konkrete forekomster, skill åpenbar retting fra kravendring, og legg frem konflikter. Ikke merk uavklarte punkter som løst.
- **Ansvarlig/frist:** Ikke bestemt.

## 5. Oppfølgingspunkter (OP-01–OP-09)

Punktene bevarer møtestatus og daterte tillegg. Oppdatert gjennomføring for OP-02,
OP-03 og de senere storymeldingene står i §2 og [§14](#14-statuskontroll-2026-11-29).

### OP-01 – Eksplisitt avgrensning av v1

- **Status:** Vedtatt.
- **Beslutning:** V1 skal **ikke** omfatte omfattende tariffmodell, separat fraværsmodell, utvidet modell for stillingsprosenter, særskilt helligdagsmodell eller omfattende juridisk kontroll.
- **Konsekvens:** Disse er utenfor v1; senere utvikling krever ny prioritering. Eksisterende kompetanse-, kollisjons-, hvile- og kostnadsregler oppheves ikke.
- **Ansvarlig/frist:** Ikke bestemt.

### OP-02 – UX, mobil og mockuper

**Senere vedtak 2026-11-13 (AV-16, gjeldende ansvar):** Hele gruppa er beslutningseier for mobil-/nettbrettvalget. Valget tas etter fungerende kandidatvisning og før story 4.6 ferdigstilles. Linjen om «Ikke bestemt» nedenfor er historisk status fra 02.11.

**Valget er tatt 2026-11-14 (AV-17, §11):** Mobil og nettbrett er v2. V1 skal fungere godt i smale nettleservinduer. Brukerprøvingen i P-13 gjelder fortsatt.

- **Status:** Vedtatt.
- **Beslutning:** Samordne relevante mockuper og grensesnittbeskrivelser med **fire vakttyper nå**. Detaljert UX, mobiltilpasning og brukerprøving prioriteres etter at en fungerende kandidatvisning finnes.
- **Konsekvens:** Grunnleggende forståelig kandidatvisning er fortsatt del av kjerneflyten; dette innebærer ikke å utsette hele grensesnittet.
- **Ansvarlig/frist:** Ikke bestemt; senere milepæl er fungerende kandidatvisning.

### OP-03 – KI-feilhåndtering ved preferansetolkning

**Senere vedtak 2026-11-09 (P-05, gjeldende status):** Venting/feil for registrert tekst gir midlertidig 50 poeng med egen status; avgrensede automatiske forsøk og brukerutløst nytt forsøk er valgt. Implementasjon/test gjenstår før story 5.1/5.2 kan være ferdige. Linjene nedenfor er historisk status fra 02.11.

- **Status:** Prioritering vedtatt; teknisk løsning åpen.
- **Beslutning:** Detaljert håndtering kan utsettes, **men skal være avklart før Story 5.1 og 5.2 er `done`**.
- **Konsekvens:** Ingen bestemt fallback eller feilrespons vedtas nå; manglende svar, feil format og feil tolking er aktuelle forhold å avklare senere.
- **Ansvarlig:** Ikke bestemt. **Frist:** Før `done` for Story 5.1/5.2; ingen kalenderdato.
- **Oppdatering 2026-11-16 (AV-19):** Ventetrinn, antall forsøk, tidsbudsjett og sluttstatus for preferansetolkning er fastsatt (§11). Det som gjenstår av OP-03 for story 5.1/5.2, er brukerutløst nytt forsøk («Prøv igjen»), som er utsatt og ikke levert.
- **Oppdatering 2026-11-19 — Løst:** Brukerutløst «Prøv igjen» er levert og godkjent (PR #33, §11). OP-03 er dermed oppfylt for story 5.1, som er `done`.

### OP-04 – Agentoppsett og underagenter

- **Status:** Prinsipp vedtatt; gjennomgang gjenstår.
- **Beslutning:** Behold agentoppsett og prosjektinstruksjoner **uendret**. Gjennomgå agentpraksis, eventuelle underagenter og bevaring av reviewfunn **før neste `bmad-build`**; ikke endre oppsett automatisk.
- **Ansvarlig:** Ikke bestemt. **Frist:** Før neste `bmad-build`; ingen kalenderdato.
- **Oppdatering 2026-11-04 – Vedtatt:** Agentoppsettet er gjennomgått og godkjent av Johannes W. Gaertner på vegne av gruppa, sammen med PR #5. `bmad-build` kjøres med underagenter: én samler epic-konteksten, og egne agenter gjennomgår koden uten å ha sett implementeringen. Regelen står i `AGENTS.md`. Reviewfunnene bevares i spesifikasjonens Review Triage Log. Se §11.

### OP-05 – Ren klone og plattformtesting

- **Status:** Delvis vedtatt 2026-11-07 (§11). Fysisk test på macOS/Linux ble strøket 07.11. **Oppdatering 2026-11-12:** Appen er likevel testet på macOS 11.11 og fra ren klone på macOS 12.11, med alle tester bestått (§11). Linux kjøres bare i CI.
- **Codex-anbefaling (ikke vedtak):** Test fra ren GitHub-klone, Python 3.12 og macOS/Linux før Story 1.2 er `done`; oppdater vurderingsmatrise ved milepæler.
- **Konsekvens:** OP-05 innfører **ingen nye** ferdigkriterier. Eksisterende tester og vedtatte AV-/KS-krav gjelder fortsatt.
- **Ansvarlig/frist:** Ikke bestemt.

### OP-06 – Arbeidsrekkefølge

- **Status:** **Forslag, ikke vedtatt.**
- **Codex-forslag:** 1) Avklar A/B og vakttider; 2) avklar øvrige beslutninger; 3) samordne PR #4 og testfasit; 4) ny PR-review før eventuell merge; 5) klargjør Story 1.2 til `ready-for-dev`, implementer seeddata/tester; 6) bygg kjerneflyt og Story 4.7.
- **Gruppens avklaring:** Listen skal **kun** dokumenteres som forslag. Den etablerer ikke bindende plan, ny frist eller automatisk godkjenning av åpne K-punkter. De 12 beslutningene er gjennomgått; gjennomført kode-/PR-arbeid er ikke bekreftet.
- **Ansvarlig/frist:** Ikke bestemt.

### OP-07 – Ansvar for PR #4

- **Status:** Vedtatt.
- **Beslutning:** **Ragnhild Sætren** har ansvar for oppfølging og retting av PR #4.
- **Avgrensning:** Dette tildeler henne ikke automatisk ansvar for alle K-punkter eller alle konkrete endringer.
- **Frist:** Ikke avtalt.

### OP-08 – Ansvar for Story 1.2

- **Status:** Vedtatt.
- **Beslutning:** **Mithad Kuduz** er ansvarlig for oppdatering av Story 1.2.
- **Avgrensning:** Ingen nye oppgaver eller frister er tildelt gjennom dette punktet alene.
- **Frist:** Ikke avtalt.

### OP-09 – Ny review av PR #4

- **Status:** Åpent.
- **Møteopplysning:** **Ingen frist ble avtalt** for ny review av PR #4. Dette betyr ikke at review er unødvendig.
- **Konsekvens:** Ingen kalenderfrist innføres; eksisterende godkjenningskrav gjelder.
- **Ansvarlig:** Ikke bestemt for review; Ragnhild er ansvarlig for oppfølging av PR #4 (OP-07).
- **Oppdatering 2026-11-12 – Bortfalt:** PR #4 ble merget 2026-11-02 (`7eabb81`) uten ny review etter rettingen. Det er ikke det samme som at en ny review er gjort. Se §11.

## 6. Konsistenskontroller (KS-01–KS-04)

Opprinnelige kontrollkrav og statuslinjer er bevart med daterte oppfølginger.
Gjeldende statusoversikt står i §2; senere gjennomføring og bevis står i
[§14.1](#141-gjennomført-arbeid-og-bevis).

### KS-01 – Åpne korrigeringer ved merge

- **Status:** Vedtatt.
- **Beslutning:** K-01, K-02, K-04 og K-06 **kan forbli åpne etter merge** av PR #4, **underlagt gjeldende PR-godkjenningskrav**.
- **Konsekvens:** Åpen status betyr ikke «løst», «akseptert feil» eller «godkjent kode». Hvis en kjent feil hindrer oppfyllelse av eksisterende krav, må den håndteres etter disse kravene. Dette er ikke et vedtak om at alle feil må lukkes før merge.
- **Ansvarlig/frist:** Ikke bestemt.

### KS-02 – Verifiser formel før testfasit godkjennes

- **Status:** Kontrollkrav vedtatt; kontroll ikke gjennomført.
- **Beslutning:** Kontroller eksisterende rangeringsformel mot **PRD og Story 4.7** før relevant testfasit godkjennes. Motstrid legges frem for gruppen før endringer.
- **Konsekvens:** 100 ulempoeng → 5 totalpoeng er bare et betinget eksempel frem til omregningen er verifisert. Ikke endre AV-11/AV-12 for å få kode og fasit til å stemme.
- **Ansvarlig:** Ikke bestemt. **Frist:** Før godkjenning av relevant testfasit.
- **Oppdatering 2026-11-04 – Utført for Story 1.2:** I spesifikasjonen for Story 1.2 står det at rangeringsfasiten for #4127 er kontrollert mot PRD §4.4 etter KS-02. Totalscorene er regnet for hånd på nytt med min–maks (AV-05) og vektene 40/20/15/25, og de stemmer: Jonas 85,65, Mette 78,65, Thomas 59,0 og Ingrid 37,0. Fasiten er godkjent med PR #5. Kontrollen gjelder bare denne fasiten. Ny eller endret fasit, blant annet i Story 4.4 og 4.7, må kontrolleres på nytt. Se §11.

### KS-03 – Verifiser tidskategorier for alle fire vakttyper

- **Status:** Kontroll utført 2026-11-15 for alle fire vedtatte vakttyper, med [etterprøvbar fordeling og uavhengig sommertidsregning](ks-03-tidskategorier-2026-11-15.md). Dette godkjenner ikke programkoden eller ny rangeringsfasit (KS-02).
- **Beslutning:** Kontroller eksisterende tidskategorier og 0/1/2/3-regler for **dag, mellom, kveld og natt** før **implementasjon av Story 4.7** og ferdigstilling av tilhørende fasit. Legg frem mangler og motstrid for gruppen.
- **Konsekvens:** Ingen nye klokkeslett, poengsatser eller kategorier er vedtatt her. Se AV-02/AV-09/AV-11.
- **Ansvarlig:** Ikke bestemt. **Frist:** Nevnte milepæler; ingen kalenderdato.

### KS-04 – Datadekning ved periodegrenser

- **Status:** Kontrollkrav vedtatt; kontroll ikke gjennomført.
- **Beslutning:** Før Story 1.2 er `done`, kontroller at seeddata dekker **nødvendig historikk**, **relevante nabovakter før og etter** og **komplette berørte kalenderuker** for vedtatte beregninger og hvilekontroller. Mangler forelegges gruppen.
- **Konsekvens:** 672 timer historikk for ulempe er ikke nødvendigvis nok for hvilekontroll; det kan også trenges etterfølgende planlagte vakter. Kontrollen gjelder relevante demonstrasjonsscenarioer og introduserer ingen turnusgenerator. Story 4.7 trenger ikke være ferdig bare fordi Story 1.2 skal bli `done`.
- **Ansvarlig:** Ikke bestemt. **Frist:** Før Story 1.2 markeres `done`.
- **Oppdatering 2026-11-04 – Utført:** Mithad Kuduz har kontrollert datadekningen i PR #5 (commit `d00d557`). Den er låst med `test_datadekning_ved_periodegrensene_ks04` i `backend/tester/lagring/test_testdata.py`, for #4127 og #4189. Kjent begrensning: det finnes ingen vakter etter natten 04.–05.10, så en vakt helt sist i perioden får ikke full kontroll av hvilen etterpå. Begrensningen er godtatt av Johannes W. Gaertner på vegne av gruppa. Se §11.

## 7. Samlede konsekvenser for prosjektfiler og funksjoner

**Historisk endrings-/kontrolloversikt fra 02.11, ikke gjeldende status.** Senere vedtak og kontroller er ført i §11–§12. Tabellen er beholdt for å vise hva gruppen skulle undersøke på møtet; kontroller filnavn, faktiske stier og nåværende innhold før gjennomføring.

| Område | Må samsvare med vedtak/kontroller | Status og merknad |
|---|---|---|
| **PR #4** | AV-01/02/11, øvrige relevante AV-er, K-01/02/04/06 og KS-01 | Ragnhild følger opp. Review/merge skjer etter eksisterende prosess. Åpne K-punkter kan bli stående etter merge. |
| **Story 1.2** | Fire vakttyper, visningsperiode, hvileantakelser, seeddata, tilgjengelighet, historikk, testfasit | Mithad følger opp spesifikasjonsoppdatering. `ready-for-dev` er ikke `done`; KS-04 må kontrolleres før `done`. |
| **Story 1.5** | AV-02/03: vakttider, starttidsbasert periodevisning | Kontroller mot eksisterende innhold. |
| **PRD / Product Brief** | Scope (AV-01, OP-01), vaktmaler, visnings-/hvilekontroll, vekter og rangeringsregler | Motstrid må avklares; ikke anta at tidligere dokumenttekst er gjeldende vedtak. |
| **Epics og øvrige stories** | Story 4.4/4.7: rangering og ulempe; Story 5.1/5.2: feilhåndtering før `done` | Ikke marker stories som `done` bare fordi vedtak finnes. |
| **Arkitektur / datakontrakt** | Skille mellom deterministisk regelmotor og KI-forklaring; `RangertKandidat` | K-04 står åpent; konkreter må verifiseres og eventuelt forelegges gruppen. |
| **DESIGN / EXPERIENCE / mockuper / UX** | Fire vakttyper; forståelig kjerneflyt og kandidatvisning | Samordne vakttidene nå; detaljert UX, mobil og brukerprøving senere (OP-02). |
| **Seeddata og testfasit** | #4127/#4189, gyldige/utelukkede kandidater, ikke-billigste-først, min–maks/tie-break, ulempe, grensekryssing | KS-02/03/04 krever kontroll. Fast og reproduserbart, ikke generator. |
| **KI-logging / memlog / sesjonslogger** | Historikk over KI-arbeid og kontrollgrunnlag | Ingen endring i loggregler (AV-08/K-05). Undersøk senere om sporbarhet dekker tak 300. |
| **Prosjektstyring / issues.md / sprintstatus** | Henvisninger til vedtak og åpne oppgaver, ansvar, reell story-/PR-status | Oppdater ved faktisk arbeid; ikke lukk punkter uten avklaring. OP-06 er ikke vedtatt plan. |

## 8. Prioritert oppfølgingsliste

**Historisk arbeidsliste fra møtet, med senere daterte tillegg.** Kategoriene
«før merge», «før ready-for-dev» og «før done» viser de opprinnelige milepælene.
PR #4 og de aktuelle stories er senere ferdigstilt. Gjeldende gjennomføring og
reelle rester står i [§14](#14-statuskontroll-2026-11-29); listen bevares som
prosesshistorikk og skal ikke brukes som dagens oppgaveliste.

Prioritetskategoriene nedenfor skiller **allerede vedtatte krav** fra **forslag om prioritering**. En anbefalt kategori skaper ikke i seg selv en ny merge-/ferdigblokkering. Ingen dato eller person er lagt til uten vedtak.

### 8.1 Kritisk før merge – kontroller etter gjeldende godkjenningskrav

| Oppgave | Grunnlag | Forpliktelse/status | Ansvar |
|---|---|---|---|
| Avstem PR #4 mot AV-01–AV-12 og eksisterende review-/godkjenningskrav. | AV-08, OP-07, KS-01, PDF side 1 og 5 | **Gjeldende godkjenningskrav består.** Ikke påstå at PR er godkjent. | Ragnhild: overordnet PR-oppfølging |
| Gjennomgå betydning av feil/motstrid i K-01, K-02, K-04 og K-06 for PR-en. | K-01/02/04/06, KS-01 | **Anbefalt kontroll**, ikke vedtatt krav om å lukke punktene før merge. Punktene kan være åpne etter merge. | Ikke fordelt per K-punkt |
| Sikre sporbarhet til beslutninger når PR faktisk revideres. | AV-08 | Vedtatt dokumentasjonsprinsipp; følg eksisterende PR-regler. | Ikke separat fordelt |

### 8.2 Må gjøres før `ready-for-dev` – eksisterende spesifikasjonskrav

| Oppgave | Grunnlag | Forpliktelse/status | Ansvar |
|---|---|---|---|
| Samordne Story 1.2-spesifikasjonen med vedtakene om vaktmaler, perioder, hvile, tilgjengelighet, seeddata og fasit. | AV-02–AV-07, AV-09–AV-10 | Må være tilstrekkelig avklart for eksisterende `ready-for-dev`-kriterier; ingen kode ferdig ved dette steget. | Mithad: Story 1.2-oppdatering |
| Gjør faktiske uavklarte spesifikasjonskonflikter synlige før godkjenning. | AV-08, K-04/K-06 | Agentene skal ikke finne på løsninger eller lukke åpne punkter på egen hånd. | Ikke særskilt fordelt |

### 8.3 Må gjøres før `done` / relevante godkjenninger

| Oppgave | Grunnlag | Når | Ansvar |
|---|---|---|---|
| Etabler og test reproduserbare seeddata/historikk og avtalte scenarioer. | AV-07, AV-10 | Før Story 1.2 er `done` i samsvar med prosjektets øvrige kriterier. | Mithad: Story 1.2-oppdatering; implementeringsansvar ellers ikke bestemt |
| Kontroller datadekning for historikk, nabovakter og kalenderuker. | KS-04 | **Før Story 1.2 er `done`.** Utført 2026-11-04 (§11). | Ikke særskilt fordelt |
| Kontroller tidskategorier for fire vakttyper. | KS-03 | **Før implementasjon av Story 4.7** og ferdigstilling av tilhørende fasit. | Ikke bestemt |
| Verifiser rangeringsformelen mot PRD/Story 4.7. | KS-02 | **Før godkjenning av relevant testfasit.** Utført for fasiten i Story 1.2 2026-11-04 (§11); ny fasit kontrolleres på nytt. | Ikke bestemt |
| Implementer/test ulempmodell etter vedtakene uten å endre dem. | AV-01, AV-09, AV-11/12 | Som del av Story 4.7 i v1, etter gjeldende story-kriterier. | Ikke bestemt |
| Avklar relevant KI-feilhåndtering ved preferansetolkning. | OP-03 | **Før Story 5.1 og 5.2 er `done`.** Løst for 5.1 2026-11-19: feilreglene (AV-19) og brukerutløst nytt forsøk (PR #33) er begge levert; 5.1 er `done`. Gjelder på nytt for 5.2 ved ferdigstilling. | Ikke bestemt |

### 8.4 Kan vente / ikke tidfestet

| Oppgave | Grunnlag | Status/avgrensning |
|---|---|---|
| Kontrollér om eksisterende logging dekker sporbarhet og begrunnelse for tak 300. | K-05 | Kontroll åpen; ingen loggendringer vedtatt. |
| Gjennomgå agentpraksis/underagenter og bevar reviewfunn. | OP-04 | Gjennomført og godkjent 2026-11-04; regelen om underagenter står i `AGENTS.md` (§11). |
| Detaljert UX, mobiltilpasning og brukerprøving. | OP-02 | Etter fungerende kandidatvisning; mockuper med fire vakttyper samordnes nå. Mobil og nettbrett er v2, og v1 dekker smale nettleservinduer (AV-17, 2026-11-14). |
| Avklar ren klone, Python 3.12, macOS/Linux og vurderingsmatrise. | OP-05 | Ren klone testet på macOS 2026-11-12 med Python 3.12.14: 337 av 337 backendtester og 26 av 26 frontendtester bestått (§11). macOS testet også 2026-11-11 (275 av 275). Python 3.12 er verifisert på Windows 2026-11-04 (sprint-status). Linux kjøres bare i CI. |
| Fastsett eventuell bindende arbeidsrekkefølge. | OP-06 | Codex-rekkefølgen er kun et forslag. |
| Avtal frist for ny PR-review. | OP-09 | Bortfalt: PR #4 ble merget 2026-11-02 uten ny review etter rettingen (§11). |
| Eventuell videreføring av tariff-, fraværs-, stillingsprosent-, helligdags- og omfattende lovmodell. | OP-01 | **Utenfor v1**; krever nytt vedtak før eventuell utvikling. |

## 9. Instruksjoner til Codex, Claude og andre KI-agenter

1. **Les før relevante endringer:** Bruk dette dokumentet sammen med gjeldende PRD, stories og repoets eksisterende `AGENTS.md`, `CLAUDE.md` og loggregler. Filer må ikke antas å ha samme navn/sted som i PDF-en uten kontroll.
2. **Ikke overstyr agentinstruksjoner:** `avklaringspunkter.md` dokumenterer gruppevedtak, men gir **ikke** tillatelse til å overstyre `AGENTS.md`, `CLAUDE.md`, sikkerhetsregler eller gjeldende prosjektprosess. Ved konflikt: rapporter fil, punkt og foreslått løsning; be gruppen om avklaring.
3. **Skill beslutning fra anbefaling:** «Vedtatt» er bindende innenfor gyldig scope. «Åpent», «Forslag» og «Kontroll gjenstår» er ikke godkjente tekniske løsninger. Ikke merk åpne punkter som løst uten dokumentert godkjenning.
4. **Ingen nye krav på eget initiativ:** Ikke endre vekter, ulempoeng, tidskategorier, vakttyper, hviletolkning eller annet sentralt prosjektvalg uten å legge frem konsekvensene og innhente beslutning.
5. **Bevar sporbarhet:** Henvis til konkrete ID-er (`AV-xx`, `K-xx`, `OP-xx`, `KS-xx`) i PR/story når relevant. Følg **eksisterende** KI-logging, sesjonslogger og reviewpraksis. Ikke dupliser hele referatet i andre dokumenter.
6. **Regelmotor før KI:** Hardregelkontroll og rangering er deterministisk. KI forklarer beregnede resultater og må ikke innføre ugyldige kandidater eller egen rangering.
7. **Fremlegg motstrid og usikkerhet:** Særlig gjelder dette `RangertKandidat` (K-04), formel/normalisering (KS-02), tidskategorier (KS-03), datadekning (KS-04), terskel 32,4 (K-02) og dokumentfeil (K-06). Ikke fyll hull med antakelser som presenteres som vedtak.
8. **Respekter godkjenningstrinn:** `ready-for-dev` er ikke `done`; merge av PR er ikke automatisk faglig godkjenning. KS-01 tillater fortsatt åpne K-punkter, men opphever **ikke** eksisterende godkjenningskrav.
9. **Ingen uønskede repo-operasjoner:** Dette referatet autoriserer ingen automatisk commit, push, merge, oppdatering av agentinstruksjoner eller endring av øvrige filer. Gjennomføring skjer etter egen oppgave og gjeldende prosjektpraksis.

### Forslag til korte referanser fra agentinstruksjoner (ikke utført)

**Historisk forslag fra 02.11.** Henvisningen er senere innført i
[AGENTS.md, «Gruppevedtak og avklaringspunkter»](../../AGENTS.md#gruppevedtak-og-avklaringspunkter).
Ordlyden under viser forslaget slik det sto; AV-08s senere endringsregel gjelder.

Dersom gruppen senere ønsker å gjøre dokumentet enklere å oppdage, kan en **kort lenke** legges inn i `AGENTS.md` eller `CLAUDE.md` *etter særskilt godkjenning* – ikke kopier hele dokumentet:

```md
Prosjektbeslutninger fra gruppemøtet 2026-11-02: se docs/beslutninger/avklaringspunkter.md.
Respekter dokumentets statusmarkeringer; ved konflikt med øvrige prosjektinstruksjoner, meld fra og be om avklaring.
```

> Dette er kun et **forslag** til fremtidig referanse. AV-08 og OP-04 innebærer at eksisterende agentinstruksjoner **foreløpig beholdes uendret**. Dersom faktisk lagringssted blir et annet, må lenken tilpasses.
>
> **Oppdatering 2026-11-04:** OP-04 er vedtatt, og regelen om underagenter i `AGENTS.md` er godkjent (§11).

## 10. Kilder og gyldighet

- **Hovedgrunnlag:** [IBE160_Beslutningsgrunnlag_PR4_Story12_OPPDATERT.pdf](IBE160_Beslutningsgrunnlag_PR4_Story12_OPPDATERT.pdf), oppdatert 2026-10-31, seks sider. PDF-en bygger på to Codex-analyser og var et **forslag til beslutningsgrunnlag**, ikke en registrering av vedtak.
- **Faktiske gruppevedtak:** Formidlet fra møtet 2026-11-02 og bekreftet punkt for punkt av gruppens representant i den påfølgende samtalen. Der gruppen ikke oppga begrunnelse, ansvar eller frist, står det eksplisitt «ikke oppgitt»/«ikke bestemt».
- **Kontrollbegrensning ved utarbeidelsen 02.11:** Dokumentet var ikke en gjennomgang av daværende kildekode eller repository-innhold. Verken PR #4 eller Story 1.2 ble endret gjennom utarbeidelsen av filen. Ingen tester, merges, commits eller pushes ble utført som del av den opprinnelige referatskrivingen. Senere kontrollgrunnlag og avgrensninger står i §11 og [§14](#14-statuskontroll-2026-11-29).

## 11. Oppdateringer etter møtet

### 2026-11-04 – Godkjenning av PR #5 (Story 1.2)

- **Hvem:** Johannes W. Gaertner, som har godkjent på vegne av gruppa.
- **Grunnlag:** Gjennomgang av PR #5, «Story 1.2: Fiktiv turnus med ansatte og vakter». Installasjonen virket, testdata-kommandoen ga samme resultat to ganger, og `pytest` ga 35 av 35 bestått. Rangeringsfasiten for #4127 er regnet for hånd på nytt. Detaljer: `.logs/johagartnerhimolde/998-2026-11-04-09-45-04-status-og-pr-5.md`.
- **Godkjent:**
  - PR #5 som helhet.
  - **OP-04:** Agentoppsettet med underagenter i `bmad-build`. Regelen i `AGENTS.md` fra PR #5 står, og AV-08 har fått en henvisning til dette unntaket.
  - **AV-10:** Radene ble skrevet ut med kladdeskript utenfor appen, og kladdeskriptene ligger i `docs/ki-logg/2026-11-03-testdata/`. Repoet har bare de faste radene, og det oppfyller AV-10. Det er fortsatt ingen turnusgenerator i appen.
  - **KS-04:** Kontrollen av datadekningen er godtatt, med den kjente begrensningen etter 05.10.
  - **KS-02:** Fasiten for #4127 er godkjent etter kontrollen som er beskrevet under KS-02.
  - **Valg spesifikasjonen ikke avgjorde:** Andre vakter har minstenivå 2, Eirik har ingen vakter i uke 40, og helgen 26.–27.09 er tynt bemannet.
- **Ikke endret:** Ingen andre AV-, K-, OP- eller KS-punkter. Ragnhilds åpne punkt om gamle vakttider i spesifikasjonen for Story 1.2 er løst i PR #5, men lukkes i hennes egen `issues.md`.

### 2026-11-06 – Rene git-operasjoner logges ikke i sesjonsloggen

- **Hvem:** Gruppa, etter anbefaling fra faglærer. Formidlet av Johannes W. Gaertner.
- **Grunnlag:** Faglærer: «Egne gitoperasjoner er ikke nødvendig å logge. Det ligger i git historikken uansett.» Sesjonsloggen skal dokumentere arbeidsprosessen, og det trengs ingen logg når ingenting i prosjektet endres, for eksempel når repoet oppdateres lokalt.
- **Vedtatt:**
  - Commit, pull, fetch, push, merge, rebase og opprettelse eller sletting av brancher logges ikke. Hører de til en større oppgave, nevnes de bare som faktum i Resultat.
  - Avgrensningen fra 2026-11-02, som bare gjaldt pull, fetch og push, er utvidet til alle rene git-operasjoner.
  - Logger som bare dokumenterer git-operasjoner, er fjernet. Med faglærerens uttrykkelige tillatelse for dette tilfellet ble alle loggmappene gjennomgått. Bare én fil var en ren git-logg, og den lå i Johannes' mappe. De andre filene inneholder også annet arbeid og er beholdt.
- **Endret:** `.claude/skills/sesjonslogg/SKILL.md`, beskrivelsen i `.agents/skills/sesjonslogg/SKILL.md`, avsnittet Sesjonslogg i `AGENTS.md` og AV-08.
- **Ikke endret:** KI-loggingen i `docs/ki-logg/` og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-06 – Automatisk kontroll av speilingen, ny ordlyd i AV-08 og ny regel for branch og PR (foreslått, vedtatt 2026-11-08)

- **Hvem:** Foreslått av Johannes W. Gaertner. Gjelder når PR-en fra branchen `ci-skills-speiling` er godkjent av gruppa. Vedtatt 2026-11-08, se «Godkjenning av PR #6» under.
- **Grunnlag:** `.agents/skills` (Codex) og `.claude/skills` (Claude Code) holdes like bare av en skriftlig regel i `AGENTS.md`. En gjennomgang 2026-11-06 viste at de var like, bortsett fra det vedtatte unntaket `sesjonslogg`. Ingen hook, CI eller test fanget opp avvik.
- **Foreslått:**
  - Testen `scripts/test_skills_speiling.py` og workflow-filen `.github/workflows/skills-speiling.yml` sjekker speilingen ved hver push. Dette er prosjektets første CI.
  - I `AGENTS.md` er TODO-en om CI erstattet med en beskrivelse av hva CI kjører. Tallet «214» i fallgruven om linjeskift er fjernet.
  - AV-08 får ny ordlyd i andre del (se AV-08).
  - **Regelen for branch og PR i `AGENTS.md` (Policy):** «Utvidelser av funksjonalitet går i egen branch» erstattes av en menneskelig vurdering.
    - Den enkelte avgjør aktivt om arbeidet skal i branch og PR, ut fra hvor stort det er og hvor mange definerende avgjørelser det inneholder.
    - Avgrensede endringer kan gå rett på `main`. Større endringer, og avgjørelser som binder gruppa, bør gjennomgås av et annet gruppemedlem i en PR.
    - Agenter foreslår, men oppretter ikke branch eller PR uten at brukeren har valgt det.
    - Kvalitetssikringen må kunne spores uansett vei: PR-gjennomgangen, eller commit-meldingen og KI-loggen.
    - **Begrunnelse:** Gruppa stoler på hverandre. En maskinell regel sendte også små endringer til PR. Sensorveiledningen godtar «branches, pull requests, issues eller tilsvarende» og beskrivelser av rettede KI-feil som spor av gjennomgang.
- **Ikke endret:** Første del av AV-08 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-06 – Designtokens, layoutbredde og Story 1.3 (AV-13, AV-14, OP-10)

- **Hvem:** Johannes W. Gaertner, som har vedtatt på vegne av gruppa.
- **Grunnlag:** Antakelsesgjennomgang og beslutningsforslag (Assumption Audit og Architecture Decision Records i `bmad-advanced-elicitation`) av anbefalingen om neste steg. Begge spørsmålene var åpne punkter fra UX-vurderingen samme dag og kom til forfall fordi Story 1.3 er første story som bygger designtokens og appbar. Detaljer: `.logs/johagartnerhimolde/994-2026-11-06-17-05-00-ux-vedtak-og-story-1-3.md`.
- **AV-13 – Skriftstørrelser i `rem`:**
  - Typografitokenene skrives i `rem` med 1rem = 16px, og `px`-verdien fra DESIGN.md står i en kommentar (for eksempel `--font-body: 0.78125rem; /* 12.5px */`). DESIGN.md beholder `px` som kilde.
  - Spacing, kantlinjer, radius, sporing og faste bredder (`login-card` 360px, belastningslinja 110×7px) er i `px`.
  - Ingen komponent bruker rå størrelser utenfor tokenene. Faste mål som 360px og 110×7px blir egne tokens.
  - Tekstbeholdere har ikke fast høyde, slik at teksten ikke klippes når skrifta vokser.
  - Kontroll: manuell test med nettleserens standard skriftstørrelse satt til 20px, dokumentert i storyen som innfører tokenene.
  - Begrunnelse: Tekst på 10,5–12,5px følger da brukerens skriftinnstilling, mens tabelltettheten og skarpe kanter beholdes. Zoom virket allerede med `px`. Forkastet: alt i `px` (ignorerer skriftinnstillingen) og alt i `rem` (spacingen vokser, tabellen mister tettheten, og kanter gir brøkpiksler).
- **AV-14 – Layoutbredde:**
  - Appbaren går over hele bredden. Innholdsflaten får `max-width: 1180px`, `margin-inline: auto` og `padding-inline` lik `content-padding` (22px).
  - `login-card` får `width: min(360px, 100% - 32px)`.
  - Under 1180px ruller brede tabeller vannrett inne i sin egen beholder fram til Story 4.6. Breakpoints og stabling er fortsatt utsatt (OP-02).
  - Begrunnelse: 1180px er bredden på `.browser`-rammen i mockupene (`key-innlogging.html:30–31`), en presentasjonsramme som skyggen DESIGN.md beskriver, og aldri en designbeslutning. Forkastet: fast 1180px (gir vannrett rulling av hele siden) og helt flytende (for brede tabeller på store skjermer).
- **OP-10 – Story 1.3:**
  - Johannes W. Gaertner tar Story 1.3.
  - Anbefalt, ikke tildelt: et annet gruppemedlem kan starte domenedelen av Story 2.1 parallelt, på testdataene fra Story 1.2. Rekkefølgen er fortsatt ikke bindende (OP-06).
  - Avklares i spesifikasjonen for Story 1.3, ikke vedtatt her: (1) hvordan cookien når API-et, med Vite-proxy for `/api` eller CORS med credentials; (2) hvordan sensor får en testbruker fra en ren klone, og hva som skjer når passord- eller nøkkelvariabelen mangler; (3) bibliotek for JWT og passordhashing, sett opp mot det åpne punktet om eksakte versjonslåser; (4) ny brukertabell i skjemaet.
- **Endret:** DESIGN.md (Typography, Layout & Spacing), EXPERIENCE.md (Responsive & Platform), UX-DR1, UX-DR4 og Story 1.3 i `epics.md`.
- **Ikke endret:** OP-02, OP-06 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-06 – OP-10 avklart i spesifikasjonen for Story 1.3

- **Hvem:** Johannes W. Gaertner, i spesifikasjonen `_bmad-output/implementation-artifacts/spec-1-3-innlogging-for-turnusansvarlig.md` (Beslutninger). Implementert på branchen `story-1.3-innlogging` 2026-11-07. KI-logg: `docs/ki-logg/2026-11-06-innlogging.md`.
- **Svarene på de fire spørsmålene:**
  1. Cookien når API-et gjennom Vite-proxy for `/api` til `http://127.0.0.1:8000`. Samme opphav gir `SameSite=Strict` og ingen CORS.
  2. Testbrukeren `kari.vestby` lages av testdatakommandoen. Er `TURNUSHJELPEREN_PASSORD` satt, er passordet personlig (varianten ved innlevering, valgt av den som installerer). Mangler den, lages et tilfeldig testpassord som skrives ut og gjelder til neste kjøring (varianten når gruppa tester). Utløpstiden er 480 minutter når `TURNUSHJELPEREN_JWT_MINUTTER` mangler. En ugyldig verdi stopper API-et.
  3. PyJWT 2.15.1, låst eksakt som de andre pakkene, med HS256. Passordhash med `hashlib.scrypt` fra standardbiblioteket og tilfeldig salt per bruker.
  4. Tabellen `bruker` med `id`, `brukernavn` (unik), `navn`, `passord_hash`, `passord_kilde` og `turnus_id`.
- **Avvik fra epics:** JWT-nøkkelen leses ikke fra miljøet, slik akseptansekravet i epics sa. Den lages tilfeldig (`secrets.token_bytes(32)`) ved hver oppstart og holdes bare i minnet. Begrunnelse: en fast nøkkel gir bare at sesjonen overlever en omstart, og en nøkkel som aldri skrives ned, kan ikke lekke. Konsekvens: alle logges ut når API-et starter på nytt, også ved `--reload`.
- **Endret:** Story 1.3 i `epics.md`, `ARCHITECTURE-SPINE.md` (miljøvariablene og den utsatte beslutningen om utløpstid) og `epic-1-context.md`.
- **Ikke endret:** Eksakte versjonslåser generelt er fortsatt ikke drøftet i gruppa; PyJWT er låst eksakt fordi de andre pakkene er det. De andre AV-, K-, OP- og KS-punktene.

### 2026-11-07 – Fysisk test på macOS/Linux strøket (OP-05)

- **Hvem:** Johannes W. Gaertner, under den manuelle testen av Story 1.3.
- **Beslutning:** Fysisk test på macOS/Linux strykes. Verken sensor eller noen i gruppa har Mac. Koden skrives likevel etter god programmeringsskikk for å virke på tvers av operativsystem, og README beholder kommandoene for macOS/Linux. Regelen står under «Konvensjoner» i `AGENTS.md`.
- **Kontrollert i stedet:** bash-kommandoene for passordvariantene i README er kjørt i Git Bash på Windows 2026-11-07, mot en midlertidig database. `IFS= read -rsp` beholdt mellomrom først og sist i passordet, og innloggingen virket med det. Variant B ga et tilfeldig passord på 12 tegn.
- **Fortsatt åpent i OP-05:** om og når det skal testes fra en ren klone.
- **Endret:** `AGENTS.md`, `README.md`, vurderingsmatrisen, KI-loggen for Story 1.3 og handlingspunktet for PR #3 i `sprint-status.yaml`.
- **Senere:** Begrunnelsen om at ingen i gruppa har Mac, var feil, og testen fra ren klone er gjennomført. Se oppføringen 2026-11-12 under.

### 2026-11-08 – Godkjenning av PR #6 (speiling av skills i CI, AV-08 og regelen for branch og PR)

- **Hvem:** Mithad Kuduz godkjente PR #6 på GitHub 2026-11-08. Han skrev at godkjenningen gjelder begge forslagene, slik PR-beskrivelsen sier. Johannes W. Gaertner, som foreslo endringene, merget PR-en samme dag (`9939cfa`) og registrerte vedtaket.
- **Grunnlag:** Mithad kjørte speilingstesten, og den ga 3 av 3 OK både på branchen og mot `main`. CI-kjøringene var grønne, workflowen har bare `contents: read` og bruker ingen nøkler eller modellkall, og testen feilet i de tre bruddene som var laget med vilje. Konfliktene med `main` ble løst før merge, slik han ba om (`a2a79b1`), og CI-kjøringen [42474560746](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/actions/runs/42474560746) var grønn etterpå.
- **Vedtatt:**
  - Den nye ordlyden i andre del av AV-08 (se AV-08).
  - Regelen for branch og PR i `AGENTS.md` (Policy), slik den står i oppføringen 2026-11-06 over.
  - Speilingstesten og CI-workflowen `.github/workflows/skills-speiling.yml`.
- **Forslag, ikke vedtatt:** Mithad foreslo at CI også kjører backend-testene (`pytest`). Det er ført som åpent punkt i `.logs/johagartnerhimolde/issues.md`.
- **Ikke endret:** Første del av AV-08 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-08 – Backend- og frontendtestene i CI, og CI får ingen hemmeligheter (foreslått, vedtatt 2026-11-08)

- **Hvem:** Foreslått av Mithad Kuduz i gjennomgangen av PR #6, utredet og implementert med Claude Code for Johannes W. Gaertner på branchen `ci-backend-tester` (PR #9). Gjelder når PR-en er godkjent av gruppa.
- **Grunnlag:** Forslaget ble vurdert med pre-mortem, red team og feilmodusanalyse (`bmad-advanced-elicitation`). Største fordel er at CI blir den eneste kjøringen av backend utenfor Windows etter OP-05. Reelle risikoer er at Python-versjonen endrer seg, og at noen senere legger modellnøkkelen inn i CI. Detaljer: `docs/ki-logg/2026-11-08-ci-backend-tester.md`.
- **Foreslått:**
  - Workflowen `.github/workflows/backend-tester.yml` kjører `pytest` i `backend/` ved hver push, med Python 3.12 og nyeste stabile 3.x. Den er adskilt fra speilingstesten, slik at en installasjonsfeil ikke skjuler resultatet av den.
  - Testen mot nyeste 3.x er med fordi en ren lås til 3.12 også er en risiko over tid. Den skjuler versjonsdrift, som da kommer samlet senere. Rød 3.x rettes som vanlig vedlikehold. Presisert av Johannes.
  - **Ny regel i `AGENTS.md` (Policy):** CI får aldri `OPENROUTER_API_KEY` eller andre hemmeligheter, og tester mot KI-porten bruker en falsk OpenRouter.
  - Workflowen `.github/workflows/frontend-tester.yml` kjører `npm ci`, `npm run build` og `npm run test` i `frontend/` med Node 20.19 og nyeste LTS. Anbefalt av Johannes etter at stegene ble målt til ca. 12 s lokalt. `npm run test` har `--if-present` til PR #8 (story 1.4) med testskriptet er merget.
  - **Rød CI blokkerer ikke merge.** `main` får ingen branchebeskyttelse. Den som merger, ser resultatet i PR-en og tar ansvaret. Avgjort av Johannes.
  - CI-avsnittet i `AGENTS.md` sier hva CI ikke dekker, og at rød CI ikke blokkerer merge.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-08 – Godkjenning av PR #9 (backend- og frontendtestene i CI)

- **Hvem:** Mithad Kuduz godkjente PR #9 på GitHub 2026-11-08 og svarte på de tre forslagene i PR-beskrivelsen. Johannes W. Gaertner, som foreslo endringene, merget PR-en samme dag og registrerte vedtaket.
- **Grunnlag:** Mithad kontrollerte at begge workflowene bare har `contents: read`, ingen secrets og ingen modellkall, og at matrisene og cachen er riktige. CI var grønn etter at `main` ble merget inn. Han løste konflikten i denne filen i branchen (`2796fc1`), og begge oppføringene i §11 står uendret.
- **Vedtatt:**
  - Workflowene `.github/workflows/backend-tester.yml` og `.github/workflows/frontend-tester.yml`, slik oppføringen over beskriver dem.
  - Regelen i `AGENTS.md` (Policy) om at CI aldri får `OPENROUTER_API_KEY` eller andre hemmeligheter. Mithad: «enig».
  - Rød CI blokkerer ikke merge, og `main` får ingen branchebeskyttelse. Mithad: «enig. Den som merger, ser resultatet og tar ansvaret.»
  - CI-avsnittet i `AGENTS.md`, som beskriver de tre workflowene.
- **Endret etter godkjenningen, slik Mithad ba om:** `--if-present` er fjernet fra `npm run test` i `frontend-tester.yml`, fordi testskriptet kom med PR #8. Et manglende testskript gir nå rød CI i stedet for å bli hoppet over. README har fått et avsnitt om CI under Tester.
- **Ikke vedtatt, egen sak:** Om laveste Node-versjon skal heves fra 20.19. Mithad: «la det stå. Jeg foreslår at vi tar det som en egen sak.» Behandlet i oppføringen under.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-08 – Laveste Node-versjon løftes fra 20.19 til 22.12

- **Hvem:** Avgjort av Johannes W. Gaertner etter merge av PR #9 (`db8c295`). Gjort rett på `main` etter regelen for branch og PR, fordi endringen er liten og lett å etterprøve. Gruppa kan ta det opp igjen.
- **Grunnlag:** Node 20 gikk ut av vedlikehold i april 2026 og får ikke sikkerhetsrettinger. Å love en versjon uten vedlikehold er en unødvendig risiko. Node 22 har vedlikehold til april 2027, gjennom semesteret og sensuren. 22.12 er laveste 22-versjon Vite 8 støtter (`engines`: `^20.19.0 || >=22.12.0`). Node 24 ble vurdert, men ville tvunget den som har Node 22, til å oppgradere uten at det gir noe for prosjektet.
- **Endret:** README (krav og CI-avsnittet), `AGENTS.md` (Frontend og CI-avsnittet) og CI-matrisen i `.github/workflows/frontend-tester.yml`, som nå tester 22.12 og nyeste LTS.
- **Ikke endret:** `frontend/package.json` har ingen `engines`-felt, og det er ikke lagt til. De andre AV-, K-, OP- og KS-punktene.

---
### 2026-11-08 – Story 1.5 (OP-11)

- **Hvem:** Mithad Kuduz meldte 2026-11-08 at han tar Story 1.5. Det er en melding om ansvar, ikke et gruppevedtak. Gruppa kan si fra hvis noen allerede er i gang.
- **OP-11 – Story 1.5, Vaktoversikt med «Krever handling»:**
  - Mithad Kuduz er ansvarlig.
  - Implementeringen starter etter at PR #8 (Story 1.4, beskyttede flater og utløpt sesjon) er merget, fordi 1.5 bygger på tilgangskontrollen og navigasjonen derfra.
  - Kjent fallgruve: PR #8 korter ned `epic-1-context.md`, og detaljene om Vaktvalg forsvinner. Det gjelder alert-boksen, tabellkolonnene, fotnoten og teksten når ingen vakter krever handling. Ved oppstart av 1.5 lages konteksten på nytt fra planleggingsdokumentene, ellers leser spesifikasjonen EXPERIENCE.md og `mockups/key-vaktvalg.html` direkte.
- **Grunnlag:** `.logs/mithad-kuduz/993-2026-11-08-13-12-18-gjennomgang-pr-8.md`.
- **Ikke endret:** OP-06 (rekkefølgen er fortsatt ikke bindende) og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-11 – Story 2.3 (OP-12)

- **Hvem:** Mithad Kuduz meldte 2026-11-11 at han tar Story 2.3. Det er en melding om ansvar, ikke et gruppevedtak. Gruppa kan si fra hvis noen allerede er i gang.
- **OP-12 – Story 2.3, 11-timersregelen (daglig hvile):**
  - Mithad Kuduz er ansvarlig.
  - Implementeringen starter etter at PR #14 (Story 2.2, kolliderende vakt) er merget. 2.3 legges inn som regel nummer tre i `REGLER` og bruker `Kandidat.vakter` fra 2.2.
  - 2.3 bygger også vinduet per regel og avgrenser datafeilsjekken for Kandidatens vakter til vinduet, etter Johannes' vedtak A5 (alternativ B) i PR #14.
- **Åpent spørsmål som må avklares før start:** Skal en vakt som overlapper Vakten også telle som brudd på 11-timersregelen, eller bare som kolliderende vakt? Fasiten fra Story 1.2 forutsetter at overlapp bare teller som kolliderende vakt. For #4127 er det 7 kolliderende og 4 med elleve-timer. Mithads anbefaling er at overlapp bare teller som kolliderende vakt. Det er da ingen hvileperiode å måle, Ekskludert-boksen (2.5) får ikke to årsaker for samme forhold, og fasiten (AV-07) står seg. Det er ikke vedtatt.
- **Grunnlag:** `.logs/mithad-kuduz/` (gjennomgangen av PR #14) og [modellvalg-stories.md](../modellvalg-stories.md), som anbefaler Opus for 2.3.
- **Ikke endret:** OP-06 (rekkefølgen er fortsatt ikke bindende) og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-11 – Godkjenning av PR #13 (Story 2.1): datafeilformen og AGENTS.md

- **Hvem:** Johannes W. Gaertner godkjente PR #13 på vegne av gruppa og merget den 2026-11-11 (`bdfd1a4`). Et annet gruppemedlem går gjennom PR-en i etterkant, slik det ble gjort for PR #11. Johannes avgjorde datafeilformen da spesifikasjonen ble godkjent.
- **Grunnlag:**
  - Tre uavhengige gjennomgangsagenter gikk gjennom koden. Funnene står i Review Triage Log i [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-2-1-gyldige-kandidater-filtrert-pa-kompetanse-minstekrav.md).
  - Johannes gjorde nettleserkontrollen manuelt.
  - 229 backendtester og 26 frontendtester bestod, og CI var grønn.
  - KI-loggen er [2026-11-11-kompetanse-minstekrav.md](../ki-logg/2026-11-11-kompetanse-minstekrav.md).
- **Vedtatt:**
  - **Datafeilformen (P-08, AD-4):** når kandidatvurderingen stopper med datafeil, svarer API-et 200 med `status: "datafeil"`, `kode: "mangler_turnusgrunnlag"` og `datagrense` (ISO 8601 med offset), uten kandidatliste. Feilformen `{kode, melding}` er uendret. Datafeilen holdes atskilt fra `ingen_gyldige_kandidater`, og valget binder story 2.6. Det er også ført inn i P-08/P-09-presiseringen under AD-4 i `ARCHITECTURE-SPINE.md`.
  - **Datagrensen i 2.1** er `turnus.periode_slutt` (05.10.2026 kl. 00:00 i seeden). Story 2.3 og 2.4 utvider sjekken til nabovakter og hele uker og avgjør da hvor historikken starter.
  - **`AGENTS.md`** (AV-08), endret 2026-11-11 på oppdrag fra Johannes:
    - Prosjektbeskrivelsen sier ikke lenger «ingen domenelogikk ennå». Den nevner nå domenekjernen i `backend/domene/`.
    - Testavsnittet for backend nevner nå `tester/regelmotor/` og arkitekturtesten med import-linter.
- **Ikke vedtatt, egen sak:** At overlappende vakter bare teller som kolliderende vakt og ikke under 11-timersregelen, er en tolkning fra testhjelperne i Story 1.2. Gruppa må avklare det før Story 2.3.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-11 – PR #14 (Story 2.2): hvor mye historikk datafeilsjekken skal dekke

- **Hvem:** Johannes W. Gaertner vedtok på vegne av gruppa 2026-11-11, etter at Opus-gjennomgangen av story 2.2 (funn A5) løftet spørsmålet. Valget ble lagt fram i PR #14.
- **Spørsmål:** Skal én ugyldig tildelt vakt hos én Ansatt gi datafeil for alle kandidatlister, også når vakten ligger langt unna og ikke kan påvirke noen regel? P-08 sier at vurderingen stoppes når *nødvendig* grunnlag er ukjent eller ugyldig.
- **Vedtatt (alternativ B):** Datafeilsjekken for Kandidatens vakter gjelder bare vakter som kan påvirke reglene, det vil si vakter innenfor et vindu rundt Vakten som hver regel definerer. Det gjelder overlapp for kolliderende vakt, ±11 t for 11-timersregelen og hele berørte kalenderuker for 35-timersregelen. Ugyldig historikk innenfor vinduet er fortsatt ikke fri tid og gir datafeil.
- **Gjennomføring:** Story 2.3 bygger vinduet og retter datafeilsjekken, med grensetester. Story 2.2 beholder inntil da at all tildelt historikk valideres (alternativ A). Det er strengere enn vedtaket, og gir aldri en falsk Gyldig kandidat.
- **Ikke endret:** Selve P-08 (ukjent historikk er ikke fri), datafeilformen og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-11 – Story 2.3 (OP-12): beslutning 1A og 2A, og vakter ved periodeslutt

- **Hvem:** Mithad Kuduz avgjorde 2026-11-11 de to spørsmålene som sto åpne før Story 2.3, som eier av storyen (OP-12). Det er avgjørelser i storyen, ikke gruppevedtak. Gruppa kan ta dem opp igjen.
- **Godkjent i PR #15:** Johannes W. Gaertner godkjente 1A og håndteringen av vakter ved periodeslutt ved gjennomgangen og mergen av [PR #15](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/pull/15) 2026-11-11 (`eecebd0`). Det er godkjenning fra et annet gruppemedlem, ikke et vedtak i hele gruppa.
- **1A – Overlapp og 11 t:** En egen vakt som overlapper Vakten, teller bare som kolliderende vakt. 11-timersregelen ser bare på vakter som ikke overlapper, og nærmeste slutt før og nærmeste start etter avgjør, som testhjelperen `bryter_elleve_timer` fra Story 1.2. Hver Ansatt får én årsak for samme forhold, og fasiten (AV-07) står seg. Dette svarer på det åpne spørsmålet under «Story 2.3 (OP-12)» over.
- **2A – Historikkstart:** Datadekningen starter ved `turnus.periode_start − 672 t` (24.08.2026 kl. 00:00 i seeden), samme vindu som ulempemålingen i AV-09. Adapteren beregner verdien i UTC, og skjemaet endres ikke.
- **Vakter ved periodeslutt (gjennomføring av P-08):** Med vinduet `[start − 11 t, slutt + 11 t)` gir alle vakter som slutter etter 04.10 kl. 13:00, datafeil, fordi `slutt + 11 t` havner etter datagrensen 05.10 kl. 00:00. Det gjelder #4261–#4265. Dette er gjennomføringsregelen i P-08, vedtatt av gruppa 2026-11-09: appen viser datafeil og at grunnlaget slutter 05.10, uten kandidatliste. Det er ingen avgjørelse i storyen. P-08 sier uttrykkelig at regelen ikke opphever KS-04, og KS-04 står uendret: #4127 og #4189 ligger fortsatt innenfor dekningen. Ragnhild Sætren kontrollerte det manuelt 2026-11-11, og #4261 i en kopi av databasen viste datafeil og datagrensen.
- **Rettet 2026-11-11:** PR #15 kalte dette en «endring mot KS-04» og la henvisninger inn i KS-04-raden og sammendraget for PR #5. Ragnhild Sætren rettet dette etter avtale med Johannes W. Gaertner og Mithad Kuduz, fordi P-08 allerede avgjør saken og ikke endrer KS-04.
- **Kjente begrensninger, godtatt av Mithad 2026-11-11:** `datagrense` i datafeilsvaret er `turnus.periode_slutt` også når det er historikkstarten som ikke holder, og en egen vakt som starter før historikkstarten og slutter etter den, regnes som kjent data. Ingen vakt i perioden treffer den nedre grensen.
- **Grunnlag:** [spesifikasjonen for Story 2.3](../../_bmad-output/implementation-artifacts/spec-2-3-filtrere-pa-11-timersregelen-daglig-hvile.md) og [KI-loggen](../ki-logg/2026-11-11-11-timersregelen.md).
- **Ikke endret:** Vedtak A5 og P-08 (gjennomført, ikke endret), KS-04, datafeilformen og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-12 – Story 3.1 (OP-13), parallelt med Story 2.4

- **Hvem:** Johannes W. Gaertner meldte 2026-11-12 at han tar Story 3.1. Det er en melding om ansvar, ikke et gruppevedtak. Gruppa kan si fra hvis noen allerede er i gang.
- **OP-13 – Story 3.1, Velge kandidat og se godkjenningsflaten:**
  - Johannes W. Gaertner er ansvarlig. Arbeidet skjer på branchen `story-3.1-godkjenningsflaten` og går til PR, fordi storyen innfører et nytt endepunkt og en ny flate som Story 3.2 bygger videre på (AD-5).
  - Storyen startes før Story 2.4 er ferdig. Rekkefølgen er ikke bindende (OP-06), og Epic 3 er «ikke blokkert» i epics. 3.1 bruker listen over gyldige kandidater slik regelmotoren gir den, uansett hvor mange regler som finnes.
  - Tester bruker kandidater som er gyldige også etter 2.4, for eksempel Jonas Bakke for #4127. Anders Strand faller ut av #4127 med 35-timersregelen. Testen for en utelukket Ansatt bindes ikke til én bestemt regel.
  - 3.1 og 2.4 endrer begge `frontend/src/komponenter/Kandidatflate.tsx` og `frontend/src/tekster.ts`. Endringene i 3.1 holdes små der, og den som merger sist, løser konflikten.
- **Merknad til Story 2.4:** Spesifikasjonen for 2.4 kalte først Ragnhild Sætrens avgjørelser A og B «OP-12», som er Mithad Kuduz' melding for Story 2.3. Ragnhild rettet det til OP-14 2026-11-12 (`d6c716a`), se seksjonen for Story 2.4 (OP-14). Merknaden er oppdatert 2026-11-14, da `main` med Story 2.4 ble tatt inn i branchen for 3.1.
- **Rettet 2026-11-14:** Den regeluavhengige 404-testen krevde at #4189 hadde minst én Gyldig kandidat. Med 35-timersregelen har #4189 ingen, så testen feilet etter at 2.4 ble merget. Ragnhild Sætren fant det i gjennomgangen av [PR #16](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/pull/16) 2026-11-12. Testen krever nå en ikke-tom liste bare for #4127, og for #4189 kontrollerer den at alle Ansatte gir 404 når listen er tom.
- **Grunnlag:** [epics.md, Epic 3](../../_bmad-output/planning-artifacts/epics.md) og [modellvalg-stories.md](../modellvalg-stories.md), som anbefaler Sonnet for 3.1. Johannes valgte å bygge med Opus.
- **Ikke endret:** OP-06 (rekkefølgen er fortsatt ikke bindende) og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-13 – Story 2.5 (OP-15)

- **Hvem:** Mithad Kuduz meldte 2026-11-13 at han tar Story 2.5. Det er en melding om ansvar, ikke et gruppevedtak. Gruppa kan si fra hvis noen allerede er i gang.
- **OP-15 – Story 2.5, Ekskludert-boks med oppsummering av utelukkelser:**
  - Mithad Kuduz er ansvarlig.
  - Implementeringen starter fra `main` etter at story 2.4 (PR #17) er merget. Alle fire harde reglene er nå på plass.
  - Bygges med Claude Sonnet 5, etter anbefalingen i `docs/modellvalg-stories.md` (UI over regelmotorens ferdige resultat).
  - Kjent avvik fra §11-vedtaket om Story 2.4: beslutning A der lar en overlappende vakt telle som brudd på både kollisjon og 35-timersregelen. Oppsummeringen i 2.5 må telle en Ansatt riktig selv om vedkommende har flere årsaker (epics, story 2.5).
- **Grunnlag:** `docs/modellvalg-stories.md` og epics, story 2.5.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-14 – Komponenttester for frontend (OP-16)

- **Hvem:** Johannes W. Gaertner avgjorde valgene 2026-11-14, etter et prøveoppsett i samme økt ([handoff](../../_bmad-output/implementation-artifacts/handoff-frontendtesting-2026-11-14.md)). Arbeidet binder hele gruppa (nytt felles oppsett og ny testkonvensjon), så det går i branchen `frontend-komponenttester` med PR. Hvem som gjennomgår PR-en, avklares når den opprettes.
- **Bakgrunn:** Ingen frontendtest rendret en komponent. Tilstander, knapper og ruter ble kontrollert for hånd i nettleseren i hver story, og feil ble funnet sent, ofte i PR-gjennomgang. Fem punkter i `deferred-work.md` og spesifikasjonen for 2.5 var utsatt av denne grunnen.
- **Vedtatt:**
  - jsdom 28.1.0, ikke happy-dom. jsdom 29 krever Node ^22.13.0, og 30 og 31 krever ^22.22.2. 28.x er derfor siste jsdom som støtter Node 22.12, som vi lover.
  - De 48 eksisterende testene blir værende i `node:test`. `npm run test` kjører `node --test` og deretter `vitest run`, så CI og README får ingen ny kommando.
  - Alle fem utsatte punkter (1.5, 2.1, 2.4, 2.5 og 3.1) dekkes, og hver test er vist å kunne feile med en mutasjon.
  - Testoversikten og den manuelle sjekklisten ligger i én fil, [`docs/testing.md`](../testing.md).
  - **Manuell kontroll (alternativ A):** flyter som dekkes av komponenttester trenger ikke samme manuelle kontroll. «Manual checks» i nye spesifikasjoner tar med relevante punkter fra sjekklisten i `docs/testing.md` og målrettet kontroll av flyter som ennå ikke har en komponenttest. De 12 testene i `frontend/tester/komponenter/` dekker de fem utsatte punktene; nye eller endrede flyter må få egne tester. Et `persistent_facts`-punkt i `_bmad/custom/bmad-build.toml` sier dette til `bmad-build`.
- **Gjennomføring:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-frontend-komponenttester.md) og [KI-loggen](../ki-logg/2026-11-14-komponenttester.md) med mutasjonstabellen.
- **Presisering ved PR-gjennomgang:** De 12 testene dekker flytene som er listet i `docs/testing.md`, ikke alle koblinger i appen. Nye eller endrede flyter får egne komponenttester. Hvis en flyt ennå ikke er testet automatisk, dokumenteres en målrettet manuell kontroll som et åpent punkt. AV-17s smale datamaskinvinduer brukes i den visuelle sjekklisten; 360 px er en valgfri regresjonskontroll, ikke et mobilkrav i v1.
- **Endret:** `frontend/package.json` og `package-lock.json`, `vitest.config.ts`, `tsconfig.test.json`, `frontend/tester/komponenter/`, `docs/testing.md`, README, AGENTS.md, Testing-raden i ARCHITECTURE-SPINE, `deferred-work.md`, vurderingsmatrisen, `docs/modellvalg-stories.md` og `_bmad/custom/bmad-build.toml`.
- **Vite 8.3.1 oppgraderes ikke (Johannes, 2026-11-14):** `npm audit` melder én høy sårbarhet i Vite 8.3.1, rettet i 8.3.8. Den samler seks varsler, og alle gjelder bare utviklingsserveren. Det som gjelder oss, er `launch-editor` på Windows mens `npm run dev` kjører lokalt. Risikoen er lav, og serveren kjører bare lokalt, så gruppa oppgraderer bevisst ikke nå. Vurderingen står i `deferred-work.md`. Tas opp igjen hvis serveren eksponeres med `--host`, eller hvis det kommer et nytt varsel.
- **Ikke endret:** Komponentene i `frontend/src/`, CI-workflowen og punktet fra 1.3 om at `FEILTEKSTER` skal stemme med backend, som står igjen i `deferred-work.md`. De andre AV-, K-, OP- og KS-punktene er heller ikke endret.

### 2026-11-12 – Story 2.4 (OP-14): 35-timersregelen, uke som vindu og beslutning A og B

- **Hvem:** Ragnhild Sætren tar Story 2.4 (OP-14) og avgjorde 2026-11-11 de to spørsmålene i spesifikasjonen, som eier av storyen. Det er avgjørelser i storyen, ikke gruppevedtak. Gruppa kan ta dem opp igjen. Implementert 2026-11-12 på branchen `story-2.4-trettifem-timer`. PR-gjennomgang gjenstår.
- **A – Overlapp og 35 t:** En egen vakt som overlapper Vakten, telles med i unionen når fria i uka regnes ut, som fasithjelperen `bryter_trettifem_timer` fra Story 1.2. En Kandidat med kolliderende vakt kan da også få «35-timersregelen». Det skiller seg fra 1A for 11 t, men følger fasiten (AV-07). Seeden har ingen slike tilfeller.
- **B – Tom liste før 2.6:** Når listen er tom, viser flaten «Ingen gyldige kandidater for denne vakten.» i `meta`-stil, uten ikon og uten `danger`. API-et er uendret (`status: "ok"`, tom liste). Story 2.6 erstatter teksten med tomtilstanden og API-statusen (P-11).
- **AV-04:** Grensetestene for 35 t finnes nå: 35:00 og 34:59, ukeskiftet, Vakt som slutter mandag 00:00, fri over ukeskiftet og begge sommertidsskiftene (167 og 169 timer).
- **Vedtak A5 gjennomført for 2.4:** Vinduet for 35-timersregelen er hele berørte kalenderuker, `[mandag i første berørte uke, mandag etter siste berørte uke)` i UTC.
- **P-08 gjennomført for 2.4:** Merknaden `[ASSUMPTION]` i story 2.4 i epics («testdataene dekker hele kalenderuker») er erstattet av datafeil: ligger en berørt uke utenfor `[historikkstart, datagrense]`, stoppes vurderingen med datafeil. Uka for #4189 slutter nøyaktig på datagrensen 05.10 kl. 00:00 og er gyldig. KS-04 står uendret. Planleggingsdokumentene er ikke endret, så merknaden står fortsatt i epics.
- **Rettet henvisning:** Spesifikasjonen for Story 2.4 oppga beslutningene som «OP-12». OP-12 er Mithads Story 2.3. Riktig er OP-14, og Ragnhild rettet det i den frosne delen av spesifikasjonen 2026-11-12.
- **Grunnlag:** [spesifikasjonen for Story 2.4](../../_bmad-output/implementation-artifacts/spec-2-4-filtrere-pa-35-timersregelen-ukentlig-fri.md) og [KI-loggen](../ki-logg/2026-11-11-35-timersregelen.md).
- **Ikke endret:** 1A for 11 t, vedtak A5 og P-08 (gjennomført, ikke endret), KS-04, datafeilformen og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-12 – Test på macOS og fra ren klone (OP-05)

- **Hvem:** Ragnhild Sætren, på egen Mac.
- **Rettet grunnlag:** Oppføringen 2026-11-07 sier at verken sensor eller noen i gruppa har Mac. Det stemmer ikke for gruppa: Ragnhild har Mac. Den historiske oppføringen står, men begrunnelsen gjelder bare sensor.
- **Test på macOS 2026-11-11:** mot `main` på `f218810`, med Python 3.15.2 og nytt Python-miljø og `node_modules`, men ikke fra ren klone. `pytest` 275 av 275 bestått, `npm test` 26 av 26 bestått, `npm run build` uten feil, og manuell akseptansetest av Story 1.6 i nettleseren. Se [nettleserkontrollen for Story 1.6](../ki-logg/2026-11-09-vaktdetaljer-nettleserkontroll.md).
- **Test fra ren klone 2026-11-12:** ny klone fra GitHub i en egen mappe, på `a289598`, med Python 3.12.14 (laveste versjon vi lover) og Node 26.8.1. Fulgte stegene i README for macOS:
  - `pip install -r requirements-dev.txt` virket.
  - `pytest` 337 av 337 bestått.
  - Testdatakommandoen lagde 1 turnus, 25 ansatte, 506 vakter (166 i perioden, 340 i historikken) og brukeren `kari.vestby` med tilfeldig testpassord.
  - `npm install` virket, `npm run test` 26 av 26 bestått, og `npm run build` (typesjekk og Vite) gikk gjennom.
  - Innlogging som `kari.vestby` og Vaktvalg virket i nettleseren.
  - `git status` var ren etter kjøringen.
- **Konsekvens:** Det som sto åpent i OP-05 etter 07.11, test fra ren klone, er gjennomført, og appen er testet på macOS. Linux kjøres bare i CI. Fysisk test skjer fortsatt først og fremst på Windows, fordi sensor ikke har Mac.
- **Endret:** OP-05 i tabellen og i §5, raden for OP-05 i §8.4, `AGENTS.md`, `README.md` og vurderingsmatrisen.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-12 – K-01 løst og OP-09 bortfalt (PR #4)

- **Hvem:** Registrert av Ragnhild Sætren, som er ansvarlig for oppfølging av PR #4 (OP-07). Statusendringene registrerer det som skjedde 02.11. De er ingen nye vedtak.
- **K-01 – Løst 2026-11-02:** Funnet kom fra Mithad Kuduz' gjennomgang av PR #4 30.10. Visningseksempelet «136 p» med «kveld 22 t · helg 21 t · natt 29 t» gikk ikke opp: det gir 151. Det er byttet til profil E, regnet med `scripts/ulempe_regneeksempler.py`: 182 p = kveld 16 t · helg 32 t · natt 34 t (16 + 2 × 32 + 3 × 34). Rettet i `1a7ad04` 2026-11-02 kl. 21:45, før merge av PR #4. Kilder:
  - UX-DR28 og Story 4.7 i `epics.md`, og `DESIGN.md` (Ulempeindikator), har det nye eksempelet. «136» finnes ikke lenger i planleggingsdokumentene.
  - [KI-loggen for ÅB-3](../ki-logg/2026-11-02-ab-3-ulempebelastning.md) og PRD-ens `.memlog.md` beskriver rettingen.
  - Referatet ble skrevet etter rettingen (`07dc80a`, kl. 23:29), men gjenga statusen fra møtet. Derfor sto K-01 som åpent.
- **OP-09 – Bortfalt 2026-11-02:** Punktet gjaldt frist for ny review av PR #4. Ragnhild Sætren merget PR #4 2026-11-02 kl. 21:51 (`7eabb81`). Mithads gjennomgang 30.10 var før rettingen, og GitHub har ingen registrert review etter den. KS-01 tillot merge med åpne K-punkter. Det fantes ingen frist å avtale etter merge, men en ny review av rettingen er ikke gjort.
- **Endret:** K-01 og OP-09 i tabellen, i §4 og §5, og raden for OP-09 i §8.4.
- **Ikke endret:** KS-01, raden for PR #4 i §7 og kontrollen av K-punktene i §8. De gjengir beslutningene fra møtet. K-02, K-04, K-06 og de andre AV-, K-, OP- og KS-punktene er heller ikke endret.

### 2026-11-14 – Mobil og nettbrett er v2; smale nettleservinduer gjelder i v1 (AV-17)

- **Hvem:** Johannes W. Gaertner, Mithad Kuduz og Ragnhild Sætren, 2026-11-14. Registrert av Johannes. Kim O. Skinstad er ikke oppgitt som deltaker. AV-16 gjør hele gruppa til beslutningseier, så Kim kan ta vedtaket opp igjen ved uenighet.
- **AV-17 – Beslutning:**
  - Alt som gjelder mobil og nettbrett, er v2. Det bygges ingen egne visninger, breakpoints eller stablede kort for telefon eller nettbrett i v1.
  - V1 skal fungere godt i smale nettleservinduer og når vinduet endrer størrelse. Eksempler: en skjerm på høykant, eller flere nettleservinduer side om side.
  - AV-14 gjelder fortsatt ved alle bredder: siden som helhet ruller ikke vannrett, og brede tabeller ruller i sin egen beholder.
- **Begrunnelse:** Appen kjører lokalt og krever en datamaskin. Det finnes ingen hosting (arkitektur § Deferred), så en telefon eller et nettbrett når ikke appen i v1. Det relevante smale tilfellet er et smalt vindu på en datamaskin, også for sensor.
- **Konsekvens for Story 4.6:** Storien skrives om fra nettbrett og mobil til smale nettleservinduer. Forslaget om nettbrettrader og mobilkort i EXPERIENCE.md blir et innspill til v2, ikke et v1-krav. Kontrollbreddene i storien (1080, 960 og 680 px) er avledet fra eksemplene over og kan justeres i spesifikasjonen.
- **Ikke endret:** P-13s oppgavebaserte forståelsestest (én testperson, ett operativsystem og én skjermflate) gjelder fortsatt og er ikke utført. AV-14, UX-DR24 og tilgjengelighetsgulvet er uendret.
- **Endret:** OP-02, AV-16 og P-13-raden i §12 (pekere hit), raden for OP-02 i §8.4, `epic-2-context.md`, PRD §8 og §10, EXPERIENCE.md (Foundation, Responsive & Platform og UJ-1), DESIGN.md (Bredde), arkitektur § Deferred, ÅB-7, UX-DR25, UX-DR26, Story 4.6 og 4.7 i `epics.md`, handlingspunktet i `sprint-status.yaml` og vurderingsmatrisen.

### 2026-11-15 – Kostnad som `float` i rangeringen (story 4.4)

- **Hvem:** Johannes W. Gaertner, på vegne av gruppa, 2026-11-15, under gjennomgangen av PR #28 (story 4.3).
- **Beslutning:** Story 4.4 rangerer på kostnaden som `float`, ikke `Decimal`. `beregn_kostnad` regner fortsatt i `Decimal` uten avrunding underveis (P-01–P-03), og API-et leverer `float`.
- **Begrunnelse:** Ryddigere kode. Ulempescoren fra 4.7 er allerede `float`, og Python kan ikke blande `Decimal` og `float` i regnestykker. `Decimal` gir ingen praktisk fordel senere.
- **Merknad til 4.4, ikke vedtatt:** Lik totalscore skal avgjøres av stigende ansatt-ID på uavrundet verdi (AV-05, K-03). Med min–maks-poeng kan to matematisk like totaler skille seg i siste siffer, både med `float` og med `Decimal`. Eksempel: `[0, 0, 0, 42,857…]` gir 10.714285714285714, og `[0, 14,286…, 28,571…, 14,286…]` gir 10.714285714285715. Spesifikasjonen for 4.4 bør si hvordan likhet sjekkes.
- **Berørte filer:** `epics.md` (story 4.4).

### 2026-11-15 – Faktarettelser i AGENTS.md (AV-08)

- **Hvem:** Ragnhild Sætren, med Claude, 2026-11-15, før story 4.2. Det er rettelser av utdatert status, ikke et nytt vedtak eller et nytt punkt.
- **Rettet:**
  - Innledningen sa «planlagt stack» og at regelmotoren hadde «den første harde regelen». Den beskriver nå stacken som bygget, story 1.1–1.6, 2.1–2.6, 3.1, 3.2, 4.1 og 4.7 som ferdige, alle fire harde regler, timer i perioden og ulempebelastning, og at rangering og KI-laget ikke er bygget ennå.
  - Regelen om underagenter sa «Ikke drøftet i gruppa ennå». Den viser nå til godkjenningen 2026-11-04 (OP-04, se PR #5 over). Selve regelen er uendret.
  - «446 av 455 sporede filer» er erstattet med «godt over halvparten av de sporede filene», fordi tallet endrer seg ved hver commit. På rettetidspunktet var det 451 av 843.
- **Ikke endret:** Regler, krav og policy i AGENTS.md, og alle AV-, K-, OP- og KS-punkter. `docs/ki-logg/README.md` har samme utdaterte tall (446 rammeverksfiler) og `deferred-work.md` har to åpne funn om den første harde regelen. Begge er ikke rørt og tas opp separat.

### 2026-11-15 – Lik totalscore avgjøres med eksakt `Fraction` (story 4.4)

- **Hvem:** Johannes W. Gaertner, på vegne av gruppa, 2026-11-15, da han godkjente spesifikasjonen for story 4.4. Merknaden «Merknad til 4.4, ikke vedtatt» under «Kostnad som `float` i rangeringen» over står som historikk.
- **Beslutning:** Faktorpoeng og totalscore regnes eksakt med `fractions.Fraction` fra `float`-verdiene. Lik betyr eksakt lik `Fraction`, uten toleranse. Da sorteres det på stigende ansatt-ID (AV-05, K-03). Verdiene gjøres om til `float` først i porten `RangertKandidat`.
- **Begrunnelse:** `Fraction(float)` er eksakt for verdien `float` faktisk har. Min–maks og vekter som brøk (2/5, 1/5, 3/20, 1/4) gir da nøyaktig like summer for matematisk like totaler, som i eksempelet med 75/7. To alternativer er forkastet: `round(total, 9)` i sorteringsnøkkelen kan skille like verdier ved en avrundingsgrense, og `math.isclose` er ikke transitiv.
- **Berørte filer:** [spesifikasjonen for story 4.4](../../_bmad-output/implementation-artifacts/spec-4-4-rangering-av-gyldige-kandidater.md), `backend/domene/regelmotor/rangering.py`, `backend/domene/porter/rangering.py`, `backend/tester/regelmotor/test_rangering.py` og `epic-4-context.md`.
- **Ikke endret:** AV-05, K-03 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-15 – Statuslinjen i AGENTS.md etter story 4.4 (AV-08)

- **Hvem:** Claude, som del av implementeringen av story 4.4. Spesifikasjonen, godkjent av Johannes W. Gaertner 2026-11-15, ber om oppdatert statuslinje. Endringen gjennomgås i PR-en for story 4.4. Det er en rettelse av status, ikke et nytt vedtak.
- **Rettet:** Innledningen i AGENTS.md sier nå at 4.2 og 4.3 er ferdige, at 4.4 er implementert og til gjennomgang, og at regelmotoren også har timebelastning, kostnad og rangeringen med porten `RangertKandidat`. Preferansene får midlertidig 50 poeng til epic 5 (P-05).
- **Ikke endret:** Regler, krav og policy i AGENTS.md, og alle AV-, K-, OP- og KS-punkter.

### 2026-11-16 – Porttyper som frosne dataklasser (AV-18, story 4.4)

- **Status:** Vedtatt ved godkjenning av PR #29 den 16.11.2026 (Ragnhild Sætren), gjennom gruppas vanlige PR-prosess der ett medlem gjennomgår og godkjenner på vegne av gruppa. Arkitekturvalget bygger på tidligere beslutning og implementasjon. Krever ingen separat gruppegodkjenning.
- **Hvem:** Ragnhild Sætren dokumenterte avviket og godkjente PR #29, som er Johannes W. Gaertners implementasjon. PR-en ble merget 2026-11-16 (`908ab83`). Slik er gruppas vanlige praksis: ett medlem gjennomgår og godkjenner på vegne av gruppa (som ved PR #5 og AV-13/AV-14). Implementasjonen følger presedensen fra story 2.5 (`UtelukkelsesOppsummering`).
- **Planlagt:** Arkitekturen (AD-1, `ARCHITECTURE-SPINE.md`) og epics sa at portene i `domene/porter` er Pydantic-modeller. Akseptansekriteriet i story 5.1 sier at `TolketPreferanse` valideres «mot Pydantic-modellen i `domene/porter`».
- **Implementert:** `RangertKandidat` og `TolketPreferanse` er frosne dataklasser (`@dataclass(frozen=True)`) uten logikk. `adaptere/api` gjør dem om til Pydantic-svar. `adaptere/ki` validerer KI-svar mot JSON-skjemaet og kategorilisten `PREFERANSEPOENG` før en `TolketPreferanse` lages, og `adaptere/lagring` validerer en lagret verdi ved lesing.
- **Begrunnelse:** Presedensen fra story 2.5 holder domenekjernen fri for rammeverk (AD-1, AD-2) og gir samme garanti som Pydantic: bare gyldige verdier kommer inn i porten, og bare `domene/regelmotor` lager `RangertKandidat`.
- **Opprinnelig kriterium beholdes:** Akseptansekriteriet i story 5.1 er ikke omskrevet. Avviket er dokumentert i stedet, så det står hva som var planlagt, hva som er implementert og hvorfor. Den daterte merknaden under story 5.1 i `epics.md` og rettelsen i `epic-5-context.md` hører til PR #30 og føres av den som arbeider med den branchen.
- **Berørte filer:** `ARCHITECTURE-SPINE.md` og `ARKITEKTUR-FORKLARING.md` i arkitekturmappen, `epics.md` (AD-1-listen, ikke akseptansekriteriene), `epic-4-context.md` og `docs/ki-logg/2026-11-15-rangering.md`.
- **Ikke endret:** Akseptansekriteriene i `epics.md`, koden, AD-1, AD-2, AV-05, K-04 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-16 – Story 4.4 er ferdig; statuslinjen i AGENTS.md og sprintstatus (AV-08)

- **Hvem:** Claude, på oppdrag fra Ragnhild Sætren etter at PR #29 var godkjent og merget (`908ab83`). Det er en rettelse av status, ikke et nytt vedtak.
- **Rettet:** Innledningen i AGENTS.md sier nå at story 1.1–1.6, 2.1–2.6, 3.1, 3.2, 4.1–4.4 og 4.7 er ferdige, og setningen om at 4.4 er «til gjennomgang» er fjernet. `sprint-status.yaml` har 4.4 som `done`. Funnet B11 i `deferred-work.md` er markert som løst.
- **Ikke endret:** Regler, krav og policy i AGENTS.md, og alle AV-, K-, OP- og KS-punkter. AV-18 krever ingen separat gruppegodkjenning. P-08/KS-04 står åpent i sprintstatus og blokkerte ikke 4.4.

---

**Dokumentvedlikehold:** Endre status til «Vedtatt», «Utsatt» eller «Løst» for et åpent punkt **bare etter faktisk avklaring**, med dato, beslutning og kilde/henvisning. Behold opprinnelig beslutnings-ID for sporbarhet. Nye punkter gis nye ID-er uten å omskrive historiske vedtak.

### 2026-11-16 – Feilregler for preferansetolkning (AV-19, P-05/OP-03, story 5.1)

- **Status:** Vedtatt av Ragnhild Sætren på vegne av gruppa 2026-11-16, etter gruppas praksis om å stole på hverandres faglige vurderinger. Verdiene er Mithad Kuduz' forslag i PR #30 (2026-11-16), som Ragnhild anser som avklart i gruppa. Det er ikke holdt en egen godkjenningsrunde, og det kreves ingen (som for AV-18).
- **Planlagt:** P-05 vedtok 2026-11-09 avgrensede automatiske forsøk og egen vente-/feilstatus, men lot ventetrinn, antall forsøk, tidsbudsjett, startpunkt for målingen og sluttstatus stå åpne til før story 5.1 (OP-03, PRD §8).
- **Vedtatt:**
  - **5xx og nettverksfeil:** 3 nye forsøk (4 kall) etter 2, 4 og 8 s.
  - **429:** teller ikke mot de tre forsøkene. Adapteren venter til `X-RateLimit-Reset` (epoke-ms), men minst 1 s. Kan ikke tidspunktet leses, venter den 60 s.
  - **Tidsbudsjett:** all venting for én tekst (også i begrenseren og ved 429) er begrenset til 90 s, målt med monoton klokke fra første forsøk på å få plass i begrenseren. Tidsavbrudd per kall er det minste av 45 s og gjenstående budsjett.
  - **Ingen nye forsøk:** 402, andre 4xx og svar som ikke følger formatet. 3xx og andre uventede statuser lagres som feiltypen `4xx`.
  - **Sluttstatus:** `kunne_ikke_tolkes`, med feiltypen (`429`, `5xx`, `nettverk`, `4xx`, `ubrukelig` eller `tidsbudsjett`) i en egen kolonne. Preferansen får midlertidig 50 poeng, og en feil utelukker aldri Kandidaten. Feilede tekster prøves på nytt ved neste oppstart.
- **Begrunnelse:** Trinnene 2, 4 og 8 s og budsjettet på 90 s er samme størrelser som AD-7 bruker for Avveining, men gjelder her tolkningen uten å gjøre Avveiningens `avveining_feilet` til tolkningens kontrakt. 429 telles ikke som feil fordi det er regulering, ikke en tjenestefeil, og gruppekontoen har en grense på 20 kall per minutt (AD-7). Minst 1 s og 60 s uten lesbar reset hindrer at gjentatte kall bruker opp vinduet på 18 per minutt (`docs/ki-logg/2026-10-16-robusthet-luna.md`).
- **Verdiene står som konstanter** i `backend/adaptere/ki/openrouter.py` og er endret med én linje hvis gruppa ombestemmer seg.
- **Ikke en del av vedtaket:** brukerutløst nytt forsøk («Prøv igjen»-knapp og endepunkt). Det er utsatt i `deferred-work.md`, og story 5.1 kan ikke settes `done` før det er levert eller gruppa godtar utsettelsen. Konstanten til Avveining (story 5.3) er ikke vedtatt her.
- **Kontrollert:** 671 backendtester, alle med falsk transport og klokke. Live-kontroll mot OpenRouter 2026-11-16: 19 av 19 tolket uten feil, så feilreglene (5xx, 429, tidsbudsjett) er bare testet mot falsk transport og ikke mot ekte feil.
- **Samordnet:** `epics.md` (story 5.1), `ARCHITECTURE-SPINE.md`, PRD §8 og FR-10, README og `deferred-work.md`. Kommentaren i `openrouter.py` som kaller verdiene «forslag, ikke gruppevedtak» er ikke endret (kode).
- **Ikke endret:** Koden, spesifikasjonen for 5.1 (frosset), P-05, AD-7 og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-16 – Story 5.1 forblir `in-progress`; «Prøv igjen» er utsatt (AV-08)

- **Hvem:** Claude, på oppdrag fra Ragnhild Sætren ved gjennomgangen av PR #30. Det er en statusbeslutning om utsettelsen som allerede er dokumentert i `deferred-work.md`, ikke et nytt vedtak om kravet.
- **Beslutning:** Ragnhild beholder utsettelsen av brukerutløst nytt forsøk («Prøv igjen»-knapp og endepunkt). Akseptansekriteriet i story 5.1 er ikke endret og er ikke oppfylt, så story 5.1 settes ikke til `done` ved merge av PR #30. Den står som `in-progress` til funksjonen er levert eller gruppa endrer kriteriet.
- **Rettet:** `sprint-status.yaml` har 5.1 som `in-progress` (var `review`), og statusen i spesifikasjonen for 5.1 er `in-progress` (var `done`). Innledningen i AGENTS.md sier nå at 5.1 er delvis levert og `in-progress`, i stedet for «implementert og til gjennomgang». Den daterte merknaden «Delvis levert» står under story 5.1 i `epics.md`.
- **Ikke endret:** Akseptansekriteriene, AV-19, P-05, OP-03 og andre AV-, K-, OP- og KS-punkter. Storyfiguren er uendret, siden den bare skiller `done` fra resten (kontrollert med `--sjekk`).
- **Løst 2026-11-19:** Se §11 under («Story 5.1 ferdigstilt, PR #33»).

### 2026-11-17 – Story 4.5 (OP-17)

- **Hvem:** Mithad Kuduz meldte 2026-11-17 at han tar Story 4.5. Det er en melding om ansvar, ikke et gruppevedtak. Gruppa kan si fra hvis noen allerede er i gang.
- **OP-17 – Story 4.5, Avviksnotat og nøkkeltall på godkjenningsflaten:**
  - Mithad Kuduz er ansvarlig.
  - Avhengighetene er alle ferdige: story 4.2 (arbeidsbelastningslinje), 4.3 (kostnad), 4.4 (rangering) og 4.7 (ulempeindikator, UX-DR28).
  - Bygges med Claude Sonnet 5, etter anbefalingen i `docs/modellvalg-stories.md` (visning av allerede beregnede nøkkeltall).
- **Grunnlag:** `docs/modellvalg-stories.md` og epics, story 4.5.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-19 – Story 5.1 ferdigstilt (OP-03, PR #33)

- **Hvem:** Kim O. Skinstad bygget brukerutløst «Prøv igjen» (PR #33). Mithad Kuduz godkjente og merget til `main` etter uavhengig gjennomgang.
- **Beslutning:** Det siste gjenstående akseptansekriteriet i story 5.1 (brukerutløst nytt forsøk etter endelig feil) er levert. Story 5.1 er `done`.
- **Kvalitetssikring:** 685 backendtester, frontendbygg, 52 modultester og 46 komponenttester bestod. Mithads egen gjennomgang kjørte i tillegg ekte, samtidige HTTP-forespørsler mot en kjørende backend (ikke bare mockede tester): to ulike kandidater prøvd samtidig fullførte uavhengig, og to samtidige forsøk på samme kandidat ga riktig 200/409 uten korrupt tilstand. Se `.logs/mithad-kuduz/979-2026-11-19-22-00-00-gjennomgang-pr-33.md`.
- **Kjent begrensning (uendret, ikke løst her):** Låsene som samordner forsøk deles ikke mellom flere serverprosesser (v1 kjøres med én worker). Dokumentert i README og `deferred-work.md`.
- **Rettet:** `sprint-status.yaml` har 5.1 som `done`. Innledningen i AGENTS.md sier nå at 5.1 er ferdig, ikke delvis levert. Den daterte merknaden i `epics.md` under story 5.1 er oppdatert. `deferred-work.md` har punktet markert løst.
- **Ikke endret:** Akseptansekriteriene selv, AV-19, P-05 og andre AV-, K-, OP- og KS-punkter.

### 2026-11-20 – PR #32 godkjent og merget (story 4.6)

- **Hvem:** Johannes W. Gaertner bygget story 4.6 og rettet funnet Mithad Kuduz postet 2026-11-19 (`a8fbc0a`: ulempekolonnen kunne havne delvis under de faste kolonnene ved 680 px/16 px når siden trenger loddrett scroll). Mithad reverifiserte uavhengig og godkjente/merget PR #32.
- **Kvalitetssikring:** Mithad kjørte den oppdaterte nettleserkontrollen selv i en egen headless Chrome-instans mot en ny scratch-database; alle kontroller bestod, med loddrett rullefelt bekreftet til stede. Build, 52 modultester og 48 komponenttester bestod. Se `.logs/mithad-kuduz/980-2026-11-19-21-50-00-gjennomgang-pr-32.md`.
- **Status:** Story 4.6 er **ikke** satt til `done`. Johannes har to egne åpne punkter i sin `issues.md` (en kort manuell kontroll i et vanlig, ikke-headless Chrome-vindu, og en designavklaring om totalscore over to linjer). `sprint-status.yaml` står fortsatt som `review`.
- **Senere 2026-11-22:** Johannes avklarte designpunktet: det er greit at totalscoren brytes over to linjer når det trengs, og det kan rettes senere hvis det viser seg å bli feil. Den manuelle kontrollen med rullefelt gjenstår, og 4.6 står fortsatt som `review`.
- **Ikke endret:** Andre AV-, K-, OP- og KS-punkter.

### 2026-11-20 – Story 5.2 (OP-18)

- **Hvem:** Mithad Kuduz meldte 2026-11-20 at han tar Story 5.2. Det er en melding om ansvar, ikke et gruppevedtak.
- **OP-18 – Story 5.2, Rangeringen bruker tolkede preferanser:**
  - Mithad Kuduz er ansvarlig.
  - Avhengighetene er begge ferdige: story 4.4 (rangering) og 5.1 (preferansetolkning, inkludert «Prøv igjen»).
  - Bygges med Claude Sonnet 5, gjennomgang med Opus, etter anbefalingen i `docs/modellvalg-stories.md`.
- **Grunnlag:** `docs/modellvalg-stories.md` og epics, story 5.2.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-20 – Story 5.2 implementert, gjennomgått og merget (OP-18, PR #34)

- **Hvem:** Mithad Kuduz bygget story 5.2 (én dedikert isolasjonstest for AC2; AC1/AC3/AC4
  var allerede oppfylt av kode og tester fra story 4.4, 4.5 og 5.1). Johannes W. Gärtner
  gjennomgikk PR #34 (`bmad-review` med Opus) og pushet tre rettekommiter direkte til
  branchen. Kim O. Skinstad godkjente og merget til `main` (`358b20e`).
- **Hva Johannes rettet:** den opprinnelige AC2-testen beviste mindre enn den så ut til —
  med bare to kandidater ga min–maks flat 50/50, så en mutasjon der preferansen bare
  virket som tiebreak, besto hele `tester/regelmotor`. Rettet med en tredje kandidat og en
  ny test som viser at preferansen veier tyngre enn en liten kostnadsforskjell. La også til
  to API-tester (at rutelaget aldri kaller KI; at «Prøv igjen» etter feil beregner
  rangeringen på nytt i backend) og tilbakestilte en unødvendig regenerert
  `epic-5-context.md` til hovedversjonen med sju kildebelagte tillegg.
- **Etterpå fant Mithad** at sin egen del av KI-loggen (`docs/ki-logg/2026-11-20-rangering-tolkede-preferanser.md`)
  hadde tre feil: prompten var gjenfortalt, ikke ordrett (README-krav); et oppdiktet
  gruppevedtak om branch+PR («gruppen hadde godkjent») som motsier både OP-18s egen
  ordlyd og Policy om at branch/PR er et individuelt valg; og et avvist funn ført under
  «rettet». Rettet direkte på `main` etter at PR-en allerede var merget (`4c2846d`), siden
  PR-veien var stengt.
- **Kvalitetssikring:** 690 backendtester, frontendbygget, 52 modultester og 48
  komponenttester bestod, bekreftet uavhengig av både Johannes og Mithad.
- **Status:** Story 5.2 er `done` i `sprint-status.yaml`.
- **Ikke endret:** Akseptansekriteriene selv og andre AV-, K-, OP- og KS-punkter.

### 2026-11-22 – Nattevakters dato i v1

Kim godkjente punkt 1 i den [samlede avklaringsrunden](avklaringsrunde-2026-11-22.md):
startdato videreføres på vaktflatene i v1. Visning av sluttdato for nattevakter
utsettes til én samlet UX-endring på alle relevante flater i v2. Det lukker
oppfølgingsspørsmålet fra PR #16 for v1. AV-02s klokkeslett og KS-03s faktiske
varigheter endres ikke. Dette er Kims eksplisitte valg i runden, ikke en påstand
om fire nye individuelle stemmer. Versjonslåser, 5.9 og sensoropplegg ble holdt åpne.

### 2026-11-22 – Story 5.7 (OP-19)

- **Hvem:** Mithad Kuduz meldte 2026-11-22 at han tar Story 5.7. Det er en melding om
  ansvar, ikke et gruppevedtak.
- **OP-19 – Story 5.7, Demo-modus uten API-nøkkel:**
  - Mithad Kuduz er ansvarlig.
  - Avhengighetene er alle ferdige: story 5.1 (preferansetolkning), 5.3 (Avveining) og
    4.7 (Ulempebelastning, hvis felter inngår i identiteten forhåndsgenererte svar slås
    opp mot).
  - Bygges med Claude Sonnet 5, etter anbefalingen i `docs/modellvalg-stories.md`.
- **Grunnlag:** `docs/modellvalg-stories.md` og epics, story 5.7.
- **Ikke endret:** De andre AV-, K-, OP- og KS-punktene.

### 2026-11-23 – Nøkkelen settes i terminalen (AV-20, story 5.8)

- **Hvem:** Hele gruppa. Ragnhild Sætren bekreftet vedtaket på vegne av gruppa.
- **Problemet:** Akseptkriteriet i story 5.8 (skrevet 2026-10-14) ba README forklare
  at sensor kopierer `.env.example` til `.env` og limer inn nøkkelen. Backend leser
  ikke `.env`; nøkkelen hentes bare fra miljøet i terminalen (`ki_fra_miljo()` i
  `backend/adaptere/api/main.py`). Fulgte sensor kriteriet, ville appen startet i
  demo-modus uten feilmelding (story 5.7), og sensor kunne trodd det var live KI.
  Bare modelltest-skriptene i `scripts/` leser `.env`.
- **Vurderte alternativer:**
  - A: Rette kriteriet. Sensor setter nøkkelen i terminalen, som README allerede viser
    for PowerShell og bash. Ingen kodeendring, og nøkkelen lagres ikke i en fil.
  - B: La backend lese `.env`. Enklere for sensor, men en kodeendring som snur
    valget om at backend ikke leser `.env`, og nøkkelen ligger lagret på disk.
- **Vedtak:** Alternativ A.
- **Endret:** Akseptkriteriet i `_bmad-output/planning-artifacts/epics.md`, story 5.8.
  README skal også si at sensor kontrollerer at appbaren ikke viser «Demo-modus».
- **Ikke endret:** ÅB-8 (hvilken nøkkel sensor får, og kreditten) er fortsatt åpen.
  Backend og README er ikke endret i dette vedtaket. README-teksten følges opp i
  story 5.8. De andre AV-, K-, OP- og KS-punktene.

### 2026-11-23 – `AGENTS.md` oppdatert etter story 4.6, 5.5 og 5.7 (AV-08)

- **Hvem:** Ragnhild Sætren ba om endringen og godkjente den. Den gikk rett på `main`
  (`a58f457`) som en avgrenset dokumentasjonsrettelse etter regelen for branch og PR.
  Registreringen her kommer i etterkant, fordi den ble glemt ved commiten.
- **Grunnlag:** Prosjektbeskrivelsen i `AGENTS.md` sa at «5.1–5.4 og 5.6» var ferdige,
  og nevnte ikke 4.6, 5.5 og 5.7, som alle er merget. `KI_MODUS`-avsnittet under
  «Kjøring og verifisering» sa at ingenting tolkes uten nøkkel eller med `demo`. Det har
  vært feil siden story 5.7 (PR #38). Avviket var også ført i `deferred-work.md` av
  gjennomgangen av 5.7.
- **Endret i `AGENTS.md`:**
  - Statuslisten: 4.1–4.7 og 5.1–5.7 er ferdige, og 5.8 og 5.9 står i backlog. Oppsummeringen
    av hva som er ferdig, nevner nå smale vinduer, rader før forklaringene og demo-modus.
  - `KI_MODUS`-avsnittet: uten nøkkel eller med `demo` kjører `DemoKiAdapter` med
    forhåndsgenererte svar og maltekst. Bare ukjent `KI_MODUS`, ugyldige tegn i nøkkelen
    eller feil modellform gir ingen KI. Teksten følger docstringen til `ki_fra_miljo()` i
    `backend/adaptere/api/main.py`.
- **Merk:** Begge avsnittene ligger innenfor `bmad:context`-markørene. En senere kjøring
  av `bmad-project-context` lager den teksten på nytt.
- **Ikke endret:** Policy, konvensjoner, loggregler og de andre AV-, K-, OP- og KS-punktene.

### 2026-11-23 – README-strukturen i `AGENTS.md` (AV-08)

- **Hvem:** Ragnhild Sætren ba om endringen og godkjente den. Den gikk rett på `main`
  som en avgrenset dokumentasjonsendring etter regelen for branch og PR.
- **Grunnlag:** README ble ryddet 2026-11-23 (`87db4d9`), og tekniske detaljer ble flyttet
  til `docs/teknisk-referanse.md`. Ingen regel sa at strukturen skal følges. I story 5.8
  la implementeringsagenten først tre nye avsnitt inn i README, og strukturen ble bare
  fulgt fordi Ragnhild avviste forslaget (KI-loggen for story 5.8, punkt 1).
- **Endret i `AGENTS.md`:**
  - «Hvor ting ligger»: nytt punkt om `docs/teknisk-referanse.md` og `docs/testing.md`.
  - «Konvensjoner som avviker fra standard»: nytt punkt om README. README er for sensor
    og nye brukere, rekkefølgen på avsnittene står fast, nye problemer føres under
    «Feilsøking» som «symptom: tiltak», og tekniske detaljer legges i den tekniske
    referansen eller `docs/testing.md` med lenke fra README.
- **Merk:** Begge punktene ligger innenfor `bmad:context`-markørene. En senere kjøring
  av `bmad-project-context` lager den teksten på nytt.
- **Ikke endret:** README, `docs/teknisk-referanse.md` og de andre reglene i `AGENTS.md`.

### 2026-11-25 – P-13 lukket etter ekstern forståelsestest

- **Hvem:** Ragnhild Sætren var testleder. Gruppa godkjente designvurderingen i
  gruppechatten 2026-11-25, meldt av Ragnhild.
- **Grunnlag:** MJ, en ressursplanlegger med erfaring med turnus og utenfor gruppa, løste
  alle tre oppgavene uten hint (Safari på macOS, demo-modus). Det oppfyller akseptmålet
  i §12 og Kims krav fra 22.11 om en ekstern prøve. Ordrette svar, skjermbilder og
  behovssamtalen står i [protokollen](../testing/2026-11-22/p13-protokoll.md).
- **Retting:** MJ forstod ikke neste steg ved datafeil. Datafeilteksten på kandidatflaten
  ble endret (`0d63d54`, [KI-logg](../ki-logg/2026-11-25-p-13-ekstern-prove-datafeiltekst.md)).
  Den nye teksten er ikke prøvd på en ny deltaker.
- **Vedtatt i designvurderingen:** Kandidatvisningen og A (null gyldige) beholdes. Den nye
  datafeilteksten godtas. «Kan vurderes» (P-11) beholdes, og «burde vurderes» avvises.
  Datafeilteksten på godkjenningsflaten beholdes. En årsak per datafeil fra backend
  (AD-4), telefonnummer, bemanning direkte i bemanningssystemet og full tariffavtale er
  utenfor v1.
- **Endret:** P-13-raden i §12, protokollen, sprintstatus og vurderingsmatrisen.
- **Ikke endret:** Problemvalideringen er ikke fullført. Behovssamtalen er et lokalt
  signal fra én person, ikke et validert behov.

### 2026-11-28 – Sensor bruker utviklingsnøkkelen (AV-21, ÅB-8, story 5.8)

- **Hvem:** Hele gruppa er beslutningseier (AV-16). Johannes W. Gaertner bekreftet
  vedtaket på vegne av gruppa.
- **Grunnlag:** Saldoen på kontoen var USD 4,8 per 2026-11-28, etter at gruppa hadde
  brukt omtrent USD 0,2 på alt arbeidet så langt, ifølge Johannes. Robusthetstesten
  kostet USD 0,021 for 218 Luna-kall
  ([KI-logg](../ki-logg/2026-10-16-robusthet-luna.md)). En kjøring hos sensor gir 19
  tolkekall ved første oppstart og omtrent ett kall per forklaring som åpnes, så
  kreditten holder med god margin.
- **Vurderte alternativer:** (1) den felles utviklingsnøkkelen, eller (2) en egen
  sensornøkkel med kredittgrense (ÅB-8 i `epics.md`).
- **Vedtak:** Utfall 1, den felles utviklingsnøkkelen:
  - Nøkkelen har en egen kredittgrense i OpenRouter.
  - Johannes eier nøkkelen. Han sender den til sensor på e-post og i direktemelding
    i Teams, og den står i tillegg i innleveringsteksten.
  - Utviklingsbruken på nøkkelen stopper ved innlevering.
  - Johannes bytter nøkkelen etter sensur, og navnet hans står i innleveringsteksten.
- **Endret:** ÅB-8 i `epics.md` er satt til avklart, med en merknad under story 5.8.
  Endret er også [sjekklisten for live KI](../innlevering/sjekkliste-live-ki.md),
  statuslinjen i `AGENTS.md` (AV-08) og 5.8-punktet i `deferred-work.md`.
  Akseptkriteriene i 5.8 er ikke endret, fordi nøkkelen fortsatt står i
  innleveringsteksten.
- **Ikke endret:** De andre oppgavene for innlevering i 5.8 gjenstår: nøkkelsjekk av
  git-historikken, test fra ren klone med nøkkelen og i demo-modus, og bytte av nøkkelen
  etter sensur. Kredittgrensens beløp er ikke ført i repoet.

### 2026-11-28 – Regel for delvis levering av en story (AV-22, T6 i retroen for epic 5)

- **Hvem:** Hele gruppa. Johannes W. Gaertner bekreftet vedtaket på vegne av gruppa.
- **Grunnlag:** Retroen for epic 5 (P3, T6 og spørsmål S1 i
  [retro-dokumentet](../../_bmad-output/implementation-artifacts/epic-5-retro-2026-11-28.md))
  fant to ulike regler for samme situasjon. Story 5.1 ble stående `in-progress` til
  «Prøv igjen» var levert. Story 5.8 ble satt til `done` med fire kriterier delt ut
  til `deferred-work.md` («Del opp», Ragnhild Sætren 2026-11-23).
- **Vurderte alternativer:** (1) 5.1-presedensen for alle: 5.8 tilbake til
  `in-progress` til innleveringsoppgavene er gjort, eller (2) «Del opp» er lov når
  kriteriene ikke kan oppfylles før fristen.
- **Vedtak:** Utfall 2:
  - En story kan settes til `done` med kriterier delt ut til `deferred-work.md` bare
    når kriteriene hører til innleveringen eller sensuren og derfor ikke kan
    oppfylles før fristen.
  - Hvert utdelt kriterium står i `deferred-work.md` med ansvarlig og status, og
    storyen i `epics.md` har en merknad om hvilke kriterier som er delt ut.
  - Akseptkriteriene endres ikke, og de utdelte kriteriene regnes ikke som oppfylt.
    Retroen og vurderingsmatrisen fører dem som åpne punkter.
  - Kriterier som kan oppfylles før fristen, holder storyen `in-progress`, som story
    5.1. Der gjelder presedensen fortsatt.
- **Endret:** Story 5.8 blir stående `done`, og merknaden under 5.8 i `epics.md`
  viser til AV-22. S1 i retroen er besvart. Regelen står kort i Policy i `AGENTS.md`.
  T6 i `sprint-status.yaml` står fortsatt som åpen, fordi innleveringsoppgavene
  gjenstår.
- **Ikke endret:** Akseptkriteriene i 5.8 og oppgavene i
  [sjekklisten for live KI](../innlevering/sjekkliste-live-ki.md).

### 2026-11-29 – Status og henvisninger avstemt med gjennomført arbeid

- **Hvem:** Kim O. Skinstad ba om å oppdatere de tre beslutningsdokumentene med
  bevart historikk. Codex utførte dokumentvedlikeholdet etter statuskontrollen samme dag.
- **Grunnlag:** Sprintstatus, implementasjon, spesifikasjoner, KI-logger og
  dokumenterte kontroller som er lenket i [§14](#14-statuskontroll-2026-11-29).
- **Endret:** Statusoversikten i §2, daterte oppfølginger og historikkmerking,
  henvisninger i §12–§13 og ny samlet status i §14. [Avklaringsrunden 22.11](avklaringsrunde-2026-11-22.md)
  og [PRD-beslutningsgrunnlaget](prd-beslutningsgrunnlag-2026-11-07.md) har fått
  nåstatus med lenker til nyere avgjørelser og bevis.
- **Avgrensning:** Ingen nye produktvalg eller utsettelser er vedtatt. Historiske
  medlemssvar og vedtak er bevart. K-05, øvrig dokumentvedlikehold i K-06 og
  innleveringskontrollene lukkes ikke gjennom denne oppdateringen.

### 2026-12-02 – Ingen innleveringstekst; nøkkelen leveres utenom repoet (presisering av AV-21)

- **Hvem:** Johannes W. Gaertner, som eier nøkkelen og har ansvaret for leveransen.
- **Grunnlag:** Det er ingen innsending av prosjektet. Faglærer har tilgang til repoet og
  henter hele prosjektet samlet, og sensor vurderer siste commit før fristen 2026-12-15.
  AV-21 og akseptkriteriene i story 5.8 forutsatte en innleveringstekst som ikke finnes.
- **Presisering:** Nøkkelen sendes til sensor bare på e-post og i direktemelding i Teams,
  av Johannes. Navnet på den som bytter nøkkelen etter sensur, står i den meldingen.
  Resten av AV-21 gjelder uendret: felles utviklingsnøkkel med kredittgrense, ingen nøkkel
  i repoet, stopp i utviklingsbruken ved fristen og bytte etter sensur.
- **Endret:** AV-21 i §2, [sjekklisten for innlevering](../innlevering/sjekkliste-live-ki.md)
  (seksjonen «Nøkkelen til sensor» erstatter «I innleveringsteksten»), 5.8-punktene i
  `deferred-work.md` og merknaden under story 5.8 i `epics.md`. Punktene i sjekklisten har
  ingen fast ansvarlig utenom nøkkelen; de som har tid, tar dem.
- **Ikke endret:** Akseptkriteriene i 5.8 er ikke skrevet om. Kriteriet «nøkkelen står i
  innleveringsteksten» leses som «nøkkelen leveres til sensor utenom repoet».

### 2026-12-02 – K-05 kvittert og aktuelle statusrester avstemt

- **Hvem:** Kim O. Skinstad ba om kontroll og kvittering for å lukke dokumentpunktet
  i egen punktliste. Codex utførte kontrollen og dokumentvedlikeholdet.
- **Grunnlag og resultat:** [§14.3](#143-k-05-kontroll-og-kvittering-2026-12-02)
  angir kontrollutvalg, bevis og kjente hull. Regneeksemplene bak tak 300 er kjørt
  på nytt uten nettverk. K-05s kontrolloppgave er lukket med disse begrensningene.
- **Statusrettelser:** PRD §8 og vurderingsmatrisens nåstatus er allerede oppdatert.
  Referatets K-06-/T4-omtaler er samordnet med dem og PR #44. Daterte vedtak,
  tidligere kontrollresultater og historiske arbeidslister er bevart.
- **Avgrensning:** Ingen produktvalg, loggregler, testkrav eller utsettelser er
  endret. E-02/T6 og de avtalte manuelle sluttkontrollene gjenstår. Manglende
  originalprompter er ikke rekonstruert eller fremstilt som gjenfunnet.

### 2026-12-04 – Versjonslåser og behovsbevis avklart (AV-23/AV-24)

- **Hvem og grunnlag:** Kim O. Skinstad formidlet gruppas konklusjon og ba om
  dokumentasjon og lukking: «1: ja, faste versjoner. 2: ja, det holder med 1 test.»
  Bekreftet på vegne av gruppa 04.12.2026 som svar på de to konkrete lukkevalgene.
- **AV-23:** Gruppa viderefører eksakte avhengighetslåser i sporede
  manifest-/lås-/requirements-filer. Oppdateringer gjøres kontrollert med relevante
  tester, bygg og CI på støttede minsteversjoner og CI-versjoner. Vedtaket gjelder
  vedlikeholdspolicyen; ingen pakkeoppdatering kreves nå. Eldre versjonstall i
  sprinttiltaket er historikk, ikke et pålegg om å beholde gamle utgaver.
- **AV-24:** Gruppa godtar dagens bevisomfang for prototypen. Behovssamtalen med MJ
  25.11 er ett begrenset lokalt signal fra en person med turnuserfaring, uten målt
  tidsbruk. Den gjennomførte P-13-prøven og de positive regelkontrollene beholdes
  som henholdsvis forståelsesbevis og tekniske bevis. Gruppa hevder ikke bred
  problemvalidering eller målt tidsbesparelse. Flere behovssamtaler eller observasjoner
  kreves før sterkere påstander brukes; de er ikke et lukkevilkår for prototypen.
  P-13 skal ikke gjentas for denne lukkingen.
- **Samordning:** Avklaringsrunden, sprinttiltaket, produktbriefen,
  [P-13-protokollen](../testing/2026-11-22/p13-protokoll.md#gruppeaksept-av-behovsbevis-04122026),
  vurderingsmatrisen og Kims punktliste er oppdatert. Begge avklaringspunktene lukkes.
- **Avgrensning:** E-02 venter etter Kims uttrykkelige beskjed. Sluttkontroll på
  innleveringsversjonen og T6 følger eksisterende sjekkliste. AV-21s nøkkelvalg og
  Johannes' ansvar for separat nøkkellevering, stopp av utviklingsbruk ved fristen
  og nøkkelbytte etter sensur videreføres.

### 2026-12-09 – Ingen nøkkel til sensor; README dokumenterer nøkkelen (AV-21 bortfalt)

- **Hvem:** Faglærer ga beskjed 2026-12-09. Ragnhild Sætren videreformidlet den.
- **Grunnlag:** Faglærer skrev: «Dere skal IKKE laste opp API nøkler av noe slag, dere
  skal derimot dokumentere hva slags API nøkler som man trenger for å kjøre appen
  lokalt. Jeg vil da generere mine egne API nøkler for å teste applikasjonen deres.»
- **Følge:** Dette er et krav fra emnet, ikke et nytt gruppevedtak. Det overstyrer
  leveransedelen av AV-21. Ingen nøkkel sendes til sensor, verken på e-post, i Teams
  eller i repoet. Sensor bruker ikke utviklingsnøkkelen. Det faller derfor bort å
  stoppe utviklingsbruken ved fristen og å bytte nøkkelen etter sensur, slik det var
  begrunnet i AV-21. Om Johannes vil bytte nøkkelen likevel, er hans valg. AV-20 gjelder
  uendret: nøkkelen settes i terminalen, og backend leser ikke `.env`.
- **Endret:** README («Forutsetninger» og «KI: demo-modus eller live») sier at live KI
  krever én OpenRouter-nøkkel (`sk-or-v1-…`), og at ingen andre nøkler trengs. Den sier
  også hvordan nøkkelen lages, omtrent hva den koster, og at nye kontoer kan ha en grense
  på 20 kall i minuttet. I tillegg er disse filene oppdatert: AV-21 i §2, ÅB-8 i §13,
  raden i §14.2, [sjekklisten for innlevering](../innlevering/sjekkliste-live-ki.md),
  statuslinjen i `AGENTS.md`, merknaden under story 5.8 i `epics.md`, 5.8-punktene i
  `deferred-work.md`, PRD §8, refleksjonsrapporten, vurderingsmatrisen og
  E-02-sammenligningen.
- **Ikke endret:** Akseptkriteriene i 5.8 er ikke skrevet om. Kriteriet om nøkkelleveranse
  er bortfalt etter faglærers krav. Sjekken av git-historikken for nøkler og testen fra ren
  klone med demo og live gjelder fortsatt. Daterte logger og historikk er ikke endret.

## 12. PRD-vedtak 2026-11-09 og status ved dokumentsamordning

**Historisk status ved samordningen 10.11, med daterte tillegg.** Tabellen bevarer
produktvedtakene og de daværende kontrollbehovene. Senere gjennomføring for hver
gruppe av P-punkter står i [§14.1](#141-gjennomført-arbeid-og-bevis), og faktiske
rester står i [§14.2](#142-åpne-punkter-og-vedtatte-avgrensninger). «Gjenstår» i
tabellen skal derfor ikke leses som en udatert status for dagens app.

Kilde: [PRD-beslutningsgrunnlaget](prd-beslutningsgrunnlag-2026-11-07.md), med skriftlige svar fra alle fire og Kims bekreftelse på vegne av gruppen 2026-11-09. Tabellen registrerer **produktvedtak**, ikke implementasjon eller beståtte tester. Tidligere formuleringer i §3–§11 er historikk; ved motstrid om disse temaene gjelder vedtakene nedenfor. KS-02s fasit for #4127 og KS-04s avgrensede godkjenning av datadekning for #4127/#4189 består.

| ID | Vedtatt krav eller avgrensning | Historisk status ved samordningen, med daterte tillegg |
|---|---|---|
| P-01 | Rangeringen bruker modellert **merkostnad ved tildeling** over berørte uker, uten fratrekk for opprinnelig ansatt. | Krav skal inn i FR-7/FR-9 og story 4.3/4.4; beregning og grensetester gjenstår. |
| P-02 | Fordel faktisk forløpt tid fra både eksisterende og ny vakt på kalenderuker i `Europe/Oslo`; 36-timersgrensen gjelder hver berørt uke. FR-8 viser eksisterende timer i startuken. | Ukeskifte, nøyaktig 36 t og begge sommertidsskifter må testes i domenekoden. |
| P-03 | Vis total vaktkostnad med to desimaler, «Ordinær» eller «Inkluderer overtid», og timer × satser i detaljer. Rangering regnes uavrundet. | Kostnadsvisning og samsvar med beregning må testes. |
| P-04 / K-02 | «Høy belastning» begynner ved minst 32,4 t før avrunding. Ingrid har fortsatt 32 t i seeddata og skal ikke merkes høy. | Story 1.2s forventning må rettes; UI og grense 32:23/32:24 må testes. #4127-fasiten endres ikke. |
| P-05 / OP-03 | Ventende eller feilet tolkning av registrert tekst gir midlertidig 50 preferansepoeng med egen status og beholdt råtekst. Avgrensede automatiske forsøk ved forbigående feil; brukeren kan prøve igjen etter endelig feil. Ny tolkning oppdaterer rangeringen før bekreftelse. | Skill manglende tekst, nøytral tolkning, venting og feil i story 5.1/5.2 og tester. KI-feil utelukker ikke kandidaten. |
| P-06 | KI foreslår strukturerte begrunnelser; koden validerer referanser og retning mot beregnede fakta og setter inn navn/tall. Ugyldig påstand gir tydelig merket reservetekst. | KI-kontrakt, falsk-OpenRouter-tester og manuell språkkontroll gjenstår. |
| P-07 / K-04 | Forklaring kan sammenligne med én forhåndsberegnet, gyldig referanse: nr. 1 mot nr. 2, øvrige mot nr. 1; én gyldig kandidat får ingen referanse. | Kontrakt og kontrollerte sammenligninger gjenstår. Valgfri sammenligning av to merkede kandidater er strekkmål **etter** fungerende v1. |
| P-08 | Stopp vurdering og godkjenning når nødvendig turnusdekning, tid, vaktkrav eller kostnadsgrunnlag er ukjent/ugyldig. Dokumentert fri er null timer; ukjent historikk er ikke det. | #4127/#4189 beholder KS-04-godkjenningen. Ved ny vurdering av #4261–#4265 må appen opplyse om seeddata-grensen 2026-10-05 kl. 00:00 og ikke vise rangering/godkjenning. Denne og andre periodekanter må testes. Story 2.1 (PR #13, 2026-11-11): datafeilen stopper kandidatvurderingen ved ugyldig vakt- eller kompetansegrunnlag, eller når vakten slutter etter `turnus.periode_slutt`. Svaret er 200 med `status: "datafeil"` og `datagrense` (se §11). Det er testet i domenet og med en endret testdatabase. Nabovakter og hele uker kommer i 2.3/2.4, og godkjenningen i Epic 3. Story 2.2 (PR #14, 2026-11-11): vedtatt at datafeilsjekken for Kandidatens vakter bare gjelder vakter i et vindu per regel (alternativ B, se §11). Bygges i 2.3. Story 2.3 (PR #15, 2026-11-11): stoppregelen er gjennomført for periodekanten. Vakter som slutter etter 04.10 kl. 13:00, også #4261–#4265, gir datafeil med datagrensen. Det er testet i domenet og manuelt for #4261 (§11). |
| P-09 | Forkast forsinkede svar for tidligere vakt/kandidat. Ved endret beslutningsgrunnlag vises nye beregninger og kreves ny bekreftelse før lagring. | Klientflyt og kontroll ved godkjenning gjenstår. |
| P-10 | Kjerneflyten bruker faste preferanser i testdata. **P-10B planlegges som egen story etter fungerende kjerneflyt**: turnusansvarlig kan redigere tekst, med lagring, tilgangskontroll, ugyldiggjøring av gammel tolkning/forklaring og ny rangering. | B er planlagt v1-tillegg, ikke forutsetning for kjerneflyten; dokumenter som utsatt hvis tiden ikke rekker. Manuell kategori-overstyring er ikke valgt. Johannes' individuelle ønske om høyere prioritet i kilden endrer ikke Kims senere gruppeavklaring. |
| P-11 | Ved null gyldige vises egen tomtilstand, utelukkelsesoppsummering og teksten «Innleie av personell kan vurderes», uten innleieknapp. | Skill tomtilstanden fra datafeil og lasting i UI-test. |
| P-12 | Godkjenning lagres varig; vist forklaring lagres ikke historisk i kjerneversjonen. | Historisk forklaringslagring er **ikke v1-krav**. Eventuelt senere valg krever egen story for forklaring og beregningsgrunnlag. |
| P-13 / OP-02 | Desktop og gjeldende tilgjengelighetskrav er bindende. Mobil og nettbrett er avklart som v2 i AV-17 (2026-11-14, §11); v1 skal fungere i smale nettleservinduer på datamaskin. | Felles ansvar: dokumenter en enkel oppgavebasert forståelsestest der testpersonen uten hint forklarer nr. 1, finner annen gyldig kandidat og skiller datafeil fra null gyldige. **Avgrensning:** én testperson og ett operativsystem og én skjermflate holder; mobil-/nettbrettavklaringen krever ingen egen forståelsestest. **Akseptmål:** testpersonen løser alle tre oppgavene uten hint. Står hen fast på én, rettes det som skapte misforståelsen, og funnet og rettingen noteres. Dokumenter testperson, operativsystem og skjermflate, svar per oppgave og eventuelle rettinger. Presisert av Johannes 2026-11-11 i godkjenningen av PR #12. **Utført og lukket 2026-11-25:** en person utenfor gruppa løste alle tre oppgavene uten hint, og gruppa godkjente designvurderingen ([protokoll](../testing/2026-11-22/p13-protokoll.md), §11). |
| E-01 | Faglærers muntlige opplysning er gjengitt: KI i produktet er ikke et formelt emnekrav; KI beholdes som valgt produktscope. | Lukket som dokumentasjonspunkt 2026-11-08; forelesningsdato er ukjent. |
| E-02 | Commit `ee6d798` er identifisert som godkjent proposal; planavvikene er listet i beslutningsgrunnlaget. | Avklart som dokumentpunkt 2026-11-09. Kontroller faktisk levert app mot proposal og forklar avvik ved innlevering. |

**Status 2026-11-10:** Beslutningene er ført her. PRD og nedstrøms dokumenter samordnes i egen branch. Dette er ingen påstand om at P-01–P-13 er implementert, at KS-03 er utført, eller at P-13s brukerprøve er gjennomført.

## 13. Målbare PRD-mål og beslutningseiere 2026-11-13

**Kilde og fullmakt:** Kim O. Skinstad bekreftet 2026-11-13 på vegne av gruppa at anbefalingene etter gjennomgangen av PR #18 skal følges, og vedtok «Hele gruppa» som beslutningseier. Grunnlaget er [Bårds formative PRD-tilbakemelding](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/tilbakemelding-prd.md) og [PRD-en](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/prd.md). Vedtakene gjelder krav og ansvar, ikke utført implementasjon eller test.

### AV-15 – SM-3, SM-4 og SM-C2

- **SM-3:** Inntil fem høyest rangerte gyldige kandidater og antall utelukkede per hard regel vises når kandidatberegningen er ferdig, uten ekstra handling. Null gyldige og datafeil har egne utfall. Målet er avklart før story 4.4.
- **SM-4:** En gyldig KI-forklaring har minst én relevant, faktakontrollert påstand om en myk faktor. Ved én gyldig kandidat brukes ingen referansekandidat; ved KI-feil vises reservetekst. Vaktkostnad, timebelastning, ulempebelastning og preferansekategori/-status med poeng er synlige også ved reservetekst. «Faktoren som bidrar mest» er ikke et krav. Målet er avklart før story 5.3.
- **SM-C2:** Før en live KI-forklaring vises, skal den bestå faktakontroll. Innen 90 sekunder fra første live-kall for avveiningen vises en godkjent forklaring eller tydelig merket reservetekst, i samsvar med AD-7. Dette er ikke en frist fra vaktvalg og gjelder ikke demo-modus. Målet er avklart før story 5.3.
- **Kontrollbehov ved vedtaket 13.11:** Berørte stories og tester måtte dekke ferdig beregning, én kandidat, likhet, feil og reservetekst samt 90-sekundersgrensen med falsk OpenRouter. Vedtaket alene var ikke bevis for utført kontroll.
- **Oppdatert 29.11:** Funksjonene og de tilhørende kontrollene er senere levert i 4.4 og 5.3–5.7. Se [§14.1](#141-gjennomført-arbeid-og-bevis), [testveiledningen](../testing.md), [5.3-loggen](../ki-logg/2026-11-20-avveining-per-kandidat.md) og [oppfølgingen av 5.4](../ki-logg/2026-11-22-oppfolging-pr-37.md). Endelig live-/demo-kontroll på innleveringsversjonen gjenstår i [sjekklisten](../innlevering/sjekkliste-live-ki.md).

### AV-16 – Eier for åpne valg

- **Mobil/nettbrett (OP-02/P-13):** AV-16 gjorde hele gruppa til beslutningseier 2026-11-13. Valget ble tatt 2026-11-14 (AV-17, §11): mobil og nettbrett er v2, og v1 skal fungere godt i smale nettleservinduer. Desktop og gjeldende tilgjengelighetskrav gjelder fortsatt. P-13s oppgavebaserte forståelsestest ble utført og lukket 2026-11-25 (§11).
- **Sensornøkkel (ÅB-8):** Hele gruppa er beslutningseier. Hvilken OpenRouter-nøkkel sensor får, hvem som betaler og hvor mye kreditt som trengs, avgjøres før innlevering ut fra faktisk forbruk. Ingen nøkkel eller verdi skal inn i repoet. **Avgjort 2026-11-28 (AV-21, §11):** sensor bruker den felles utviklingsnøkkelen, som har egen kredittgrense. Johannes W. Gaertner eier den og bytter den etter sensur. **Bortfalt 2026-12-09 (§11):** Faglærer krever at ingen nøkler leveres. Sensor lager sin egen OpenRouter-nøkkel etter README.

**Historisk status 2026-11-16 (AV-19):** P-05 vedtok avgrensede nye forsøk ved forbigående feil i preferansetolkning. Ventetrinn, antall forsøk, tidsbudsjett, startpunkt for målingen og sluttstatus ble fastsatt i §11 (AV-19). På dette tidspunktet gjenstod brukerutløst «Prøv igjen». AD-7s regler for avveining ble ikke automatisk overført til tolkning; tolkningen har sitt eget vedtak i AV-19.

**Oppdatert 2026-11-29:** «Prøv igjen» er levert og godkjent 19.11 (OP-03, PR #33),
og story 5.2 er ferdig (PR #34). Nyere feilhåndtering er levert i T2/T3 (PR #43).
Manuell kontroll under oppstartstolkning gjenstår i [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md).
FR-13s 480 minutter er fortsatt en overstyrbar standard etter OP-10/AD-3. P-12B om
historisk lagring av forklaring er fortsatt utenfor v1 og krever eget vedtak og story.

## 14. Statuskontroll 2026-11-29

Denne seksjonen samler gjennomføring og rester etter vedtakene i §2–§13. Den
erstatter de gamle arbeidslistene som nåstatus, mens opprinnelige alternativer,
svar, vedtak og daterte kontroller beholdes som historikk. Grunnlaget er lokal
`main` ved `e0feee0` før denne dokumentoppdateringen, og de lenkede prosjektbevisene.
Ingen nye live-kall, nettleserkontroller eller tester fra ren klone er utført i
statuskontrollen.

**Oppfølging 2026-12-02:** Nåstatus for K-05, K-06 og T4 er oppdatert nedenfor;
kontrollkvitteringen står i §14.3. Innledningen over bevarer grunnlaget fra 29.11.

[Sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml)
har alle 30 stories i epic 1–5 som `done`. Story 5.8 har innleverings- og
sensuroppgaver skilt ut etter AV-22. Ferdig storykode betyr derfor ikke at
leveransens sluttkontroll eller senere forbedringer er ferdige.

### 14.1 Gjennomført arbeid og bevis

| Punkter | Gjennomføring og kontrollgrunnlag |
| --- | --- |
| P-01–P-03 | Merkostnad, oppdeling av faktisk tid per kalenderuke og visning av timer/satser er levert i 4.1/4.3/4.4. Se [kostnadsberegningen](../../backend/domene/regelmotor/kostnad.py), [ukefordelingen](../../backend/domene/regelmotor/timer_i_uka.py), [kostnadstestene](../../backend/tester/regelmotor/test_kostnad.py), [tidstestene](../../backend/tester/regelmotor/test_timer_i_uka.py) og [visningskomponenten](../../frontend/src/komponenter/Kostnadsvisning.tsx). Kostnad regnes i `Decimal`; rangeringsinput følger vedtaket om `float` fra 15.11 (§11). |
| P-04 / K-02 | Story 1.2s dokumentforventning er rettet, og story 4.2 har levert indikator, grensekontroller og nettleserkontroll. Ingrid har fortsatt 32 t og ligger under grensen 32:24. Se [KI-loggen](../ki-logg/2026-11-15-arbeidsbelastningslinje.md) og [testene](../../backend/tester/regelmotor/test_timebelastning.py). |
| P-05 / OP-03 / AV-19 | Separate statuser for manglende tekst, tolket tekst, venting og feil, midlertidig 50 poeng, avgrensede forsøk og brukerutløst «Prøv igjen» er levert i 5.1/5.2 (PR #33/#34). Datoene og feilreglene står i §11. Se [tolknings-API-testene](../../backend/tester/api/test_preferansetolkning.py), [transporttestene](../../backend/tester/ki/test_openrouter.py) og [5.2-loggen](../ki-logg/2026-11-20-rangering-tolkede-preferanser.md). T2/T3s senere feilhåndtering er levert i PR #43; [KI-logg](../ki-logg/2026-11-28-retro-5-t2-t3.md). |
| P-06/P-07 / K-04 / AV-18 | Porten og forklaringskontrakten er levert i 4.4 og 5.3/5.4: strukturerte påstander, faktakontroll, forhåndsberegnet referanse og merket reservetekst. Se [porten](../../backend/domene/porter/rangering.py), [faktakontrollen](../../backend/adaptere/ki/avveining.py), [5.3-loggen](../ki-logg/2026-11-20-avveining-per-kandidat.md) og [5.4-oppfølgingen](../ki-logg/2026-11-22-oppfolging-pr-37.md). [Språk- og påstandskontrollen 22.11](../testing/2026-11-22/paastander.md) er gjennomført. |
| P-08 / KS-04 | Regelmotor og godkjenning stopper ved ufullstendig nødvendig grunnlag. Alle fem faktiske periodekantvakter #4261–#4265 er kontrollert gjennom ny vurdering, godkjenningsgrunnlag og POST, med bevart datagrense og uten lagring. Se [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-p-08-fem-periodekantvakter.md) og [KI-loggen](../ki-logg/2026-11-22-p-08-periodekantvakter.md). KS-04s avgrensede godkjenning for #4127/#4189 består. |
| P-09 / P-12 / story 3.2 | Forsinkede svar forkastes, endret grunnlag krever oppdatering og ny bekreftelse, og godkjenning/bemanning lagres varig. Se [godkjennings-API-testene](../../backend/tester/api/test_godkjenningsgrunnlag.py) og [komponenttestene](../../frontend/tester/komponenter/godkjenningsflate.test.tsx). Historisk lagring av vist forklaring er ikke levert og er heller ikke v1-krav (P-12A). T4s tydeligere tilstand er levert i PR #44; den avtalte manuelle sluttkontrollen gjenstår nedenfor. |
| P-10B / story 5.9 | Preferanseredigering er godkjent av Johannes på vegne av gruppa og merget 28.11 i PR #42 (`c6817df`). Tilgangskontroll, lagring, ugyldiggjøring, ny rangering og A–B–A er håndtert. Se [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-9-redigere-preferansetekst.md) og [KI-loggen med rettinger og mutasjoner](../ki-logg/2026-11-26-story-5-9-redigere-preferansetekst.md). Forslaget om utsettelse 22.11 ble ikke vedtatt. |
| P-11 | Egen tomtilstand med utelukkelsesoppsummering og «Innleie av personell kan vurderes» er levert i 2.6. [Kandidatflatens komponenttester](../../frontend/tester/komponenter/kandidatflate.test.tsx) og [P-13-protokollen](../testing/2026-11-22/p13-protokoll.md) dokumenterer skillet mot datafeil. Ingen innleiefunksjon er vedtatt. |
| P-13 / OP-02 / AV-17 | Smale skrivebordsvinduer er levert og kontrollert i 4.6; se [endelig nettleserkontroll 22.11](../testing/2026-11-22/kontroll.md). Ekstern forståelsestest og gruppas designvurdering er godkjent 25.11; se [protokollen](../testing/2026-11-22/p13-protokoll.md). Den nye datafeilteksten er godkjent, men ikke prøvd på en ny deltaker. Dette er en dokumentert begrensning, og P-13 er lukket. |
| AV-01/05/07/09–12, K-03, KS-02/03 | Ulempeberegning og rangering er levert i 4.4/4.7 med 672 faktiske timer, tak 300, vektene 40/20/15/25 og eksakt `Fraction` ved sortering. Se [rangeringslogikken](../../backend/domene/regelmotor/rangering.py), [KS-03-kontrollen](ks-03-tidskategorier-2026-11-15.md), [oppfølgingen av alle 16 tidskategoriruter](../ki-logg/2026-11-21-oppfolging-pr-24.md) og [rangeringstestene](../../backend/tester/regelmotor/test_rangering.py). Opprinnelig fasitkontroll i KS-02 og senere kontroll av kode/fasit må fortsatt skilles. |
| OP-16 | Komponenttestriggen er gjennomgått og merget i PR #20 (`388f1fb`). [Spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-frontend-komponenttester.md), [KI-loggen](../ki-logg/2026-11-14-komponenttester.md) og [testveiledningen](../testing.md) dokumenterer leveransen og grensene for automatisk kontra manuell kontroll. |
| Story 5.5–5.7 / AV-15 | Progressiv lasting, lekkasjeinvarianten og demo-modus er levert. Testen av utelukkede kjøres mot både live-adapter med falsk transport og ekte demoadapter; se [lekkasjetestene](../../backend/tester/api/test_lekkasjeinvariant.py). Demooppslag, faktakontroll og kildemerking er dokumentert i [testveiledningen](../testing.md) og [vurderingsmatrisens bevisavsnitt](../emne/vurderingsmatrise.md). |
| E-01 / dokumentinnarbeiding | E-01 er lukket som dokumentasjonspunkt 08.11, med kilden og begrensningen i §12 og PRD-beslutningsgrunnlaget. P-vedtakene ble samordnet i planverket 10.11; se [valideringsrapporten](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/validation-report-2026-11-10.md). Senere statusvedlikehold i K-06 er en egen rest. |

### 14.2 Åpne punkter og vedtatte avgrensninger

| Punkt | Gjeldende status og oppfølging |
| --- | --- |
| Generell versjonslåsepolicy | Lukket 2026-12-04 med AV-23, bekreftet av Kim O. Skinstad på vegne av gruppa (§11). Eksakte låser videreføres i sporede filer; oppdateringer kontrolleres med relevante tester, bygg og CI på støttede versjoner. [Avklaringsrunden](avklaringsrunde-2026-11-22.md) og [sprinttiltaket](../../_bmad-output/implementation-artifacts/sprint-status.yaml) er samordnet. Ingen pakkeoppdatering kreves nå. |
| E-02 og T6: sluttkontroll ved innlevering | [E-02-sammenligningen](../emne/e-02-proposal-sammenligning.md) er forberedt og oppdatert 29.11. Full innleveringscommit, rent miljø/README, tester, faktiske kjerneflyter og endelig avviksvurdering gjenstår. Ren-klone-kontrollen på macOS fra 12.11 (OP-05) er historisk bevis og erstatter ikke sluttkontrollen av leveringsversjonen. |
| AV-20/21/22, ÅB-8 og story 5.8 | Terminaloppsettet og regelen for delvis levering er avgjort. Nøkkelleveransen i AV-21 er bortfalt 2026-12-09: Faglærer krever at ingen nøkler leveres, sensor lager sin egen, og README dokumenterer hvilken nøkkel som trengs (§11). Kontroll av git-historikk og sporede `.env`, og ren klone med demo og live gjenstår. Følg [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md). Nøkkelverdien skal aldri inn i repoet. |
| T4: endret forklaringsgrunnlag | Variant A (egen frontendtilstand og «Last på nytt» i begge flater) og C (README) er levert i PR #44, merget i `f5a83f4`; tiltaket er `done` i [sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml). API-endringen (B) er valgt bort. [KI-loggen](../ki-logg/2026-11-29-retro-5-t4.md) bevarer rettinger og historiske mutasjonsresultater. Den avtalte manuelle kontrollen mot ekte backend, med fokus og 680 px, gjenstår i [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md). |
| T2/T3: gjenstående manuell kontroll og fokus | Kodeendringene er levert i PR #43. «Prøv igjen» under oppstartstolkning skal kontrolleres mot ekte backend ved sluttkontrollen ([sjekklisten](../innlevering/sjekkliste-live-ki.md)). Fokusproblemet ved 404 som tømmer kandidatlisten etter «Prøv igjen» eller «Lagre» står i [utsatt arbeid](../../_bmad-output/implementation-artifacts/deferred-work.md). |
| S2/S3: nye forsøk | Avgjort 2026-12-02 av Johan: ingen endring i v1. «Prøv igjen» gjelder ikke ventende tekster, og en bufret reservetekst etter forbigående feil prøves ikke på nytt i samme visning. Dagens oppførsel er dokumentert i [refleksjonsgrunnlaget §6.1](../emne/refleksjonsrapport-stoffgrunnlag.md#61-kodekvalitet-og-vedlikehold), og spørsmålene står i [retroen](../../_bmad-output/implementation-artifacts/epic-5-retro-2026-11-28.md). |
| K-05: kontrollkvittering og kjente begrensninger | Kontrolloppgaven er lukket 2026-12-02; [§14.3](#143-k-05-kontroll-og-kvittering-2026-12-02) viser omfang, konkrete spor og kjente hull. Manglende septemberprompter er fortsatt et dokumentasjonsforbehold og følges i eksisterende innleveringssjekkliste. Ingen fullstendighetsgaranti for alle KI-økter er gitt. |
| K-06: videre dokumentvedlikehold | De tre beslutningsdokumentene, [PRD §8](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/prd.md), [vurderingsmatrisens nåstatus](../emne/vurderingsmatrise.md) og referatets T4-omtale er avstemt. Eldre milepælsavsnitt beholdes som daterte historiske bevis. Aktuell statussamordning er utført; E-02s endelige dokument-/leveransekontroll består. |
| Problemvalidering | Avklaringspunktet lukket 2026-12-04 med AV-24, bekreftet av Kim O. Skinstad på vegne av gruppa (§11). Gruppa godtar dagens bevisomfang for prototypen: [behovssamtalen med MJ](../testing/2026-11-22/p13-protokoll.md#mj-25112026) er ett begrenset lokalt behovssignal. P-13 og positive regelkontroller foreligger. Ingen bred problemvalidering eller målt tidsbesparelse hevdes. Sterkere påstander krever mer behovsbevis; P-13 gjentas ikke for denne lukkingen. |
| Vedtatte avgrensninger og teknisk gjeld | Mobil/nettbrett er v2 (AV-17). P-07s valgfrie sammenligning er strekkmål; historisk forklaringslagring er ikke v1-krav (P-12). V1 bruker én worker; delt låsing trengs før eventuell flerprosessdrift. T5 er avsluttet som dokumentert teknisk gjeld, ikke utført refaktorering. Se [utsatt arbeid](../../_bmad-output/implementation-artifacts/deferred-work.md) og [sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml). |

De historiske meldingene OP-06/OP-07/OP-08/OP-09 gjelder arbeidsrekkefølge og
ansvar ved tidligere milepæler; de er ikke nye restoppgaver. Ingen nye ansvarlige
eller frister er tildelt gjennom denne statusoppdateringen.

### 14.3 K-05: kontroll og kvittering 2026-12-02

**Konklusjon:** K-05s kontrolloppgave er utført og lukket med de dokumenterte
begrensningene nedenfor. Eksisterende dokumentasjon gir etterprøvbare spor fra
oppgave/instruksjon til leveranse, retting, gjennomgang og kontroll i det undersøkte
utvalget. Ingen ny loggrutine er innført, og manglende kilder er ikke rekonstruert.

**Omfang og utfører:** Codex, på oppdrag fra Kim O. Skinstad, på lokal `main`
`7e3fcab` før dokumentendringene. Kontrollgrunnlaget er sporede prosjektfiler.
Utvalget er ÅB-3-planleggingen og åtte leveranser fra alle fem epics: 1.1, 2.3,
3.2, 4.3, 4.7, 5.4, 5.7 og 5.9, med oppfølgingslogger og gjennomgangsnotater.
Dette er en avgrenset innholdskontroll, ikke en revisjon av hver commit, alle
KI-økter eller alle testpåstander. Historiske testresultater og mutasjoner er lest
som dokumentasjon; de er ikke kjørt på nytt her. Den nye kjøringen nedenfor gjelder
bare planleggingsskriptets regneeksempler. Ingen ny menneskelig kodegodkjenning,
live-kjøring eller sluttkontroll av leveringsversjonen er påstått.

| Utvalg og oppgave-/instruksjonskilde | Leveranse og konkret retting | Gjennomgang og dokumentert kontrollspor |
| --- | --- | --- |
| [1.1: prosjektoppsett](../ki-logg/2026-10-19-prosjektoppsett.md) | Kort, ordrett startprompt kobles til story 1.1 og arkitekturen. Skjelettet leveres; `httpx` byttes til `httpx2` etter deprekeringsvarsel. | Loggen oppgir egentest, bygg og serverkontroll, og hva som ikke var prøvd. Den er egenrapportering; dette utvalget dokumenterer ikke en uavhengig gjennomgang for 1.1. |
| [2.3: 11-timersregelen](../ki-logg/2026-11-11-11-timersregelen.md) | Implementeringsinstruksjon og spesifikasjon følger regelen. UTC-/historikkberegning og for svake kollisjonstesthjelpere korrigeres. | [Gjennomgangslogg i spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-2-3-filtrere-pa-11-timersregelen-daglig-hvile.md#review-triage-log), navngitte grense-/sommertidstester og historiske mutasjoner med røde utfall. |
| [3.2: godkjenning og bemanning](../ki-logg/2026-11-15-godkjenning-bemanning.md) | Oppdraget og implementeringsprompten er bevart. Sene svar, inkonsistent GET-grunnlag, merkeidentitet og transaksjonseierskap rettes. | [Gjennomgangslogg](../../_bmad-output/implementation-artifacts/spec-3-2-godkjenning-og-bemanning.md#review-triage-log) og loggens AD-5-oppfølging beskriver funn, avgjørelser, kjørte tester og grensene for nettleserkontrollen. |
| [4.3: kostnad](../ki-logg/2026-11-15-story-4-3-kostnad.md) | Brukerprompt, merkostnadsleveranse og rettinger av lønnsvalidering, ny bekreftelse og misvisende tidsavrunding er bevart. | [Gjennomgang og kontroll](../../_bmad-output/implementation-artifacts/spec-4-3-forenklet-kostnad-per-kandidat.md) samt historisk mutasjon av overtidsmerking med den røde meldingen i KI-loggen. |
| [4.7: ulempe](../ki-logg/2026-11-15-ulempebelastning.md) | Oppdragsreferat og sentralt instruksjonsutdrag, deterministisk beregning og retting av dobbelttelling og desimalvisning. | [Gjennomgangslogg](../../_bmad-output/implementation-artifacts/spec-4-7-ulempebelastning-per-kandidat.md#review-triage-log), [Ragnhilds gjennomgang](../../.logs/ragnhild/985-2026-11-15-17-02-30-gjennomgang-pr-24.md) og [oppfølging av KS-03-rutene](../ki-logg/2026-11-21-oppfolging-pr-24.md). Sistnevnte sier uttrykkelig at de nye radene ikke var mutasjonskontrollert. |
| [5.4: reservetekst](../ki-logg/2026-11-21-reservetekst-ved-ki-feil.md) | Oppdrag, spesifikasjonsgodkjenning, felles reservetekst og rettinger av tidsavbrudd og statusfelt dokumenteres. | [PR #37-oppfølgingen](../ki-logg/2026-11-22-oppfolging-pr-37.md) bevarer Johannes' rettingsprompt, fem konkrete funn, rettinger og historiske mutasjonsutfall. Den skiller testtransport fra produksjon og testadapter fra ekte demo. |
| [5.7: demo](../ki-logg/2026-11-22-demo-modus-uten-api-nokkel.md) | Implementeringsprompt og leveranse er bevart. PR #38-oppfølgingen dokumenterer retting av ufullstendig oppslagsidentitet, portbrudd og manglende kildemerking. | [Gjennomgangslogg for oppfølgingen](../../_bmad-output/implementation-artifacts/spec-pr38-demooppslag-og-kildemerking.md#review-triage-log), rettingsprompt og datert backend-/frontend-/nettleserkontroll i samme KI-logg. Tidlig plassholder og senere levert innhold må leses i rekkefølge. |
| [5.9: preferanseredigering](../ki-logg/2026-11-26-story-5-9-redigere-preferansetekst.md) | Implementeringsprompt, versjonsbasert lagring og rettinger av 404-flyt, radmeldinger og svekket lekkasjetest er bevart. | Samme logg har separate avsnitt for implementeringsgjennomgang, manuell prøve og Johannes' PR #42-gjennomgang, samt navngitte historiske mutasjoner og sluttresultater. Rettingsprompten fra 28.11 er gjengitt; alle mellomliggende prompter er ikke bevart. |

**Tak 300 – kontroll av beslutningskjeden og ny regnekjøring.**
[ÅB-3-loggen](../ki-logg/2026-11-02-ab-3-ulempebelastning.md) bevarer ordrette
styrende prompter, leveransen, Mithads gjennomgang og rettingene 02.11:
det uriktige 136-eksemplet, antatte vakttider og manglende innsjekking av skriptet.
Gruppas valg er registrert i AV-11, og [PRD §4.3 og §9](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/prd.md)
beskriver taket som en antakelse basert på regneeksempler, ikke en ekstern fasit.

Ny kjøring: `backend/.venv/Scripts/python.exe scripts/ulempe_regneeksempler.py`
fra roten, uten nettverk, exit 0. Profil A–G viste avrundede poengsummer
**0, 79, 108, 135, 182, 248 og 323**, som loggen fra 02.11. Profil E ga
**182 = 16 + 2 × 32 + 3 × 34**, og ved tak 300 score 39,3. Ved tak 240
fikk profil F og G begge 0; ved 432 lå B–E på 57,9–81,6. Dette gjenskaper
det dokumenterte sammenligningsgrunnlaget for valget av 300. Det viser ikke at
profilene er empirisk representative, eller at domenekodens grensetilfeller er
verifisert på nytt; skriptet er et separat planleggingsverktøy uten sommertid
i eksempeluka.

**Kjente hull og kildegrenser.**

- Originalprompter fra planleggingen i september er ikke dokumentert som
  gjenfunnet. Mangelen er allerede ført i [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md#andre-oppgaver-før-innlevering).
  Dagens rapportutkast opplyser også om den. Kvitteringen bygger ikke på nye
  rekonstruerte sitater og lukker ikke dette kildehullet.
- Ikke alle loggene er komplette transkripter: 2.3 gjengir en forkortet sti i
  implementeringsinstruksjonen, 4.7 et instruksjonsutdrag, og 5.9 sier at
  rettingspromptene fra 26.11 ikke føres inn i ettertid. Instruksjon, spesifikasjon
  og rettingsspor må leses sammen. Påstanden «alle prompter er lagret ordrett»
  støttes ikke av denne kontrollen.
- KI-skrevne logger er egenrapportering. Gjennomgangslogger, navngitte menneskelige
  oppfølginger og historiske kontrollresultater supplerer dem, men gir ingen
  garanti for hver generert linje. 1.1 dokumenterer egentest, og oppfølgingen av
  4.7 gikk direkte på `main` uten ny uavhengig gjennomgang. Ingen universell
  påstand om uavhengig gjennomgang av alle endringer legges til grunn.
- Gamle «gjenstår»-tekster kan være historisk riktige. Oppfølgingslogger,
  spesifikasjonenes daterte restkontroller, sprintstatus og vurderingsmatrisens
  nåstatus brukes for å skille dem fra dagens restarbeid. E-02/T6 og T4s avtalte
  manuelle sluttkontroll er fortsatt åpne.

**Kvittering:** Kontrolloppdraget i K-05 er oppfylt ved at tilgjengelige spor,
takets begrunnelse og dokumentasjonshull er undersøkt og rapportert her.
Lukkingen er en kontrollkvittering på Kims oppdrag, ikke et nytt gruppevedtak om
loggregler eller en påstand om at arkivet er fullstendig. K-06s aktuelle
statusrettelser er utført; den samlede leveringskontrollen beholdes i E-02.
