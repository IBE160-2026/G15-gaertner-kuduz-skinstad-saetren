# Sjekkliste for innlevering: live KI for sensor (story 5.8) og andre oppgaver

**Kontroll nær fristen 2026-12-14:** Codex for Kimsk81 kontrollerte commit
`076b95975f3eca70c64a21d599986a11bd916ce5` på Windows PowerShell 5.1.
PR-referanser ble hentet fra origin; begge historikksøkene nedenfor ga null treff,
og `git ls-files` viste bare `.env.example` blant navn med `.env`. Søket dekker
bare det angitte OpenRouter-mønsteret, ikke alle mulige hemmeligheter. Siden
appcommit `e6c364e730995306d3103d7fa8b7f27b69a02ee8` er appkode,
avhengigheter og installasjon uendret; én komponenttest ble rettet og kontrollert
separat 13.12, resten er dokumentasjon og logger. E-02s appkontroll gjelder fortsatt.
Denne kvitteringen og senere commits er ikke inkludert i kontrollert commit;
vurder senere endringer hvis flere kommer før fristen.

**Kontroll 2026-12-13.** Appcommit `e6c364e730995306d3103d7fa8b7f27b69a02ee8`
er prøvd fra ren Windows-klone med demo, live KI, redigering og godkjenning.
Full backendtest, frontendtest og bygg bestod. Nøkkelsøk og sporede filer er
kontrollert, og Git Bash-inntasting er prøvd. T2, T4 og 5.9s avtalte manuelle
kontroller er fullført med kontrollert tidsstyring som beskrevet nedenfor. Senere commits med bare
kontrollkvitteringer og en komponenttest endrer ikke appkode, avhengigheter eller
installasjon. Den endrede testen er kontrollert separat, se
[sesjonsloggen](../../.logs/kimsk81/955-2026-12-13-20-30-34-tidslop-godkjenningssti.md).

