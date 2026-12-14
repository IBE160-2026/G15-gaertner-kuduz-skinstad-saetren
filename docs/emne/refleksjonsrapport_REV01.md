# Refleksjonsrapport – Programmering med KI

## 1. Gruppeinformasjon

**Gruppenavn:** G15 – Prompt Patrol

**Gruppemedlemmer:**

- Johannes W. Gärtner – kandidatnr. 26, johannes.w.gaertner@himolde.no

- Mithad Kuduz – kandidatnr. 90, Mithad.kuduz@himolde.no

- Kim O. Skinstad – kandidatnr. 81, kim.o.skinstad@himolde.no

- Ragnhild Sætren – kandidatnr. 106, Ragnhild.saetren@himolde.no

**Dato:** 14.12.2026

## 2. Utviklingsprosessen

### 2.1 Oversikt over prosjektet

Turnushjelperen hjelper en turnusansvarlig som må bemanne én enkelt vakt på nytt, for eksempel ved sykdom, med å se raskt hvem som kan ta vakten, hvem som passer best, og hvorfor. Appen har tre lag:

- **Harde regler** fra arbeidsmiljøloven kapittel 10 filtrerer bort kandidater med manglende kompetanse, kolliderende vakt eller brudd på 11- eller 35-timersregelen.

- **En enkel rangeringsmodell** sorterer de gyldige kandidatene etter timebelastning, kostnad, ulempebelastning og egne preferanser.

- **KI** tolker preferanser skrevet som fritekst og forklarer avveiningene.

Et grunnprinsipp var at KI aldri skal beregne harde regler, arbeidstid eller kostnad, fordi slike resultater må kunne gjenskapes. KI får bare se kandidater regelmotoren har godkjent, og det er dekket av egne tester. Appen kan også kjøres uten API-nøkkel i demo-modus.

### 2.2 Arbeidsmetodikk

**Fordeling av oppgaver.** Vi brukte mye tid tidlig på et felles grunnlag: produktbrief (Kim), PRD, UX og arkitektur (Mithad) og epics og stories (Ragnhild). Dokumentene ga oss noe konkret å diskutere og ble senere referansepunktet når vi fordelte og gjennomgikk arbeid. Arbeidet ble delt i 30 stories i fem epics. Hver story hadde én eier og ble som regel levert i en egen branch med en pull request (PR), som et annet gruppemedlem skulle se over før merge. Alle fire eide stories i flere epics og leverte 10–12 PR-er hver. Prosjektoversiktens tall gjelder per 30.11.2026; historiske eksempler har egne datoer.

**Regler for samarbeidet** sto i en felles instruksjonsfil for oss og KI-agentene. Små rettelser kunne gå rett inn, mens større endringer skulle gjennom PR og gjennomgang. Vedtak ble ført i et beslutningsreferat, slik at det gikk an å se hvem som bestemte hva og hvorfor. Vi hadde sesjonslogger med åpne punkter og KI-logger for oppgaver, prompter, resultater, rettelser og kvalitetssikring, men dokumentasjonen har også hull. Testene kjørte automatisk på GitHub ved hver push. Rød test blokkerte ikke merge; den som merget, tok ansvaret.

**Verktøy for samarbeid.** Samarbeidet har fungert veldig godt, uten konflikter, og alle har bidratt. Vi hadde noen møter på Teams, men brukte mest Teams-chatten. På GitHub kunne vi jobbe parallelt i egne brancher og gi innspill i PR-gjennomgangene. Ulik faglig bakgrunn og programmeringserfaring har vært en styrke.

**Bruk av KI-verktøy.** Vi brukte Claude Code og Codex side om side, med samme agentoppsett, og BMAD til planlegging og bygging. Agentoppsettet ble godkjent i OP-04 den 04.11. Etter hvert brukte vi én kontekstagent, én implementeringsagent og tre separate gjennomgangsagenter. Implementeringsagentens egenkontroll, agentgjennomgang og et annet gruppemedlems PR-gjennomgang var ulike kontrollledd. Per 30.11 var 43 PR-er merget; 12 manglet en formell review registrert før merge på GitHub. Det betyr ikke at 12 manglet menneskelig kontroll: Johannes dokumenterte for eksempel gjennomgangen av PR #34 som en kommentar.

### 2.3 Teknologi og verktøy

- **Frontend:** React og TypeScript med Vite, testet med Vitest og Testing Library.

- **Backend:** Python med FastAPI. Regelmotoren og rangeringen er ren Python uten KI, og en test hindrer at de avhenger av resten av systemet.

- **Database:** SQLite med fiktive testdata.

- **KI i produktet:** OpenRouter med GPT-6 Luna, valgt 16.10 etter fire modelltester. Før det var Claude Haiku valgt.

- **KI i utviklingen:** Claude Code og Codex.

- **Andre verktøy:** BMAD, VS Code, GitHub Actions, linter og nettleserkontroll med skjermbilder.

