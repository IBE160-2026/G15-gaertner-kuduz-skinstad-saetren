# Refleksjonsrapport - Programmering med KI

> **Status: utkast**, satt sammen av Claude Code 2026-12-02 fra
> [refleksjonsrapport-stoffgrunnlag.md](refleksjonsrapport-stoffgrunnlag.md) (fakta,
> eksempler og kildehenvisninger) ut fra [malen](refleksjonsrapport-mal.md). Tallene er
> oppdatert til 2026-12-02 (commit `eb63a42`, `main`), nyere enn stoffgrunnlagets
> 2026-11-23.
>
> Alle avsnitt merket **[FYLL INN – gruppa]** er bevisst ikke skrevet av agenten.
> Refleksjonsrapporten teller 30 % av karakteren, og skal vise *deres* vurderinger av
> KI-bruken — ikke en KI-generert oppsummering av den. Det gjelder særlig seksjon 4, 5,
> 6.3, 7 og den individuelle refleksjonen i 7.4, som er skrevet med spørsmålene fra
> malen og eksemplene fra stoffgrunnlaget liggende under som grunnlag, men uten noen
> konklusjon eller mening lagt inn. De rent faktiske seksjonene (2, 3.1–3.3, 6.1–6.2,
> 8) er fylt ut direkte fra stoffgrunnlaget og kildene i repoet — les gjennom og rett
> det som er feil eller ufullstendig før innlevering.

## 1. Gruppeinformasjon

**Gruppenavn:** G15

**Gruppemedlemmer:**
- Johannes W Gaertner — [Student-ID/E-post — **FYLL INN**]
- Mithad Kuduz — [Student-ID/E-post — **FYLL INN**]
- Kim O Skinstad — [Student-ID/E-post — **FYLL INN**]
- Ragnhild Sætren — [Student-ID/E-post — **FYLL INN**]

> Malen har plass til tre medlemmer; vi er fire, lagt til som fjerde linje.

**Dato:** [DD.MM.ÅÅÅÅ — sett inn innleveringsdato, frist 15.12.2026]

---

## 2. Utviklingsprosessen

### 2.1 Oversikt over prosjektet

Turnushjelperen er beslutningsstøtte for en turnusansvarlig som må bemanne én vakt på
nytt. Harde regler filtrerer bort ugyldige kandidater, en enkel modell rangerer de
gyldige, og KI forklarer avveiningene mellom dem. De fire harde reglene er
kompetanse-minstekrav, kolliderende vakt, 11-timersregelen (daglig hvile) og
35-timersregelen (ukentlig fri), med lovgrunnlag i arbeidsmiljøloven kapittel 10.

Grunnprinsippet i hele prosjektet har vært at KI aldri beregner harde regler,
arbeidstid eller kostnad, fordi resultatet må kunne gjenskapes og etterprøves. KI
brukes bare til å tolke tekstbaserte ansattpreferanser og til å forklare avveininger
mellom kandidater som regelmotoren allerede har godkjent.

Stacken er React/TypeScript med Vite på frontend, Python/FastAPI på backend og SQLite
via SQLAlchemy for lagring, med fiktive testdata. KI-leverandøren i produktet er
OpenRouter med `openai/gpt-6-luna`.

### 2.2 Arbeidsmetodikk

