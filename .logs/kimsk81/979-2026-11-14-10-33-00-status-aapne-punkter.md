# Status åpne punkter

## 2026-11-14 kl. 10:33 — Kimsk81

### Oppgave
Gå gjennom `.logs/kimsk81/issues.md` og avgjøre hvilke åpne punkter som har tilstrekkelig dokumentert grunnlag for å lukkes.

### Plan
- Lese sesjonslogg-reglene og sensorveiledningen.
- Kontrollere statusnotatene for PR #16 mot spesifikasjonen, review-loggen, testresultater og utsatt arbeid.
- Lukke ferdigbehandlede punkter og beholde beslutninger/arbeid som fortsatt gjenstår.

### Resultat
Lukket PR #16-punktet om #4189-testen, dokumentkonfliktene og verifikasjon etter sammenslåing. Kildene viser rettet test (`f59f69b`), løste konflikter, 412 backendtester, 48 frontendtester og vellykket bygg. Lukket også spørsmålet om «Avbryt uten kall»: PR5 presiserer at det betyr uten skrivekall; GET-kallene ved ny visning er tilsiktet etter P-09.

Delte det sammensatte punktet om godkjenningstekst/nattevakt: PR3s tekstinnvending er avvist med begrunnelse i review-loggen, mens gruppens beslutning om sluttdato for nattevakter på alle flater gjenstår. Delte også punktet om «Avbryt» og komponenttest; komponenttesten er fortsatt utsatt i `deferred-work.md`/VG1 og står derfor fortsatt åpen.

Ny gjennomgang etter brukerens oppfølgingsspørsmål: Lukket de ferdige delene av BMAD-statuspunktet. Valg av startuke, Python 3.12 og test fra ren klone på macOS er dokumentert i beslutningsreferatet (OP-05) og sprintstatus; generell beslutning om eksakte versjonslåser står igjen som eget åpent delpunkt. Lukket dokumentpunktet fra PR #18: AV-15/16, gjeldende PRD §§4.5, 4.7, 5, 7 og 8, og mergecommit `1d31ea7` viser at alle de nevnte dokumentavklaringene og konflikten ble håndtert. Åpne produktvalg er ført i egne punkter. Gikk gjennom resten av åpne punkter: de krever fortsatt nettleserkontroll, komponenttest, arbeid i AGENTS.md, implementasjon/test, gruppens beslutning eller kontroll ved innlevering. Ingen ytterligere punkt ble lukket uten slikt bevis.

Ingen tester kjørt; dette var en dokumentkontroll. Arbeidskopien var ren før endringene.

### Åpne punkter
- Avklar med gruppa om sluttdato skal vises for nattevakter på alle relevante flater.
- Følg opp utsatt komponenttest av godkjenningsflaten.
- Avklar gruppens generelle valg om eksakte versjonslåser.

## 2026-11-22 kl. 10:25 — Kimsk81

### Oppgave

Gå gjennom alle åpne avkryssinger i Kims punktliste, også underpunkter, og finne hvilke som kan lukkes på dokumentert grunnlag.

### Plan

- Hent siste referanser fra origin og sammenhold punktene med vedtak, sprintstatus, spesifikasjoner, testkode og gruppemedlemmenes kontrollresultater.
- Bevar historikken og presiser restarbeidet når bare deler av et punkt er avklart.

### Resultat

Kontrollgrunnlaget er `main` ved `1e1a57b`, som også var siste commit på `origin/main` etter fetch. Av 26 åpne avkryssinger, inkludert to underpunkter, ble 11 lukket og 15 beholdt åpne. Hver av de 26 fikk en datert begrunnelse og en kilde i [punktlisten](issues.md).

| Område | Punkter lukket | Dokumentert grunnlag |
| --- | ---: | --- |
| Godkjenningsflaten og Vaktvalg | 3 | Komponenttesten fra PR #16, gjennomgangen av timeetikett, fasit, sammenligning og endret rangering i PR #31, samt rettelsen i AGENTS.md etter PR #10. |
| Kostnad, belastning og ulempe | 4 | Ragnhilds visuelle kontroll og gjennomgang av PR #24. Johannes’ vurdering av lønnsfeil og nye POST-test, integrasjonen av 4.2/4.3 og komponenttesten av alle varselkombinasjoner i PR #28. |
| Skjermleser | 2 | Oppfølgingen av timeetiketten ble avgrenset bort i v1 uten ny opplesing. Kim bekreftet at Windows Skjermleser leste «Høy belastning» riktig i Edge. Ragnhild avsluttet VoiceOver-punktet. |
| Preferansetolkning og rangering | 2 | AV-19 og OP-03 avklarer feilkontrakten i 5.1. AV-05/K-03, periodetestene og kontrollen nedenfor dekker E1–E4 fra briefen. |

Kjørte 53 backendtester på nytt. Hele [rangeringsmodulen](../../backend/tester/regelmotor/test_rangering.py), kandidatlistens test for vakter 04.10, godkjenningsgrunnlagets datafeiltest og POST-testen for endret lønn bestod. Testene brukte testmiljøet. Tidligere resultater fra nettleser, skjermleser og frontend er hentet fra de lenkede prosjektloggene.

**Kontroll av kandidatavhengig rangering.** Brukte `kandidat`, `vurder` og `VAKT` fra rangeringsmodulens tester, og kjørte domenets `ranger` med standardvektene. A hadde 300 kr/t og 20 timer i startuka, B hadde 310 kr/t og 0 timer, og C hadde 400 kr/t og 20 timer. Øvrige faktorer var like. Med A og B fikk A 67,5 og B 47,5. Med C i vurderingen fikk B 83,5, A 67,5 og C 27,5. B fikk flere kostnadspoeng da høyeste kostnad økte. Begge rekkefølgene og alle fem poengverdiene ble kontrollert mot forhåndsberegnede forventninger. Dette var en engangskontroll.

### Åpne punkter

De 15 gjenværende avkryssingene er oppdatert i [issues.md](issues.md).