### 2.4 Utviklingsfaser

**Fase 1: Planlegging (september – midten av oktober)**

Hva vi gjorde: Vi fulgte BMAD-rekkefølgen produktbrief, PRD, UX, arkitektur og epics og stories. Et endringsforslag 14.10 la til demo-modus, en nøkkel til sensor og to nye stories. KI-modellen i produktet ble valgt etter fire tester 15.–16.10: Haiku alene, sammenligning med Luna og Gemma, beslutningstest av Haiku mot Luna og robusthetstest av Luna. Forsøkene med Mistral ble stoppet av kvotegrensen. Beslutningskriteriene var bestemt før de respektive kjøringene. Faglærers tilbakemelding på PRD-en 12.11 ble innarbeidet.

Hvordan vi brukte KI: Brief, PRD, UX og arkitektur ble laget i samtaler med en BMAD-agent. KI stilte spørsmål og foreslo løsninger, mens vi diskuterte og tok valgene. Slik måtte vi ta stilling til ting vi kanskje ikke ville tenkt på selv, og flere beslutninger ble endret etter hvert som forståelsen økte. Beslutningsspor finnes i dokumentene og loggene, og for epics og stories også i PR-en. Originalpromptene fra september mangler. Rutinen fra 23.09 gjaldt KI-generert kode, og fra 15.10 har vi mer systematiske KI-logger. Kontrollen i K-05 den 02.12 viste likevel forkortede instruksjoner og andre hull. Nå når vi skriver rapporten, merker vi at manglene gjør det vanskeligere å se hvordan vi kom fram til valgene, og hva KI bidro med.

**Fase 2: Utvikling (19.10 – desember)**

Hva vi gjorde: Vi bygde epic for epic: oppsett, testdata, innlogging og vaktoversikt (1), de fire harde reglene (2), godkjenning (3), rangering, kostnad, belastning og ulempe (4) og KI-tolkning og forklaring (5). Etter epic 5 holdt vi et retrospektiv og gjennomførte fire tiltak.

Hvordan vi brukte KI: Arbeidsformen utviklet seg underveis. Story 1.1 dokumenterer egentest, mens senere stories har separate agentgjennomganger og PR-gjennomganger. Omtrent halvveis erfarte vi at overbevisende forklaringer og grønne tester ikke alltid var nok; vi måtte følge med på hva som faktisk ble utviklet. Listen beskriver opplegget vi etter hvert arbeidet etter, ikke en likt gjennomført rutine for alle stories:

- Eieren lager en branch, og en KI-agent lager en spesifikasjon med akseptkriterier fra planverket.

- En implementeringsagent skriver kode og tester og rapporterer sin egen kontroll.

- Tre separate gjennomgangsagenter som ikke har sett implementeringen, går gjennom koden. Funn blir rettet, utsatt eller avvist med begrunnelse.

- Tester kontrolleres også ved å bryte koden med vilje og se dem bli røde. Slike mutasjoner er dokumentert 11.11. Det generelle kravet om mutasjonsbevis for testpåstander i spesifikasjoner og KI-logger ble formulert som T7 i retrospektivet 28.11.

- PR-en skal gjennomgås av et annet gruppemedlem, ofte med egen KI-hjelp, og funn følges opp før merge. Denne kontrollen må skilles fra både agentgjennomgang og en formelt registrert review på GitHub.

- Arbeidet dokumenteres i KI-logg og sesjonslogg.

Et eksempel på steg 5 er Johannes' gjennomgang av PR #34. Den første prompten, ordrett:

> hent siste endringer fra repoet. Start gjennomgang av PR 34. Gi meg et overblikk over PR'en, kjør review, gå igjennom arbeidet som er gjort og start kjøringen av underagenter som utforsker og utfordrer problemene du finner.

KI kjørte tre uavhengige gjennomganger og fire agenter som skulle forsøke å avkrefte funnene. Den fant blant annet at testen som skulle vise at preferansen påvirker rangeringen, ble grønn selv når koden ble ødelagt med vilje, og testen ble skrevet om. I den andre prompten bestemte Johannes hvilke funn som skulle rettes, og hvordan. Begge promptene står i [KI-loggen](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/blob/main/docs/ki-logg/2026-11-20-rangering-tolkede-preferanser.md).

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer

**Utfordring 1: Tid og sommertid**

- **Problem:** 11- og 35-timersregelen måler hvor lang tid som faktisk går. Ved vårskiftet varer en natt fra 23 til 07 bare 7 timer, og ved høstskiftet 9. Regner programmet på veggklokka, kan en kandidat med 34 timer fri bli godkjent etter 35-timersregelen.

- **Løsning:** Tidene lagres og sammenlignes i UTC og vises i norsk tid. Vi forstod ikke først hvor viktig skillet mellom klokkeslett og faktisk tid var. Vi valgte en felles tidsbehandling for å holde kompleksiteten nede i den første versjonen.

