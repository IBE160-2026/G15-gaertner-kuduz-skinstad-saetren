# Refleksjonsrapport – Kims bidrag

## 2026-12-02 kl. 19:22 — Kimsk81

### Oppgave

Være skribent og faglig veileder for Kims arbeid med refleksjonsrapporten. Lese gruppekorrespondansen, malen, sensorveiledningen og berørte prosjektfiler, og foreslå innhold til hans del.

### Plan

- Les rapportmal, rapportutkast, stoffgrunnlag og sensorveiledningen for del 1.
- Avklar oppgavefordelingen gjennom korrespondansen brukeren limte inn; sammenhold med Ragnhilds rapportlogg.
- Kontroller aktuelle eksempler i Kims sesjonslogger, KI-logger, beslutningsreferatet og kildekoden.
- Presenter forslag i samtalen uten å endre rapportutkastet eller publisere kommentarer til gruppa.

### Resultat

Gruppekorrespondansen ble ikke hentet direkte fra Teams. En tilkobling ble undersøkt, men var ikke tilkoblet; brukeren limte deretter inn relevant korrespondanse. Opprinnelig fordeling ga Kim 2.2 samarbeidsverktøy/samarbeid, 3.2 samarbeidsutfordringer, 4.1 fordeler ved KI og 5.2 transparens. Senere meldinger opplyser at Ragnhild skrev utkast også til disse punktene. Nåværende arbeid er å vurdere gruppeteksten, foreslå korte presiseringer og skrive egen 7.4 på omtrent 250 ord. Personlig programmeringsbakgrunn og opplevd læring er etterspurt, ikke utledet fra commit-historikken.

Forslagene knyttes til skillet mellom kommunikasjon i Teams, vedtak i referatet og sporbar implementasjon i GitHub; samordning av avhengige stories; KI som hjelp til avgrensede oppgaver og kontroll; samt merking av forklaringens kilde i produktet. Et konkret eksempel er PR #38: loggen dokumenterer grønne kontroller, men frontend forkastet demoforklaringene, appbaren manglet demo-merking og oppslaget gjenbrukte forklaring ved endret referansegrunnlag. Rettelser og senere kontroll står separat i samme logg. Eksemplet gjelder KI-assistert gjennomgang og innebærer ikke at Kim oppdaget feilene uten verktøyhjelp.

Kontrollgrunnlag: `docs/emne/refleksjonsrapport-mal.md`, `sensorveiledning-del-1.md`, `refleksjonsrapport.md`, `refleksjonsrapport-stoffgrunnlag.md`; `.logs/ragnhild/964-2026-12-02-12-23-21-refleksjonsrapport-ragnhilds-punkter.md`; Kims PR #38-logg og oppfølgingslogg fra 22.11; KI-loggene for story 5.4 og 5.5; beslutningsreferatet og faglærers PRD-tilbakemelding. Kildelinjene er kontrollert i `frontend/src/tekster.ts` og demo-adapteren er lest. Historiske tester er kildegrunnlag, ikke nye testkjøringer i denne økten.

Malen oppgir 3000–5000 ord for hele rapporten. En enkel telling av mellomromsavgrensede ord med bokstaver/tall, uten HTML-kommentaren, ga omtrent 6400; dette inkluderer merknader og tabellinnhold og er ikke et endelig ordantall. Korte erstatninger anbefales fremfor å legge til de opprinnelig foreslåtte 600–800 ordene. Bare sensorveiledningen for del 1 er funnet og lest; ingen egen vurderingsrubrikk for del 2 er lagt til grunn. Ingen karakterprognose er gitt. Rapporten og vurderingsmatrisen er ikke endret, og ingen nye apptester er relevante for skriveforslagene.

### Åpne punkter

Kim bekreftet underveis: «Lite programmeringserfaring; lærte mest om krav, KI-styring og kvalitetssikring.» Forslaget til 7.4 bygger på denne opplysningen og dokumenterte hendelser. Merknadene rettet mot personer med programmeringsbakgrunn i 4.2, 5.3 og 6.1 er derfor ikke hans oppgave å besvare som erfaren programmerer.

- Kim vurderer gruppeteksten i 2.2, 3.2, 4.1 og 5.2 og tar stilling til skriveforslaget for egen 7.4 på omtrent 250 ord. Føres i `issues.md`.

## 2026-12-02 kl. 19:32 — Kimsk81

### Oppgave

Revidere forslagene med en tydeligere vekt på Kims ønske om et godt grunnlag i brief, PRD, design og øvrig planverk før implementeringen. Mye av hans tid tidlig i prosjektet gikk til dette før han begynte med kodingen. Forslagene skal vises før eventuell godkjenning og endring i rapportfilen.

### Plan

- Les forrige sesjonsnotat og eksisterende tekst i de relevante rapportpunktene.
- Vinkle 2.2, 3.2, 4.1, 5.2 og personlig refleksjon mot forarbeidet som grunnlag for samarbeid, KI-instruksjoner og senere kontroll.
- Behold skillet mellom Kims egen prioritering og gruppas felles erfaringer, og unngå å hevde at planleggingen fjernet behovet for senere endringer.

### Resultat

Nye forslag presenteres i samtalen. Den personlige teksten fremhever at Kim ville forstå problemet og ha avklarte krav, design og arkitektur før han gikk inn i implementeringen. Refleksjonen balanserer dette mot at dokumentasjonen krevde vedlikehold og planverket måtte justeres underveis. Ingen påstand om målt tidsbesparelse eller at Kim skrev alle plandokumentene. Rapportfilen er uendret i påvente av godkjenning. Ingen apptester er relevante for skriveforslagene.

### Åpne punkter

- Samme oppfølgingspunkt som ovenfor: Kim tar stilling til de reviderte forslagene før de eventuelt innarbeides i rapporten.

## 2026-12-02 kl. 19:37 — Kimsk81

### Oppgave

Kim godkjente de reviderte forslagene og ba om å legge dem til uten å fjerne noe andre allerede hadde skrevet. Rapporten kortes ned senere.

### Plan

- Kontroller at rapportfilen ikke har andre arbeidsendringer, og les innsettingspunktene.
- Legg til de fire godkjente gruppeavsnittene og Kims personlige refleksjon uten å endre eksisterende tekst.
- Kontroller diff og ordantall i personlig refleksjon, dokumenter KI-skrivehjelpen og lukk oppfølgingspunktet.

### Resultat

Godkjent tekst er lagt til i `docs/emne/refleksjonsrapport.md`: 2.2, 3.2, 4.1, 5.2 og Kims felt i 7.4. Ordlyden er bevart fra forslaget; bare linjebryting er tilpasset filen. Diffen viser 54 nye linjer og null slettede linjer. Eksisterende tekst, seksjonsstruktur og de andre medlemmenes refleksjoner er bevart. Kims personlige refleksjon er 250 ord etter enkel telling. `git diff --check` er uten feil. Ingen apptester er relevante for teksttilleggene.

KI-skrivehjelpen, Kims presisering, godkjenningen og kontrollene er dokumentert i `docs/ki-logg/2026-12-02-refleksjonsrapport-kims-bidrag.md`. Den nye loggen presiserer at modellen formulerte tekst som Kim godkjente; tidligere KI-logger er bevart. Rapport og KI-logg er ikke committet i denne oppgaven. Oppfølgingspunktet fra denne rapportøkten er lukket i `issues.md`. Felles nedkorting følger gruppas videre arbeid, og eksisterende tekst er ikke ryddet nå.

### Åpne punkter

Ingen nye. Felles sluttredigering følger gruppeavtalen; Kims godkjente bidrag er lagt inn.