- Fire gjelder nettleseren. Kontroller kontrast og returknapp i godkjenningsflyten, tom- og feiltilstand i Vaktvalg, kostnadsraden med begge varsler og story 4.6 i vanlig Chrome med rullefelt ved 680 px. For 4.6 gjenstår også designvalget om totalscore på to linjer.
- Fire gjelder produktbevis og levering. Det gjenstår lokal problemvalidering, P-13-prøven med designvurdering, sammenligning med godkjent proposal ved innlevering og gruppas valg av sensornøkkel, betaling og kreditt.
- Fire gjelder gruppevalg og dokumentasjon. Det gjenstår sluttdato for nattevakter, generell versjonslåsing, presisering av «åtte timer» i AV-02 og samordning av epic 4-konteksten.
- Tre gjelder KI og datagrunnlag. Disse er betinget støtte for flere serverprosesser og A–B–A ved tekstredigering, om 5.9 skal leveres eller utsettes, og restkontrollene for P-06/P-08. KS-03s 16 tidskategoriruter og #4127-fasiten er allerede dekket.

## 2026-11-22 kl. 10:41 — Kimsk81

### Oppgave

Bruk BMAD til å prioritere handlinger som kan lukke flere punkter, og gi konklusjonen som en instruks til en ny chat.

### Plan

- Bruk bmad-help, den installerte katalogen, sammenslått konfigurasjon, punktlisten, sprintstatus og OP-16-sjekklisten til å velge passende arbeidsflyter.
- Prioriter kontroller og dokumentrettelser som kan utføres nå, og beskriv hvilke rester som trenger testperson eller gruppevalg.

### Resultat

Anbefalte først nettleserkontroll av godkjenningsflyt, Vaktvalg, begge varselmerker og 4.6, deretter dokumentrettelser i epic 4-kontekst og AV-02, og samlet kontroll av P-08 og KI-språk. OP-16 sier at automatisert dekkede funksjonsflyter slipper samme manuelle kontroll. Ny chat bør derfor vurdere om de gamle funksjonstestkravene kan avsluttes med eksisterende bevis, samtidig som layout, kontrast og synlig fokus undersøkes i nettleser.

Instruksen peker til bmad-help [BH], Sprint Status [SS] med handling status, Walkthrough [WT] for menneskelig gjennomgang og Build [BD] ved nødvendige kode- og testendringer. Build følger prosjektets krav om underagenter. Gruppevalg om nattevaktdato, versjonslåser, 5.9 og sensorbetaling må avklares med brukeren. P-13 krever en faktisk testperson og kan kombineres med innsamling av lokal problemvalidering. E-02 kan forberedes nå og sluttføres ved innlevering. Støtte for flere serverprosesser er fortsatt betinget av fremtidig driftsbehov.

BMAD-konfigurasjonen ble løst med backendens Python etter at uv ble stoppet av tilgang til sin cache. Katalogen og eksisterende prosjektbevis ble lest. Ingen nye apptester ble kjørt i denne planleggingsoppfølgingen.

### Åpne punkter

De eksisterende 15 punktene i issues.md videreføres. Ingen nye punkter.

## 2026-11-29 kl. 12:53 — Kimsk81

### Oppgave

Brukeren ba om en bred BMAD-gjennomgang av egne åpne punkter: finn hva som allerede er avklart, hva som kan avklares nå, og oppdater avkryssingene med dokumentert grunnlag.

### Plan

- Bruk `bmad-help` og `bmad-sprint-planning` med handling `status`, les sensorveiledningen og kontroller alle åtte åpne avkryssinger, også underpunktet om versjonslåser.
- Sammenhold beslutningsreferat, avklaringsrunde, sprintstatus, utsatt arbeid, P-13, vurderingsmatrise, E-02, README, innleveringssjekkliste, testkode og KI-logger. Hent PR-gjennomgangene for #37 og #42 og oppdater origin-referansene.
- Kjør relevante eksisterende tester. Lukk bare hele punkter med bevis; presiser det som er delvis løst, og behold reelle gruppevalg og leveringskontroller.

### Resultat

Arbeidskopien var ren ved oppstart. Lokal kode var `d451d67`. Fetch viste i tillegg tre nyere commits på `origin/main`, sist `68aff7f`; disse ble lest uten å flette dem inn. Ingen kode, styringsdokumenter eller andre brukeres logger er endret.

Fire av åtte åpne avkryssinger i [issues.md](issues.md) er lukket:

| Punkt | Grunnlag |
| --- | --- |
| README og sensorlenke | `c625afe` presiserer at 19 betalte tolkekall gjelder nyinnlastede testdata og at lagrede tolkninger, også fra demo, gjenbrukes. Innleveringssjekklisten har riktig lenke og viser til steg 2, variant A. Det gamle sensorutkastet er erstattet. |
| P-01–P-09/P-11-samlepunktet | Siste registrerte rest var gjennomgang og integrasjon av 5.4. GitHub bekreftet Johannes' godkjenning og merge av PR #37 22.11 i `4bca0ae`. KI-loggene dokumenterer integrasjon, nettleserkontroll og mutasjoner; tidligere P-08- og språkkontroll er allerede dokumentert i punktlisten. |
| P-10B / story 5.9 | GitHub bekreftet at Johannes godkjente PR #42 på vegne av gruppa, etter rettelser i `9293157`, og merget 28.11 i `c6817df`. Sprintstatus har storyen og tiltaket som `done`. Forslaget om utsettelse 22.11 ble ikke vedtatt. |
| Sensornøkkel, ansvar og kreditt | AV-21, vedtatt 28.11, velger felles utviklingsnøkkel med kredittgrense og Johannes som eier og ansvarlig for levering og bytte. Vedtaket begrunner eksisterende kreditt ut fra forbruk. Dette lukker gruppevalget, mens faktisk levering og kontroll fortsatt gjenstår. |

Delvis løste punkter er presisert uten å viske ut historikken:

- A–B–A er håndtert med `preferanseversjon` i 5.9. KI-loggen for 5.9 dokumenterer mutasjoner der fjerning av versjonskontrollen gjorde de navngitte testene røde. Resten av 5.1-punktet gjelder bare eventuell flerprosessdrift; én worker er fortsatt v1-avgrensningen.
- P-13 er lukket 25.11. MJ har faktisk turnuserfaring og beskrev manuell kontroll av vaktlister. Den tidlige forespørselen i chatten om ytterligere behovsbevis hadde et feil premiss om deltakeren; dette ble korrigert da hele protokollen var lest. Protokollen og E-02 kaller samtalen et lokalt signal, ikke full problemvalidering. Punktet om nyttebevis holdes derfor åpent med dette reduserte omfanget.
- E-02 er forberedt og oppdatert 29.11, men sluttkontrollen må knyttes til innleveringscommit. AV-21/22 lukker beslutninger, ikke historikksjekk, ren klone med sensoropplegget, nøkkellevering eller bytte etter sensur.
- Generell versjonslåsepolicy har fortsatt ingen dokumentert gruppeavgjørelse. Et konkret forslag om å videreføre eksakte låser med kontrollerte oppdateringer er ført i punktlisten. Brukeren fikk et valgfritt spørsmål om nyere gruppevedtak og ytterligere behovsbevis; ingen ny avgjørelse er forutsatt uten svar.