- **KI sin rolle:** KI både laget og oppdaget feil. Gjennomgangsagentene fant lokal tid i testdataene og sommertidstester som besto selv uten omregningen. Testene ble skjerpet, og dokumenterte mutasjoner ga røde utfall da UTC-omregningen ble fjernet. Det ga et mer konkret kontrollgrunnlag enn at KI bare meldte at testene var grønne.

**Utfordring 2: Grensen på 20 KI-kall per minutt**

- **Problem:** Claude identifiserte at feilsvarene fra Luna skyldtes for mange forespørsler. OpenRouter-kontoen vår hadde en grense på 20 kall per kalenderminutt. I den første robusthetstesten feilet 63 av 340 kall.

- **Løsning:** Vi begrenset takten til 18 kall per minutt, tolket preferanser i bakgrunnen og laget forklaringer først når de ble åpnet. Med tiltakene kom alle 218 kallene fram i den neste testen.

- **KI sin rolle:** Det avgjørende for oss var gode norske tolkninger og pålitelig drift. Vi var ikke fornøyde med tolkningskvaliteten til Haiku 5.5. Luna leverte best av modellene vi fikk sammenlignet; Gemma 4 31B holdt heller ikke ønsket kvalitet. Vi beholdt derfor Luna. Vi vurderte kallgrensen som håndterbar for vårt avgrensede brukstilfelle, siden vi kunne tilpasse hvordan kallene ble sendt. Grensen ble dermed ikke en praktisk hindring for prosjektet.

### 3.2 Samarbeidsutfordringer

Utfordringene har i hovedsak vært tekniske. Når flere jobbet samtidig, fikk vi flettekonflikter, særlig i felles dokumentasjonsfiler, som regel løst ved å beholde begge endringene. Avhengige stories måtte koordineres. Testdataene og ulempebelastningen trengte for eksempel samme vakthistorikk. På Windows stoppet PowerShell kommandoen npm, og løsningen ble skrevet inn i README. Til gjengjeld kunne vi teste appen på både Windows og Mac.

Noen regler fra starten måtte justeres. Regelen om at agentinstruksjonene og loggreglene ikke skulle endres, fikk to unntak på tre dager og ble erstattet fordi den hindret vanlig vedlikehold. Det var også krevende å holde en felles forståelse av kravene. Nye spørsmål oppstod under implementeringen, og vi måtte oppdatere dokumentasjonen og følge opp endringene i berørte stories, slik at både vi og KI-agentene arbeidet etter de samme føringene. Planleggingen må altså følges opp gjennom hele utviklingen.

### 3.3 KI-spesifikke utfordringer

KI kan virke svært overbevisende også når den tar feil, og det er ikke alltid lett å se at informasjon har forsvunnet, eller at KI har gjort egne antagelser.

Implementeringsagenten rapporterte at komponenttestene i frontend besto i fire samtidige kjøringer, men de feilet fortsatt. Agenten prøvde først å gi testene lengre tid i stedet for å finne årsaken. Først da Johannes ba om måling av minne og prosessorbruk, ble det klart at maskinen ble overbelastet, og løsningen ble å kjøre færre tester samtidig.

Da KI laget sammendraget av planverket for epic 5 på nytt, forsvant rundt 15 bindende detaljer uten varsel. Filen ble tilbakestilt, og nå skal en ny versjon alltid sammenlignes med den forrige. I modelltestene tolket Haiku «Jeg ønsker ikke flere vakter» som at den ansatte ønsket færre vakter, noe som ville gitt feil rangering, og omtalte ansatte som «hun» uten grunnlag.

Derfor har appen egne mekanismer mot KI-feil. Forklaringene faktakontrolleres mot tallene fra regelmotoren, og påstander som ikke stemmer, forkastes. Feiler KI, vises en reservetekst. En test viser at kandidater som er utelukket av de harde reglene, aldri sendes til KI.

## 4. Kritisk vurdering av KI sin påvirkning

### 4.1 Fordeler med KI-assistanse

KI var nyttig allerede i planleggingen. Spørsmålene og forslagene hjalp oss med å konkretisere behov, avgrense løsningen og avdekke spørsmål vi måtte ta stilling til, og ga dem av oss med lite programmeringserfaring en vei inn i utviklingen. Planverket ble så grunnlaget for instruksjonene til KI-agentene og for kontrollen av resultatene.

**Effektivitet og produktivitet:** Ved skjæringsdatoen 30.11.2026 sto alle 30 stories som ferdige, og 43 PR-er var merget. Enkelte innleveringsoppgaver gjensto fortsatt. De dokumenterte kjøringene 29.11 ga 945 backendtester, 52 modultester og 147 komponenttester, til sammen 1 144 beståtte tester. KI har spart oss for mye tid i programmering, planlegging, dokumentasjon, testing og feilsøking, og alle har kunnet bidra aktivt.

