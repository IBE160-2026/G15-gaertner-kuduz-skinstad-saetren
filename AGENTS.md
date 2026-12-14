<!-- bmad:context -->
<!-- Grunnlag verifisert 2026-09-23 mot 98f3536. Status og modelltestkommandoer
     oppdatert 2026-10-15 på 2b06245041b499e84027bb9058267afdccec93cc med arbeidsendringer.
     Vedlikeholdes av bmad-project-context;
     endringer inne i denne blokka blir erstattet ved refresh.
     Behold det du vil ta vare på utenfor markørene. -->

## G15 — IBE160 Turnusprosjekt

Beslutningsstøtte for turnusansvarlige som må bemanne én enkelt vakt på nytt: harde
regler filtrerer bort ugyldige kandidater, en enkel modell rangerer de gyldige, og KI
forklarer avveiningene. Gruppeprosjekt i IBE160 ved Høgskolen i Molde, fire medlemmer.
Innleveringsfristen er 2026-12-15 (oppgitt av Johannes 2026-11-15). Sensor vurderer
siste commit før fristen.
Stacken er React/TypeScript med Vite, Python/FastAPI og SQLite via SQLAlchemy.
KI-leverandøren er OpenRouter med `openai/gpt-6-luna` (valgt 2026-10-16, før det
Haiku 5.5). Story 1.1–1.6, 2.1–2.6, 3.1, 3.2, 4.1–4.7 og 5.1–5.9 er ferdige. Det ferdige
omfatter skjelett, lagring med fiktive
testdata, innlogging med designtokens og appskall, beskyttede flater, vaktoversikt og
valg av vakt, godkjenning og bemanning av vakten, Ekskludert-boksen, rangeringen med
rangeringstabell (også i smale vinduer), avviksnotatet på godkjenningsflaten, tolkning av preferansetekster,
faktakontrollert avveining per kandidat, reservetekst når KI-forklaringen feiler, testen av
at utelukkede aldri når KI-laget, rader som vises før forklaringene er ferdige,
demo-modus uten API-nøkkel, sensoroppsett for live KI (5.8: README og
`docs/innlevering/sjekkliste-live-ki.md`; ingen nøkkel leveres, sensor lager sin egen
OpenRouter-nøkkel etter README (faglærer 2026-12-09, AV-21 bortfalt), og
prøven fra ren klone og nøkkelsjekken er gjort 13.–14.12 etter sjekklisten) og
redigering av preferansetekst (5.9, P-10B).
Domenekjernen i
`backend/domene/` har regelmotoren med alle fire harde regler (kompetanse-minstekrav,
kolliderende vakt, 11-timersregelen og 35-timersregelen), timer i perioden,
timebelastning, kostnad, ulempebelastning og rangeringen med porten `RangertKandidat`.
Den er ren Python uten KI. Story 5.1 (preferansetolkning) er ferdig: `backend/adaptere/ki/` har
`OpenRouterKiAdapter` og begrenseren (AD-7), tolkningene lagres som kolonner på `ansatt`, og
backend tolker ventende tekster i en daemon-tråd ved oppstart. Et beskyttet endepunkt og en
«Prøv igjen»-knapp lar turnusansvarlig be om et nytt forsøk etter endelig feil (låsene deles
ikke mellom flere serverprosesser; v1 kjøres med én worker). Rangeringen leser bare lagrede
tolkninger. Uten gyldig lagret tolkning får en preferanse midlertidig 50 poeng (P-05).
Story 5.2 (ferdig, PR #34) er bare testdekning, siden koden allerede sendte
lagrede tolkninger inn i Rangeringen som vanlig input. Regelmotortester viser at
preferansen alene avgjør mellom ellers like kandidater, og en API-test viser at rutene
ikke kaller KI mens Rangeringen beregnes. Story 5.9 lar turnusansvarlig endre en
gyldig kandidats tekst (`PUT …/kandidater/{id}/preferanse`). `ansatt.preferanseversjon`
øker ved hver endring og sammenlignes i all betinget lagring av tolkninger, så et
KI-svar på en eldre versjon forkastes, også ved A–B–A. Versjonen inngår i grunnlagsmerket
(P-09). `scripts/modelltest_*.py` er isolerte modellforsøk før
story 5.1. Planleggingsgrunnlaget er `product-brief.md`
i roten, PRD, UX, arkitektur og epics under `_bmad-output/planning-artifacts/`.

## Policy

- Branch og PR er et aktivt valg den enkelte gjør. Vurder hvor stort arbeidet er, og
  hvor mange definerende avgjørelser det inneholder:
  - Avgrensede endringer som er lette å etterprøve — rettelser, dokumentasjon, små
    tillegg — kan gå rett på `main`. Vi stoler på hverandre, og den enkelte er
    ansvarlig for kvalitetssikringen av eget arbeid.
  - Større eller mer komplekse endringer, eller avgjørelser som binder resten av
    gruppa (datamodell, regelmotor, arkitektur, felles oppsett), bør gå i branch med
    PR, slik at et annet gruppemedlem ser over.
  - Agenter kan foreslå branch eller `main` med en kort begrunnelse, men oppretter
    ikke branch eller PR uten at brukeren har valgt det.
- KI skal aldri beregne harde regler, arbeidstid eller kostnad — de må være
  reproduserbare. KI brukes bare til å tolke tekstbaserte preferanser og forklare
  avveininger mellom kandidater som regelmotoren allerede har godkjent.
- Aldri skriv API-nøkler i kildekode. Les dem fra miljøvariabler, og dokumenter nye
  variabler i `.env.example` uten verdier.
- CI får aldri `OPENROUTER_API_KEY` eller andre hemmeligheter. Tester mot KI-porten
  bruker en falsk OpenRouter, slik at ingen push gir betalte kall.
- Endrer commiten filer fra tidligere arbeid, si i brødteksten hvorfor: snudd
  beslutning, en utsatt avgjørelse som kom til forfall, eller feil oppdaget i
  ettertid. Det står ikke i diffen og kan ikke rekonstrueres senere.
- Måtte generert kode rettes, si i brødteksten hva som var galt. Det er
  dokumentasjonen av kvalitetssikring emnet ber om.
- En story settes til `done` med akseptkriterier delt ut til `deferred-work.md` bare
  når kriteriene hører til innleveringen eller sensuren. Kan de oppfylles før
  fristen, står storyen `in-progress` (AV-22).
- Uansett vei skal kvalitetssikringen kunne spores: i branch er det PR-gjennomgangen,
  rett på `main` er det commit-meldingen og, for KI-generert kode, KI-loggen.
- Kode generert av KI logges i `docs/ki-logg/<dato>-<tema>.md`: oppgaven, prompten,
  hva modellen leverte, hva som ble rettet og hvorfor, og hvordan resultatet er
  kvalitetssikret. Emnet vurderer denne dokumentasjonen.
- En hard regel i regelmotoren er ikke ferdig før den har tester som dekker
  grensetilfellene. Testene er det sterkeste beviset på kvalitetssikring.
- Sier en spesifikasjon, KI-logg eller PR at en test viser noe, skal det vises med en
  mutasjon: bryt koden testen skal vokte, se testen bli rød, tilbakestill, og noter
  mutasjonen og den røde meldingen der påstanden står. Lar det seg ikke gjøre, skriv
  hva testen faktisk kontrollerer. PR-gjennomgangen sjekker det samme (T7 i retroen
  for epic 5, slik 5.4 og 5.9 gjorde).
- `bmad-build` kjøres med underagenter: én samler epic-konteksten, og egne agenter
  gjennomgår koden uten å ha sett implementeringen. Det koster mer enn å gjøre alt i
  én økt, men gir en uavhengig gjennomgang. Valgt av Kuduz 2026-10-24 før story 1.2.
  Godkjent av Johannes på vegne av gruppa 2026-11-04 (OP-04, PR #5). Er dere uenige,
  endre dette punktet.

## Hvor ting ligger

- Gjeldende brief: `product-brief.md` i roten. Filen under
  `_bmad-output/planning-artifacts/briefs/brief-ibe160-turnushjelperen-2026-09-08/brief.md`
  er en henvisning til rotfilen — rediger bare `product-brief.md`.
- Lovgrunnlag (aml. kap. 10), emnekrav, kilder og forkastede alternativer:
  `addendum.md` i samme mappe. Les den før du foreslår harde regler.
- Hvorfor noe ble valgt bort: `.memlog.md` i samme mappe.
- Modellvalget: `docs/modelltest-openrouter.md` beskriver testverktøyene. Loggene i
  `docs/ki-logg/` i rekkefølge: Haiku alene (`2026-10-15-modelltest-haiku.md`),
  sammenligning med Luna, Mistral og Gemma (`2026-10-15-modellsammenligning.md`),
  beslutningstest Haiku mot Luna (`2026-10-16-beslutningstest-haiku-luna.md`) og
  robusthetstest av Luna med fasittest mot PRD §4.5 (`2026-10-16-robusthet-luna.md`).
  Luna er valgt. Kravene fra robusthetstesten står i AD-7 i arkitekturen.
- Teknisk referanse for utviklere: `docs/teknisk-referanse.md` (utviklingskjøring,
  database, API og KI-integrasjonen). Testdetaljer og manuelle kontroller:
  `docs/testing.md`.
- Når et gruppemedlem spør hvordan de får lagt inn API-nøkkelen eller kjører live
  mot Luna: følg skillen `api-nokkel-oppsett` (`.claude/skills/` og `.agents/skills/`).
  Les aldri `.env`.
- Hold `_bmad/`, `.claude/skills/` og `.agents/skills/` utenfor søk i prosjektkoden —
  det er BMAD-rammeverket og utgjør godt over halvparten av de sporede filene.

## Kjøring og verifisering

- Modellforsøket er kjørt med Python 3.12.5 og standardbiblioteket, uten installasjon.
  Fra roten: `python scripts/modelltest_openrouter.py` er tørrkjøring;
  `python -m unittest discover -s scripts -p "test_modelltest*.py"` tester verktøyet;
  `python scripts/modelltest_openrouter.py --live` gjør 32 betalte OpenRouter-kall.
  Live krever `OPENROUTER_API_KEY` i miljøet eller lokal `.env`. Les testveiledningen
  før kjøring. Exit 0 gjelder maskinkontrollen, ikke manuell vurdering av norsk/fakta.
- Beslutningstesten: `python scripts/modelltest_beslutning.py` er tørrkjøring;
  `--live --model <modell> --prompt A|B` gjør 255 betalte kall per kjøring (tak USD 0,25);
  `--analyse` regenererer tabellene i `docs/ki-logg/beslutningstest/` uten nettverk.
  Testene dekkes av samme `unittest`-kommando.
- Robusthets- og fasittesten: `python scripts/modelltest_robusthet.py --live --politikk takt`
  (218 kall, ca. 25 min) og `python scripts/modelltest_prd_fasit.py --live` (145 kall).
  Uten `--live` er begge tørrkjøring.
- Regneeksemplene bak taket på 300 Ulempepoeng (PRD §4.3):
  `python scripts/ulempe_regneeksempler.py`, uten nettverk. `--vakttider 2026-10-30`
  gjenskaper tallene fra før gruppa valgte vakttidene 2026-11-02.
- Backend (Python 3.12 eller nyere), fra `backend/`. På macOS/Linux er stien
  `.venv/bin/python` i stedet for `.venv\Scripts\python`:
  1. Installasjon: `python -m venv .venv` og deretter
     `.venv\Scripts\python -m pip install -r requirements-dev.txt`.
  2. Testdata: `.venv\Scripts\python -m adaptere.lagring.testdata` tømmer og fyller
     de fire tabellene `bruker`, `turnus`, `vakt` og `ansatt` i én transaksjon og kan
     kjøres flere ganger. Turnusansvarlig er `kari.vestby`. Med
     `TURNUSHJELPEREN_PASSORD` satt i terminalen er passordet personlig og skrives ikke
     ut. Uten den lages et tilfeldig testpassord som skrives ut og gjelder til neste
     kjøring. Den siste linjen i utskriften sier hvilken variant som gjelder. Backend
     leser ikke `.env`. Databasen er `backend/turnushjelperen.db` (gitignorert), eller
     stien i `TURNUSHJELPEREN_DB`. Det finnes ikke noe migreringsverktøy: endres skjemaet
     i `adaptere/lagring/modeller.py`, slett databasefilen og kjør kommandoen på nytt.
     Nye tabeller legges til av `create_all` uten sletting.
  3. Kjøring: `.venv\Scripts\python -m uvicorn adaptere.api.main:app --reload`. Svarer
     på `http://127.0.0.1:8000/api/helse`. JWT-nøkkelen lages ved hver oppstart, så alle
     logges ut ved omstart, også ved `--reload`. `TURNUSHJELPEREN_JWT_MINUTTER`
     (standard 480) må være et positivt heltall, ellers starter ikke API-et.
     Med `OPENROUTER_API_KEY` satt i terminalen tolkes ventende preferansetekster i
     bakgrunnen ved oppstart (19 betalte kall rett etter at testdataene er lastet, ca.
     1–2 min; lagrede tolkninger, også fra demo-modus, gjenbrukes). `--reload`
     starter tolkningen på nytt for tekster som ikke er ferdige. `KI_MODUS` er
     `openrouter` (standard) eller `demo`. Uten nøkkel eller med `demo` kjører
     `DemoKiAdapter` (story 5.7, AD-6): forhåndsgenererte tolkninger og avveininger fra
     `backend/adaptere/ki/demoinnhold.json`, uten nettverkskall, og ellers maltekst satt
     sammen av godkjente påstander. Ukjent `KI_MODUS`, ugyldige tegn i nøkkelen eller feil
     form på `OPENROUTER_MODEL` gir ingen KI. Begge tilfellene logger én linje. En tolkning som lagres mens
     godkjenningsflaten er åpen, gir `endret_grunnlag` (P-09). Etter story 5.1 og 5.9
     må en eldre database slettes, fordi `ansatt` har nye kolonner (5.9:
     `preferanseversjon`).
  - Test: `.venv\Scripts\python -m pytest`. Testene bygger appen med `lag_app` mot en
    database i `tmp_path` og rører ikke `backend/turnushjelperen.db`. Hver hard regel har
    egen testmodul i `tester/regelmotor/`. `tester/test_arkitektur.py` kjører
    import-linter-kontrakten i `pyproject.toml`, som forbyr `domene` å importere
    `adaptere` (AD-1, AD-2). Nye moduler under `domene/` faller inn under kontrakten.
    Den kjører også linteren ruff med reglene i `[tool.ruff]` (bare feilregler, ingen
    formatterer). I frontend avviser `npm run build` ubrukte variabler og parametre.
    KI-testene i `tester/ki/` bruker falsk transport og falsk klokke, og
    `tester/conftest.py` fjerner `OPENROUTER_API_KEY`, `KI_MODUS` og
    `OPENROUTER_MODEL` fra miljøet i hver test. Ingen test gjør nettverkskall.
- Frontend (Node 22.12 eller nyere), fra `frontend/` i en egen terminal mens backend
  kjører: `npm install`, deretter `npm run dev` (http://localhost:5173). Vite sender
  `/api` videre til `http://127.0.0.1:8000`. `npm run build` typesjekker kode og
  komponenttester (`tsconfig.test.json`) og bygger. Rå størrelser og fargekoder står
  bare i `frontend/src/stil/tokens.css` (AV-13).
  - Test: `npm run test` kjører `node --test` (rene moduler, `tester/*.test.mjs`) og
    deretter `vitest run` (komponenttester i `tester/komponenter/*.test.tsx`, jsdom og
    Testing Library). Komponenttestene finner elementer etter rolle og tekstene i
    `src/tekster.ts`, og stubber `fetch` per URL med `falskFetch` i
    `tester/komponenter/hjelpere.ts`. jsdom må være 28.x så lenge vi lover Node 22.12.
  - Komponenttestene dekker flytene som er listet i `docs/testing.md`. Nye eller
    endrede flyter trenger egne tester; udekkede flyter får målrettet manuell kontroll
    som åpent punkt. Bruk sjekklisten for layout, farger, fokus og ekte backend
    (OP-16). P-13s forståelsestest gjøres én gang (beslutningsreferatet §12).
- CI kjører tre workflows på hver push til alle brancher, på Linux:
  - `.github/workflows/skills-speiling.yml`: speilingstesten for skills. Lokalt:
    `python -m unittest discover -s scripts -p "test_skills*.py"`.
  - `.github/workflows/backend-tester.yml`: `pytest` i `backend/` med Python 3.12
    (laveste versjon vi lover) og nyeste stabile 3.x. Det er den eneste faste kjøringen
    utenfor Windows; macOS er testet manuelt (OP-05). Rød 3.x med grønn 3.12 er som regel versjonsdrift og rettes
    som vanlig vedlikehold, oftest ved å oppdatere en pakkelås.
  - `.github/workflows/frontend-tester.yml`: `npm ci`, `npm run build` og `npm run test`
    i `frontend/` med Node 22.12 (laveste versjon vi lover) og nyeste LTS (`lts/*`).
    Samme regel for versjonsdrift som for backend.
  - CI dekker ikke testene av modellverktøyene i `scripts/` eller manuell test. Grønn CI
    er ikke det samme som gjennomgått kode.
  - Rød CI blokkerer ikke merge, og `main` har ingen branchebeskyttelse. Det er et valg:
    den som merger, ser resultatet i PR-en og tar ansvaret (Policy).
- Ferdige, testede spørringer for å hente ut KI-dokumentasjonen ved innlevering
  ligger i `docs/ki-logg/README.md`. Ikke skriv dem på nytt.

## Konvensjoner som avviker fra standard

- Dokumentasjon, commit-meldinger og brukergrensesnitt skrives på norsk bokmål. Kode,
  kodekommentarer og tekniske termer kan være på engelsk der det er mer presist.
- `.claude/skills/` (Claude Code) og `.agents/skills/` (Codex) er samme innhold for to
  harnesses, begge sporet med vilje slik at agentoppsettet følger repoet. Endrer du en
  skill eller en `customize.toml` i den ene, speil endringen i den andre.
  `scripts/test_skills_speiling.py` kontrollerer dette, også i CI. Et nytt unntak må
  inn i `POINTERS` i testen.
- Oppsett som skal gjelde hele gruppa må ligge i sporede filer.
  `_bmad/config.user.toml`, `_bmad/custom/*.user.toml` og `.claude/settings.local.json`
  er gitignorerte og gjelder bare din maskin.
- README er skrevet for sensor og nye brukere, og holdes kort (ryddet 2026-11-23,
  `87db4d9`). Rekkefølgen er: om appen, medlemmer, forutsetninger, kom i gang, slik
  bruker du appen, KI, konfigurasjon, tester, feilsøking, mappestruktur, planlegging og
  prosess. Nye problemer føres under «Feilsøking» som «symptom: tiltak». API, KI-drift og
  database står i `docs/teknisk-referanse.md`, og testdetaljer i `docs/testing.md`. Legg
  slikt der og lenk fra README i stedet for å utvide README.
- Koden skal virke på tvers av operativsystem: `pathlib` for stier, eksplisitt
  `encoding="utf-8"` ved lesing, skriving og underprosesser, og ingen kall eller
  kommandoer som bare finnes på Windows. README viser både PowerShell og bash. Fysisk
  test skjer først og fremst på Windows, fordi sensor ikke har Mac (OP-05, 2026-11-07).
  Ragnhild har Mac. Appen er testet på macOS 2026-11-11 (275 av 275 backendtester
  bestått) og fra en ren klone på macOS 2026-11-12 (337 av 337 backendtester og 26 av
  26 frontendtester bestått), se OP-05 i `avklaringspunkter.md` §11. Bash-kommandoer
  kontrolleres i Git Bash.

## Kjente fallgruver

- SQLite-transaksjonene bygger på standardoppførselen til Pythons `sqlite3`.
  GET-grunnlaget kjører `BEGIN`, og `lagre_godkjenning` kjører `BEGIN IMMEDIATE`
  (AD-5, P-09). Endre ikke `isolation_level` eller `autocommit` på engine eller
  tilkobling uten å lese docstringen til `lag_engine` i
  `backend/adaptere/lagring/database.py`. Med `autocommit=False` feiler `BEGIN`.
  Med `AUTOCOMMIT` mister andre skriveveier, som testdataene, transaksjonen sin.

- `.agents/`-kopien har CRLF i arbeidstreet, `.claude/`-kopien har LF. Sammenlign dem
  med linjeskift ignorert — `diff <(tr -d '\r' < a) <(tr -d '\r' < b)` — ellers ser
  alle de identiske filene ut som endret.
- Gruppens OpenRouter-konto har en grense på 20 Luna-kall per kalenderminutt
  (`limit_source: openrouter_new_account`). Kjør ikke flere live-tester samtidig, og
  regn med 429 uten begrenseren i AD-7. Haiku hadde ikke denne grensen.
- I Windows PowerShell med standardpolicyen stoppes `npm` med `UnauthorizedAccess`
  («running scripts is disabled»), fordi `npm` der er skriptet `npm.ps1`. Bruk
  `npm.cmd install` og `npm.cmd run dev`. Funnet av Johannes 2026-11-07 ved den
  manuelle testen av story 1.3. Det gjelder trolig flere i gruppa. README-steg 5 sier
  det samme.
- `bmad-build` kompilerer `epic-<N>-context.md` på nytt når en fil i planverket er
  nyere. Den nye filen kan miste bindende detaljer: `dca2c3f` mistet rundt 15, blant
  annet at Avveiningen ikke skal inn i grunnlagsmerket, og filen ble tilbakestilt i
  `f4733be`. Før en ny versjon committes: diff mot forrige versjon og planverket, og
  forklar hvert bortfall i commit-meldingen. Behold heller forrige versjon med
  tillegg hvis bortfallene ikke har grunnlag (T8 i retroen for epic 5).
- Kjør ikke flere frontend-testkjøringer samtidig, heller ikke fra parallelle
  underagenter. Komponenttestene starter jsdom og krever mye minne. På en maskin med
  7,7 GB RAM ga fire samtidige kjøringer tidsavbrudd på riktig kode. Derfor har
  `vitest.config.ts` `maxWorkers: 1`. Målinger og tiltak står i «Trege maskiner og
  tidsavbrudd» i `docs/testing.md` (2026-11-14).

<!-- /bmad:context -->

## Gruppevedtak og avklaringspunkter

- Prosjektets beslutningsreferat ligger i
  [docs/beslutninger/avklaringspunkter.md](docs/beslutninger/avklaringspunkter.md).
  Les relevante punkter før planlegging, implementering eller kvalitetssikring
  som berører dokumentets temaer, særlig seeddata, vakttyper, tidsberegning,
  hvilekontroll, rangering, ulempbelastning, KI-kontrakter og UX.

- Bruk referatet sammen med produktbrief, PRD, arkitektur og aktuelle stories.
  Skill mellom vedtatte beslutninger, anbefalinger, åpne spørsmål og kontroller
  som gjenstår. Et vedtak om å utføre en kontroll betyr ikke at kontrollen er utført.

- Ved motstrid mellom referatet og andre styrende filer: oppgi beslutnings-ID,
  berørte filer og hva som avviker. Foreslå en konkret løsning og be om avklaring
  før arbeid som avhenger av konflikten. Fortsett arbeid som ikke berøres.

- Henvis til relevante beslutnings-ID-er (AV-, K-, OP- og KS-) i stories,
  PR-er og dokumentasjon når de begrunner arbeidet. Ikke kopier hele referatet.

- Referatet erstatter ikke eksisterende agentinstruksjoner, loggregler,
  tester eller godkjenningskrav. Ikke marker punkter som løst eller stories
  som ferdige uten dokumentert grunnlag.

## Sesjonslogg

- Bruk `sesjonslogg` før sluttoppsummeringen for hver fullført oppgave som endrer
  kode, dokumentasjon, konfigurasjon eller data. Oppgavens størrelse avgjør ikke om
  den skal logges. Rene git-operasjoner (commit, pull, fetch, push, merge, brancher)
  logges ikke — de står i git-historikken (AV-08, oppdatert 2026-11-06).
- Logg også undersøkelser uten tilstandsendringer når de gir viktige funn,
  beslutninger eller oppfølgingspunkter for prosjektet. Rene faktaspørsmål uten
  endringer eller noe å ta vare på trenger ikke logg. Denne avgrensningen gjelder
  også dersom skillbeskrivelsen bare nevner tilstandsendringer.
- I lengre oppgaver: opprett eller oppdater loggen ved første vesentlige milepæl,
  og oppdater den ved senere milepæler, slik at utført arbeid er dokumentert dersom
  økten avbrytes.
- Før sluttsvaret: kontroller at loggen beskriver oppgaven, faktisk fremgangsmåte,
  resultat og kvalitetssikring, og at nye og løste oppfølgingspunkter er ført i
  `.logs/<bruker>/issues.md`. Skriv «Ingen.» ved ingen åpne punkter. Sesjonsloggen
  erstatter ikke kravene til KI-dokumentasjon i `docs/ki-logg/`.
- Commit loggfilene etter skillens fremgangsmåte. Push bare når brukeren har bedt
  om det; en lokal commit deler ikke loggen med gruppa.
- Et uttrykkelig forbud fra brukeren mot filendringer eller commits går foran
  loggkravet. Hvis det eller en teknisk hindring stopper logging eller commit,
  opplys konkret om hva som ikke ble lagret eller committet i sluttsvaret.
- For denne skillen er `.claude/skills/sesjonslogg/SKILL.md` autoritativ.
  `.agents/skills/sesjonslogg/SKILL.md` inneholder bare metadata og en henvisning,
  som et unntak fra speilingsregelen over. Ved endret navn eller bruksområde må
  metadataene i henvisningsfilen også oppdateres.

## Sensorveiledning og vurderingsgrunnlag

- Les `docs/emne/sensorveiledning-del-1.md` før planlegging,
  implementering og kvalitetssikring. PDF-en i samme mappe er originalkilden.
- Bruk kriteriene til å prioritere og kvalitetssikre arbeidet.
  Oppdater vurderingsmatrisen ved milepæler med lenker til faktiske bevis.
- Koble implementerte krav til stories, PR-er, tester og KI-logger.
  Begrunn avvik fra godkjent proposal og gjeldende plan.
- Hvis vurderingsgrunnlaget ikke kan leses, opplys om dette før
  vurderinger som avhenger av det.