**Bred BMAD-status.** Statusverktøyet leste den lokale sprintfilen: 30 ferdige stories, fem ferdige epics, én ferdig og fire valgfrie retrospektiver, ingen risiko-/formatvarsler. Åpne tiltak var versjonslåser og T4–T6. Nyere `origin/main` i `68aff7f` presiserer at T4 er `in-progress` med variant A (egen frontendtilstand/oppdateringsknapp, gjenstår) og C (README, utført), mens variant B er valgt bort. T5 er avsluttet som kjent teknisk gjeld, ikke utført refaktorering. T6s faktiske leveringskontroller gjenstår. Disse tiltakene er allerede fulgt i Johannes' punktliste og sprintstatus og er ikke opprettet på nytt hos Kim. Det samme gjelder S2/S3 og kjent fokusproblem når 404 etter preferansehandling tømmer kandidatlisten; ingen av dem er dokumentert rettet gjennom denne gjennomgangen. BMADs generiske forslag om flere retrospektiver er valgfritt og lukker ikke leveringskontrollene.

**Kvalitetssikring i denne økten:**

- Backend: `.venv/Scripts/python.exe -m pytest tester/api/test_preferanseredigering.py tester/lagring/test_preferansetolkning.py tester/api/test_avveining.py -q` fra `backend/`: **88 bestått**.
- Frontend: `npm.cmd exec -- vitest run tester/komponenter/avveining.test.tsx` fra `frontend/`: **28 bestått**. Én kjøring, ingen parallelle frontendkjøringer. Vite varslet om fremtidig endring i konfigurasjonslasting; ingen testfeil.
- Ingen nye tester eller mutasjoner er laget. Resultatene er nye kjøringer av eksisterende tester; påstander om hva bestemte tester vokter er forankret i tidligere dokumenterte mutasjoner. Ingen live-kall, ny nettleserkontroll eller full innleveringskontroll er utført.
- BMADs uv-kjøringer og autentisert GitHub-lesing brukte godkjent eskalering. Fetch ble kjørt på nytt utenfor sandboxen etter tilgangsfeil på `.git/FETCH_HEAD`.
- Dokumentkontrollen bekreftet fire nye avkryssinger, fire gjenværende åpne punkter og gyldig UTF-8. Tre gamle lenker i statusavsnittet fra 07.11 gikk én mappe for langt opp; de er rettet. Alle lokale lenkemål i issues.md finnes, og `git diff --check` bestod. Ingen endring av gammel statusprosa utover disse lenkene.

### Åpne punkter

Fire eksisterende avkryssinger videreføres i [issues.md](issues.md):

- Delt låsing og atomisk samordning før eventuell flerprosessdrift; A–B–A er lukket.
- Gruppa må vedta eller avvise generell videreføring av eksakte versjonslåser.
- Avklar om det lokale behovsbeviset er tilstrekkelig innenfor prosjektets ambisjon, eller dokumenter mer før sterkere påstander om validert behov brukes. P-13 og positive regelkontroller er ferdige.
- E-02 sluttkontrolleres på innleveringscommit; nøkkel- og leveringskontroller følger også eksisterende T6 og sjekklisten.

Ingen nye punkter i Kims liste. Prosjektets øvrige restarbeid er allerede registrert hos Johannes og i sprintstatus/utsatt arbeid.

## 2026-11-29 kl. 15:49 — Kimsk81

### Oppgave

Sammenhold de tre dokumentene `avklaringspunkter.md`, `avklaringsrunde-2026-11-22.md` og `prd-beslutningsgrunnlag-2026-11-07.md` med faktisk gjennomført arbeid og reelle åpne punkter. Først var oppgaven en statusundersøkelse. Brukeren ba deretter om å oppdatere de tre dokumentene med bevart historikk og oppdaterte statuser og henvisninger. Ingen vedtak eller produktfunksjoner skulle endres.

### Plan

- Les beslutningene og sensorveiledningen; sammenhold med sprintstatus, kode, eksisterende tester, spesifikasjoner, KI-logger, P-13-protokoll, E-02 og innleveringssjekklisten.
- Kontroller lokal mergehistorikk og skill historiske utsagn fra gjeldende status. Bruk tidligere gjennomgang i denne filen som støtte, men les dagens bevis.
- Kjør hele backendens eksisterende testsamling og frontendens bygg og tester. Logg funn og oppfølgingsbehov etter `sesjonslogg`.
- Ved oppfølgingen: oppdater bare de tre beslutningsdokumentene, skill historikk fra nåstatus, og kontroller lenker, overskriftsankre og bevaring av historiske svar/vedtak.

### Resultat

Grunnlaget for undersøkelsen var ren lokal `main` ved `e93468395a6a5db996687f50a96c30f232769289`. Ingen fetch eller ny GitHub-lesing ble gjort. Status gjelder denne versjonen, ikke en fremtidig innleveringscommit. De tre undersøkte dokumentene og appkoden var uendret ved undersøkelsens avslutning. Senere dokumentendringer etter brukerens oppfølgingsbeskjed er beskrevet nedenfor.

**Dokumentenes samsvar med nåsituasjonen:**