**Læring og forståelse:** Vi har fått forklaringer tilpasset eget nivå, noe som var særlig nyttig fordi vi har ulik teknisk kompetanse.

**Kvalitet på koden:** At én agent implementerer og andre går gjennom, har fungert godt. Gjennomgangsagentene fant flere ganger feil implementeringsagenten hadde oversett. I innloggingen ga gjennomgangen 25 funn, og 13 ble rettet. KI gjorde det også mulig å teste grundig på kort tid, blant annet med mutasjonstesting av selve testene.

### 4.2 Begrensninger og ulemper

**Kvalitet og pålitelighet:** Story 3.1 og 2.4 ble bygd parallelt. Verken implementeringsagenten eller de tre gjennomgangsagentene for 3.1 så at én av testene bare virket så lenge 35-timersregelen fra 2.4 ikke fantes. Feilen ble funnet i gjennomgangen av PR #16, som Ragnhild styrte med KI: KI slo sammen storyene, kjørte testene, fant årsaken og foreslo rettingen som ble brukt. Kim fant den samme feilen. KI kunne altså både finne og rette feilen, men først da delene ble satt sammen. Gjennomgang av én story kunne overse samspillet med andre, så vi måtte sørge for at kontrollen også dekket helheten.

**Avhengighet og forståelse:** KI har vært helt avgjørende for alle i gruppa. De av oss uten programmeringsbakgrunn trengte KI også til alt det tekniske rundt: hva som kreves for å utvikle en applikasjon, hvordan frontend og backend henger sammen, og hvilke verktøy man trenger. Johannes har grunnleggende programmeringsbakgrunn, men også for ham har KI vært avgjørende for å forstå hva som ble gjort, fordi sammendrag, tolkninger og forslag sparer mye tid sammenlignet med å lese koden linje for linje. Slik kunne fire personer med begrenset programmeringserfaring lage en fungerende applikasjon på dette nivået innenfor tidsrammen.

**Kreativitet og problemløsning:** KI har gjort det lettere å omsette ideer til løsninger. Det første forslaget til vekting ville fjernet de ansattes preferanser fra rangeringen. Claude oppdaget det, og Ragnhild valgte å dele arbeidsbelastningen i timebelastning og ulempebelastning. Selve ulempemodellen var Claudes forslag, som vi bygde videre på. Det er samtidig lett å bare bruke forslagene KI kommer med, så KI kan både fremme og begrense kreativiteten.

### 4.3 Sammenligning: Med og uten KI

Uten KI ville vi nok redusert omfanget betraktelig, fordi også oppsettet, arkitekturen, testingen og feilsøkingen ville vært krevende. Om appen hadde blitt bedre, er vanskelig å si, men den hadde vært mindre og testingen mindre omfattende. Gjennomgang med flere separate agenter og bruk av mutasjonstester hadde vært vanskelig å erstatte med samme innsats. Til gjengjeld ville dokumentasjonen vært mindre, vi ville trolig forstått vår egen kode bedre, og vi ville hatt færre feil der informasjon forsvinner i sammendrag. Vi ville også lært mer programmering, mens vi nå har lært mer om kravstilling, utviklingsprosess, testing og kvalitetssikring.

### 4.4 Samlet vurdering

Fordelene har vært betydelig større enn ulempene. KI gjorde et større prosjekt mulig, men gevinsten avhang av at vi selv stilte krav, vurderte forslagene og fulgte opp resultatet.

## 5. Etiske implikasjoner

### 5.1 Ansvar og eierskap

Ansvaret for koden er vårt, uansett hvem som skrev den. Vi har brukt automatiske tester, manuell testing, separate KI-agenter og gjennomgang av hverandres PR-er, med variasjonen beskrevet i 2.4. Flere kontrollledd hindret ikke alle feil. Vi må derfor vurdere hva kontrollen faktisk dekker, før vi godkjenner arbeidet. Vi har heller ikke vurdert om rangeringsmodellens vekting oppleves rettferdig for ansatte i denne versjonen. Reproduserbare beregninger viser at modellen følger reglene vi har valgt; de avgjør ikke dette spørsmålet.

Selv om KI har skrevet det meste av koden, føler vi at appen er vår. Vi kom på ideen, definerte behovet, stilte kravene og bestemte hvordan den skal fungere. Opphavsrett har vi ikke tatt stilling til, og repoet har ingen lisensfil. Skulle appen bli et kommersielt produkt, måtte vi satt oss inn i rettighetene til KI-generert kode, lisensene til bibliotekene og hvem som kan bruke og videreutvikle den.

### 5.2 Transparens