**Fordeling av PR-er** (43 PR-er, #1–#44, #26 er ikke en PR — alle merget):

| Person | Antall PR-er | Eksempler på hva de eide |
|---|---|---|
| Johannes W Gaertner | 12 | Modellvalg, CI (#9), story 2.1, 2.2, 3.1, 4.6, retro 5 T2–T4 |
| Kim O Skinstad | 11 | Story 1.4, 1.6, 3.2, 4.3, 4.7, 5.1 («Prøv igjen»), 5.3, 5.4, 5.5 |
| Mithad Kuduz | 10 | Story 1.1, 1.2, 1.5, 2.3, 2.5, 5.1 (tolkning), 4.5, 5.2, 5.7 |
| Ragnhild Sætren | 10 | Epics/stories (#1), ÅB-3/4.7, story 2.4, 2.6, 4.1, 4.2, 5.6, 5.8, 5.9, linter |

Planleggingsdokumentene ble påbegynt slik: brief av Kim 16.09, PRD og UX av Mithad
26.09, arkitektur av Mithad 29.09 og epics av Ragnhild 29.09 (første commit per fil).

Antall commits sier lite om hvor mye hver har bidratt — logg-commits og små
rettelser teller like mye som store stories. PR- og story-eierskap i tabellen over er
et bedre mål.

**Regler for samarbeid** (alle i AGENTS.md, Policy):
- Branch og PR er et aktivt valg. Avgrensede, lett etterprøvbare endringer kan gå rett
  på `main`; større eller bindende avgjørelser (datamodell, regelmotor, arkitektur,
  felles oppsett) går i branch med PR, slik at et annet gruppemedlem ser over. Vedtatt
  i PR #6.
- Gruppevedtak føres sporbart i `docs/beslutninger/avklaringspunkter.md` med egne
  ID-er (AV-, K-, OP- og KS-). Referatet startet etter gruppemøtet 02.11.
- Alle fører sesjonslogg per bruker i `.logs/<bruker>/`, med egen liste over åpne
  punkter (`issues.md`).
- CI kjører tre workflows på hver push (skills-speiling, backend, frontend), men rød
  CI blokkerer ikke merge — et bevisst valg (PR #9); den som merger tar ansvaret.

**Verktøy for samarbeid:** GitHub (PR-er, gjennomgang, Actions), git og
sesjonsloggene er det som står i repoet.
[FYLL INN – gruppa]: hvilken chat og hvilke møter brukte dere utenom dette (f.eks.
Teams, som nevnes i innleveringsrutinene for sensornøkkelen)? Hvor ofte møttes dere?

**KI i prosessen:**
- Claude Code og Codex ble brukt side om side gjennom hele prosjektet. Skillene
  (agentinstrukser og -oppskrifter) ligger speilet i både `.claude/skills/` og
  `.agents/skills/`, kontrollert av en egen test i CI.
- BMAD (et rammeverk for strukturert agentarbeid) ble brukt for planlegging (brief,
  PRD, UX, arkitektur, epics) og for bygging (`bmad-build`).
- `bmad-build` kjøres med underagenter: én samler epic-konteksten, én implementerer,
  og tre uavhengige agenter (omtalt som Blind Hunter, Edge Case Hunter og
  Verification Gap Reviewer) går gjennom koden uten å ha sett implementeringen.
  Vedtatt som eget punkt (OP-04) 04.11, fordi det koster mer enn én økt, men gir en
  uavhengig gjennomgang.
- `docs/modellvalg-stories.md` har en anbefaling om modell per story-type; gruppa har
  ikke drøftet eller vedtatt den.

[FYLL INN – gruppa]: hvordan fordelte dere oppgavene dere imellom utover
PR-eierskapet (parvis arbeid, daglige standups, selvvalgt)? Hvor mye av koden leste
dere linje for linje versus stolte på agentgjennomgangen?

### 2.3 Teknologi og verktøy

| Del | Valg | Kilde |
|---|---|---|
| Frontend | React og TypeScript med Vite; testet med `node:test`, Vitest, Testing Library og jsdom | AGENTS.md, PR #20 |
| Backend | Python 3.12 eller nyere, FastAPI | AGENTS.md |
| Database | SQLite via SQLAlchemy, med fiktive testdata | AGENTS.md, story 1.2 |
| KI i produktet | OpenRouter med `openai/gpt-6-luna`, valgt 16.10 etter tre modelltester (Haiku 5.5 var valgt før det) | `docs/ki-logg/2026-10-16-robusthet-luna.md` |
| KI i utviklingen | Claude Code, Codex | KI-loggene i `docs/ki-logg/` |
| Andre verktøy | BMAD, VS Code, GitHub Actions, import-linter, ruff, egne skript for nettleserkontroll med skjermbilder | `git log`, `docs/testing.md` |

### 2.4 Utviklingsfaser

**Fase 1: Planlegging (07.09–ca. 19.10.2026)**
- Brief → PRD → UX → arkitektur → epics og stories, alt med BMAD-skills. Filene ligger
  i `_bmad-output/planning-artifacts/`.
- Briefen ble gjennomgått mot egen research (`docs/ki-logg/2026-10-26-...`).
- Et endringsforslag 14.10 la til demo-modus, sensornøkkel og story 5.7–5.8 (BMADs
  «correct course»-flyt).
- Modellvalget ble gjort gjennom fire tester 15.–16.10, med beslutningsregler fastsatt
  før kjøringen: Haiku alene, en sammenligning av Haiku/Luna/Mistral/Gemma, en
  beslutningstest Haiku mot Luna (255 kall), og en robusthetstest av Luna. Luna ble
  valgt.
- Gruppemøtet 02.11 behandlet PR #4 og story 1.2 og ga avklaringspunktene AV-01–AV-12.
- Faglærer Bård ga tilbakemelding på PRD-en 12.11, og den ble rettet i PR #18.

[FYLL INN – gruppa]: **Promptene fra planleggingsfasen i september**, før KI-loggene
startet 15.10 (brief, PRD, UX). KI-loggene dekker ikke denne perioden — finn
promptene i egne notater eller i `.memlog.md`-filene under
`_bmad-output/planning-artifacts/`, og ta dem med her slik malen ber om («Inkluder
ALLE stegene dere gjorde»).

**Fase 2: Utvikling (19.10.2026–28.11.2026, hovedinnsats)**
- Epic 1 (oppsett, testdata, innlogging, vaktoversikt) → epic 2 (de fire harde
  reglene) → epic 3 (godkjenning) → epic 4 (rangering, kostnad, belastning, ulempe) →
  epic 5 (KI-tolkning og -forklaring). 30 stories i fem epics, alle `done` i
  sprint-status.yaml.
- Hver story har en spesifikasjon med en «Review Triage Log»: hva en uavhengig
  gjennomgang fant, og hva som ble gjort med hvert funn.
- Hver story med KI-generert kode har en egen KI-logg (58 filer i `docs/ki-logg/`,
  15.10–29.11): oppgaven, prompten, hva modellen leverte, hva som ble rettet og
  hvordan resultatet er kvalitetssikret.
- Et eksempel på en hel prompt ordrett står i
  `docs/ki-logg/2026-11-20-rangering-tolkede-preferanser.md`.
- Etter at kjernefunksjonaliteten var ferdig (28.11), gikk gruppa gjennom en egen
  retrospektiv for epic 5 (`epic-5-retro-2026-11-28.md`) med åtte tiltak (T1–T8), og
  brukte den siste uken før fristen (2026-12-15) på innleveringsklargjøring: KI-logg
  for sensor, sjekkliste for live KI, oppdatering av beslutningsdokumentene og
  vurderingsmatrisen.

[FYLL INN – gruppa]: **Tidsbruk** — omtrent hvor mange timer brukte hver av dere, og
hvordan er den fordelt mellom planlegging, koding, gjennomgang og dokumentasjon?

---

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer

Stoffgrunnlaget har fem kandidater (A–E); malen ber om 2–3. Under står tre fullt
utfylte som forslag — bytt gjerne ut med de to andre (grensen på 20 KI-kall per
minutt, og tabellen på smale skjermer) hvis dere mener de er mer dekkende.

**Utfordring 1: Tid, sommertid og tidssoner**
- Problem: Testdataene lagret lokal tid (+02:00/+01:00), så sortering i SQL ville gått
  feil over sommertidsskiftet. Det viste seg også at flere regler regnet på
  «veggklokka» i stedet for faktisk tid.
- Løsning: Lagre i UTC og lese i Europe/Oslo-sonen, med egne tester for vår- og
  høstskiftet. Mutasjonstester bekreftet at testene faktisk fanger en fjernet
  UTC-omregning.
- KI sin rolle: Den uavhengige kodegjennomgangen fant feilen i testdataene. For
  kolliderende vakt viste gjennomgangen i tillegg at sommertidstestene i første
  utkast ikke beviste noe, fordi de ga samme svar uansett om omregningen var der.
- Kilder: `docs/ki-logg/2026-11-03-testdata.md`,
  `docs/ki-logg/2026-11-11-kolliderende-vakt.md`,
  `docs/ki-logg/2026-11-11-11-timersregelen.md`,
  `docs/ki-logg/2026-11-11-35-timersregelen.md`.

**Utfordring 2: Transaksjoner i SQLite**
- Problem: Når en vakt godkjennes, må appen oppdage at grunnlaget (f.eks. en
  preferansetolkning) har endret seg siden skjermen ble åpnet. Oppførselen hviler på
  standardinnstillingene i Pythons innebygde `sqlite3`-modul, der andre innstillinger
  (`isolation_level`, `autocommit`) får transaksjonen til enten å feile eller til å la
  andre skriveveier miste sin egen transaksjon.
- Løsning: Standardoppførselen er dokumentert i detalj i docstringen til `lag_engine`
  i `backend/adaptere/lagring/database.py`, og ført som en egen fallgruve i AGENTS.md
  slik at ingen endrer den ved et uhell.
- Kilde: «Kjente fallgruver» i AGENTS.md.

**Utfordring 3: Frontendtester som feilet på trege maskiner**
- Problem: Fire samtidige testkjøringer ga tidsavbrudd på kode som faktisk var
  riktig. Implementeringsagenten rapporterte først at alt besto; da koordinatoren
  sjekket uavhengig, feilet kjøringene fortsatt.
- Løsning: Målte RAM- og CPU-bruk under kjøring, og satte `maxWorkers: 1` i
  `vitest.config.ts` slik at bare én testkjøring går om gangen på denne maskinvaren.
- KI sin rolle: Agenten rapporterte et feilaktig «ferdig»-resultat først. Det var et
  menneske (Johannes) som ba om å måle ressursbruk, noe som førte til løsningen.
- Kilder: `docs/ki-logg/2026-11-14-komponenttester.md`, «Trege maskiner og
  tidsavbrudd» i `docs/testing.md`.

[FYLL INN – gruppa]: er dette de riktige 2–3 utfordringene å bruke, eller er grensen
på 20 KI-kall/minutt (AD-7) eller tabellen på smale skjermer (story 4.6) mer
dekkende for det dere selv husker som vanskeligst?

### 3.2 Samarbeidsutfordringer

- **Flettekonflikter:** Når flere stories ble merget tett i tid, kolliderte de i
  felles filer som `sprint-status.yaml`, `avklaringspunkter.md` og
  `vurderingsmatrise.md` (se PR #12).
- **Regler som ble endret underveis:** Regelen om at AGENTS.md og loggreglene skulle
  stå uendret (AV-08) fikk to unntak på tre dager og ble selv erstattet 08.11, fordi
  den hindret vanlig vedlikehold.
- **Ulike operativsystemer:** Gruppa testet først og fremst på Windows, fordi sensor
  ikke har Mac, mens Ragnhild har Mac. `npm` stoppes av PowerShells
  skriptbegrensning (løst med `npm.cmd`), og tegnkoding ga feil i enkelte
  Windows-tester.
- **Koordinering av avhengige stories:** Story 1.2 og 4.7 trengte de samme
  testdataene (ÅB-3), og testdataene måtte koordineres med den som eide branchen.
- **Gruppevedtak tar tid:** Flere valg i avklaringsrunden 22.11 (versjonslåser, 5.9,
  sensornøkkel) sto delvis åpne i flere dager før de ble avgjort.
- **Felles KI-kvote:** Alle delte samme OpenRouter-konto med en grense på 20 Luna-kall
  per minutt, så live-tester mot ekte KI kunne ikke kjøres samtidig av flere.
- **Ingen ekstern testperson (P-13):** Gruppa hadde ikke egen tilgang på en testperson
  utenfor gruppa; en ekstern prøve ble til slutt gjennomført 25.11.

[FYLL INN – gruppa]: andre samarbeidsutfordringer dere husker som ikke står i
repoet (uenigheter om løsninger, ujevn arbeidsmengde, kommunikasjonsproblemer)?

### 3.3 KI-spesifikke utfordringer

- **Regnefeil og antagelser i KI-utkast:** Et regneeksempel fra et KI-utkast viste
  «136 p», men riktig sum er 151 (22 + 2 × 21 + 3 × 29). Agenten hadde ikke
  kontrollert summen selv, og hadde også skrevet inn egne vakttider som ga
  overlappende vaktskifter.
- **Kontekst som forsvant ved regenerering:** Da `epic-5-context.md` ble generert på
  nytt, manglet den rundt 15 bindende detaljer fra forrige versjon (blant annet at
  Avveiningen ikke skal inn i grunnlagsmerket). Filen måtte tilbakestilles.
- **KI-agenter som rapporterte seg ferdige for tidlig:** En agent rapporterte at
  testene besto når de faktisk ikke gjorde det. AGENTS.md ble på et tidspunkt ført som
  om story 5.2 var ferdig, før den faktisk var merget.
- **Feil henvisninger i spesifikasjoner:** Spesifikasjonen for 5.2 siterte feil eller
  ufullstendige bevis for tre akseptansekriterier, blant annet feil antall kjøringer.
- **KI i selve produktet:** I modelltestene brukte Haiku kjønnet pronomen («hun») om
  ansatte uten grunnlag i teksten, Gemma fant på egne kategorier som ikke fantes i
  skjemaet, og Haiku tolket «ønsker ikke flere [vakter]» som «ønsker færre», altså
  motsatt retning.
- **Mottiltak som ble innført som følge av dette:** faktakontroll av KI-forklaringen
  mot regelmotorens egne tall (story 5.3), reservetekst når KI-forklaringen feiler
  (5.4), en egen test av at ekskluderte kandidater aldri sendes til KI-laget (5.6),
  en hastighetsbegrenser i arkitekturen (AD-7), og en falsk OpenRouter-transport i
  alle automatiske tester, slik at ingen testkjøring gjør et ekte, betalt KI-kall.

[FYLL INN – gruppa]: hvilke av disse overrasket dere mest, og var det episoder med KI
som ikke er fanget opp i noen KI-logg?

---

## 4. Kritisk vurdering av KI sin påvirkning

Spørsmålene under er fra malen. Under hvert er de relevante faktaeksemplene fra
stoffgrunnlaget listet som grunnlag — selve vurderingen er **[FYLL INN – gruppa]**.

### 4.1 Fordeler med KI-assistanse

**Effektivitet og produktivitet** [FYLL INN – gruppa: hvordan påvirket KI
arbeidshastigheten? Eksempler på oppgaver som gikk raskere?]
- Grunnlag: 30 stories, 945 bestående backendtester og over 190 frontendtester
  (modul- og komponenttester til sammen) ble bygget på drøyt fem uker koding
  (19.10–28.11). Hvor mye av dette som ville vært mulig uten KI i samme tidsrom, hører
  til 4.3.

**Læring og forståelse** [FYLL INN – gruppa: hva lærte dere ved å bruke KI? Bidro KI
til bedre forståelse av konsepter?]
- Ingen kilde i repoet utover sesjonsloggene (`.logs/<bruker>/`) — dette er egen
  erfaring.

**Kvalitet på koden** [FYLL INN – gruppa: hvordan påvirket KI kodekvaliteten?
Eksempler på forbedringer KI foreslo?]
- Grunnlag — uavhengig gjennomgang som fant reelle feil implementeringen hadde
  oversett: innloggingen fikk 25 funn (13 rettet, 1 utsatt, 11 avvist med
  begrunnelse); vaktoversikten fikk 10 mangler, alle rettet; en nøkkel med ugyldige
  tegn kunne havnet i loggen og ble fanget opp før den gjorde det.
- Grunnlag — mutasjonstesting som metode: kode ble bevisst ødelagt (f.eks. `<` byttet
  til `<=` i 11- og 35-timersregelen) for å se at testene faktisk ble røde, ikke bare
  at de besto.
- Grunnlag — modellvalget (Luna) ble gjort med beslutningsregler fastsatt før
  kjøringen, og en blindet sammenligning.

### 4.2 Begrensninger og ulemper

**Kvalitet og pålitelighet** [FYLL INN – gruppa: eksempler på feil eller dårlige
løsninger fra KI? Hvordan oppdaget og håndterte dere disse?]
- Grunnlag — mennesker fant det flere agenter hadde oversett: Ragnhild fant en
  feilende test ved å slå sammen to stories lokalt, noe verken implementeringsagenten
  eller tre uavhengige gjennomgangsagenter hadde fanget opp. Kim fant samme feil og
  tre funn til i en senere gjennomgang.
- Grunnlag — tester som så riktige ut, men ikke beviste noe: testen for at
  preferansen påvirker rangeringen overlevde to mutasjoner fordi ID-rekkefølgen
  tilfeldigvis ga samme resultat; et tidlig utkast av ulempeberegningen telte
  overlappende vakter dobbelt.
- Grunnlag — en agent prøvde én gang å kjøre `git checkout -- .` for å «rydde opp»,
  noe som ville forkastet andres endringer; tillatelsessystemet stoppet kommandoen
  før den kjørte.

**Avhengighet og forståelse** [FYLL INN – gruppa: ble dere for avhengige av KI? Var
det tilfeller hvor KI hindret læring?]
- Ingen kilde i repoet — egen erfaring. Mulig innfallsvinkel: BMAD-rammeverket og
  agentskillsene utgjør over halvparten av filene i repoet — påvirket det hvor mye av
  koden dere selv forsto i detalj?

**Kreativitet og problemløsning** [FYLL INN – gruppa: påvirket KI deres egen
kreativitet? Eksempler på at KI begrenset kreativ tenkning?]
- Ingen kilde i repoet — egen erfaring.

### 4.3 Sammenligning: Med og uten KI

[FYLL INN – gruppa]
- Hvilke stories ville vært for store eller tatt for lang tid uten KI? Hvilke ville
  vært omtrent like raske uansett (rene designvalg, gruppediskusjoner)?
- Ville dere hatt mutasjonstesting og tre uavhengige gjennomganger per story uten KI?
- Ville dokumentasjonsmengden (58 KI-logger, spesifikasjoner med Review Triage Log,
  beslutningsreferat) vært kortere og lettere å holde oversikt over uten KI — og ville
  det vært bedre eller verre?

### 4.4 Samlet vurdering

[FYLL INN – gruppa: var KI en netto positiv eller negativ faktor for prosjektet som
helhet? Hva var den viktigste lærdommen om å bruke KI i utviklingsprosessen?]

Se også Bårds to refleksjonsspørsmål i seksjon 7 under, som hører naturlig sammen med
denne vurderingen.

---

## 5. Etiske implikasjoner

Som i seksjon 4: faktagrunnlag er listet, selve drøftingen er **[FYLL INN – gruppa]**.

### 5.1 Ansvar og eierskap

[FYLL INN – gruppa: hvem er ansvarlig for koden når KI har bidratt? Hvordan sikrer
man kvalitet når KI genererer kode? Spørsmål om opphavsrett og intellektuell eiendom
— ingen kilde i repoet.]
- Grunnlag: Den enkelte har ansvar for å kvalitetssikre eget arbeid, også når KI har
  skrevet det, og den som merger en PR (eller pusher rett til `main`) har ansvaret
  for det (Policy i AGENTS.md).
- Grunnlag: En agent skal aldri endre AGENTS.md eller loggreglene uten uttrykkelig
  beskjed fra et gruppemedlem (AV-08).
- Grunnlag: Modelltestenes egne anbefalinger er eksplisitt merket «Agentens
  vurdering; må gjennomgås av gruppa» i stedet for å bli behandlet som et vedtak.

### 5.2 Transparens

[FYLL INN – gruppa: bør det være transparent at KI er brukt? Hvordan dokumenterer
man KI sin bidrag? Konsekvenser av å ikke være åpen om KI-bruk?]
- Grunnlag: Alle endringer med KI-generert kode har en egen KI-logg med prompt,
  leveranse og rettelser (Policy). `docs/ki-logg/README.md` har ferdige spørringer
  for å hente ut hele dokumentasjonen ved innlevering.
- Grunnlag: Commit-meldinger skal si hvorfor tidligere arbeid ble endret, og hva som
  var galt i generert kode som måtte rettes (Policy).
- Grunnlag: Produktet selv viser hvor en forklaringstekst kommer fra — reserveteksten
  som vises når KI-forklaringen feiler, har en egen kildelinje, slik at
  turnusansvarlig ser at det ikke er en KI-generert forklaring.

### 5.3 Påvirkning på læring og kompetanse

[FYLL INN – gruppa: hvordan påvirker KI-avhengighet fremtidig kompetanse? Hvilke
ferdigheter risikerer man å ikke utvikle? Balanse mellom effektivitet og læring?]
- Ingen kilde i repoet utover sesjonsloggene. Mulige inngangsspørsmål: hva forsto
  dere fullt ut i koden dere selv eide, og hva måtte dere stole på agentens og
  gjennomgangens ord for? Hva lærte dere av å gå gjennom andres PR-er punkt for
  punkt?

### 5.4 Arbeidsmarkedet

[FYLL INN – gruppa: hvordan kan utbredt KI-bruk påvirke fremtidige jobber i IT?
Hvilke roller blir viktigere/mindre viktige? Egne refleksjoner om karriere i en
KI-drevet bransje?]
- Ingen kilde i repoet. Prosjektet kan brukes som eget eksempel: hvilke roller ble
  viktige underveis — den som setter krav og vedtar avveininger, den som går gjennom
  og tester, mot den som skriver selve koden?

### 5.5 Datasikkerhet og personvern

[FYLL INN – gruppa: vurdering av risikoene og hvordan dere tenker om sikkerhet ved
KI-bruk generelt.]
- Grunnlag — fiktive data: alle ansatte og vakter i testdataene er fiktive (story
  1.2).
- Grunnlag — hva som faktisk sendes til KI i produktet: bare preferansetekster og
  kandidater regelmotoren allerede har godkjent. En egen test viser at ekskluderte
  kandidater aldri når KI-laget (story 5.6).
- Grunnlag — helseopplysninger og kjønn: modelltestene sjekket eksplisitt om
  modellen gjentok helseopplysninger eller brukte kjønnede pronomen uten grunnlag.
  Dette ble et krav ved valg av modell.
- Grunnlag — nøkler: API-nøkler skal aldri i kildekoden, bare i miljøvariabler. CI
  får aldri hemmeligheter, og backend leser aldri `.env`-filer (Policy). En nøkkel
  med ugyldige tegn kunne havnet i loggen; det ble funnet og rettet. Feiltekster fra
  KI-leverandøren logges ikke i detalj, fordi de kan gjengi deler av prompten eller
  nøkkelen.
- Grunnlag — det gruppa delte med utviklingsverktøyene: all kode og all dokumentasjon
  i repoet ble lest av Claude Code og Codex gjennom hele prosjektet. Skjermbilder
  fra nettleserkontroller ble sjekket for passord, nøkler og personlige filstier før
  de ble lagt i repoet; 22 skjermbilder ble likevel committet ved en feil én gang, og
  fjernet igjen da det ble oppdaget.
- Grunnlag — sensornøkkelen: gruppa vedtok (AV-21) at sensor får den felles
  utviklingsnøkkelen med egen kredittgrense, at utviklingsbruken stopper ved
  innlevering, og at nøkkelen byttes etter sensur.

---

## 6. Teknologiske implikasjoner

### 6.1 Kodekvalitet og vedlikehold

- **Arkitekturregel håndhevet av verktøy, ikke bare avtale:** Domenekjernen
  (regelmotoren) kan ikke importere adapterne (database, API, KI). Dette er en egen
  import-linter-kontrakt som kjører som en vanlig test, og ble selv testet ved å
  bryte regelen med vilje for å se testen bli rød.
- **Fasiten er skrevet for hånd, ikke tilpasset koden:** Et eget vedtak (AV-07) sier
  at når en test og koden er uenige, skal forventningen vurderes på egne premisser —
  ikke justeres til det koden allerede gjør.
- **Tester som sluttet å stemme da neste story kom:** Noen tester var skrevet for
  reglene slik de var på det tidspunktet, og måtte oppdateres da en senere story
  endret forutsetningene (eksempel: 35-timersregelen etter en senere PR).
- **Kjent teknisk gjeld, bevisst ikke rettet før innlevering** (fra retrospektiven
  for epic 5, 28.–29.11):
  - Flyten for å tolke en preferansetekst med KI (lås → les → kall KI → lagre
    resultat → oppdater status) er implementert tre separate steder i
    `backend/adaptere/api/main.py`: ved oppstart, ved «Prøv igjen», og ved
    redigering av en preferansetekst. En senere rettelse måtte derfor gjøres tre
    steder i stedet for ett.
  - `scripts/generer_demoinnhold.py` kopierer deler av poengregelen fra selve appen i
    stedet for å importere den direkte. Endres originalen, faller demo-modus stille
    tilbake til en generisk maltekst uten at noe feiler synlig.
  - `main.py` vokste fra rundt 475 til rundt 800 linjer gjennom epic 5.
  - Begrunnelsen for ikke å rette: endringen er ikke synlig for sluttbrukeren, og den
    ville rørt filen alle KI-flytene går gjennom, rett før innleveringscommiten —
    vurdert som for risikabelt så sent i prosjektet.
- **Kjente, bevisste begrensninger i v1:** en preferansetekst med status «venter»
  tolkes først ved neste oppstart av backend, og en reservetekst som vises etter en
  forbigående KI-feil, forsøkes ikke tolket på nytt automatisk i samme visning. Begge
  er dokumenterte, bevisste avgrensninger for første versjon, ikke glemte feil.

### 6.2 Standarder og beste praksis

Eksempler der et KI-forslag var utdatert eller ufullstendig, og måtte rettes etter
kontroll:
- Et bibliotek (`httpx`) ga en advarsel om at måten det ble brukt med test-klienten
  på, var utdatert; byttet til en nyere variant.
- Et modellkall med `temperature=0` ga 404 hos OpenRouter fordi modellen ikke støttet
  parameteren i det hele tatt.
- `node-version: "latest"` i CI ga en ustabil alfaversjon av Node i stedet for siste
  stabile versjon.
- Et agentforslag ville låst CI til én bestemt Python-versjon; det ble påpekt at det
  skjuler versjonsdrift, og CI kjører i stedet en matrise med laveste og nyeste
  versjon.
- En kommando (`node --test tester/`) virket med én Node-versjon, men ikke med en
  nyere.
- Et sted brukte koden en typecast som skjulte en reell feil for typesjekkeren;
  byttet til en tryggere konstruksjon (`satisfies`) som faktisk fanger feilen.

Hvordan dette ble fanget opp: CI kjører både laveste og nyeste lovede versjon av
Python og Node i matrise, manuell nettleserkontroll gjøres mot en ekte backend (ikke
bare mockede tester), og hele appen er testet fra en helt ren klone av repoet, også
på et annet operativsystem (macOS) enn der mesteparten av utviklingen skjedde
(Windows).

### 6.3 Fremtidig utvikling

[FYLL INN – gruppa: hvordan tror dere KI vil påvirke programvareutvikling fremover?
Hvilke ferdigheter blir viktigere for utviklere? Egne anbefalinger for hvordan man
bør bruke KI i utviklingsprosesser?]
- Mulige knagger fra dette prosjektet å reflektere videre fra: uavhengige agenter som
  går gjennom hverandres kode før et menneske gjør det, spesifikasjoner skrevet som
  tydelige oppdrag til en agent (med akseptansekriterier en agent kan sjekke selv),
  modellvalg som en egen, målt beslutning i stedet for en antagelse, og at mennesker
  gjentatte ganger fant feil som flere uavhengige agenter hadde oversett (se 4.2).

---

## 7. Konklusjon og læring

Denne seksjonen er i sin helhet gruppas egen vurdering. Kildene under er ment som
utgangspunkt, ikke svar.

### 7.1 Viktigste lærdommer

[FYLL INN – gruppa: de 3–5 viktigste tingene dere lærte gjennom prosjektet, samlet
sett — ikke bare om KI.]

### 7.2 Hva ville dere gjort annerledes?

[FYLL INN – gruppa — tekniske valg, bruk av KI, og samarbeid/organisering.]

Kilder å sjekke før dere svarer:
- `.memlog.md` i brief-mappen (`_bmad-output/planning-artifacts/briefs/.../`) sier
  hvorfor enkelte alternativer ble valgt bort tidlig i prosjektet.
- `_bmad-output/implementation-artifacts/deferred-work.md` viser alt som bevisst ble
  utsatt underveis, med begrunnelse.
- `docs/beslutninger/avklaringsrunde-2026-11-22.md` og
  `docs/beslutninger/avklaringspunkter.md` viser hva som var uavklart sent i
  prosjektet, og hvordan det til slutt ble avgjort.

### 7.3 Anbefalinger

[FYLL INN – gruppa: råd om effektiv bruk av KI, fallgruver å unngå, og beste praksis
dere selv oppdaget — til andre studenter som skal gjøre noe lignende.]

Bårds to refleksjonsspørsmål (fra tilbakemeldingen på PRD-en, se
`_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/tilbakemelding-prd.md`
§7) hører naturlig hjemme her eller i 4.4:
1. Hvordan kontrollerte dere at regneeksemplene og skriptet bak taket på 300
   Ulempepoeng faktisk stemte? (Se omtalen av «136 p»-feilen i 3.3, og K-01 i
   beslutningsreferatet.)
2. Hvilke detaljer fra KI-forslag godtok dere uten å kutte dem ned, og hvilke av dem
   burde egentlig hørt hjemme i en testplan eller arkitekturbeskrivelse i stedet?

### 7.4 Personlig refleksjon (individuelt)

> Skrives av hver enkelt selv — ikke av agenten. Egne sesjonslogger i
> `.logs/<bruker>/` og egne åpne punkter i `issues.md` kan være et greit
> utgangspunkt for å huske hva man faktisk jobbet med og lærte underveis.

**Johannes W Gaertner:**
[FYLL INN – Johannes]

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

**Kim O Skinstad:**
[FYLL INN – Kim]

**Ragnhild Sætren:**
[FYLL INN – Ragnhild]

---

## 8. Vedlegg (valgfritt)

- Skjermbilder fra nettleserkontrollene i `docs/ki-logg/*/` og `docs/testing/`.
- Lenke til repoet:
  `https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren`.
- [Vurderingsmatrisen](vurderingsmatrise.md) og
  [beslutningsreferatet](../beslutninger/avklaringspunkter.md).

---

**Ordantall:** [FYLL INN når teksten er ferdig]

**Forventet lengde:** 3000–5000 ord.
