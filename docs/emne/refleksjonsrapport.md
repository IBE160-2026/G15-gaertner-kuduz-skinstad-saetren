<!--
Utkast startet 2026-12-02 av Ragnhild med Claude Code. Faktadelene (1, 2.1, 2.2 fordeling og
regler, 2.3 og 2.4) er satt sammen fra repoet med kilder. Alt som er vurdering, refleksjon
eller mening skrives av gruppa selv. Sitatblokker (>) med stoffhenvisninger viser hva som gjenstår.
Stoff og kilder: docs/emne/refleksjonsrapport-stoffgrunnlag.md. Mal: refleksjonsrapport-mal.md.
KI-logg: docs/ki-logg/2026-12-02-refleksjonsrapport-skjelett.md.
Fjern denne kommentaren før innlevering.
-->

# Refleksjonsrapport – Programmering med KI

## 1. Gruppeinformasjon

**Gruppenavn:** G15 – Prompt Patrol

**Gruppemedlemmer:**
- Johannes W. Gaertner – ______
- Mithad Kuduz – kandidatnr. 90, Mithad.kuduz@himolde.no
- Kim O. Skinstad – ______
- Ragnhild Sætren – ______

**Dato:** ______

---

## 2. Utviklingsprosessen

### 2.1 Oversikt over prosjektet

Turnushjelperen er et beslutningsstøtteverktøy for en turnusansvarlig som må bemanne én
enkelt vakt på nytt, for eksempel ved sykdom. Hovedmålet er at turnusansvarlig raskt skal
se hvem som faktisk kan ta vakten, hvem som passer best, og hvorfor.

Appen gjør dette i tre lag:

1. **Harde regler** filtrerer bort kandidater som ikke kan ta vakten: manglende
   kompetanse, kolliderende vakt, brudd på 11-timersregelen og brudd på 35-timersregelen.
   Reglene bygger på arbeidsmiljøloven kapittel 10.
2. **En enkel rangeringsmodell** sorterer de gyldige kandidatene etter timebelastning,
   kostnad, ulempebelastning og ansattes egne preferanser.
3. **KI** tolker preferanser skrevet som fritekst og forklarer avveiningene mellom
   kandidatene.

Et grunnprinsipp fra starten var at KI aldri skal beregne harde regler, arbeidstid eller
kostnad, fordi slike resultater må kunne gjenskapes og etterprøves. KI får bare se
kandidater regelmotoren allerede har godkjent, og dette er dekket av egne tester. Appen
kan kjøres uten API-nøkkel i demo-modus.

### 2.2 Arbeidsmetodikk

**Fordeling av oppgaver.** Arbeidet ble delt opp i 30 stories i fem epics. Hver story
hadde én eier, og arbeidet ble som regel levert i en branch med en pull request (PR), som
et annet gruppemedlem skulle se over før den ble merget. Planleggingsdokumentene ble påbegynt slik:
produktbrief av Kim (16.09), PRD og UX av Mithad (26.09), arkitektur av Mithad (29.09) og
epics og stories av Ragnhild (29.09).

| Person | PR-er (story eller tema) |
|---|---|
| Johannes | 2 (modellvalg), 6 (skills-speiling i CI), 7 (1.3), 9 (CI), 13 (2.1), 14 (2.2), 16 (3.1), 20 (komponenttester), 29 (4.4), 32 (4.6), 43 og 44 (tiltak fra retrospektivet for epic 5) |
| Kim | 8 (1.4), 11 (1.6), 12 (PRD-samordning), 21 (arkitekturgjennomgang), 23 (3.2), 24 (4.7), 28 (4.3), 33 (5.1, «Prøv igjen»), 35 (5.3), 37 (5.4), 39 (5.5) |
| Mithad | 3 (1.1), 5 (1.2), 10 (1.5), 15 (2.3), 18 (PRD etter faglærers tilbakemelding), 19 (2.5), 30 (5.1), 31 (4.5), 34 (5.2), 38 (5.7) |
| Ragnhild | 1 (epics og stories), 4 (ulempebelastning og 4.7), 17 (2.4), 22 (2.6), 25 (4.1), 27 (4.2), 36 (5.6), 40 (linter og typesjekk), 41 (5.8), 42 (5.9) |

**Regler for samarbeidet.** Reglene ble skrevet inn i `AGENTS.md`, slik at både
gruppemedlemmene og KI-agentene fulgte dem:

- Små rettelser kan gå rett på `main`. Større endringer, og avgjørelser som binder resten
  av gruppa, går i branch med PR og gjennomgang.
- Gruppevedtak føres i et beslutningsreferat med ID-er (AV-, K-, OP- og KS-), slik at det
  i ettertid går an å se hvem som bestemte hva og hvorfor.
- Alle fører sesjonslogg i `.logs/<bruker>/` med en egen liste over åpne punkter.
- Kode generert av KI logges i `docs/ki-logg/` med oppgaven, prompten, hva modellen
  leverte, hva som ble rettet og hvordan resultatet ble kvalitetssikret.
- Tester kjøres automatisk på GitHub ved hver push. Rød test blokkerer ikke merge, men
  den som merger, tar ansvaret.

**Verktøy for samarbeid og hvordan det fungerte.**
Samarbeidet i gruppa har fungert veldig godt gjennom hele prosjektet. Vi har hatt noen
digitale møter på Teams, men det meste av kommunikasjonen har foregått i Teams-chatten.
Beslutningene fra møtene er ført i beslutningsreferatet. Vi har ikke hatt konflikter
underveis, og alle har bidratt. Vi har ulik faglig bakgrunn og ulik erfaring med
programmering, og det har vi kunnet dra nytte av i prosjektet.

GitHub har vært sentralt i samarbeidet. Ved å jobbe i separate brancher har vi kunnet
jobbe parallelt, og gjennom PR-gjennomgangene har vi kunnet komme med innspill til
hverandres arbeid. I tillegg har alle ført sesjonslogg med en liste over åpne punkter.

Vi brukte mye tid tidlig i prosjektet på å etablere et felles grunnlag gjennom
produktbrief, PRD, design og arkitektur. Dokumentene ga oss noe konkret å diskutere og
hjalp oss med å avklare hva applikasjonen skulle gjøre før implementeringen. Teams ble
brukt til løpende diskusjoner, mens beslutningsreferatet samlet avklaringer som både
gruppemedlemmene og KI-agentene skulle følge. Senere ble planverket et referansepunkt
når vi fordelte stories og gjennomgikk hverandres arbeid i GitHub.

**Bruk av KI-verktøy i prosessen.**

- **Utviklingsverktøy:** Claude Code og Codex ble brukt side om side. Agentoppsettet
  (skills) ligger i begge formater, og en test kontrollerer at de er like.
- **Metode:** BMAD ble brukt både til planlegging (brief, PRD, UX, arkitektur, epics og
  stories) og til bygging (`bmad-build`).
