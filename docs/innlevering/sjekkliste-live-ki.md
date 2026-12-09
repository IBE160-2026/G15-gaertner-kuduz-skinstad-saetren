# Sjekkliste for innlevering: live KI for sensor (story 5.8) og andre oppgaver

> **Gjeldende status 2026-12-09:** Oppsettet i story 5.8 er levert. ÅB-8 er
> avgjort med AV-21: sensor får den felles utviklingsnøkkelen, og Johannes er
> ansvarlig for levering og senere bytte. Mellomkontroller av nøkkelhistorikken
> og sporede `.env` er dokumentert 02.12. Sluttkontroll på innleveringsversjonen,
> ren klone med demo/live, avtalte manuelle kontroller og faktisk nøkkellevering
> gjenstår. Rapporten har gruppetekst og alle fire personlige bidrag, men er ikke
> sluttført. Nåstatus er samordnet med [vurderingsmatrisen](../emne/vurderingsmatrise.md#gjeldende-status-2026-12-09)
> og [beslutningsreferatet §14](../beslutninger/avklaringspunkter.md#14-statuskontroll-2026-11-29).

Sjekklisten ble opprettet 23.11.2026. `[x]` betyr at den navngitte oppgaven er
utført med dokumentert resultat. Daterte mellomkontroller beholdes som bevis,
men oppgaver som skal gjentas på innleveringsversjonen står fortsatt `[ ]`.
Ingen ny installasjon, live-kjøring eller sluttkontroll er utført i denne
statusoppdateringen.

Sensor følger [README: KI: demo-modus eller live](../../README.md#ki-demo-modus-eller-live).
Nøkkelen settes i terminalen (AV-20); backend leser ikke `.env`.

Det er ingen innsending av prosjektet. Faglærer har tilgang til repoet og henter hele
prosjektet selv, og sensor vurderer siste commit før fristen 2026-12-15. «Innleveringscommiten»
under er derfor siste commit på `main` før fristen. Bare API-nøkkelen leveres utenom
repoet, av Johannes (presisert 2026-12-02, AV-21).

Punktene har ingen fast ansvarlig, bortsett fra nøkkelen. Den som har tid, tar et punkt,
krysser av først når hele oppgaven er utført, og noterer dato, full commit-ID,
operativsystem/skall og resultat. Ingen nøkkel, nøkkelprefiks utover `sk-or-v1-…` eller
kredittbeløp skal inn i denne filen.

## Før innlevering

- [x] **Avgjør ÅB-8.** Avgjort 28.11.2026 av Johannes W. Gaertner på vegne av
  gruppa (AV-21): sensor får den felles utviklingsnøkkelen med egen kredittgrense.
  Valget er ført i [beslutningsreferatet](../beslutninger/avklaringspunkter.md#2026-11-28--sensor-bruker-utviklingsnøkkelen-av-21-åb-8-story-58).
  Johannes eier nøkkelen og leverer den på e-post og i direktemelding i Teams;
  selve leveringen står fortsatt åpen nedenfor. Alternativet med egen sensornøkkel
  ble ikke valgt. Utviklingsbruken stopper ved fristen, og nøkkelen byttes etter sensur.
  - Forbruksgrunnlag: Backend tolker bare tekster som mangler en gyldig lagret
    tolkning. Rett etter nyinnlasting av testdata gjelder det alle 19 tekster;
    senere oppstarter gjenbruker lagrede tolkninger, også fra demo-modus. Åpnede
    forklaringer gjør egne kall, med gjenbruk som beskrevet i
    [teknisk referanse](../teknisk-referanse.md#ki-integrasjonen).
- [ ] **Sluttkontroller git-historikken for nøkler.** Mellomkontrollen 02.12 er
  dokumentert nedenfor; dette punktet krysses først av etter ny kontroll på
  innleveringscommiten. Kjør fra roten av repoet. Kommandoene er de samme i PowerShell og bash:

  ```
  git fetch origin "+refs/pull/*/head:refs/remotes/origin/pr/*"
  git log --all -m --text --oneline -E -G "sk-or-v1-[0-9a-f]{32}"
  git log --all --oneline -E --grep "sk-or-v1-[0-9a-f]{32}"
  ```

  Den første henter commitene fra alle PR-er på GitHub, også de som ikke er merget. Den
  andre finner commits som legger til eller fjerner en nøkkel i en fil, i alle brancher,
  også i merge-commits og binærfiler. Den tredje finner en nøkkel i commit-meldingene.
  Ingen utskrift betyr ingen treff. De falske nøklene i testene (`sk-or-v1-fake-…`) gir
  ikke treff. Kommandoene er bare prøvd i bash (story 5.8). Kjør dem i PowerShell på
  Windows hvis mulig, og noter om sitatene virket der. Noter resultatet her: dato ______,
  commit ______, operativsystem og skall ______, resultat ______.

  Gir en av kommandoene treff, er nøkkelen lekket selv om den er slettet senere. Bytt den i
  OpenRouter med en gang, og si fra til gruppa før noe annet.

  **Resultat (interim, ikke innleveringscommiten):** dato 2026-12-02, commit `4830213`,
  operativsystem og skall: Windows, Git Bash (ikke PowerShell). Ingen treff i noen av de
  tre kommandoene, inkludert hentede PR-brancher (`refs/remotes/origin/pr/*`, PR 5–9
  hentet, ingen nyere åpne). Gjenta denne sjekken på selve innleveringscommiten rett før
  fristen, og gjerne i PowerShell også, siden den er bare prøvd i bash så langt.
- [ ] **Sluttkontroller at ingen `.env` er sporet.** Mellomkontrollen 02.12
  er bevart nedenfor; gjenta kontrollen på innleveringscommiten før avkryssing.
  `git ls-files` skal ikke vise noen fil som heter `.env`. `.env.example` er ment
  å være sporet.

  **Resultat (mellomkontroll):** 2026-12-02, commit `4830213`, Git Bash: `git ls-files | grep -i "\.env"`
  viser bare `.env.example`. Ingen `.env` sporet da.

  **Sluttkontroll:** dato ______, full commit-ID ______, operativsystem og skall
  ______, resultat ______.
- [ ] **Test fra en ren klone, bare etter README.** Én person kloner repoet til en ny
  mappe og følger README fra steg 1 uten annen hjelp. Bruk Windows med PowerShell hvis
  mulig, fordi sensor ikke har Mac (OP-05). Kryss av delkontrollene hver for seg og
  noter dato, full commit-ID, operativsystem/skall og resultat under hver.
  Hovedpunktet krysses først av når alle delkontrollene er fullført. «Ikke gjenskapt»
  er en dokumentert begrensning, ikke en bestått kontroll; delpunktet står da åpent.
  - [ ] **Demo-modus:** Start backend uten nøkkel. Appbaren viser «Demo-modus», og #4127 viser
    forklaringer merket «Forhåndsgenerert KI-forklaring».
    Resultat: ______
  - [ ] **Live:** Stopp backend etter demo-kontrollen, last testdataene på nytt
    etter README steg 2, og sett sensornøkkelen i samme terminal som backend startes
    fra. Fjern eventuell `KI_MODUS=demo`, eller sett `KI_MODUS=openrouter`.
    Nyinnlastede testdata gjør at de 19 preferansene faktisk tolkes live;
    demotolkninger som allerede er lagret, skal ikke brukes som live-bevis. Appbaren
    viser ikke «Demo-modus», og forklaringene merkes «KI-generert · openai/gpt-6-luna».
    Begge deler må stemme: uten KI i det hele tatt mangler også demomerket. Kontroller
    også at terminalen viser fremdriften fra preferansetolkningen ved oppstart (INFO-linjer
    fra loggoppsettet, 2026-11-23). Det er ikke prøvd live, bare dekket av tester.
    Resultat: ______
  - [ ] **«Prøv igjen» mot ekte backend** (retro 5, T2, utsatt hit av Johan 2026-11-29): «Prøv
    igjen» mens oppstartstolkningen pågår, skal gi «tolkes allerede» uten at tabellen
    forsvinner. Prøv dette mens den nye live-oppstarten over tolker tekstene.
    I demo-modus er tolkningen ferdig nesten med en gang, så det kan være vanskelig
    å gjenskape. Lar det seg ikke gjøre, noter det her. Komponenttestene i
    `kandidatflate.test.tsx` dekker frontenddelen
    ([spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-retro-5-t2-t3-feilhandtering.md)).
    Resultat: ______
  - [ ] **Endret grunnlag i forklaringspanelet** (retro 5, T4): Stopp live-backend,
    last testdataene på nytt og start backend i demo-modus. Åpne
    #4127 i to faner. Endre preferanseteksten til en kandidat i fane 2. Åpne en lukket rad
    i fane 1. Panelet skal si «Grunnlaget er endret …», ikke vise reserveteksten, og
    «Last på nytt» skal gi forklaringen i samme rad. Gjør det samme på godkjenningsflaten.
    Kontroller fokusmarkeringen på «Last på nytt» og layouten i et vindu på 680 px
    (AV-17). Lar det seg ikke gjenskape, noter det her. Komponenttestene i
    `avveining.test.tsx` dekker frontenddelen
    ([spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-retro-5-t4-endret-grunnlag.md)).
    Resultat: ______
  - [ ] **Redigering av preferansetekst** (story 5.9, OP-16): Åpne #4127, trykk «Endre» på en
    kandidat og kontroller farger og fokusramme etter punkt 2 og 3 i «Manuell sjekkliste
    for nye flater» i [testing.md](../testing.md). Kontroller også at «Prøv igjen» står
    riktig i en rad med «kunne ikke tolkes». Tastatur, smalt vindu, live og demo-modus er
    testet på macOS 2026-11-26. «Endret grunnlag» med to faner dekkes av punktet over.
    Resultat: ______
  - [ ] **Tester og bygg:** Kjør backendtestene, frontendtestene og frontendbygget
    etter README på samme versjon. Noter resultater og antall; eldre grønne
    kjøringer erstatter ikke dette.
    Resultat: ______

## Andre oppgaver før innlevering

Samlet her 2026-12-02 fra åpne punkter i `.logs/ragnhild/issues.md`, slik at alt gruppa
har felles ansvar for før innlevering, står ett sted.

- [ ] **Ferdigstill og sluttkontroller refleksjonsrapporten** i
  [refleksjonsrapport.md](../emne/refleksjonsrapport.md) etter
  [malen](../emne/refleksjonsrapport-mal.md) (forventet 3000–5000 ord).
  Gruppetekst og alle fire personlige bidrag i §7.4 finnes nå. Fyll gruppeinformasjon,
  dato og sluttfelt, fjern arbeidsmerknader, kontroller omfanget og før faktisk
  ordantall. Kontroller at Bårds to refleksjonsspørsmål er besvart (§7 i
  [PRD-tilbakemeldingen](../../_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/tilbakemelding-prd.md)).
  [Stoffgrunnlaget](../emne/refleksjonsrapport-stoffgrunnlag.md) er historisk
  materiale fra 23.11, ikke oppdatert nåstatus; kontroller tall mot daterte bevis før bruk.
- [x] **Beskriv samarbeidsverktøyene utenom GitHub.** Rapportens §2.2 beskriver
  Teams-møter og Teams-chat, og at vedtak er ført i beslutningsreferatet.
- **Kjent kildehull, ikke gjenfunnet:** Originalpromptene fra planleggingen i
  september mangler fortsatt. Rapportens §2.4 beskriver mangelen og skillet mot
  memlog-/beslutningsspor. [K-05](../beslutninger/avklaringspunkter.md#143-k-05-kontroll-og-kvittering-2026-12-02)
  er lukket som dokumentkontroll med dette forbeholdet, ikke som gjenfinning av
  originalmaterialet. Eventuelle gjenfunne originaler må kildebelegges; ikke
  rekonstruer dem som historiske sitater.
- [ ] **Fullfør E-02 på innleveringsversjonen.** Før full commit-ID, dato og utfører
  i [proposal-sammenligningen](../emne/e-02-proposal-sammenligning.md#sluttkontroll-ved-levering),
  koble til ren-klone-/testresultatene og kontroller faktisk leverte funksjoner,
  avgrensninger og avvik mot godkjent proposal. E-02 står åpen til dette er gjort.
- [ ] **Skjult inntasting i Git Bash.** På Windows: åpne Git Bash og kjør linjen for
  passord fra README steg 2 (bash og zsh). Det du skriver, skal ikke vises. Linjene ble
  endret 2026-11-26 (`cc84eb4`) og er bare prøvd interaktivt i zsh på macOS. Gjelder også
  linjen for nøkkelen, som bruker samme `read -rs`.

## Nøkkelen til sensor

Ansvarlig: Johannes W. Gaertner (AV-21). Nøkkelen står aldri i repoet.

- [ ] **Kontroller at kreditten holder for sensor** på den valgte nøkkelen med
  kredittgrense. Noter dato og om kontrollen er utført, uten nøkkel eller kredittbeløp.
- [ ] **Send nøkkelen til sensor på e-post og i direktemelding i Teams.** Teksten under
  kan brukes i meldingen. Lenker virker ikke i e-post, så den viser til README med navn.
- [ ] **Stopp utviklingsbruken av nøkkelen** fra fristen, slik at kreditten er til sensor.

> **Live KI i Turnushjelperen.** Appen kjører uten nøkkel i demo-modus. For live KI mot
> OpenRouter bruker du denne nøkkelen: `<nøkkel>`. Sett den som `OPENROUTER_API_KEY` i
> samme terminal som du starter backend fra, slik README viser under «KI: demo-modus
> eller live». Backend leser ikke `.env`. Live er aktiv når appbaren ikke viser
> «Demo-modus», og forklaringene merkes «KI-generert · openai/gpt-6-luna». Er kreditten
> brukt opp, viser appen reservetekst i stedet for KI-forklaringer, og resten virker
> som før. Innlogging og oppstart står i README under «Kom i gang». Nøkkelen byttes
> etter sensur. Ansvarlig for det: Johannes W. Gaertner.

## Etter sensur

- [ ] **Bytt utviklingsnøkkelen i OpenRouter** (utfall 1, AV-21). Ansvarlig: Johannes
  W. Gaertner