> **Historisk status 2026-12-09:** Oppsettet i story 5.8 er levert. ÅB-8 er
> avgjort med AV-21, men nøkkelleveransen er bortfalt etter faglærers krav
> 09.12: ingen API-nøkkel leveres, og sensor lager sin egen etter README.
> Mellomkontroller av nøkkelhistorikken
> og sporede `.env` er dokumentert 02.12. Sluttkontroll på innleveringsversjonen,
> ren klone med demo/live og avtalte manuelle kontroller gjenstår. Denne statusen
> er senere oppdatert i [vurderingsmatrisen](../emne/vurderingsmatrise.md#gjeldende-status-2026-12-13)
> og [beslutningsreferatet §14](../beslutninger/avklaringspunkter.md#14-statuskontroll-2026-11-29).

Sjekklisten ble opprettet 23.11.2026. `[x]` betyr at den navngitte oppgaven er
utført med dokumentert resultat. Daterte mellomkontroller beholdes som bevis,
og angir hvilken versjon som er kontrollert. Siste commit før fristen er ennå ikke kjent;
kontrollen nær fristen er dokumentert ovenfor, og senere endringer må vurderes.
Resultatene nedenfor angir nøyaktig hva som er prøvd og hva som gjenstår.

Sensor følger [README: steg 3, Legg inn API-nøkkel (valgfritt)](../../README.md#3-legg-inn-api-nøkkel-valgfritt).
Nøkkelen settes i terminalen (AV-20); backend leser ikke `.env`.

Det er ingen innsending av prosjektet. Faglærer har tilgang til repoet og henter hele
prosjektet selv, og sensor vurderer siste commit før fristen 2026-12-15. «Innleveringscommiten»
under er derfor siste commit på `main` før fristen. Ingen API-nøkkel leveres, verken i
repoet eller utenom (faglærer 2026-12-09, se §11 i avklaringspunktene).

Punktene har ingen fast ansvarlig. Den som har tid, tar et punkt,
krysser av først når hele oppgaven er utført, og noterer dato, full commit-ID,
operativsystem/skall og resultat. Ingen nøkkel, nøkkelprefiks utover `sk-or-v1-…` eller
kredittbeløp skal inn i denne filen.

## Før innlevering

- [x] **Avgjør ÅB-8.** Gruppa valgte 28.11.2026 den felles utviklingsnøkkelen
  (AV-21), men dette opplegget er bortfalt etter faglærers krav 09.12. Ingen nøkkel
  sendes på e-post, i Teams eller i repoet; sensor lager sin egen OpenRouter-nøkkel.
  Kravet om å stoppe utviklingsbruken ved fristen og bytte nøkkelen etter sensur
  bortfaller også. [Føringen og konsekvensene står i beslutningsreferatet](../beslutninger/avklaringspunkter.md#2026-12-09--ingen-nøkkel-til-sensor-readme-dokumenterer-nøkkelen-av-21-bortfalt).
  - Forbruksgrunnlag: Backend tolker bare tekster som mangler en gyldig lagret
    tolkning. Rett etter nyinnlasting av testdata gjelder det alle 19 tekster;
    senere oppstarter gjenbruker lagrede tolkninger, også fra demo-modus. Åpnede
    forklaringer gjør egne kall, med gjenbruk som beskrevet i
    [teknisk referanse](../teknisk-referanse.md#ki-integrasjonen).
- [x] **Kontroller git-historikken for nøkler.** Kontrollene 02.12 og 13.12 er
  dokumentert nedenfor. Kontroll nær fristen 14.12 er dokumentert øverst.
  Kjør fra roten av repoet. Kommandoene er de samme i PowerShell og bash:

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
  **Sluttkontroll 2026-12-13:** Codex for Kimsk81, Windows PowerShell 5.1,
  appcommit `e6c364e730995306d3103d7fa8b7f27b69a02ee8`, dokumentstatus
  `8933ebf09544626cb03c82029d38d9046f86bda6`. PR-referanser ble hentet fra origin;
  begge historikksøkene ble kjørt med argumenter via Python og ga null treff.
  Dette dekker søkemønsteret i oppskriften, ikke alle mulige typer hemmeligheter.
- [x] **Kontroller at ingen `.env` er sporet.** Kontrollene 02.12 og 13.12
  er bevart nedenfor; kontroll nær fristen 14.12 er dokumentert øverst.
  `git ls-files` skal ikke vise noen fil som heter `.env`. `.env.example` er ment
  å være sporet.

  **Resultat (mellomkontroll):** 2026-12-02, commit `4830213`, Git Bash: `git ls-files | grep -i "\.env"`
  viser bare `.env.example`. Ingen `.env` sporet da.

  **Sluttkontroll:** 2026-12-13, `8933ebf09544626cb03c82029d38d9046f86bda6`,
  Windows PowerShell og Python: ingen sporet fil med navnet `.env`; eneste
  sporede navn med `.env` er `.env.example`. Ingen sporet database, venv,
  node_modules, dist eller `__pycache__` ble funnet ved navnesøk.
- [x] **Test fra en ren klone, bare etter README.** Én person kloner repoet til en ny
  mappe og følger README fra steg 1 uten annen hjelp. De senere målrettede
  tidsstyrte manuelle kontrollene er tilleggsforsøk beskrevet i delpunktene. Bruk Windows med PowerShell hvis
  mulig, fordi sensor ikke har Mac (OP-05). Kryss av delkontrollene hver for seg og
  noter dato, full commit-ID, operativsystem/skall og resultat under hver.
  Hovedpunktet krysses først av når alle delkontrollene er fullført. «Ikke gjenskapt»
  er en dokumentert begrensning, ikke en bestått kontroll; delpunktet står da åpent.
  - [x] **Demo-modus:** Start backend uten nøkkel. Appbaren viser «Demo-modus», og #4127 viser
    forklaringer merket «Forhåndsgenerert KI-forklaring».
    **Bestått 2026-12-13.** Codex for Kimsk81, Windows 10.0.26300 og Windows
    PowerShell 5.1, ren klone av `e6c364e730995306d3103d7fa8b7f27b69a02ee8`.
    README steg 1–4 med nytt virtuelt miljø, tilfeldig testpassord (2B) og egen
    database i klonen. Backend meldte at nøkkelen manglet. I Chrome 158 viste
    appbaren «Demo-modus». På #4127 viste Jonas Bakkes åpne rad
    «Forhåndsgenerert KI-forklaring · openai/gpt-6-luna, 2026-11-22».
  - [x] **Live:** Stopp backend etter demo-kontrollen, last testdataene på nytt
    etter README steg 2, og sett en OpenRouter-nøkkel i samme terminal som backend startes
    fra. Fjern eventuell `KI_MODUS=demo`, eller sett `KI_MODUS=openrouter`.
    Nyinnlastede testdata gjør at de 19 preferansene faktisk tolkes live;
    demotolkninger som allerede er lagret, skal ikke brukes som live-bevis. Appbaren
    viser ikke «Demo-modus», og forklaringene merkes «KI-generert · openai/gpt-6-luna».
    Begge deler må stemme: uten KI i det hele tatt mangler også demomerket. Kontroller
    også at terminalen viser fremdriften fra preferansetolkningen ved oppstart (INFO-linjer
    fra loggoppsettet, 2026-11-23).
    **Bestått 2026-12-13.** Kimsk81 (skjult inntasting og terminalobservasjon)
    og Codex (nettleser og lesekontroll i SQLite), samme commit, OS og skall som
    demoprøven over. Etter stopp og ny innlasting viste prøvebasen 19 tekster,
    null lagrede kategorier og null feil. Kimsk81 så «Preferansetolkning: 19
    tekster venter» og INFO-linjer per ansatt. Underveis var 17 tolket med
    `openai/gpt-6-luna` og to ventet. Før redigeringen var alle 19 ferdigbehandlet.
    Chrome viste #4127 uten demomerke og «KI-generert · openai/gpt-6-luna» i
    forklaringen. Det var én live-oppstart. Ingen modelltestskript ble kjørt.
  - [x] **«Prøv igjen» mot ekte backend** (retro 5, T2, utsatt hit av Johan 2026-11-29): «Prøv
    igjen» mens oppstartstolkningen pågår, skal gi «tolkes allerede» uten at tabellen
    forsvinner. Prøv dette mens den nye live-oppstarten over tolker tekstene.
    I demo-modus er tolkningen ferdig nesten med en gang, så det kan være vanskelig
    å gjenskape. Lar det seg ikke gjøre, noter det her. Komponenttestene i
    `kandidatflate.test.tsx` dekker frontenddelen
    ([spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-retro-5-t2-t3-feilhandtering.md)).
    **Ikke gjenskapt 2026-12-13.** På samme oppstart viste alle fire kandidatradene
    på #4127 «Preferanse venter på tolkning». Ingen rad hadde «Prøv igjen».
    Dermed kunne vi ikke observere «tolkes allerede» eller tabellen etter et trykk.
    **Bestått i kontrollert forsøk 13.12:** Kimsk81 i nettleser, Codex for oppsett
    og serverkontroll, Windows, samme appcommit og prøveklone. En ikke-forhåndsdefinert
    demotekst ga lagret feilstilstand for Jonas. Ved omstart holdt en midlertidig
    testadapter demotolkningen åpen inne i den reelle backendens oppstartslås; ingen
    appkode ble endret og ingen livekall ble gjort. «Prøv igjen» ga HTTP 409, raden
    viste «Tolkes allerede», og Kim bekreftet at kandidattabellen ble stående.
    Dette er et kontrollert samtidighetsforsøk, ikke observasjon av naturlig timing.
  - [x] **Endret grunnlag i forklaringspanelet** (retro 5, T4): Stopp live-backend,
    last testdataene på nytt og start backend i demo-modus. Åpne
    #4127 i to faner. Endre preferanseteksten til en kandidat i fane 2. Åpne en lukket rad
    i fane 1. Panelet skal si «Grunnlaget er endret …», ikke vise reserveteksten, og
    «Last på nytt» skal gi forklaringen i samme rad. Gjør det samme på godkjenningsflaten.
    Kontroller fokusmarkeringen på «Last på nytt» og layouten i et vindu på 680 px
    (AV-17). Lar det seg ikke gjenskape, noter det her. Komponenttestene i
    `avveining.test.tsx` dekker frontenddelen
    ([spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-retro-5-t4-endret-grunnlag.md)).
    **Bestått 13.12:** Kimsk81 gjennomførte kontrollen i nettleser, Codex satte opp
    prøveklonen og kontrollerte serverloggen. På kandidatflaten viste en tidligere
    uåpnet rad meldingen, og «Last på nytt» ga forklaring i samme rad. Ved 680 px
    bekreftet Kim lesbar tekst, tilgjengelig knapp og synlig fokusramme; Enter ga
    forklaringen tilbake. På godkjenningsflaten ble samme tilstand og oppdatering
    observert ved 680 px med synlig fokus og lesbar layout. For å treffe tidsvinduet
    der ble forklaringsforespørselen forsinket 30 sekunder med et midlertidig
    testomslag foran ekte demo-backend. Tidligere forsøk uten styrt timing er ikke
    regnet som bestått. Nettleserversjon ble ikke notert.
  - [x] **Redigering av preferansetekst** (story 5.9, OP-16): Åpne #4127, trykk «Endre» på en
    kandidat og kontroller farger og fokusramme etter punkt 2 og 3 i «Manuell sjekkliste
    for nye flater» i [testing.md](../testing.md). Kontroller også at «Prøv igjen» står
    riktig i en rad med «kunne ikke tolkes». Tastatur, smalt vindu, live og demo-modus er
    testet på macOS 2026-11-26. «Endret grunnlag» med to faner dekkes av punktet over.
    **Funksjonskontroll 2026-12-13**, samme Windows-klone og utførere som over.
    I listen som var åpnet under oppstart, stod Jonas Bakke først med 79,4
    totalpoeng og midlertidig 50 preferansepoeng. Vi lagret «Jeg vil unngå alle
    ekstravakter.» via «Endre». Raden viste «Lagret og tolket nå», «Vil unngå
    ekstravakter» og 0,0 preferansepoeng. Jonas stod nå som nr. 2 med 66,9
    totalpoeng, bak Mette Solberg med 78,7. Prøvebasen hadde 19 Luna-tolkninger
    uten feil, 18 på opprinnelig tekstversjon og én på versjon 1.
    **Visuell kontroll 13.12:** Kim bekreftet synlig fokusramme ved «Endre», fokus
    i redigeringen og tilbake til «Endre» etter Avbryt, helhetlige farger og lesbarhet.
    «Prøv igjen» ved Jonas' feilede demopreferanse var tydelig og ryddig plassert.

    **Valg og godkjenning bestått 2026-12-13.** Vi valgte Mette i den oppdaterte
    listen og trykket «Godkjenn erstatning». Appen viste «Mette Solberg er godkjent
    for vakt #4127. Vakten er bemannet.» I prøvebasen var #4127 tildelt Mette
    med `mangler_bemanning = 0`.
  - [x] **Tester og bygg:** Kjør backendtestene, frontendtestene og frontendbygget
    etter README på samme versjon. Noter resultater og antall; eldre grønne
    kjøringer erstatter ikke dette.
    **Bestått 2026-12-13:** Codex for Kimsk81, ren klone av appcommit
    `e6c364e730995306d3103d7fa8b7f27b69a02ee8`, Windows PowerShell, Python 3.14.7,
    Node 24.19.0: `pytest -q` 945 bestått, `npm run test` 52 modultester og
    151 komponenttester bestått, `npm run build` bestått. Ingen livekall i testene.

## Andre oppgaver før innlevering

Samlet her 2026-12-02 fra åpne punkter i `.logs/ragnhild/issues.md`, slik at alt gruppa
har felles ansvar for før innlevering, står ett sted.

- Refleksjonsrapporten leveres separat og er utenfor denne del 1-kontrollen.
- **Kjent kildehull, ikke gjenfunnet:** Originalpromptene fra planleggingen i
  september mangler fortsatt. [K-05](../beslutninger/avklaringspunkter.md#143-k-05-kontroll-og-kvittering-2026-12-02)
  er lukket som dokumentkontroll med dette forbeholdet, ikke som gjenfinning av
  originalmaterialet. Eventuelle gjenfunne originaler må kildebelegges; ikke
  rekonstruer dem som historiske sitater.
- [x] **Fullfør E-02 på kontrollert appversjon.** Før full commit-ID, dato og utfører
  i [proposal-sammenligningen](../emne/e-02-proposal-sammenligning.md),
  koble til ren-klone-/testresultatene og kontroller faktisk leverte funksjoner,
  avgrensninger og avvik mot godkjent proposal. Sammenligningen er dokumentert
  13.12; de avtalte manuelle delkontrollene er senere fullført som dokumentert over.
- [x] **Skjult inntasting i Git Bash.** På Windows: åpne Git Bash og kjør linjen for
  passord fra README steg 2 (bash og zsh). Det du skriver, skal ikke vises. Linjene ble
  endret 2026-11-26 (`cc84eb4`) og er bare prøvd interaktivt i zsh på macOS. Gjelder også
  linjen for nøkkelen, som bruker samme `read -rs`.
  **Bestått 13.12:** Codex for Kimsk81 kjørte Git for Windows' bash i en interaktiv
  pseudoterminal. README-linjen leste en ufarlig teststreng med `IFS= read -rs`
  uten ekko; en underprosess sammenlignet eksportert verdi med teststrengen og
  returnerte 0. Dette prøver
  samme skjulte `read` som nøkkellinjen, uten å bruke en nøkkel.

## Nøkkelen til sensor

Ingen nøkkel leveres (faglærer 2026-12-09). Sensor lager sin egen OpenRouter-nøkkel. Det
som trengs, er at README dokumenterer nøkkelen.

- [x] **Dokumenter i README hvilken nøkkel som trengs.** «Forutsetninger» og «KI: demo-modus
  eller live» sier at live KI bare krever én OpenRouter-nøkkel (`sk-or-v1-…`), hvordan den
  lages, omtrent hva den koster, og at nye kontoer kan ha en grense på 20 kall i minuttet.
  Gjort 2026-12-09.

Punktene om å sende nøkkelen på e-post og i Teams, stoppe utviklingsbruken ved fristen og
bytte utviklingsnøkkelen etter sensur er bortfalt. De ble innført fordi sensor skulle bruke
utviklingsnøkkelen (AV-21). Om Johannes vil bytte nøkkelen likevel, er hans valg.