- **Gjennomgang:** `bmad-build` kjøres med underagenter. Én agent samler konteksten, én
  implementerer, og tre egne agenter går gjennom koden uten å ha sett implementeringen.
  Gruppa vedtok dette i OP-04 (04.11).
- **Menneskelig kontroll:** PR-ene skulle gjennomgås av et annet gruppemedlem. Ikke
  alle har en formell gjennomgang registrert på GitHub. 13 av 44 merget uten, blant annet
  de tidligste.

Arbeidsformen med KI-agenter har gjort det mulig for alle å bidra i utviklingen,
uavhengig av programmeringserfaring. Selv om KI har stått for selve implementeringen og
mye av gjennomgangen av koden, har vi hatt ansvaret for å ta beslutninger og
kvalitetssikre arbeidet. Til tider har det blitt mye dokumentasjon, men
beslutningsreferatet og KI-loggene har vært nyttige for å holde oversikt over hva som er
gjort.

### 2.3 Teknologi og verktøy

- **Frontend:** React og TypeScript med Vite. Testet med node:test, Vitest, Testing
  Library og jsdom.
- **Backend:** Python 3.12+ med FastAPI. Domenekjernen (regelmotor og rangering) er ren
  Python uten KI, og en arkitekturtest hindrer at den avhenger av resten av systemet.
- **Database:** SQLite via SQLAlchemy, med fiktive testdata.
- **KI i produktet:** OpenRouter med modellen `openai/gpt-6-luna`, valgt 16.10 etter fire
  modelltester. Før det var Claude Haiku 5.5 valgt.
- **KI i utviklingen:** Claude Code og Codex.
- **Andre verktøy:** BMAD (v6.12.0), VS Code, GitHub Actions, import-linter, ruff og
  nettleserkontroll med skjermbilder.

### 2.4 Utviklingsfaser

**Fase 1: Planlegging (september – midten av oktober)**

Hva vi gjorde:
- Planleggingen fulgte BMAD-rekkefølgen: produktbrief → PRD → UX → arkitektur → epics og
  stories. Alle dokumentene ligger i `_bmad-output/planning-artifacts/`.
- 14.10 ga et endringsforslag (BMAD «correct course») demo-modus, sensornøkkel og
  storyene 5.7–5.8.
- Modellen for KI i produktet ble valgt med fire tester 15.–16.10. Beslutningsreglene var
  bestemt før testene ble kjørt:
  1. Haiku alene
  2. Haiku sammenlignet med Luna, Mistral og Gemma
  3. Beslutningstest av Haiku mot Luna
  4. Robusthetstest av Luna mot fasiten i PRD-en
- Faglærer ga tilbakemelding på PRD-en 12.11, og PRD-en ble rettet i PR #18.

Hvordan vi brukte KI:
- Brief, PRD, UX og arkitektur ble laget i samtaler med en BMAD-agent i «coaching
  path». KI stilte spørsmål, og gruppemedlemmet tok valgene.
- Stegene og beslutningene i samtalene står i `.memlog.md` i mappen til hvert av disse
  dokumentene: hva som ble bestemt, hva som ble antatt, og hva som ble endret.
- Epics og stories ble laget med en annen BMAD-skill, som arbeider i faste steg og ikke
  fører memlog. Der står sporet i toppen av `epics.md` (fullførte steg og
  grunnlagsdokumenter), i commit-meldingen (`9e810ba`) og i PR #1.
- De ordrette promptene fra september ble ikke lagret. Fra 23.09 innførte vi en rutine
  for KI-dokumentasjon, og fra 15.10 har alt KI-arbeid en KI-logg med prompten.

Arbeidsformen med BMAD ga oss en strukturert planleggingsprosess. KI stilte spørsmål og
foreslo løsninger, mens vi diskuterte og tok beslutningene. På den måten måtte vi også ta
stilling til problemstillinger vi kanskje ikke ville tenkt på selv. Flere av
beslutningene ble endret underveis, etter hvert som vi fikk bedre forståelse av hvordan
applikasjonen skulle fungere.

I starten av prosjektet hadde vi ikke gode nok rutiner for å dokumentere KI-bruken.
Rutinen vi innførte 23.09, gjaldt bare KI-generert kode, og ikke planleggingsdokumentene.
Beslutningene er dokumentert i memlog-filene, men de opprinnelige promptene mangler. Det
gjør det vanskeligere å gå tilbake og se hvordan vi kom fram til de ulike beslutningene,
og hva KI faktisk bidro med. Hvis vi skulle startet prosjektet på nytt, ville vi
etablert tydeligere rutiner for å dokumentere KI-bruken helt fra starten. Det ser vi
særlig nytten av nå, når vi skriver refleksjonsrapporten.

**Fase 2: Utvikling (19.10 – desember)**

Hva vi gjorde:
- Utviklingen gikk epic for epic: 1 (oppsett, testdata, innlogging og vaktoversikt), 2
  (de fire harde reglene), 3 (godkjenning), 4 (rangering, kostnad, belastning og ulempe)
  og 5 (KI-tolkning og forklaring).
- Etter epic 5 holdt vi et retrospektiv og gjennomførte tiltakene T1–T4.

Hvordan vi brukte KI:

Hver story fulgte den samme arbeidsflyten:

1. Eieren av storyen lager en egen branch og setter storyen til «in-progress».
2. En KI-agent samler konteksten fra planverket, og storyen får en spesifikasjon med
   akseptkriterier (`_bmad-output/implementation-artifacts/`).
3. En implementeringsagent skriver koden og testene etter spesifikasjonen.
4. Tre gjennomgangsagenter som ikke har sett implementeringen, går gjennom koden. Hvert
   funn blir rettet, utsatt eller avvist med begrunnelse, og føres i spesifikasjonens
   «Review Triage Log».
5. Sier en spesifikasjon eller logg at en test viser noe, skal det bevises ved å bryte
   koden med vilje og se at testen blir rød (mutasjon).
6. Et annet gruppemedlem går gjennom PR-en, ofte med egen KI-hjelp, og funnene rettes
   før merge.
7. Arbeidet dokumenteres i en KI-logg med oppgaven, prompten, hva modellen leverte, hva
   som ble rettet og hvordan resultatet ble kvalitetssikret, og i sesjonsloggen.

Et eksempel på steg 6 er Johannes' gjennomgang av PR #34 (story 5.2). Den første
prompten, ordrett:

> hent siste endringer fra repoet. Start gjennomgang av PR 34. Gi meg et overblikk over
> PR'en, kjør review, gå igjennom arbeidet som er gjort og start kjøringen av underagenter
> som utforsker og utfordrer problemene du finner.

KI kjørte tre uavhengige gjennomganger og deretter fire agenter som skulle forsøke å
avkrefte funnene. Gjennomgangen fant blant annet at testen som skulle vise at preferansen
påvirker rangeringen, ble grønn selv når koden ble ødelagt med vilje. Testen ble skrevet
om. I den andre prompten bestemte Johannes hvilke funn som skulle rettes, og hvordan.
Begge promptene står i [KI-loggen](../ki-logg/2026-11-20-rangering-tolkede-preferanser.md).