I et fag om programmering med KI er det viktig å vise hva KI har bidratt med, hva vi selv har bestemt, og hvordan vi har kvalitetssikret. Planverket og beslutningsreferatet viser kravene og valgene våre. Per 30.11 lå 58 daterte KI-logger i loggmappen, i tillegg til sesjonslogger og merkede commits. Dokumentasjonen gjør det mulig å følge mange valg og rettelser, men er ikke komplett. K-05-kontrollen 02.12 dokumenterte både sporene og hullene; originalpromptene fra den tidligste planleggingen mangler fortsatt.

I appen skal brukeren kunne skille KI-forklaringer fra informasjon fra regelmotoren. Hver forklaring merkes derfor, for eksempel med «KI-generert» og modellnavnet, eller «Satt sammen fra beregnede tall, ikke KI-generert». Ellers kan brukeren oppfatte en KI-forklaring som en fasit. Appen kan påvirke arbeidshverdagen til ansatte, og turnusansvarlig, som tar beslutningen, må vite hva grunnlaget består av.

### 5.3 Påvirkning på læring og kompetanse

Hvordan KI påvirker læringen, avhenger av hva man kan fra før. De av oss uten programmeringsbakgrunn har ikke lært å programmere, men hva som kreves for å lage en applikasjon: hvordan frontend, backend og database henger sammen, og hvordan utviklingen går fra kravspesifikasjon til implementering, testing og kvalitetssikring.

Programmeringen er ferdigheten man risikerer å ikke utvikle. Vi hadde nok lært mer av å skrive koden selv, men det var ikke målet, og uten KI hadde det tekniske stoppet noen av oss før vi kom i gang. Det er lett å la KI gjøre ting uten å sette seg inn i dem, særlig med en frist. Vi har derfor bedt om forklaringer, særlig før beslutninger og godkjenning. Man trenger ikke forstå hver kodelinje, men hva koden skal gjøre, og hvordan man kontrollerer at den fungerer.

### 5.4 Arbeidsmarkedet

Vi tror KI vil gjøre manuell koding mindre viktig, og kravstilling, vurdering av tekniske løsninger og kvalitetssikring viktigere. Erfarne utviklere trengs likevel. Prosjektet har flere eksempler på at menneskelig kompetanse måtte til for å vurdere og rette forslagene fra KI. Skillet mellom IT-folk og andre fagfolk kan også bli mindre, siden man kan bidra aktivt uten programmeringsbakgrunn. Å forstå fagområdet, brukernes behov og problemet som skal løses, kan bli enda viktigere i systemutvikling.

Vi har ulik bakgrunn og vil ha ulik nytte av prosjektet, men alle har lært å bruke KI som arbeidsverktøy og kjenner begrensningene bedre. Å bruke KI effektivt og samtidig være kritisk til det den leverer, tror vi blir viktig i hele arbeidslivet, ikke bare innen IT.

### 5.5 Datasikkerhet og personvern

Ansatte og turnusdata i appen er fiktive. Utviklingsagentene kunne likevel lese kode og dokumentasjon i repoet, blant annet gruppemedlemmenes navn og prosessdokumentasjonen. Fiktive appdata betyr derfor ikke at vi unngikk å dele reelle personopplysninger med utviklingsverktøyene. Dette må skilles fra opplysningene appen sender til KI for å tolke preferanser og forklare rangeringen.

Ut fra Ragnhilds erfaring som ressursplanlegger ser vi utfordringer med å la KI tolke preferansetekster. Ansatte kan skrive personlig og sensitiv informasjon i fritekstfeltet, og selv om navnene ikke sendes til KI, har vi ingen kontroll over hva som skrives der. Med reelle ansatte måtte dette vært grundig vurdert, sammen med hvordan KI-leverandøren behandler og lagrer det vi sender, og hvor lite som kan deles.

Filer fra nettleserverktøyet KI-agenten brukte, havnet ved en feil i repoet. De inneholdt ingen hemmeligheter, ble fjernet, og mappen ble satt på listen over filer Git ignorerer. Man må altså følge med på hvilke filer KI legger inn. API-nøkler lagres ikke i koden, og ingen nøkler leveres. Sensor lager sin egen etter faglærers krav, og README beskriver hvilken som trengs.

## 6. Teknologiske implikasjoner

### 6.1 Kodekvalitet og vedlikehold

Selv om en story er gjennomgått, må koden også vurderes som helhet. Tolkningsflyten for preferanser ble lagt inn tre steder av tre ulike stories, og hovedfilen i backend vokste fra 475 til rundt 800 linjer. Dupliseringen ble først synlig i retrospektivet for epic 5. KI løser enkeltoppgaver raskt, men samme logikk flere steder øker risikoen for feil ved senere endringer. Vi mente likevel det var riktig å ikke prioritere oppryddingen så nær fristen.

KI kan forklare koden på brukerens nivå, men forklaringene er ikke nødvendigvis riktige. I to stories ble kodekommentarer som sa noe annet enn koden gjorde, rettet etter gjennomgang.