| Dokument | Vurdering og konkrete avvik |
| --- | --- |
| [Beslutningsreferatet](../../docs/beslutninger/avklaringspunkter.md) | Har nyere vedtak til 28.11 og er den viktigste beslutningskilden. P-13, AV-21 og AV-22 er riktig ført i §11. Statusoversikten i §2 og slutten av §13 henger etter: K-02 sier fortsatt at visning/test gjenstår, K-04 at kontrakt/test gjenstår, OP-16 at PR-gjennomgang gjenstår, og §13 sier at «Prøv igjen» fortsatt er åpent. K-02s eget avsnitt beskriver allerede gjennomføringen. §12 er uttrykkelig et historisk øyeblikksbilde ved dokumentsamordningen 10.11; de gamle gjenstår-tekstene bør få en tydelig henvisning til dagens status, ikke skrives om som om arbeidet var gjort 10.11. |
| [Avklaringsrunden 22.11](../../docs/beslutninger/avklaringsrunde-2026-11-22.md) | Punkt 1 er fortsatt riktig: startdato i v1, samlet sluttdatoendring i v2. Punkt 2, generell versjonslåsepolicy, er fortsatt åpent. Punkt 3 er gjennomført ved story 5.9/PR #42, ikke utsatt. Punkt 4 er avgjort ved AV-21: felles utviklingsnøkkel med kredittgrense, Johannes som eier og ansvarlig for levering/bytte. Anbefalingen om egen sensornøkkel ble ikke vedtatt. Svarene fra 22.11 er gyldig historikk, men trenger datert oppfølging for å unngå å fremstå som dagens åpne liste. |
| [PRD-beslutningsgrunnlaget 07.11](../../docs/beslutninger/prd-beslutningsgrunnlag-2026-11-07.md) | God kilde til alternativer, begrunnelser, medlemmenes svar og vedtak 08.–09.11. Dokumentet sier selv at det ikke kontrollerer implementasjonen. §§6–8 er derfor historiske arbeidslister, ikke en gyldig liste over dagens mangler. Dokumentinnarbeiding ble utført 10.11 med valideringsrapport, implementasjonen er senere levert, mobilvalget er tatt og P-13 er lukket. E-02s endelige leveransekontroll gjenstår fortsatt. |

**Faktisk gjennomføring:** Alle 30 stories i epic 1–5 står `done` i [sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml). Dette er sammenholdt med kode og testmoduler, ikke brukt alene som bevis.