| Status ved utgangen av november | Tall |
|---|---|
| Stories ferdige | 30 av 30 |
| PR-er merget | 44 |
| Commits på `main` | over 800 |
| KI-logger | 59 |
| Tester bestått 29.11 (PR #44) | 945 backendtester, 52 modultester og 147 komponenttester i frontend |

---

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer

**Utfordring 1: Tid og sommertid**

- **Problem:** 11- og 35-timersregelen måler hvor lang tid som faktisk går. Ved vårskiftet
  varer en natt fra 23 til 07 bare 7 timer, og ved høstskiftet 9. Regner programmet på
  veggklokka, kan en kandidat med 34 timer fri bli godkjent etter 35-timersregelen.
- **Løsning:** Alle tider lagres og sammenlignes i UTC og vises i norsk tid. Ukegrensene
  for 35-timersregelen settes til mandag kl. 00 norsk tid. Hver regel har tester for både
  vår- og høstskiftet, og vi fjernet UTC-omregningen med vilje for å se at nettopp disse
  testene ble røde.
- **KI sin rolle:** Gjennomgangsagentene fant at det første utkastet av testdataene
  lagret lokal tid, slik at sortering i databasen ville gått feil over et
  sommertidsskifte. For kolliderende vakt viste de at UTC-omregningen kunne fjernes uten
  at noen test ble rød. Sommertidstestene ga samme svar uansett, og beviste derfor
  ingenting. Det er interessant at KI både laget og oppdaget feilene, og vi ser verdien av
  at KI-agenter går gjennom koden som blir skrevet. Grønne tester er ikke i seg selv en
  bekreftelse på at koden fungerer som den skal. Det avhenger også av hvor gode testene
  er. Ved å legge inn feil i koden med vilje kontrollerte vi om testene faktisk fanger de
  feilene de skal avdekke.

**Utfordring 2: Grensen på 20 KI-kall per minutt**

- **Problem:** OpenRouter-kontoen vår slapp bare gjennom 20 kall til Luna per
  kalenderminutt. I den første robusthetstesten feilet 63 av 340 kall med feilkoden 429
  («for mange forespørsler»), mens kravet var høyst 3. Selv om Luna kom best ut i
  modelltestene, viste robusthetstesten at det også var andre forhold vi måtte ta hensyn
  til.
- **Løsning:** Appen har fått en begrenser som slipper gjennom høyst 18 kall per minutt og
  høyst 5 samtidig, og som venter når OpenRouter ber om det. Forklaringene lages først
  når de åpnes, og preferansene tolkes i bakgrunnen. I den andre testen kom alle 218
  kallene fram, uten én avvisning. Tiltakene ble et krav i arkitekturen (AD-7).
  Begrensningen hos OpenRouter påvirket altså både hvordan applikasjonen ble bygd opp, og
  hvordan informasjonen presenteres for brukeren. At alle kallene i den andre testen var
  vellykkede, viser at tiltakene fungerte under de nye testbetingelsene.
- **KI sin rolle:** KI var til stor hjelp, både med å finne årsaken til problemet og med å
  foreslå løsninger. Kriteriene for å bestå var bestemt før testen ble kjørt, og gruppa
  tok beslutningen. Denne utfordringen viser hvor viktig det er å teste eksterne tjenester
  før man bygger applikasjonen. Ved å gjennomføre testen tidlig kunne vi ta hensyn til
  begrensningen i arkitekturen, i stedet for å måtte gjøre større endringer senere i
  utviklingen.

### 3.2 Samarbeidsutfordringer

Vi har hatt få utfordringer knyttet til selve samarbeidet i gruppa. De utfordringene vi
har hatt, har i hovedsak vært av teknisk karakter.

Når flere har jobbet med ulike stories samtidig, har vi opplevd flettekonflikter i
GitHub, særlig i felles dokumentasjonsfiler. Som regel hadde begge lagt til linjer på
samme sted, og konflikten ble løst ved å beholde begge. Vi har også måttet koordinere
arbeidet når ulike stories har vært avhengige av hverandre, slik at vi unngikk
dobbeltarbeid eller endringer som kom i konflikt med hverandre. Et eksempel er at
testdataene i story 1.2 og ulempebelastningen i story 4.7 trengte den samme
vakthistorikken.

At vi har brukt ulike operativsystemer, har også ført til noen tekniske utfordringer. På
Windows stoppet for eksempel PowerShell kommandoen `npm`, og løsningen ble skrevet inn i
README. Samtidig har dette vært en fordel for prosjektet, fordi vi har kunnet teste
applikasjonen på både Windows og Mac.

Vi har også sett behov for å justere enkelte av reglene og arbeidsrutinene vi satte i
starten av prosjektet, etter hvert som vi fikk mer erfaring med arbeidsformen. Et eksempel
er regelen om at agentinstruksjonene og loggreglene ikke skulle endres. Den fikk to unntak
på tre dager og ble erstattet, fordi den hindret vanlig vedlikehold (AV-08).

En utfordring var å holde en felles forståelse av kravene når flere arbeidet med ulike
deler av prosjektet. Forarbeidet ga oss et utgangspunkt, men nye spørsmål oppstod under
implementeringen. Vi måtte derfor oppdatere dokumentasjonen og kontrollere at endringer
ble fulgt opp i berørte stories. Dette tok tid, men var nødvendig for at
gruppemedlemmene og KI-agentene skulle arbeide etter de samme føringene. Erfaringen
viser at planleggingen også må følges opp gjennom utviklingen.

### 3.3 KI-spesifikke utfordringer

En utfordring med KI er at den kan virke svært overbevisende, også når det den leverer,
er feil eller mangelfullt. Det er ikke alltid lett å oppdage at informasjon har
forsvunnet, eller at KI har gjort egne antagelser. Det stiller store krav til hvordan vi
følger opp og kontrollerer arbeidet.

Et eksempel er komponenttestene i frontend. Implementeringsagenten rapporterte at alle
testene besto i fire samtidige kjøringer, men da det ble kontrollert, feilet de fortsatt.
Agenten prøvde først å gi testene lengre tid i stedet for å finne årsaken. Først da
Johannes ba om at minne og prosessorbruk skulle måles, ble det klart at maskinen ble
overbelastet, og løsningen ble å kjøre færre tester samtidig.

Et annet eksempel er at informasjon forsvant uten at noen ble varslet. Da KI laget
sammendraget av planverket for epic 5 på nytt, manglet omtrent 15 bindende detaljer fra
forrige versjon. Filen ble tilbakestilt, og vi innførte en regel om at en ny versjon
alltid skal sammenlignes med den forrige før den tas i bruk.

Modelltestene viser også at selv små nyanser i språket kan få konsekvenser for
resultatet. Haiku tolket for eksempel «Jeg ønsker ikke flere vakter» som at den ansatte
ønsket færre vakter. Det er ikke det samme, og det ville gitt feil plassering i
rangeringen. Haiku omtalte også ansatte som «hun» uten grunnlag.

Det er derfor viktig at vi ikke bare kvalitetssikrer KI under utviklingen, men også
bygger inn mekanismer som håndterer feil fra KI i selve applikasjonen. Forklaringene fra
KI faktakontrolleres mot tallene fra regelmotoren, og påstander som ikke stemmer,
forkastes. Feiler KI, vises en reservetekst i stedet. En egen test viser at kandidater
som er utelukket av de harde reglene, aldri sendes til KI.

---

## 4. Kritisk vurdering av KI sin påvirkning

> Hele seksjon 4 er gruppas vurdering. Stoffgrunnlaget 4 har eksempler og spørsmål.

### 4.1 Fordeler med KI-assistanse

KI var nyttig allerede i planleggingen. Gjennom spørsmål og forslag hjalp verktøyene
oss med å konkretisere behov, avgrense løsningen og avdekke spørsmål vi måtte ta
stilling til. For medlemmer med lite programmeringserfaring ga dette også en vei inn i
utviklingsarbeidet. Brief, PRD, design og arkitektur ble deretter brukt som grunnlag for
instruksjonene til KI-agentene og for kontrollen av resultatene. Verdien av KI lå dermed
både i støtten til forarbeidet og i selve implementeringen.

**Effektivitet og produktivitet:** Bruken av KI har gjort det mulig for oss å utvikle en
relativt omfattende applikasjon på kort tid. På omtrent seks uker har vi ferdigstilt 30
stories og skrevet over 1 100 automatiserte tester. KI har spart oss for mye tid, ikke
bare på selve programmeringen, men også på planlegging, dokumentasjon, testing og
feilsøking. En stor fordel har vært at alle i gruppa har kunnet bidra aktivt i
utviklingen, uavhengig av tidligere programmeringserfaring.

**Læring og forståelse:** KI har vært et nyttig verktøy for læring underveis i prosjektet.
Vi har kunnet stille spørsmål og få forklaringer tilpasset vårt eget kunnskapsnivå. Det
har vært særlig nyttig fordi vi har ulik teknisk kompetanse i gruppa.

**Kvalitet på koden:** Vi har hatt god nytte av arbeidsformen der én KI-agent
implementerer koden, mens andre KI-agenter går gjennom den. Gjennomgangsagentene har
flere ganger oppdaget feil og mangler som implementeringsagenten hadde oversett. I
innloggingen ga gjennomgangen for eksempel 25 funn, og 13 av dem ble rettet. KI har også
gjort det mulig å teste grundig på relativt kort tid, blant annet med mutasjonstesting
for å kontrollere kvaliteten på selve testene.

### 4.2 Begrensninger og ulemper

**Kvalitet og pålitelighet:** Story 3.1 og 2.4 ble bygd parallelt. Verken
implementeringsagenten eller de tre gjennomgangsagentene for 3.1 så at én av testene bare
virket så lenge 35-timersregelen fra 2.4 ikke fantes. Feilen ble funnet i gjennomgangen
av PR #16, som Ragnhild styrte med KI: KI slo sammen storyene, kjørte testene, fant
årsaken og foreslo rettingen som ble brukt. Kim fant den samme feilen. KI kunne altså
både finne og rette feilen, men først da delene ble satt sammen. Agenter som arbeider med
én story om gangen, ser ikke helheten, og det er vi som må sørge for at kontrollen
dekker den.

**Avhengighet og forståelse:** KI har vært helt avgjørende for alle i gruppa, ikke bare
nødvendig. De av oss uten programmeringsbakgrunn trengte KI også til alt det tekniske
rundt programmeringen: hva som kreves for å utvikle en applikasjon, hvordan frontend og
backend fungerer sammen, og hvilke verktøy man trenger. Johannes har noe
programmeringsbakgrunn, men på et grunnleggende nivå. Også for ham har KI vært
avgjørende for å forstå hva som ble gjort, fordi sammendrag, tolkninger, forenklinger og
forslag sparer mye tid sammenlignet med å lese koden linje for linje. Denne effektiviteten
har gjort det mulig for fire personer med begrenset programmeringserfaring å lage en
fungerende applikasjon på dette nivået innenfor tidsrammen.

**Kreativitet og problemløsning:** KI har gjort det lettere å omsette ideer til konkrete
løsninger. Et eksempel er arbeidet med ulempebelastning. Det første forslaget til vekting
ville fjernet de ansattes preferanser fra rangeringen. Claude oppdaget det, og Ragnhild
valgte å dele arbeidsbelastningen i timebelastning og ulempebelastning. Selve
ulempemodellen var Claude sitt forslag, som vi bygde videre på. Samtidig er det lett å
bruke de forslagene KI presenterer, så KI kan både bidra til og begrense kreativiteten.

### 4.3 Sammenligning: Med og uten KI

Uten KI ville vi sannsynligvis redusert omfanget av prosjektet betraktelig. Det er ikke
bare programmeringen som ville vært krevende, men også det tekniske oppsettet,
arkitekturen, testingen og feilsøkingen. Samtidig ville mengden dokumentasjon nok vært
mye mindre, og vi ville hatt bedre forståelse av vår egen kode og færre feil av typen der
informasjon forsvinner i sammendrag (se 3.3).

Det er vanskelig å si om appen hadde blitt bedre eller dårligere, men den hadde helt
sikkert vært mindre, og testingen mindre omfattende. Tre uavhengige gjennomganger og
mutasjonstesting for hver story hadde vært vanskelig å få til uten KI.

Læringsutbyttet ville også vært annerledes. Uten KI ville det naturlig nok vært mer fokus
på programmering, mens vi i dette prosjektet har kunnet bruke mer tid på kravstilling,
utviklingsprosessen, testing og kvalitetssikring.

### 4.4 Samlet vurdering

Samlet sett har fordelene vært betydelig større enn ulempene. KI har gjort det mulig å
utvikle en mer omfattende applikasjon enn vi ellers ville klart innenfor prosjektets
tidsramme. Samtidig har vi erfart at effektiviteten KI gir, forutsetter at vi selv er
aktive og kritiske i utviklingsprosessen. Den viktigste lærdommen er at vi kan overlate
store deler av arbeidet til KI, men ikke ansvaret for resultatet.

---

## 5. Etiske implikasjoner

> Hele seksjon 5 er gruppas vurdering. Stoffgrunnlaget 5 har eksempler.

### 5.1 Ansvar og eierskap

Vi mener at ansvaret for koden ligger hos oss, uavhengig av om den er skrevet av KI eller
av oss selv. Vi har også skrevet inn i AGENTS.md at hvert gruppemedlem er ansvarlig for
kvalitetssikringen av eget arbeid. Selv om vi bruker KI til å gå gjennom koden, er det vi
som til slutt godkjenner den.

For å sikre kvaliteten har vi brukt automatiserte tester, manuell testing, uavhengige
KI-agenter og gjennomgang av hverandres PR-er. KI har ikke fanget opp alle feil, blant
annet fordi agentene ikke har hele sammenhengen i hver kjøring (se 4.2). Vi kan derfor
ikke overlate hele kvalitetssikringen til KI, men må selv sørge for at kontrollen dekker
helheten.

Selv om KI har skrevet det meste av koden, føler vi at appen er vår. Det er vi som har
kommet på ideen, definert behovet, stilt krav til funksjonaliteten og tatt beslutningene
om hvordan den skal fungere. Opphavsrett har vi ikke tatt stilling til, og repoet har
heller ingen lisensfil. Hvis vi skulle videreutviklet applikasjonen til et kommersielt
produkt, måtte vi satt oss bedre inn i rettighetene knyttet til KI-generert kode,
lisensene til bibliotekene vi bruker, og hvem som har rett til å bruke og videreutvikle
applikasjonen.

### 5.2 Transparens

Vi mener det er viktig å være åpne om hvordan KI er brukt i prosjektet. I et fag om
programmering med KI er det særlig relevant å synliggjøre hva KI har bidratt med, hvilke
beslutninger vi selv har tatt, og hvordan vi har kvalitetssikret arbeidet. Vi har
dokumentert bruken av KI gjennom KI-logger med prompt, resultat og rettelser,
sesjonslogger og merking av commits i GitHub. Til tider har det blitt mye dokumentasjon,
men vi ser nytten av å kunne gå tilbake og finne ut hvorfor ulike løsninger ble valgt,
hvilke feil som ble gjort, og hvordan de ble rettet. Uten denne dokumentasjonen ville det
også vært vanskeligere for sensor å vurdere vårt eget bidrag til prosjektet.

Vi har også vært opptatt av åpenhet om KI-bruken i selve applikasjonen. Brukeren skal
kunne skille mellom forklaringer som er laget av KI, og informasjon som kommer fra
regelmotoren. Hver forklaring merkes derfor, for eksempel med «KI-generert» og
modellnavnet, eller med «Satt sammen fra beregnede tall, ikke KI-generert». Hvis dette
ikke kommer tydelig fram, kan brukeren legge for stor vekt på en KI-generert forklaring
og oppfatte den som en fasit. Det er særlig viktig i en applikasjon som vår, fordi den
kan påvirke arbeidshverdagen til ansatte. Det er turnusansvarlig som tar den endelige
beslutningen og må vite hva beslutningsgrunnlaget består av.

Transparens handler også om å synliggjøre hvordan vi kom fram til løsningen. Planverket
og beslutningsreferatet dokumenterer kravene og valgene våre, mens KI-loggene viser
oppgaver, prompter, leveranser og rettelser. Sammen gjør disse sporene det mulig å
undersøke hvordan KI-forslag ble vurdert og fulgt opp. Samtidig mangler de ordrette
promptene fra den tidligste planleggingen. Det begrenser hvor presist vi kan dokumentere
samspillet med KI i denne fasen.

### 5.3 Påvirkning på læring og kompetanse

Hvordan KI påvirker læringen, avhenger av hva man kan fra før. De av oss uten
programmeringsbakgrunn har ikke lært å programmere gjennom prosjektet, men har lært hva
som kreves for å lage en applikasjon: hvordan frontend, backend og database fungerer
sammen, og hvordan utviklingsprosessen går fra kravspesifikasjon til implementering,
testing og kvalitetssikring.

Ferdigheten man risikerer å ikke utvikle, er selve programmeringen. Vi hadde nok lært mer
om programmering hvis vi hadde måttet skrive koden selv, men det var ikke målet med
prosjektet. Uten KI hadde ikke alle i gruppa kommet i gang, fordi det tekniske rundt
hadde stoppet dem.

Det er lett å la KI utføre oppgaver uten å sette seg inn i hva den gjør, særlig med en
tidsfrist. Vi har forsøkt å balansere effektivitet og læring ved å be om forklaringer
underveis, særlig før beslutninger og før vi godkjente arbeid. Man trenger ikke forstå
hver eneste kodelinje, men man bør forstå hva koden skal gjøre, og hvordan man kan
kontrollere at den fungerer.

> Til gruppa: legg til hvordan KI påvirket læringen til dem med programmeringsbakgrunn,
> for eksempel om dere skrev mindre kode selv enn dere ellers ville gjort. Fjern
> merknaden før innlevering.

### 5.4 Arbeidsmarkedet

Vi tror at økt bruk av KI vil endre arbeidsoppgavene innen IT. Behovet for å skrive kode
manuelt kan bli mindre, mens evnen til å stille gode krav, vurdere tekniske løsninger og
kvalitetssikre arbeidet blir viktigere. Vi tror likevel ikke at behovet for erfarne
utviklere vil forsvinne. Gjennom prosjektet har vi flere eksempler på at menneskelig
kompetanse har vært nødvendig for å vurdere og korrigere forslagene fra KI (se 4.2 og
6.2).

Vi tror også at skillet mellom IT-folk og personer med annen fagkompetanse kan bli mindre.
Gjennom prosjektet har vi erfart at det er mulig å bidra aktivt i utviklingen av en
applikasjon uten programmeringsbakgrunn. Å forstå fagområdet, brukernes behov og hvilke
problemer man ønsker å løse, kan derfor bli en enda viktigere kompetanse i
systemutvikling framover.

Vi har ulik faglig bakgrunn og vil nok ha ulik nytte av det vi har lært gjennom prosjektet
i karrierene våre. Felles for oss er at vi har fått erfaring med hvordan KI kan brukes som
arbeidsverktøy, og bedre forståelse av hvilke begrensninger det har. Vi tror evnen til å
bruke KI effektivt og samtidig være kritisk til det KI leverer, vil bli en viktig
kompetanse i arbeidslivet generelt, ikke bare innen IT.

### 5.5 Datasikkerhet og personvern

Under utviklingen av applikasjonen har KI hatt tilgang til hele repoet, med
beslutningsgrunnlaget og loggene våre. Siden vi bare har brukt fiktive navn og data, har
vi ikke delt reelle personopplysninger om ansatte med KI.

Ragnhild jobber som ressursplanlegger, og ut fra den erfaringen ser vi utfordringer med å
bruke KI til å tolke preferansetekster. Ansatte kan oppgi personlig og sensitiv informasjon når de legger inn
preferansene sine. Selv om vi ikke sender navnene til KI, har vi ingen kontroll over hva
de ansatte faktisk skriver i fritekstfeltet. Hvis applikasjonen skulle tas i bruk med
reelle ansatte, måtte vi ha gjort en grundig vurdering av dette.

Et konkret eksempel fra prosjektet er at filer fra nettleserverktøyet KI-agenten brukte,
ved en feil havnet i repoet. Filene inneholdt ingen hemmeligheter. De ble fjernet, og vi
la mappen til i `.gitignore` for å unngå at det skulle skje igjen. Dette viser at man også
må være bevisst på hvilke filer KI oppretter og legger inn i repoet.

Vi har også vært bevisste på håndteringen av API-nøkler, og på at de ikke skal lagres i
koden. Sensor lager sin egen nøkkel etter faglærers krav, og README dokumenterer hvilken
nøkkel som trengs. Ingen nøkler leveres. Ved bruk av reelle data ville det i tillegg vært viktig å
undersøke hvordan KI-leverandøren behandler og lagrer informasjonen vi sender inn, og å
begrense mengden informasjon som deles.

---

## 6. Teknologiske implikasjoner

### 6.1 Kodekvalitet og vedlikehold

Eksempelet fra epic 5 viser at selv om hver enkelt story blir kvalitetssikret, er det
viktig også å vurdere koden i sin helhet. Tolkningsflyten for preferanser ble lagt inn tre
steder av tre ulike stories, og filen `main.py` vokste fra 475 til rundt 800 linjer.
Dupliseringen ble først synlig i retrospektivet for epic 5. KI kan løse enkeltoppgaver
raskt, men det kan gå på bekostning av vedlikeholdet på lang sikt. Hvis den samme
logikken finnes flere steder, øker risikoen for feil ved senere endringer. Vi mener
likevel at det var riktig å ikke prioritere denne oppryddingen så tett opp mot
innleveringsfristen.

KI har den fordelen at den også kan forklare koden den skriver, og tilpasse
forklaringene til brukerens kompetansenivå. Samtidig viser prosjektet at heller ikke
kommentarene og forklaringene fra KI nødvendigvis er riktige. I to stories ble
kommentarer i koden som sa noe annet enn det koden gjorde, rettet etter gjennomgang. Det
er derfor viktig at koden og dokumentasjonen stemmer overens.

> Til gruppa: legg til hvordan dere med programmeringsbakgrunn opplevde å lese
> KI-generert kode. Var den like forståelig som kode skrevet av mennesker? Fjern
> merknaden før innlevering.

Når KI har skrevet store deler av koden, kan det være vanskeligere å ha oversikt over
sammenhengene i applikasjonen. KI er samtidig et effektivt verktøy for feilsøking, men
eksempelet med komponenttestene viser at den også kan forsøke å løse symptomet i stedet
for selve årsaken (se 3.3). Det er derfor viktig å utfordre KI på hvorfor en feil
oppstår, og ikke bare be den om å rette feilen.

### 6.2 Standarder og beste praksis

For de av oss med lite programmeringserfaring har det vært vanskelig å vurdere om
løsningene KI foreslår, følger beste praksis. Uten den erfaringen har man ikke
nødvendigvis forutsetninger for å vite om et verktøy er utdatert, eller om det finnes
bedre måter å løse en oppgave på.

Vi har flere eksempler i prosjektet på at KI ikke alltid har foreslått den beste
løsningen. KI foreslo å teste bare med Python 3.12, mens Johannes påpekte fordelene ved å
teste med både den eldste versjonen vi lover å støtte og den nyeste. Et annet eksempel er
at KI satte opp de automatiske testene til å bruke «nyeste» versjon av Node. Det ga en
uferdig testversjon. Testene var likevel grønne, og feilen ble bare oppdaget fordi noen
leste versjonsnummeret i loggen. Dette viser verdien av å ha mennesker med
programmeringserfaring involvert i prosessen.

Også de av oss uten den kompetansen kunne bidra til kvalitetssikringen. Ragnhild testet
applikasjonen manuelt og fra en ren kopi av repoet på Mac, der alle testene ble bestått.

Vi ser også her at grønne tester alene ikke er nok. Flere av problemene i prosjektet ble
oppdaget gjennom gjennomgang av kode, logger og advarsler, og ikke gjennom de automatiske
testene.

### 6.3 Fremtidig utvikling

Vi tror at programvareutvikling framover i større grad vil handle om å styre KI-agenter
enn om å skrive kode selv. Erfaringene fra prosjektet viser at gode spesifikasjoner og
tydelige krav blir viktigere når KI står for implementeringen. Samtidig vil teknisk
kompetanse fortsatt være nødvendig for å forstå hvordan systemet henger sammen, vurdere
løsningsforslag og oppdage feil. Hvilke ferdigheter vi tror blir viktigere, står i 5.4.

Når KI gjør det enklere å produsere store mengder kode og dokumentasjon, blir det viktig
å bevare oversikten og sikre at det som produseres, faktisk er nødvendig. Vi anbefaler
derfor at man bruker KI i en prosess med uavhengig gjennomgang av koden, kontroll av at
testene faktisk fanger feil, menneskelig godkjenning før endringer tas inn, og
dokumentasjon av KI-bruken helt fra starten.

---

## 7. Konklusjon og læring

### 7.1 Viktigste lærdommer

1. **Vi kan overlate store deler av arbeidet til KI, men ikke ansvaret for resultatet.**
   Det er vi som tar beslutningene og godkjenner arbeidet (4.4, 5.1).
2. **KI virker overbevisende, også når den tar feil.** Det KI leverer, må derfor
   kontrolleres, enten det er kode, tester, regnestykker eller sammendrag (3.3, 7.5).
3. **Grønne tester er ikke nok.** Testene må selv testes, for eksempel ved å bryte koden
   med vilje og se at testen blir rød (3.1, 6.2).
4. **Rutiner for å dokumentere KI-bruken må være på plass fra starten.** Promptene fra
   planleggingen og skriptet bak taket på 300 Ulempepoeng ble ikke lagret i tide (2.4,
   7.5).
5. **Fagkunnskap og gode krav blir like viktig som programmering.** Prosjektet viste også
   at man kan bidra aktivt i utviklingen uten programmeringsbakgrunn (4.1, 5.4).

### 7.2 Hva ville dere gjort annerledes?

- **Tekniske valg:** Vi ville i større grad sett på koden som helhet underveis i
  utviklingen, i stedet for hovedsakelig å vurdere hver story isolert. Det kunne bidratt
  til å oppdage duplisering av kode tidligere og redusert den tekniske gjelden (6.1).
- **Bruk av KI:** Vi ville etablert tydeligere rutiner for å dokumentere KI-bruken
  allerede fra prosjektstart. Vi ville også gitt KI tydeligere føringer for omfanget av
  dokumentasjonen og for hva som hører hjemme i de ulike dokumentene (2.4, 7.5). Underveis
  i prosjektet har vi blitt mer bevisste på hvor viktig det er å utfordre KI på forslag
  og be om begrunnelser.
- **Samarbeid og organisering:** Samarbeidet og arbeidsfordelingen har fungert godt, og
  vi ser ingen grunn til å gjøre store endringer i måten vi organiserte gruppa på. Vi
  kunne likevel vært mer konsekvente med formell gjennomgang og godkjenning av PR-er fra
  starten av prosjektet. 13 av 44 PR-er ble merget uten registrert gjennomgang, blant dem
  de tidligste.

### 7.3 Anbefalinger

- **Råd om effektiv bruk av KI:** Bruk god tid på planlegging og spesifikasjoner før
  implementeringen starter. La gjerne KI stille spørsmål og komme med løsningsforslag,
  men ta beslutningene selv. Bruk også KI som et læringsverktøy, og be om forklaringer
  tilpasset eget kunnskapsnivå. Manglende programmeringserfaring trenger ikke være et
  hinder for å bidra aktivt i utviklingen.
- **Fallgruver å unngå:** Ikke godta forslag eller godkjenn arbeid bare fordi KI gir en
  overbevisende forklaring. At KI rapporterer at en oppgave er ferdig, eller at alle
  tester består, betyr ikke nødvendigvis at løsningen er riktig (3.3). Unngå også at
  dokumentasjonen vokser ukontrollert, og etabler rutiner for å logge KI-bruken fra
  første dag (2.4, 7.5).
- **Beste praksis vi oppdaget:** Bruk separate KI-agenter til å implementere og gå
  gjennom koden. Mutasjonstesting er også en nyttig metode for å kontrollere kvaliteten
  på testene (3.1). Vi anbefaler et felles beslutningsreferat og tydelige
  agentinstruksjoner, slik at alle gruppemedlemmene og KI-agentene arbeider etter de
  samme vedtatte føringene. Hos oss var det beslutningsreferatet med ID-er og
  `AGENTS.md`, som både Claude Code og Codex leste.

### 7.4 Personlig refleksjon (individuelt)

**Johannes W. Gaertner:**

Jeg tar med meg mange lærdommer fra dette emnet. Her trekker jeg fram tre av dem.

Den første handler om hvor mye menneskelig kontroll arbeid med KI trenger. Vi så over
hverandres PR-er før de ble merget. Det ga læring, grundig dokumentasjon og god kontroll,
men hver story krevde både en økt for implementering og minst én for gjennomgang, så
antallet arbeidsøkter ble nesten doblet. Det går med 30 stories, men ikke med 150. Den
menneskelige tiden er flaskehalsen, og hvordan vi prioriterer den, avgjør hvor effektive
vi er. Gjennomgangene skal fange feil som får betydning senere, men mange av rettelsene
var små språklige justeringer eller gjaldt dokumentasjonen. I vårt tilfelle var det
likevel verdt tiden, fordi dokumentasjonen vurderes direkte i en skoleoppgave. I et
profesjonelt miljø er detaljene fortsatt viktige, men gjennomgang, kontroll og testing
ville nok blitt gjort på en annen måte.

Den andre handler om min egen rolle. I starten gikk jeg gjennom koden KI skrev, men
innså raskt at det ikke var god bruk av tiden. KI skriver og leser kode langt raskere
enn meg, og ofte mer grundig. Jeg konsentrerte meg i stedet om hvordan applikasjonen
skulle fungere. Etter min vurdering ga de uavhengige gjennomgangsagentene bedre teknisk
kontroll enn et gruppemedlem ville klart alene, men de ser bare delen de arbeider med.
Det menneskelige bidraget var derfor ikke å lese kode linje for linje, men å sørge for at
kontrollen dekket helheten (se 4.2).

Den tredje handler om forståelsen av KI. Mengdetreningen og teoriundervisningen har
gjort meg bevisst på hvordan KI fungerer i bunn: kvaliteten på promptene, styring av
kontekst, valg av modell og resonneringsnivå, forbruksgrenser og tokens, og sammenhengen
mellom regnekraft og kostnad. Dette er ikke vanskelige mekanismer å forstå. Jeg tror
alle i gruppa nå er bedre i stand til å utnytte KI, og at dette kanskje er den mest
anvendbare kompetansen vi sitter igjen med etter emnet.

**Mithad Kuduz:**

Det viktigste jeg har lært av å jobbe med KI gjennom disse ti PR-ene, er at
kvaliteten på det agenten leverer, avhenger direkte av instruksjonene og
konteksten den får. Når jeg ga den storyen, akseptansekriteriene og de relevante
filene, ble resultatet merkbart bedre enn når jeg brukte korte og generelle
prompter. Jeg har også lært at små, godt avgrensede oppgaver fungerer best, og at
jeg selv må forstå koden fullt ut før den merges — uavhengig av hvor god agentens
egen gjennomgang ser ut til å være.

Samtidig stolte jeg nok for mye på agenten, særlig mot slutten av prosjektet. Når
koden så ryddig ut og agenten rapporterte at alt var i orden, gikk jeg videre uten
å teste grundig nok selv. Det føltes effektivt der og da, men tryggheten viste seg
å være falsk.

Dette ble tydelig da Kim fant to reelle feil i mitt eget arbeid på story 5.7: et
brudd på arkitekturbeslutningen AD-6 i identitetsnøkkelen, og manglende
kildemerking i grensesnittet. Jeg hadde selv godkjent leveransen etter
agentgjennomgangen og trodde den var ferdig, men da jeg gikk gjennom Kims funn,
måtte jeg erkjenne at begge var reelle. Episoden viste meg at agenten i praksis
vurderte sin egen kode, uten å kontrollere arbeidet opp mot gruppas egne
arkitekturbeslutninger. Etter dette begynte jeg konsekvent å sammenligne
endringene mot arkitekturdokumentet og akseptansekriteriene før jeg godkjente noe
selv. I dag betrakter jeg agentgjennomgangen som et første filter, ikke en
endelig godkjenning.

I ettertid ville jeg vært mer kritisk fra starten av og hatt en fast rutine for
manuell testing før hver PR ble sendt til gjennomgang. Jeg ville også brukt mer
tid på selv å forstå koden agenten skrev, i stedet for å prioritere å bli ferdig
raskt, og trukket resten av gruppa inn i gjennomgangen tidligere — et menneske
som ser koden for første gang, fanger ofte opp feil agenten ikke gjør. Denne
erfaringen har gjort meg mer varsom i alt jeg leverer nå, og jeg ber rutinemessig
om dobbeltkontroll før noe regnes som ferdig.

**Kim O. Skinstad:**

Jeg gikk inn i prosjektet med lite programmeringserfaring og ønsket å ha et godt
grunnlag før jeg begynte med implementeringen. Derfor brukte jeg mye tid i starten på
produktbriefen og på å gjennomgå og avklare PRD, design og det øvrige planverket. For
meg var det viktig å forstå problemet vi skulle løse, hvilke krav løsningen måtte
oppfylle, og hvordan delene skulle henge sammen.

Et konkret eksempel var skillet mellom manglende datagrunnlag og ingen gyldige
kandidater. Jeg hadde vært med på å avklare at appen skulle stoppe vurderingen dersom
nødvendig turnusgrunnlag manglet (P-08). Likevel misforstod jeg selv datafeilvisningen
i den interne forståelsesprøven. Jeg tolket bildet som at gyldige kandidater var funnet,
men ikke kunne velges. Appen hadde egentlig stoppet før den kunne avgjøre hvem som var
gyldig. Overskriften «Gyldige kandidater» ble vurdert som misvisende og endret til
«Kandidatvurdering», og meldingen ble tydeligere.

For meg viser dette at tydelige krav på papiret ikke er nok. Jeg måtte også undersøke
om løsningen var forståelig i bruk. Selv med lite programmeringserfaring kunne jeg
bidra til kvalitetssikringen ved å beskrive hvordan jeg oppfattet visningen. Jeg ba
også om at en person utenfor gruppa skulle ta prøven, slik at løsningen ble sett med
nye øyne. Min deltakelse skulle ikke alene være nok til å regne brukerprøvingen som
ferdig (P-13).

Hvis jeg skulle startet på nytt, ville jeg fortsatt prioritert et godt
planleggingsgrunnlag, men koblet kravene tidligere til enkle brukeroppgaver. Jeg ville
brukt KI til å hjelpe meg med å formulere krav og kontroller, samtidig som jeg selv
prøvde om resultatet ga mening. Den viktigste lærdommen min er at kvalitetssikring
også handler om hva brukeren forstår av løsningen vi har laget.

**Ragnhild Sætren:**

Før prosjektet hadde jeg svært liten forståelse av hva som kreves for å utvikle en
applikasjon, hvordan frontend og backend fungerer sammen, og hvilke verktøy man trenger.
I dette prosjektet har jeg vært helt avhengig av KI, ikke bare til programmeringen, men
også til alt det tekniske rundt. Uten KI hadde jeg ikke kommet i gang i det hele tatt.

Tidlig i prosjektet ble jeg ganske overrasket over at Claude ikke hadde kontrollert sitt
eget regnestykke for taket på 300 Ulempepoeng, særlig siden det var så enkelt. Den gangen
hadde jeg begrenset forståelse av hvordan BMAD-rammeverket og Claude jobbet, og jeg tok
det som en selvfølge at Claude lagret det som burde lagres. I dag forstår jeg mye bedre
hvordan de jobber, og hva jeg selv må gjøre for å kvalitetssikre arbeidet.

Tidligere så jeg på grønne tester som en bekreftelse på at koden fungerer som den skal. Nå
forstår jeg at det også avhenger av hvor gode testene er. Å legge inn feil i koden med
vilje for å se om testene fanger dem, var en form for kvalitetssikring jeg ikke kjente
til før vi startet. Manuell testing og testing fra en ren kopi på Mac var måter jeg kunne
bidra til kvalitetssikringen på, selv om jeg ikke har hatt kompetanse til å vurdere alle
de tekniske løsningene.

Til tross for at jeg jobber med turnus til daglig, hadde jeg ikke tenkt på sommertid som
et problem. Jeg har bare vært bruker av turnus- og bemanningssystemer og aldri tenkt over
at sommertid kan være en utfordring i slike systemer. I jobben min som ressursplanlegger
tror jeg det jeg har lært, kan være nyttig når nye systemer skal vurderes og innføres.
Jeg har fått bedre forståelse av hva som ligger bak funksjonaliteten vi som sluttbrukere
møter, og av hvor viktig det er å stille gode krav og teste at systemet fungerer slik det
er tenkt.

### 7.5 Svar på faglærers refleksjonsspørsmål

Faglærer Bård Pettersen stilte to refleksjonsspørsmål i tilbakemeldingen på PRD-en 12.11
(§7 i `_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/tilbakemelding-prd.md`).

**1. Taket på 300 Ulempepoeng bygger på regneeksempler (PRD §9). Hvordan kontrollerte
dere at eksemplene og skriptet stemte, og hva hadde dere gjort hvis en håndregning ga et
annet svar enn skriptet?**

Regneeksemplene bak taket på 300 Ulempepoeng ble laget av Claude, etter oppdrag fra
Ragnhild. Da Mithad gikk gjennom PR #4, oppdaget han at poengsummen i ett av regnestykkene
var feil: 22 + 2 × 21 + 3 × 29 er 151, ikke 136. Claude hadde ikke kontrollert sitt eget
regnestykke, selv om det var enkelt. Det var en menneskelig gjennomgang, ikke KI, som
fant feilen.

Skriptet som ble brukt til beregningene, var ikke lagret. Det var tatt for gitt at Claude
lagret det som burde lagres. Skriptet ble hentet tilbake og lagt i repoet, og vi la inn
en kontroll av at poengsummen stemmer med fordelingen på kveld, helg og natt.

Hvis en håndregning hadde gitt et annet resultat enn skriptet, ville vi kontrollert
utregningene mot reglene vi hadde satt for beregning av Ulempepoeng. Gruppa har også
vedtatt at fasiten i testene skal lages uavhengig av koden og ikke tilpasses resultatet
koden gir (AV-07).

Vi har lært at det er lurt å lagre og dokumentere beregningene som ligger til grunn for
beslutningene våre. I ettertid ser vi at regneeksemplene bak taket på 300 kunne vært
brukt til å kontrollere at den ferdige applikasjonen gir samme resultat.

**2. PRD-en har fått mange tillegg gjennom vedtak. Hvilke detaljer godtok dere fra
KI-forslag uten å kutte, og hvilke hører egentlig hjemme i testplan eller arkitektur?**

Vi har nok vært mer opptatt av at innholdet KI foreslo var riktig, enn av om det hørte
hjemme i det aktuelle dokumentet. Et eksempel er kravet om at taket på Ulempepoeng skulle
være konfigurerbart. KI la også inn detaljer om hvordan dette skulle løses teknisk, som en
navngitt parameter i domenekjernen og ikke som en miljøvariabel. Det godtok vi, selv om
det egentlig hørte hjemme i arkitekturdokumentet. Det samme gjelder henvisninger til
skript og konkrete testdata, som heller burde stått i testplanen.

BMAD-rammeverket legger opp til mye dokumentasjon, og når KI fortløpende oppdaterer
dokumentene etter hvert som vi tar nye beslutninger, er det lett å miste oversikten. Vi
har nok ikke vært kritiske nok til hvor KI plasserer informasjonen, eller hvor detaljert
den trenger å være. Det er også interessant at PRD-en ble lengre, fra rundt 6 500 til
rundt 7 300 ord, selv etter at vi hadde gjort endringer etter tilbakemeldingen fra
faglærer.

Hvis vi skulle gjort dette på nytt, ville vi vært mer bevisste på formålet med de ulike
dokumentene og gitt KI tydeligere føringer for hva som skal dokumenteres hvor. Vi ville
også satt av tid til å rydde i eksisterende dokumentasjon, i stedet for å stadig legge til
ny informasjon.

---

## 8. Vedlegg

- GitHub-repo: https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren
- Planleggingsdokumenter: `_bmad-output/planning-artifacts/`
- KI-logger: `docs/ki-logg/`
- Beslutningsreferat: `docs/beslutninger/avklaringspunkter.md`
- Skjermbilder: ______ (kandidater i stoffgrunnlaget 8)

---

**Ordantall:** ______ (forventet 3000–5000 ord)