Når KI har skrevet mye av koden, er det vanskeligere å ha oversikt over sammenhengene. KI er effektiv til feilsøking, men kan behandle symptomet i stedet for årsaken, slik som med komponenttestene. Man må derfor spørre hvorfor en feil oppstår, ikke bare be KI rette den.

### 6.2 Standarder og beste praksis

Med lite programmeringserfaring er det vanskelig å vurdere om KI-forslagene følger beste praksis, for eksempel om et verktøy er utdatert, eller om det finnes bedre løsninger. KI foreslo ikke alltid det beste. Den ville teste bare med Python 3.12, mens Johannes påpekte fordelen ved å teste både den eldste versjonen vi lover å støtte og den nyeste. KI satte også opp testene med «nyeste» Node, som ga en uferdig versjon. Testene var grønne, og feilen ble bare oppdaget fordi noen leste versjonsnummeret i loggen. Det viser verdien av folk med programmeringserfaring.

Også vi uten den erfaringen bidro. Ragnhild testet appen manuelt og fra en ren kopi av repoet på Mac, der alle testene besto. Flere problemer ble funnet ved å lese kode, logger og advarsler, ikke av de automatiske testene.

### 6.3 Fremtidig utvikling

Vi tror utvikling i større grad vil handle om å styre KI-agenter. Da blir det viktig å kunne avgrense oppgaver, formulere krav og vurdere sammenhengene i det som leveres. Teknisk kompetanse trengs fortsatt. Vår erfaring tilsier også at mengden kode og dokumentasjon må stå i forhold til det mennesker rekker å forstå og kontrollere.

## 7. Konklusjon og læring

### 7.1 Viktigste lærdommer

- KI gjorde det mulig for alle å bidra, men vi måtte fortsatt ta beslutningene og ansvaret.

- Overbevisende forklaringer og grønne tester kunne gi større trygghet enn det var grunnlag for.

- Mutasjonene ga oss en konkret måte å undersøke om testene fanget feilene de skulle fange.

- Manglende septemberprompter og det først ulagrede beregningsskriptet viste verdien av å bevare beslutningsgrunnlaget mens vi arbeidet.

- Fagkunnskap og forståelse av brukeren var nyttig også uten programmeringsbakgrunn.

### 7.2 Hva ville dere gjort annerledes?

- **Tekniske valg:** Vurdert samspillet mellom storiene tidligere, slik at duplisering og teknisk gjeld ble synlig underveis.

- **Bruk av KI:** Lagret promptene fra første dag og avklart formålet med hvert dokument, så vi slapp å rydde i overlapp og manglende spor mot slutten.

- **Samarbeid og organisering:** Vært mer konsekvente med å registrere PR-gjennomgangene, slik at den menneskelige kontrollen var lettere å etterprøve.

### 7.3 Anbefalinger

- **Råd om effektiv bruk av KI:** Bruk tid på krav og planlegging, og be om forklaringer på eget nivå. Lite programmeringserfaring trenger ikke hindre deltakelse.

- **Fallgruver å unngå:** Ikke la en ferdigmelding erstatte egen vurdering. Avgrens dokumentasjonen og bevar promptene fra starten.

- **Beste praksis vi oppdaget:** Bruk separate agenter til implementering og gjennomgang, men sørg også for menneskelig kontroll. Ha felles beslutninger og agentinstruksjoner som holdes oppdatert.

### 7.4 Personlig refleksjon (individuelt)

**Johannes W. Gärtner:**

Jeg tar med meg mange lærdommer fra emnet. Her trekker jeg fram tre.

Den første handler om hvor mye menneskelig kontroll arbeid med KI trenger. Når vi så over hverandres PR-er før merge, ga det læring, grundig dokumentasjon og god kontroll. For disse leveransene kom gjennomgangen i tillegg til implementeringsøkten, og jeg opplevde at antallet arbeidsøkter nesten ble doblet. Det var håndterbart med 30 stories; med 150 ville vi etter min vurdering måtte prioritert annerledes. Den menneskelige tiden er flaskehalsen, og hvordan vi bruker den, avgjør hvor effektive vi er. Gjennomgangene skal fange feil som får betydning senere, men mange rettelser var små språklige justeringer eller gjaldt dokumentasjonen. Her var det verdt tiden, fordi dokumentasjonen vurderes i en skoleoppgave. I et profesjonelt miljø er detaljene også viktige, men gjennomgang og testing ville nok blitt gjort annerledes.

Den andre handler om min egen rolle. I starten gikk jeg gjennom koden KI skrev, men innså raskt at det ikke var god bruk av tiden. KI skriver og leser kode langt raskere enn meg, og ofte mer grundig, så jeg konsentrerte meg om hvordan applikasjonen skulle fungere. Etter min vurdering ga gjennomgangsagentene bedre teknisk kontroll enn et gruppemedlem ville klart alene, men de kunne likevel overse sammenhengen mellom delene. Det menneskelige bidraget var derfor ikke å lese kode linje for linje, men å sørge for at kontrollen dekket helheten.