| Punkter | Gjennomført og bevis |
| --- | --- |
| P-01–P-03 | Merkostnad med 36-timersgrense og 150 % overtid, oppdeling per berørt kalenderuke og kostnadsvisning med timer/satser: `backend/domene/regelmotor/kostnad.py`, `timer_i_uka.py`, domenetestene og `frontend/src/komponenter/Kostnadsvisning.tsx`. Kostnaden beregnes i Decimal, og rangeringsinput går gjennom float som vedtatt 15.11. |
| P-04 / K-02 | Eksakt grense 32:24, Ingrid på 32 timer under grensen: `timebelastning.py`, `test_timebelastning.py`, kandidat-API-testene og dokumentert nettleserkontroll 15.11. §2s resttekst er utdatert. |
| P-05 / OP-03 / AV-19 | Midlertidig 50 med separate statuser, avgrensede forsøk og «Prøv igjen» er levert. OP-03 ble lukket 19.11 i PR #33; story 5.2 er også ferdig. Nyere T2/T3 forbedrer feilhåndteringen, men er ikke bevis for at den opprinnelige knappen mangler. |
| P-06/P-07 / K-04 | Porten, strukturerte og faktakontrollerte påstander, referanseregel og reservetekst er levert i 4.4 og 5.3/5.4; `domene/porter/rangering.py`, `adaptere/ki/avveining.py`, API-ruten og tilhørende tester. Lokal historikk bekrefter merge av PR #37 i `4bca0ae`. [Kontrollen 22.11](../../docs/testing/2026-11-22/kontroll.md) og [påstandsgjennomgangen](../../docs/testing/2026-11-22/paastander.md) dokumenterer språk/fakta. Valgfri sammenligning mellom to merkede kandidater er fortsatt et strekkmål, ikke et manglende v1-krav. |
| P-08 / KS-04 | Vurdering og godkjenning stoppes for alle fem faktiske periodekantvakter #4261–#4265. `spec-p-08-fem-periodekantvakter.md`, [KI-loggen](../../docs/ki-logg/2026-11-22-p-08-periodekantvakter.md) og API-testene dokumenterer kontrollen. Den kjente datagrensen er beholdt; den skal ikke «løses» ved å anta fri etter den. |
| P-09 / P-12 | Varig godkjenning, kontroll av endret grunnlag og ny bekreftelse er levert i 3.2 og senere integrasjon. Forsinkede svar forkastes. Vist forklaring lagres ikke historisk, i samsvar med P-12A; dette er en vedtatt avgrensning. T4s tydeligere melding ved endret forklaringsgrunnlag er en fortsatt åpen UX-forbedring. |
| P-10B / story 5.9 | Levert og merget 28.11 i `c6817df` (PR #42). PUT-ruten, redigeringsskjemaet, ugyldiggjøring og `preferanseversjon` finnes. [KI-loggen](../../docs/ki-logg/2026-11-26-story-5-9-redigere-preferansetekst.md) dokumenterer blant annet A–B–A-kontroll og mutasjoner. Forslaget fra 22.11 om utsettelse ble ikke vedtatt. |
| P-11 / P-13 / OP-02 | Tomtilstanden er levert. Ekstern P-13 er gjennomført og godkjent 25.11: [protokollen](../../docs/testing/2026-11-22/p13-protokoll.md). Ny datafeiltekst er godkjent av gruppa, men ikke prøvd på en ny deltaker; det er en dokumentert begrensning. Mobil/nettbrett er v2 (AV-17), smale skrivebordsvinduer er kontrollert. |
| AV-01/07/09–12, KS-02/03 | Ulempeberegning og rangering er levert; 672 faktiske timer, tak 300 og vekter 40/20/15/25 finnes i domenet. KS-03-kontrollen er fra 15.11, og [oppfølgingen 21.11](../../docs/ki-logg/2026-11-21-oppfolging-pr-24.md) dekker alle 16 kategoriruter med uavhengig tabellfasit. §8s gamle arbeidstekster beskriver ikke nye kodehull. |
| OP-16 | Komponenttestriggen er på main; lokal historikk viser PR #20 i `388f1fb`. «PR-gjennomgang gjenstår» i referatets §2 er foreldet. |
| E-01 | Lukket som dokumentasjonspunkt 08.11; kilden er gruppas gjengivelse av faglærers muntlige utsagn. Ingen ny formell avklaring er innhentet. |

**Reelle rester og avgrensninger:**

- Generell videreføring av eksakte versjonslåser krever fortsatt gruppevalg. Eksakte låser finnes allerede i manifest/requirements; det er ikke det samme som et generelt vedtak.
- E-02 og T6 må sluttføres på innleveringsversjonen. [E-02-forberedelsen](../../docs/emne/e-02-proposal-sammenligning.md) er oppdatert 29.11, men full commit-ID, rent miljø, faktiske flyter og endelig avviksvurdering mangler. [Innleveringssjekklisten](../../docs/innlevering/sjekkliste-live-ki.md) har uavkrysset historikksjekk, kontroll av sporede `.env`, ren klone i demo/live, levering av nøkkelen, stopp av utviklingsbruk og bytte etter sensur. Kontroll av «Prøv igjen» mot ekte backend under oppstartstolkning er også utsatt hit. Tidligere macOS-/ren-klone-test fra 12.11 erstatter ikke dette.
- T4 variant A gjenstår: egen tilstand for endret forklaringsgrunnlag og knapp for å laste listen på nytt. README-delen er gjort, API-variant B er valgt bort. T5 er avsluttet som dokumentert teknisk gjeld; refaktoreringen er ikke utført.
- S2/S3 er fortsatt spørsmål om å tillate nytt forsøk mens preferansen venter, og å prøve en reservetekst på nytt etter forbigående feil. Dagens atferd er dokumentert som begrensning, ingen endring er vedtatt. Et kjent fokusproblem etter 404 som tømmer kandidatlisten er også ført i utsatt arbeid.
- Flere serverprosesser er fortsatt betinget fremtidig arbeid; én worker er v1-avgrensningen. A–B–A er allerede løst i 5.9. Lokal behovssamtale er gjennomført, men gir ikke grunnlag for en sterk påstand om full problemvalidering.
- K-05 har nå vesentlig tilgjengelig grunnlag: [ÅB-3-loggen](../../docs/ki-logg/2026-11-02-ab-3-ulempebelastning.md) inneholder prompt, leveranse, retting, review og begrunnelse for tak 300; `scripts/ulempe_regneeksempler.py` bevarer regnegrunnlaget. Referatet har ingen eksplisitt sluttkvittering for den samlede K-05-kontrollen. Dette funnet er ikke en full revisjon av alle KI-logger.
- K-06s dokumentinnarbeiding fra 10.11 er utført, men dagens statussamordning er ikke ferdig. Også gjeldende PRD §8.1 og eldre storyavsnitt i vurderingsmatrisen har tekst om senere levert arbeid. Anbefalt retting er datert nåstatus med lenker til bevis, bevart historikk og ingen tilbakedatering av vedtak.

**Kvalitetssikring:** Frontendbygget bestod; `npm.cmd run test` ga 52 beståtte modultester og 102 beståtte komponenttester på Node 24.19.0. Kun én frontendtestkjøring. Full backendkjøring på Python 3.14.7 ga 944 beståtte og én feilet kontroll på 151,93 sekunder: `test_ruff_finner_ingen_feil` fant ikke modulen `ruff` i det lokale miljøet. Installerte den allerede sporede avhengigheten med `uv pip install --no-cache --python .\backend\.venv\Scripts\python.exe ruff==0.17.6`, uten å endre requirements eller kode. Kjørte bare den feilede kontrollen på nytt: én bestått på 0,16 sekunder. Alle 945 testtilfellene har dermed bestått samlet over de to kjøringene; det er ikke en ny full kjøring etter installasjonen. Import-linter-kontrollen bestod i fullkjøringen. Ingen nye tester, mutasjoner, live-kall, nøkkellesing eller ny nettleser-/ren-klone-kontroll i denne økten. Dette er ikke en ny verifisering på minsteversjonene Python 3.12 og Node 22.12.

Dokumentasjonen ble kontrollert med `git diff --check`, lokal lenkemålskontroll og opptelling av fem åpne avkryssinger. Underveis kom det en separat endring i `960-2026-11-23-21-23-00-sensorvurdering-del-1.md`; den var ikke gjort av denne undersøkelsen og ble holdt utenfor loggcommiten `edf4ff9`. Bare sesjonsfila og `issues.md` ble committet, uten push.

**Oppfølging 2026-11-29 kl. 16:08 — dokumentene oppdatert etter brukerens beskjed:**

- Arbeidskopien var ren ved oppfølgingsstart, på `e0feee0`. Tidligere funn er brukt som grunnlag, og dagens sprintstatus, kontrollbevis og dokumentenes aktuelle tekst er lest før endring.
- [Referatet](../../docs/beslutninger/avklaringspunkter.md) har oppdatert metadata og §2, daterte oppfølginger av K-04/K-05/K-06, tydelig historikkmerking i tidligere kontroll-/arbeidslister og oppdatert status for «Prøv igjen» i §13. Ny §14 samler gjennomført arbeid med konkrete bevis og reelle rester. Den opprinnelige §11 er beholdt, med ett nytt dokumentvedlikeholdspunkt 29.11.
- [Avklaringsrunden](../../docs/beslutninger/avklaringsrunde-2026-11-22.md) har fått nåstatus øverst. Bare generell versjonslåsepolicy er fortsatt et åpent gruppevalg blant de fire opprinnelige valgene. Story 5.9 er levert, og nøkkelvalget følger AV-21 med leveringsoppgavene fortsatt åpne. Opprinnelig forslagstabell og Kims svar er bevart.
- [PRD-beslutningsgrunnlaget](../../docs/beslutninger/prd-beslutningsgrunnlag-2026-11-07.md) har datert status for dokumentinnarbeidingen, P-01–P-13, E-01/E-02 og ÅB-8. Historiske arbeidslister og ferdigstillingskriterier er merket med tidsgrunnlag og lenker til referatets §14. Alternativer, medlemssvar og produktvedtak er beholdt.
- K-05 står fortsatt som delvis kontrollert; K-06 har restarbeid i gjeldende PRD og vurderingsmatrise. Disse dokumentene er utenfor den avgrensede bestillingen om de tre beslutningsfilene og er ikke endret. E-02/T6, T4, S2/S3 og dokumenterte begrensninger er ikke lukket uten utført arbeid eller vedtak.
- Kvalitetssikring: et midlertidig Python-skript kontrollerte **150 lokale lenker med overskriftsankre**, **87 historiske medlemssvar/vedtak**, hele den tidligere §11-loggen og opprinnelig forslag og svar i avklaringsrunden. Alle bestod. `git diff --check` for de tre filene bestod. Et nytt overskriftsanker i refleksjonsgrunnlaget og mellomrom på slutten av en ny metadatalinje ble rettet før sluttkontrollen. Ingen nye apptester, mutasjoner eller live-kontroller er kjørt for dokumentendringene; appkoden er uendret.
- Under oppfølgingen kom en separat endring i `docs/emne/foreløpige intern sensorvurdering 23-11-26.md`. Den er ikke gjort her og holdes urørt. Dokumentendringene ligger i arbeidstreet. Bare sesjonsloggen og punktlisten committes lokalt etter skillen; ingen push.

### Åpne punkter

De fire tidligere punktene i Kims liste videreføres. Det femte, samlede dokumentpunktet er delvis løst: de tre beslutningsdokumentene er oppdatert 29.11. Resten gjelder foreldet status i gjeldende PRD/vurderingsmatrise og samlet sluttkvittering for K-05. `issues.md` er oppdatert med denne avgrensningen. Øvrig restarbeid (T4/T6, S2/S3 og fokusproblemet) er allerede registrert i sprintstatus, utsatt arbeid og Johannes' liste og dupliseres ikke hos Kim.

## 2026-12-02 kl. 19:40 — Kimsk81

### Oppgave

Brukeren ba om en bred BMAD-kontroll av om de åpne punktene i egen `issues.md` er avklart og kan lukkes.

### Plan

- Bruk `bmad-help` og `bmad-sprint-planning` med handling `status`, og les sensorveiledningen før vurderingen.
- Kontroller alle seks åpne avkryssinger ved oppstart, også underpunktet om versjonslåser, mot beslutninger, PRD, sprintstatus, utsatt arbeid, vurderingsmatrise, rapport, KI-logger, P-13, E-02 og innleveringssjekkliste.
- Oppdater origin-referansene, følg samtidig arbeid uten å endre det, og skill utført arbeid fra avklart omfang og fremtidig levering. Bevar historikk og dokumenter presise lukkevilkår.

### Resultat

BMADs konfigurasjon og statusverktøy ble kjørt med godkjent eskalering etter at uv ikke fikk tilgang til sin cache i sandboxen. Statusverktøyet rapporterte **30 ferdige stories, fem ferdige epics, én ferdig og fire valgfrie retrospektiver**, uten risiko-, format- eller tolkningsvarsler. Bare generell versjonslåsepolicy og T6 står åpne i tiltakene. T4 er nå `done`; den avtalte manuelle kontrollen står fortsatt i innleveringssjekklisten. Et valgfritt retrospektiv er BMAD-verktøyets neste forslag, men erstatter ikke de konkrete leveringsoppgavene.

`git fetch origin` ble utført uten å flette noe inn. Ingen commits foran lokal HEAD ble vist. Arbeidet startet på `719e384`; den parallelle rapportøkten opprettet senere `d648c56` og `1649d10`. Rapporten og dens nye KI-logg tilhører den økten og er ikke endret eller inkludert i denne loggcommiten.

| Punkt ved oppstart | Vurdering og dokumentert grunnlag |
| --- | --- |
| Kims rapportbidrag | Lukket av den parallelle rapportøkten i `1649d10`, ikke av denne undersøkelsen. Den oppdaterte rapportloggen dokumenterer Kims godkjenning og innsetting i 2.2, 3.2, 4.1, 5.2 og 7.4. Tekstene finnes i arbeidskopien; all eksisterende tekst er beholdt etter hans beskjed, og senere nedkorting er skilt fra dette punktet. |
| Videre oppfølging av 5.1 | Avsluttet her i den aktive v1-listen som **avklart omfang**, ikke som løst flerprosessproblem. Review Triage Log i `spec-5-1-prov-igjen.md` og teknisk referanse avgrenser til én worker. `deferred-work.md` bevarer kravet om atomisk samordning før flere workers støttes. Koden bruker fortsatt prosesslokale `threading.Lock`; 5.9s vedvarende `preferanseversjon` og tidligere mutasjonsbevis håndterer A–B–A. Det er ingen ny beslutning om å implementere flerprosessdrift. |
| Dokumentstatus og K-05 | Delvis løst. PRD §8/§8.1 er oppdatert 02.12; vurderingsmatrisens innledning og nåstatustabell skiller historiske milepæler fra dagens leveranse. Disse delene trenger ikke gjentas. Referatets K-06/§14.2 omtaler fortsatt foreldet matrisestatus, og T4-raden sier fortsatt at variant A gjenstår, selv om sprintstatus og matrisen viser levert PR #44. Samlet, avgrenset K-05-kvittering gjenstår. ÅB-3-loggen bevarer prompt, rettinger, review og regnegrunnlag for tak 300. Rapporten og innleveringssjekklisten oppgir fortsatt manglende ordrette septemberprompter. Stikkprøvene av 1.1, 5.1 og 5.9 viser tilgjengelige prompt-/rettings-/kontrollspor, men er ikke en full revisjon av alle KI-logger. Ingen manglende originalprompter er rekonstruert. |
| Generelle versjonslåser | Åpent gruppevalg. Avklaringsrunden 22.11, referatet §14.2 og sprintstatus sier fortsatt åpent; ingen nyere avgjørelse funnet i de kontrollerte kildene. Forslaget om kontrollerte oppdateringer av eksakte låser kan vedtas eller avvises av gruppa. Dagens låser er ikke et slikt vedtak. |
| Nyttebevis/problemvalidering | Delvis løst fra før: P-13 og positive regelkontroller er ferdige, og MJ har relevant turnuserfaring. Protokollen 25.11 dokumenterer konkret manuelt arbeidsforløp og antatt nytte, men avgrenser dette til ett lokalt signal uten målt tidsbruk. Ingen nyere behovsundersøkelse eller gruppeaksept av dette som tilstrekkelig bevisomfang funnet. Punktet krever uttrykkelig aksept av avgrensningen eller mer behovsbevis, ikke en ny P-13-test. |
| E-02/T6 | Fortsatt åpent på innleveringsversjonen. E-02-filen mangler endelig commit-ID, rent miljø, faktisk flyt og endelig avviksvurdering. Sjekklisten dokumenterer nå mellomkontroller av nøkkelhistorikk og sporede `.env` på `4830213` den 02.12; dette er fremgang og skal ikke omtales som helt ugjort. Historikksjekken skal gjentas på innleveringscommiten. Ren klone med demo/live, manuelle sluttkontroller og nøkkellevering gjenstår. Ny presisering av AV-21 sier at faglærer henter repoet: ingen egen prosjektinnsending eller innleveringstekst; Johannes sender nøkkelen separat. |

Punktlisten har dermed **fire åpne avkryssinger**, mot seks ved oppstart: én lukket i denne økten, én lukket i den parallelle rapportøkten. De fire er presisert med bevis og konkrete lukkevilkår. Ingen andre brukeres logger, styringsdokumenter, appkode, avhengigheter eller data er endret. Eksisterende underpunkter og historiske daterte merknader er bevart.

Kvalitetssikring: BMADs lesende statuskontroll, kildekontroll av prosesslokale låser og versjonssammenligning, kontroll av nye lokale lenker og ankre, UTF-8, antall åpne punkter og `git diff --check`. Ingen nye apptester, mutasjoner, nettleserprøver, live-kall eller hemmelighetskontroller er kjørt. Tidligere testresultater og mellomkontroller er kilder, ikke nye kjøringer her. Bare denne sesjonsfila og `issues.md` committes lokalt etter `sesjonslogg`; ingen push.

### Åpne punkter

Fire eksisterende punkter videreføres og er ført i [issues.md](issues.md):

- Dokumentstatus: avstem referatets K-06/T4-restomtaler og dokumenter omfang, tilgjengelige spor og kjente hull før K-05 sluttkvitteres.
- Gruppa vedtar eller avviser generell videreføring av eksakte versjonslåser.
- Gruppa aksepterer det avgrensede lokale behovsbeviset, eller samler ytterligere dokumentasjon før sterkere valideringspåstander brukes.
- E-02 kontrolleres på siste `main`-commit før fristen 15.12; T6 og de manuelle kontrollene følger innleveringssjekklisten. Nøkkelbytte etter sensur er fortsatt en senere oppgave.

Ingen nye avkryssinger. Fremtidig flerprosessdrift er bevart i utsatt arbeid og gjenåpnes som implementasjonsoppgave dersom driftsomfanget utvides.

## 2026-12-02 kl. 19:53 — Kimsk81

### Oppgave

Brukeren ba uttrykkelig om å gjennomføre kontroll og kvittering for punkt 1, dokumentstatus og K-05, slik at dette kunne lukkes. De tre øvrige punktene skulle beholdes.

### Plan

- Les sensorveiledningen, K-05/K-06, forrige kontroll, punktlisten og den eksisterende loggrutinen.
- Gjennomfør en avgrenset innholdskontroll av ÅB-3 og åtte leveranser fra alle fem epics: 1.1, 2.3, 3.2, 4.3, 4.7, 5.4, 5.7 og 5.9. Les oppdrag/instruksjoner, leveranser, konkrete rettinger, gjennomgangsnotater og historiske kontrollresultater, med relevante oppfølgingslogger og spesifikasjoner.
- Gjenskap regnegrunnlaget bak tak 300 uten nettverk. Før kvitteringen i eksisterende beslutningsreferat, rett de identifiserte statusrestene og oppdater vurderingsmatrisen og punktlisten. Kontroller lenker, bevaring av historikk og endringsomfang.

### Resultat

**Punkt 1 er lukket.** [Kontrollkvitteringen i referatet §14.3](../../docs/beslutninger/avklaringspunkter.md#143-k-05-kontroll-og-kvittering-2026-12-02) dokumenterer utvalget og konkrete oppgave-/instruksjons-, leveranse-, rettings-, gjennomgangs- og kontrollspor. Kontrolloppgaven i K-05 er oppfylt ved at tilgjengelige spor og hull er undersøkt og rapportert. Det er ikke gitt en fullstendighetsgaranti for alle commits, KI-økter eller testpåstander, og kvitteringen er ikke en ny menneskelig kodegodkjenning eller en ny gruppeavgjørelse om loggregler.

Kontrollen fant både tilgjengelige bevis og grenser som er ført uttrykkelig:

- ÅB-3-loggen bevarer styrende prompter, feil i det opprinnelige regneeksemplet, retting av antatte vakttider, Mithads gjennomgang og innsjekking av skriptet. AV-11/PRD dokumenterer taket som et valgt modellparameter basert på antatte profiler, ikke en empirisk fasit.
- Originalprompter fra september er ikke gjenfunnet. Denne mangelen følges allerede i innleveringssjekklisten; ingen rekonstruerte sitater er innført. 2.3 gjengir en forkortet instruksjonssti, 4.7 et instruksjonsutdrag, og 5.9 opplyser at rettingspromptene fra 26.11 ikke føres inn i ettertid. Instruksjoner og spesifikasjoner må leses sammen.
- Gjennomgangsformen varierer. 1.1 dokumenterer egentest, og oppfølgingen av 4.7 gikk direkte på `main` uten ny uavhengig gjennomgang. Derfor er matrisens tidligere universelle formulering om lik gjennomgangsform for hver ferdig story presisert. Historiske testpåstander er behandlet som historisk dokumentasjon; blant annet opplyser 4.7-oppfølgingen uttrykkelig at de nye KS-03-radene ikke var mutasjonskontrollert.

Ny kjøring fra roten: `backend/.venv/Scripts/python.exe scripts/ulempe_regneeksempler.py`, exit 0, uten nettverk. Profil A–G ga avrundede poengsummer 0, 79, 108, 135, 182, 248 og 323. Profil E ga 182 = 16 + 2 × 32 + 3 × 34 og score 39,3 ved tak 300. Tak 240 ga både F og G score 0, og tak 432 ga B–E score 57,9–81,6. Dette gjenskaper tallgrunnlaget fra 02.11; det viser ikke at profilene er empirisk representative eller at domenekodens sommertids-/grensetilfeller er kontrollert på nytt.

Referatets metadata, §2, K-05/K-06, vedtaksloggen og §14 har oppdatert nåstatus med bevart historikk. T4 er omtalt som levert i PR #44 (`f5a83f4`), med avtalt manuell sluttkontroll fortsatt åpen. K-06s aktuelle statussamordning er utført; E-02s generelle dokument-/leveransekontroll er beholdt. Vurderingsmatrisen har fått direkte bevislenke til kvitteringen og en presisering av gjennomgangsform. `issues.md` har datert lukking og **tre gjenværende åpne avkryssinger**.

Dokumentendringene er committet separat i `e3bbf6a` (**bare** `docs/beslutninger/avklaringspunkter.md` og `docs/emne/vurderingsmatrise.md`). Endringen i tidligere dokumentasjon er begrunnet i commit-meldingen: ny kontroll og foreldet status, samt for kategorisk beskrivelse av gjennomgangsformen. Ingen appkode, datamodell, testkrav eller loggregler er endret. Rapportutkastet og den nye KI-loggen for Kims rapportbidrag var allerede arbeidsendringer og er holdt urørt og utenfor commitene i denne oppgaven.

Kvalitetssikring: **48 nye lokale lenker med eventuelle ankre bestod**, UTF-8 er kontrollert, hele den tidligere §11-loggen er bevart som prefiks foran det nye tillegget, og de opprinnelige P-vedtaksradene er bevart. Navngitte historiske testeksempler for 2.3, 5.4 og 5.9 finnes fortsatt i testkoden. `git diff --check` bestod, og dokumentcommiten inneholder bare de to avtalte dokumentene. Ingen nye apptester, mutasjoner, nettleserprøver, live-kall eller nøkkellesing er utført. Sesjonsloggen og punktlisten committes i egen avgrenset loggcommit; ingen push.

### Åpne punkter

Tre eksisterende punkter videreføres i [issues.md](issues.md):

- Gruppa vedtar eller avviser generell videreføring av eksakte versjonslåser.
- Gruppa aksepterer det avgrensede lokale behovsbeviset, eller dokumenterer mer før sterkere valideringspåstander brukes.
- E-02/T6 og de avtalte manuelle sluttkontrollene gjennomføres på innleveringsversjonen etter sjekklisten. Senere nøkkelbytte følger samme eksisterende plan.

Ingen nye avkryssinger. Kjente historiske dokumentasjonshull står i kvitteringen og eksisterende innleveringssjekkliste; de er ikke fremstilt som borte ved lukkingen av kontrolloppgaven.

## 2026-12-04 kl. 22:54 — Kimsk81

### Oppgave

Brukeren ba om å bruke BMad til å dokumentere gruppas konklusjon og lukke to av
de tre tidligere prosjektpunktene: «1: ja, faste versjoner. 2: ja, det holder med
1 test.» E-02 skal vente til sluttkontrollen av innleveringsversjonen.

### Plan

- Les eksisterende punktliste og sesjonslogg, sensorveiledningen, beslutningsreferatet,
  avklaringsrunden, sprinttiltaket, produktbriefen, vurderingsmatrisen og P-13-protokollen.
- Bruk `bmad-sprint-planning` med handling `status` før og etter statusendringen.
  Kontroller lukkevilkårene mot Kims uttrykkelige gruppekonklusjon.
- Før daterte gruppevedtak med bekrefter og avgrenset bevisomfang. Samordne nåstatus,
  bevar tidligere vedtak og prøver, og kontroller lenker og endringsomfang.

### Resultat

Begge avklaringspunktene er lukket 04.12.2026, bekreftet av Kim O. Skinstad på
vegne av gruppa. [Referatet §11](../../docs/beslutninger/avklaringspunkter.md#2026-12-04--versjonslåser-og-behovsbevis-avklart-av-23av-24)
bevarer gruppekonklusjonen og de to vedtakene:

- **AV-23:** Eksakte avhengighetslåser videreføres i sporede filer. Oppdateringer
  gjøres kontrollert med relevante tester, bygg og CI på støttede minsteversjoner
  og CI-versjoner. Ingen pakkeoppdatering kreves nå. Sprinttiltakets gamle konkrete
  versjonstall er erstattet med vedlikeholdspolicyen, med historikkforklaring.
- **AV-24:** Gruppa godtar dagens behovsbevis for prototypen. Behovssamtalen med
  MJ er ett begrenset lokalt signal fra en person med turnuserfaring. P-13 og
  positive regelkontroller foreligger som forståelsesbevis og tekniske bevis.
  Ingen bred problemvalidering eller målt tidsbesparelse hevdes. P-13 gjentas ikke
  for lukkingen; sterkere påstander krever mer behovsdokumentasjon.

Referatets metadata, §2, §11 og §14.2, avklaringsrundens nåstatus, sprinttiltaket,
produktbriefens bevisavgrensning, P-13-protokollens daterte gruppeaksept og
vurderingsmatrisens nåstatus er samordnet. Dokumentendringene er committet i
`9a739a1`, med begrunnelse for endringene i tidligere dokumentasjon i brødteksten.
Bare de seks dokumentfilene inngår i denne commiten. Ingen appkode, avhengigheter,
testkrav eller data er endret.

Punktlisten har datert lukking av versjonslåser og behovsbevis, og en ny innledning
skiller dagens status fra historiske opptellinger. Av de tre tidligere
prosjektpunktene står bare E-02 igjen. De tre rapportpunktene som allerede var
opprettet i en separat økt 04.12, er bevart og fortsatt åpne. Totalt står fire
avkryssinger åpne i Kims liste. E-02-filen er urørt, og nøkkelvalget/ansvaret etter
AV-21 og senere nøkkelbytte etter sensur videreføres.

**Kvalitetssikring:** BMad-konfigurasjonen ble slått opp; ingen ekstra
aktiveringssteg eller sluttsteg var konfigurert. `uv` manglet tilgang til sin cache
i sandboxen, og oppslag/statuskontroller ble kjørt med godkjent eskalering.
Statusverktøyet viste før endringen åpne tiltak for versjonslåser og T6; etterpå
bare T6. Begge kjøringer viste 30 ferdige stories, fem ferdige epics, én ferdig og
fire valgfrie retrospektiver, uten risiko-, format- eller tolkningsvarsler.
Valgfritt retrospektiv var verktøyets neste forslag og erstatter ikke E-02/T6.

En lesende Python-kontroll mot Git-grunnlaget bekreftet **14 nye lokale lenker med
eventuelle overskriftsankre**, UTF-8, bevaring av alle opprinnelige AV-rader, hele
den eldre vedtaksloggen, hele P-13-protokollen rundt det nye tillegget og
avklaringsrundens opprinnelige forslag/svar. Opptellingen viste tre rapportpunkter
og E-02, og E-02 står fortsatt åpen i den urørte sluttkontrollfilen.
`git diff --check` bestod. Ingen nye apptester, mutasjoner, nettleserprøver,
live-kall eller nøkkelkontroller er kjørt for disse dokumentendringene.
Sesjonsloggen og punktlisten committes separat lokalt etter `sesjonslogg`;
ingen push.

### Åpne punkter

Ingen nye. Eksisterende punkter videreføres i [issues.md](issues.md):

- E-02/T6 og de avtalte manuelle sluttkontrollene venter til innleveringsversjonen,
  etter brukerens beskjed. Johannes følger opp separat nøkkellevering, stopp av
  utviklingsbruk ved fristen og nøkkelbytte etter sensur etter eksisterende plan.
- De tre separate rapportpunktene fra 04.12 gjelder ferdigstilling av gruppebidrag,
  omfang/ordantall og presisjon/drøfting. De er ikke del av denne lukkingen.
