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

**Gruppenavn:** G15 – Turnushjelperen

**Gruppemedlemmer:**
- Johannes W. Gaertner – ______
- Mithad Kuduz – ______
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
GitHub (PR-er, gjennomgang og Actions), git og sesjonsloggene.

> Fyll inn chat og møter utenom GitHub, og hvordan samarbeidet
> fungerte. Stoff: stoffgrunnlaget 2.2 og 3.2.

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

> Hvordan opplevde dere denne arbeidsformen? Stoff: stoffgrunnlaget 2.2.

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

> Utfyllende om KI-bruken i planleggingen og hva dere lærte av at
> promptene mangler. Stoff: stoffgrunnlaget 2.4 og «Det som mangler i repoet».

**Fase 2: Utvikling (19.10 – desember)**

Hva vi gjorde:
- Utviklingen gikk epic for epic: 1 (oppsett, testdata, innlogging og vaktoversikt), 2
  (de fire harde reglene), 3 (godkjenning), 4 (rangering, kostnad, belastning og ulempe)
  og 5 (KI-tolkning og forklaring).
- Etter epic 5 holdt vi et retrospektiv og gjennomførte tiltakene T1–T4.

Hvordan vi brukte KI:
- Hver story fikk en spesifikasjon (`_bmad-output/implementation-artifacts/`). En
  KI-agent implementerte den, og tre andre KI-agenter gjennomgikk koden. Hva
  gjennomgangen fant, og hva som ble gjort med hvert funn, står i spesifikasjonens
  «Review Triage Log».
- Hver story med KI-generert kode har en KI-logg. Den viser oppgaven, prompten, hva
  modellen leverte, hva som ble rettet og hvordan resultatet ble kvalitetssikret.

| Status ved utgangen av november | Tall |
|---|---|
| Stories ferdige | 30 av 30 |
| PR-er merget | 44 |
| Commits på `main` | over 800 |
| KI-logger | 59 |
| Tester bestått 29.11 (PR #44) | 945 backendtester, 52 modultester og 147 komponenttester i frontend |

> Utfyllende om utviklingsfasen. Eksempel på en hel prompt:
> `docs/ki-logg/2026-11-20-rangering-tolkede-preferanser.md`. Stoff: stoffgrunnlaget 2.4.

---

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer

> Velg 2–3 fra kandidatene i stoffgrunnlaget 3.1. For hver:
> problem, løsning og KI sin rolle.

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

**Utfordring 2: ______**
- Problem:
- Løsning:
- KI sin rolle:

### 3.2 Samarbeidsutfordringer

> Stoff: stoffgrunnlaget 3.2.

### 3.3 KI-spesifikke utfordringer

> Stoff: stoffgrunnlaget 3.3.

---

## 4. Kritisk vurdering av KI sin påvirkning

> Hele seksjon 4 er gruppas vurdering. Stoffgrunnlaget 4 har eksempler og spørsmål.

### 4.1 Fordeler med KI-assistanse

**Effektivitet og produktivitet:**

**Læring og forståelse:**

**Kvalitet på koden:**

### 4.2 Begrensninger og ulemper

**Kvalitet og pålitelighet:** I gjennomgangen av PR #16 slo Ragnhild sammen story 3.1 og
story 2.4 lokalt og testet dem sammen. Da ble det oppdaget en feil som verken KI-en som
skrev koden eller de tre gjennomgangsagentene hadde fanget opp: en test virket bare så
lenge 35-timersregelen ikke fantes. Kim fant den samme feilen i sin gjennomgang, og
rettingen ble gjort slik Ragnhild foreslo. Dette viser at selv om KI har gjennomgått
koden flere ganger, er det fortsatt viktig at vi gjør egne kontroller.

**Avhengighet og forståelse:** Hvor avhengige vi har vært av KI, varierer med bakgrunnen
vår. For de av oss uten programmeringsbakgrunn har KI vært nødvendig, ikke bare for selve
programmeringen, men også for alt det tekniske rundt: hva som kreves for å utvikle en
applikasjon, hvordan frontend og backend fungerer sammen, og hvilke verktøy man trenger.

> Til gruppa: legg til erfaringen til dem med programmeringsbakgrunn. Var dere også
> avhengige, eller brukte dere KI annerledes? Fjern merknaden før innlevering.

**Kreativitet og problemløsning:** KI har gjort det lettere å omsette ideer til konkrete
løsninger. Et eksempel er arbeidet med ulempebelastning. Det første forslaget til vekting
ville fjernet de ansattes preferanser fra rangeringen. Claude oppdaget det, og Ragnhild
valgte å dele arbeidsbelastningen i timebelastning og ulempebelastning. Selve
ulempemodellen var Claude sitt forslag, som vi bygde videre på. Samtidig er det lett å
bruke de forslagene KI presenterer, så KI kan både bidra til og begrense kreativiteten.

### 4.3 Sammenligning: Med og uten KI

### 4.4 Samlet vurdering

---

## 5. Etiske implikasjoner

> Hele seksjon 5 er gruppas vurdering. Stoffgrunnlaget 5 har eksempler.

### 5.1 Ansvar og eierskap

### 5.2 Transparens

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
koden. Sensor får nøkkelen på e-post og i Teams, aldri gjennom repoet, og nøkkelen byttes
etter sensuren (AV-21). Ved bruk av reelle data ville det i tillegg vært viktig å
undersøke hvordan KI-leverandøren behandler og lagrer informasjonen vi sender inn, og å
begrense mengden informasjon som deles.

---

## 6. Teknologiske implikasjoner

### 6.1 Kodekvalitet og vedlikehold

> Stoff: stoffgrunnlaget 6.1, blant annet teknisk gjeld fra
> retrospektivet for epic 5.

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

---

## 7. Konklusjon og læring

### 7.1 Viktigste lærdommer

> 3–5 lærdommer. Kilder: stoffgrunnlaget 7.

1.
2.
3.

### 7.2 Hva ville dere gjort annerledes?

- Tekniske valg:
- Bruk av KI:
- Samarbeid og organisering:

### 7.3 Anbefalinger

### 7.4 Personlig refleksjon (individuelt)

**Johannes W. Gaertner:**

**Mithad Kuduz:**

**Kim O. Skinstad:**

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

> Stoff: PR #18 (PRD-rettingene etter tilbakemeldingen) og
> stoffgrunnlaget 7.

---

## 8. Vedlegg

- GitHub-repo: https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren
- Planleggingsdokumenter: `_bmad-output/planning-artifacts/`
- KI-logger: `docs/ki-logg/`
- Beslutningsreferat: `docs/beslutninger/avklaringspunkter.md`
- Skjermbilder: ______ (kandidater i stoffgrunnlaget 8)

---

**Ordantall:** ______ (forventet 3000–5000 ord)