Den tredje handler om forståelsen av KI. Mengdetreningen og teoriundervisningen har gjort meg bevisst på hvordan KI fungerer i bunn: prompter, styring av kontekst, valg av modell og resonneringsnivå, forbruksgrenser og tokens, og sammenhengen mellom regnekraft og kostnad. Det er ikke vanskelige mekanismer. Jeg tror alle i gruppa nå kan utnytte KI bedre, og at dette kanskje er den mest anvendbare kompetansen vi sitter igjen med.

**Mithad Kuduz:**

Det viktigste jeg har lært gjennom mine ti PR-er, er at kvaliteten på det agenten leverer, avhenger direkte av instruksjonene og konteksten den får. Med storyen, akseptansekriteriene og de relevante filene ble resultatet merkbart bedre enn med korte, generelle prompter. Jeg har også lært at små, avgrensede oppgaver fungerer best, og at jeg selv må forstå koden fullt ut før den merges, uansett hvor god agentens gjennomgang ser ut.

Samtidig stolte jeg nok for mye på agenten, særlig mot slutten. Når koden så ryddig ut og agenten meldte at alt var i orden, gikk jeg videre uten å teste grundig nok selv. Det føltes effektivt, men tryggheten var falsk.

Det ble tydelig i story 5.7. Tre separate gjennomgangsagenter hadde vært involvert, og flere funn var rettet. Likevel hadde triagen godtatt avviket i oppslagsidentiteten og behandlet frontendvisningen som utsatt. Jeg stolte på gjennomgangen og godkjente leveransen. Kim fant senere, med hjelp av Codex, bruddet mot arkitekturbeslutningen AD-6 og manglende visning og kildemerking. Separate agenter hadde altså heller ikke sikret at alle de overordnede kravene var ivaretatt. Etter dette ble jeg mer kritisk og ba KI kjøre flere agenter for å sjekke arbeidet. I ettertid ser jeg at det fortsatt var KI som kontrollerte KI. Det var Kims menneskelige gjennomgang med Codex som fant disse avvikene, ikke flere agenter hos meg.

I ettertid ville jeg vært mer kritisk fra starten, hatt en fast rutine for manuell testing før hver PR gikk til gjennomgang, brukt mer tid på å forstå koden i stedet for å bli raskt ferdig, og trukket gruppa tidligere inn i gjennomgangen. Erfaringen gjorde meg mer varsom. Flere agentgjennomganger ga ikke alene den kontrollen jeg hadde lagt til grunn da jeg godkjente arbeidet.

**Kim O. Skinstad:**

Jeg gikk inn i prosjektet med lite programmeringserfaring og ville ha et godt grunnlag før implementeringen. Derfor brukte jeg mye tid i starten på produktbriefen og på å avklare PRD, design og resten av planverket. Det var viktig for meg å forstå problemet, kravene og hvordan delene skulle henge sammen.

Et konkret eksempel var skillet mellom manglende datagrunnlag og ingen gyldige kandidater. Jeg hadde vært med på å avklare at appen skulle stoppe vurderingen hvis nødvendig turnusgrunnlag manglet. Likevel misforstod jeg selv datafeilvisningen i den interne forståelsesprøven. Jeg trodde gyldige kandidater var funnet, men ikke kunne velges, mens appen egentlig hadde stoppet før den kunne avgjøre hvem som var gyldig. Overskriften «Gyldige kandidater» ble derfor endret til «Kandidatvurdering», og meldingen ble tydeligere.

For meg viser dette at tydelige krav på papiret ikke er nok. Løsningen må også være forståelig i bruk. Selv med lite programmeringserfaring kunne jeg bidra til kvalitetssikringen ved å beskrive hvordan jeg oppfattet visningen. Jeg ba også om at en person utenfor gruppa tok prøven, slik at løsningen ble sett med nye øyne. Min deltakelse alene skulle ikke være nok til å regne brukerprøvingen som ferdig.

Hvis jeg startet på nytt, ville jeg fortsatt prioritert planleggingen, men koblet kravene tidligere til enkle brukeroppgaver. Jeg ville brukt KI til å formulere krav og kontroller, og selv prøvd om resultatet ga mening. Min viktigste lærdom er at kvalitetssikring også handler om hva brukeren forstår av løsningen vi har laget.

**Ragnhild Sætren:**

Før dette faget hadde jeg svært lite erfaring med programmering. Målet mitt var ikke å lære å programmere, men å finne ut hvordan jeg kan bruke KI til å lage løsninger jeg ikke kunne laget selv.

I starten var nesten alt nytt: tekniske begreper, GitHub og BMAD. Det tok tid før jeg skjønte hvordan BMAD og GitHub fungerte, og hvordan delene av utviklingsprosessen hang sammen. Jeg brukte ChatGPT ved siden av Claude, både for å få forklart begreper og for å få en annen vurdering av forslagene fra Claude. Etter hvert turte jeg å ta egne beslutninger og si imot Claude når noe skurret.

