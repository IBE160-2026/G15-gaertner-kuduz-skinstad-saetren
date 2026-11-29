# Foreløpig intern sensorvurdering 23. november 2026

> **Oppdatert 29.11.2026:** De fleste konkrete forbedringspunktene er fulgt opp.
> Se [etterkontrollen](#etterkontroll-29-november-2026) for dagens status og gjenstående
> leveringskontroller. Vurderingen og karakterene fra 23.11 er bevart som historikk;
> etterkontrollen er ingen ny karaktersetting.

## Opprinnelig vurdering — 23. november 2026

Vurdert versjon er `09c2b7f` på `main`, sammenholdt med godkjent proposal `ee6d798`. Etter vektingen i kapittel 6 blir skåren **4,80 av 5,00 (A)** for del 1. Grensen for A er 4,50. Vurderingen gjelder arbeidet fram til denne datoen. [Sensorveiledning](sensorveiledning-del-1.md)

| Kriterium | Vekt | Karakter | Hva karakteren bygger på |
|---|---:|:---:|---|
| Prosess og KI-styring | 30 % | A | Alle fire medlemmer synes i historikken gjennom prosjektperioden. Fasit og beslutningsregel for modellvalget var versjonert før forsøkene. Story 5.6 viser hvilke lekkasjer den første testen overså og hvordan gjennomgangen skjerpet testen. [Modellvalget](../ki-logg/2026-10-16-beslutningstest-haiku-luna.md) · [Oppfølging av PR #36](../ki-logg/2026-11-22-oppfolging-pr-36.md) |
| Funksjonalitet og omfang | 20 % | A | Nettleserprøven viste at fire kandidater var gyldige på #4127. Billigste kandidat ble nummer tre. Valg av nummer to utløste avviksnotat, og godkjent bemanning bestod ny innlasting. #4189 ga null treff. Da #4261 ble satt ubemannet i testkopien, stoppet vurderingen på grunn av manglende hvilegrunnlag. [Løftene i proposal](e-02-proposal-sammenligning.md) |
| Kvalitetssikring og testing | 15 % | A | Ren Windows-klone ga 892 beståtte backendtester, 52 modultester og 75 komponenttester. Frontendbygget bestod. Testene dekker blant annet samtidige godkjenninger og om en utelukket kandidat kan nå KI. Negative kontroller viser at testene faktisk avslører feil. [Godkjenningstester](../../backend/tester/api/test_godkjenningsgrunnlag.py) · [Lekkasjetest](../../backend/tester/api/test_lekkasjeinvariant.py) |
| Design og brukeropplevelse | 10 % | B | Manglende bemanning er lett å finne, og knappene har tilgjengelige navn som angir kandidaten. Fokus, kontrast og smale vinduer er dokumentert. Et gruppemedlem mistolket datafeilen. Teksten ble rettet, og en ekstern deltakers forståelse uten hint gjenstår. [Nettleserkontroll](../testing/2026-11-22/kontroll.md) · [P-13-protokoll](../testing/2026-11-22/p13-protokoll.md) |
| Kodekvalitet og arkitektur | 10 % | A | Rangeringen er deterministisk og uavhengig av KI og lagring. Godkjenningen låser, leser og kontrollerer på nytt før én samlet lagring. Arkitekturtesten håndhever importgrensen og kjører Ruff. [Rangering](../../backend/domene/regelmotor/rangering.py) · [Godkjenning](../../backend/adaptere/lagring/godkjenninger.py) · [Arkitekturtest](../../backend/tester/test_arkitektur.py) |
| README og kjørbarhet | 10 % | B | Demoen lot seg installere og bruke i ren klone med Python 3.14.7 og Node 24.19.0. Python ble kalt med full sti fordi kommandoen manglet i PATH i testmiljøet. README oppgir 19 betalte tolkekall ved oppstart. Antallet avhenger av lagrede tolkninger. Etter demoen var det null ventende tekster i databasen. Lenken til steg 2 i utkastet til sensor bruker dessuten gammel overskrift. [README](../../README.md) · [Utvalg av ventende tekster](../../backend/adaptere/lagring/preferansetolkning.py) · [Sensorutkast](../innlevering/til-sensor-innlogging.md) |
| Ryddighet i repoet | 5 % | A | Appkode, tester, planlegging og prosessbevis er lette å skille. Ingen sporet `.env`, lokal database, avhengighetsmappe eller byggemappe ble funnet. Søk etter prosjektets OpenRouter-nøkkelmønster ga null treff i filendringer og commitmeldinger i lokalt tilgjengelig historikk. Full kontroll av alle PR-referanser hører til innleveringen. [Gitignore](../../.gitignore) · [Sjekkliste](../innlevering/sjekkliste-live-ki.md) |

**Før innlevering** prioriteres ekstern P-13 med én person og tre oppgaver uten hint, helst med turnuserfaring. Presiser når de 19 tolkekallene oppstår og rett lenken til steg 2. Gjennomfør ÅB-8 med en faktisk live-forklaring fra den tiltenkte sensorløsningen. Knytt E-02, testresultater, ren oppstart og begrunnede utsettelser til samme innleveringscommit. Story 5.7 og 5.8 er merget. Story 5.9 er et planlagt tillegg som kan utsettes med begrunnelse. [Sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml) · [Sjekkliste for live KI](../innlevering/sjekkliste-live-ki.md)

## Etterkontroll 29. november 2026

Kontrollert mot lokal `main` på `e93468395a6a5db996687f50a96c30f232769289`.
Grunnlaget er dagens kode og dokumentasjon, lokal git-historikk og nye lokale
testkjøringer. Dette er oppfølging av forbedringspunktene, ikke sluttkontroll av
innleveringsversjonen.

| Forbedringspunkt fra 23.11 | Status 29.11 | Bevis og avgrensning |
|---|---|---|
| Ekstern forståelsestest, P-13 | **Lukket 25.11** | MJ, ressursplanlegger utenfor gruppa med turnuserfaring, løste alle tre oppgavene uten hint i Safari på macOS. Gruppa godkjente designvurderingen. MJ skilte datafeil fra null gyldige, men forstod ikke neste steg ved datafeil. Teksten ble endret etter prøven; den siste teksten er godkjent uten ny deltakerprøve. Dette er en kjent begrensning. [Protokoll og designvurdering](../testing/2026-11-22/p13-protokoll.md#gruppas-designvurdering) |
| Presisere når de 19 tolkekallene oppstår | **Rettet** | README knytter 19 betalte kall til nyinnlastede testdata og beskriver gjenbruk av gyldige lagrede tolkninger, også fra demo-modus (`c625afe`). Koden velger bare registrerte tekster uten gyldig tolkning, inkludert lagrede feil. [README](../../README.md#ki-demo-modus-eller-live) · [Utvalg av ventende tekster](../../backend/adaptere/lagring/preferansetolkning.py) |
| Feil lenke til steg 2 i sensorutkastet | **Håndtert** | `b664432` slettet utkastet 23.11 og flyttet innloggingen til innleveringsteksten. Den viser til README «Kom i gang», steg 2, variant A. Den gamle Sensorutkast-lenken i den historiske tabellen over peker derfor til en slettet fil. [Gjeldende innleveringstekst](../innlevering/sjekkliste-live-ki.md#i-innleveringsteksten) |
| Avklare eller utsette story 5.9 | **Levert 28.11** | Redigering av preferansetekst er merget i PR #42 (`c6817df`) og står `done`. Utsettelse av denne storyen er ikke lenger aktuelt. [Sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml) · [Implementasjon og kvalitetssikring](../ki-logg/2026-11-26-story-5-9-redigere-preferansetekst.md) |
| ÅB-8 og faktisk live-forklaring fra sensoroppsettet | **Valget er tatt; leveringskontroll gjenstår** | AV-21, vedtatt 28.11, velger den felles utviklingsnøkkelen med egen kredittgrense. Johannes eier nøkkelen og har ansvar for levering og bytte etter sensur. Nøkkelleveransen og en dokumentert prøve fra ren klone med faktisk live-forklaring gjenstår. En live-prøve av preferanseredigering i 5.9 er dokumentert 26.11, men erstatter ikke sensorprøven. [Beslutningsreferat](../beslutninger/avklaringspunkter.md) · [Sjekkliste](../innlevering/sjekkliste-live-ki.md) |
| Samlet leveringsbevis og E-02 på samme commit | **Åpent** | Sammenligningen er oppdatert 29.11 og er uttrykkelig en forberedelse. Endelig commit-ID, ren README-kjøring, testresultater, faktiske kjerneflyter og begrunnede avvik må dokumenteres på innleveringsversjonen. [E-02](e-02-proposal-sammenligning.md#sluttkontroll-ved-levering) |
| Full historikksjekk med alle PR-referanser | **Gjenstår** | Ingen `.env` er sporet i dagens lokale repo. Alle PR-referanser er ikke hentet og kontrollert i denne etterkontrollen. Den fullstendige nøkkelsjekken skal dokumenteres på innleveringscommiten etter [sjekklisten](../innlevering/sjekkliste-live-ki.md#før-innlevering). |

De konkrete svakhetene som begrunnet B i design og README 23.11, er dermed fulgt
opp. Karakterene og skåren **4,80 av 5,00** over gjelder fortsatt vurderingen fra
23.11; det er ikke beregnet noen ny skår.

### Kvalitetssikring ved etterkontrollen

På den kontrollerte versjonen bestod **945 backendtester, 52 modultester,
102 komponenttester og frontendbygget**. Kjørt lokalt på Windows med Python 3.14.7
og Node 24.19.0. Backendtestene tok 151,98 sekunder. Resultatene gjelder den lokale
utviklingsversjonen; det ble ikke gjort en ny nettleserprøve, ren klone eller live
KI-kjøring i denne etterkontrollen.

### Gjenstående arbeid før innlevering

Gjennomfør sensorprøven i demo og live, lever nøkkelen og dokumenter full
historikksjekk og samlet E-02-sluttkontroll på innleveringscommiten. Følg
[innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md) og
[E-02](e-02-proposal-sammenligning.md). AV-22 tillater at story 5.8 står `done` med
innleveringsoppgavene utsatt; storystatusen er ikke bevis for at kontrollene er
utført. Nøkkelbyttet er en egen oppgave etter sensur.