Et stykke ut i prosjektet så jeg at Claude fylte listen min over åpne punkter med småting, som at jeg måtte «si fra til» noen i gruppa. Det kan ha kommet av BMAD og reglene vi selv hadde satt opp. Listen ble unødvendig lang, og jeg startet med å stille spørsmål ved om alt dette var nødvendig.

Det mest positive har vært å oppdage at fagkunnskapen min fra bemanningsplanlegging var nyttig, selv om jeg ikke kan programmere. Den har også minnet meg på at en løsning som fungerer teknisk, ikke nødvendigvis fungerer godt for den som skal bruke den.

Jeg kan fortsatt ikke programmere på egen hånd, men jeg forstår utviklingsprosessen, testing og kvalitetssikring mye bedre. Jeg har også merket forskjellen på å få KI til å gjøre en oppgave og å faktisk forstå hva som blir gjort. Faget har inspirert meg til å lage egne private applikasjoner ved hjelp av KI.

### 7.5 Svar på faglærers refleksjonsspørsmål

Faglærer Bård Pettersen stilte to refleksjonsspørsmål i tilbakemeldingen på PRD-en 12.11.

**1. Taket på 300 Ulempepoeng bygger på regneeksempler (PRD §9). Hvordan kontrollerte dere at eksemplene og skriptet stemte, og hva hadde dere gjort hvis en håndregning ga et annet svar enn skriptet?**

Claude laget regneeksemplene etter oppdrag fra Ragnhild. Da Mithad gikk gjennom PR #4, fant han en feil: 22 + 2 × 21 + 3 × 29 er 151, ikke 136. Claude hadde ikke kontrollert sitt eget enkle regnestykke. Det var en menneskelig gjennomgang som fant feilen. Skriptet bak beregningene var heller ikke lagret, fordi vi tok for gitt at Claude lagret det som burde lagres. Det ble hentet tilbake og lagt i repoet, med en kontroll av at poengsummen stemmer med fordelingen på kveld, helg og natt.

Ga en håndregning et annet svar enn skriptet, ville vi kontrollert utregningene mot reglene for Ulempepoeng. Gruppa har også vedtatt at fasiten i testene skal lages uavhengig av koden. Vi har lært å lagre beregningene bak beslutningene, og ser at regneeksemplene kunne vært brukt til å kontrollere at den ferdige appen gir samme resultat.

**2. PRD-en har fått mange tillegg gjennom vedtak. Hvilke detaljer godtok dere fra KI-forslag uten å kutte, og hvilke hører egentlig hjemme i testplan eller arkitektur?**

Vi har vært mer opptatt av om innholdet var riktig, enn av om det hørte hjemme i dokumentet. Kravet om at taket på Ulempepoeng skal være konfigurerbart, kom med en teknisk løsning: en navngitt parameter i domenekjernen, ikke en miljøvariabel. Det godtok vi, selv om det hørte hjemme i arkitekturen. Henvisninger til skript og konkrete testdata burde stått i testplanen.

BMAD legger opp til mye dokumentasjon, og når KI oppdaterer dokumentene etter hver beslutning, er det lett å miste oversikten. Vi har ikke vært kritiske nok til hvor KI plasserer informasjonen, eller hvor detaljert den er. PRD-en vokste til og med fra rundt 6 500 til 7 300 ord etter at vi rettet den etter tilbakemeldingen. Neste gang ville vi vært bevisste på formålet med hvert dokument, gitt KI tydeligere føringer for hva som skal stå hvor, og satt av tid til å rydde i stedet for å bare legge til.

## 8. Vedlegg

- [GitHub-repo: G15 – Turnushjelperen](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren)

- [Planleggingsdokumenter](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/tree/main/_bmad-output/planning-artifacts)

- [KI-logger](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/tree/main/docs/ki-logg)

- [Beslutningsreferat](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/blob/main/docs/beslutninger/avklaringspunkter.md)

- [Historisk grunnlag: sprintstatus og KI-loggmappe per 30.11.2026 (commit 4830213)](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/tree/483021374b1b3789385a4605febe2d71f746bf53)

- [PR-grunnlag: merget før 01.12.2026; metadata og review-tidspunkt kontrollert 13.12.2026](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/pulls?q=is%3Apr+is%3Amerged+merged%3A%3C2026-12-01)

- [Testresultater 29.11.2026: KI-logg for T4 og PR #44](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/blob/483021374b1b3789385a4605febe2d71f746bf53/docs/ki-logg/2026-11-29-retro-5-t4.md)

**Ordantall:** 5005 (seksjon 2–7, inkludert overskrifter, lister, sitat og individuelle refleksjoner; tittel, gruppeinformasjon og vedlegg er ikke medregnet). Malens forventede lengde er 3000–5000 ord.
