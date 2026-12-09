# KI-logg: Kims bidrag til refleksjonsrapporten

Dato: 2026-12-02. Utført av: Kim O. Skinstad med Codex.

## Oppgave og prompt

Kim ba om skrivehjelp med grunnlag i gruppekorrespondansen, rapportmalen,
sensorveiledningen og prosjektfilene. Han opplyste at han har lite
programmeringserfaring og lærte mest om krav, KI-styring og kvalitetssikring.
Deretter presiserte han ønsket vinkling:

> Mye bra her, men jeg vil ha en vinkling inn mot at jeg ville ha ett godt grunnlag i brief, prd, design også videre før vi begynte implementeringen. Så mye av arbeidet gikk til dette i begynnelsen før jeg kunne begynne å jobbe med kodingen. Gi meg forslagene dine på nytt med en liten vinkling denne veien før jeg evnetuelt godkjenner og du gjør endringene i filen.

Etter å ha lest de reviderte tekstforslagene godkjente han dem:

> godkjent. legg dette til i rapporten men ikke fjern noe som allerde står der som andre har skrevet. Vi korter ned rapporten til slutt.

## Hva modellen leverte

Codex formulerte tekstforslag med utgangspunkt i Kims opplysninger og prosjektets
dokumenterte prosess. Kim godkjente formuleringene før innlegging. Fire avsnitt i
vi-form er lagt til i 2.2, 3.2, 4.1 og 5.2. Personlig refleksjon er lagt under Kims
navn i 7.4 og er 250 ord etter enkel mellomromsbasert telling. Tekstene fremhever
brief, PRD, design og arkitektur som grunnlag for implementering og kontroll, og
behovet for å vedlikeholde planverket underveis.

## Hva som ble justert og hvorfor

Det første forslaget la størst vekt på kontroll av KI-leveranser. Etter Kims
presisering ble forarbeidet og tiden før hans egen implementering tydeligere.
Ingen tidligere rapporttekst er omskrevet eller fjernet. Nedkorting er utsatt etter
Kims uttrykkelige beskjed. Refleksjonsteksten er formulert med KI-hjelp og godkjent
av Kim; den er ikke en ordrett, selvskrevet beretning fra ham.

## Kvalitetssikring

Grunnlag: rapportmalen, sensorveiledningen for del 1, rapportutkastet,
stoffgrunnlaget, beslutningsreferatet og relevante sesjonslogger, supplert med
gruppekorrespondansen Kim limte inn og hans egne avklaringer. Ingen egen rubrikk
for del 2 er lagt til grunn.

Diffen er lest og viser bare tillegg: 54 nye linjer og ingen slettede linjer i
rapporten. Seksjonsoverskrifter og de andre medlemmenes personlige refleksjoner er
bevart. `git diff --check` er uten feil. Ingen apptester er kjørt for denne
tekstendringen.

## Oppfølging 2026-12-09 — konkret erfaring fra forståelsesprøven

### Oppgave og prompt

Kim valgte eksemplet om datagrunnlag og forståelsesprøving (P-08/P-13) etter at
Codex hadde sammenholdt beslutningsgrunnlaget, beslutningsreferatet og den lenkede
testprotokollen. Han ba om å erstatte den generelle midtdelen i egen 7.4:

> vi går videre med punkt 1. Innfør refleksjoner rundt dette i min del av refleksjonsdelen i rapporten c:\Users\krh\kode\ibe160-turnusprosjekt\G15-gaertner-kuduz-skinstad-saetren\docs\emne\refleksjonsrapport.md bytt ut slik forslaget ditt foreslår

### Hva modellen leverte og justerte

Kims innledning om lite programmeringserfaring og ønsket om et godt
planleggingsgrunnlag er bevart. Den generelle midtdelen er erstattet med hans
deltakelse i den interne forståelsesprøven: Han tolket datafeilbildet som at
gyldige kandidater allerede var funnet. Teksten omtaler rettingen av overskriften
og meldingen og hans uttrykkelige ønske om en senere ekstern prøve.

Refleksjonen knytter dette til forskjellen mellom tydelige krav og forståelig
bruk, og til hvordan han kunne bidra til kvalitetssikringen uten omfattende
kodekunnskap. Avslutningen foreslår tidligere kobling mellom krav og enkle
brukeroppgaver. Formuleringene er laget av Codex etter Kims valg av tema og
instruks om innarbeiding; de er ikke et nytt ordrett intervju med Kim.

Et første arbeidsutkast ble kortet fra 311 til 274 ord ved å fjerne det generelle
avsnittet om KI-hjelp som gjentok læringspoenget. Tidligere tekst fra 02.12 endres
fordi Kim nå ønsker en mer konkret personlig refleksjon etter vurderingen mot
faglærers muntlige føringer. Ingen ny følelsesreaksjon eller påstand om at han
alene oppdaget eller rettet feilen er lagt til.

### Kvalitetssikring

Hendelsesforløpet er kontrollert mot P-08/P-13 i
`docs/beslutninger/prd-beslutningsgrunnlag-2026-11-07.md`, beslutningsreferatets
oppfølging av P-13 og den interne prøven i
`docs/testing/2026-11-22/p13-protokoll.md`. Teksten sier «bildet», siden Kims
tilstandsvurdering ble gjort på bilder. Kravet om en ekstern prøve fremstilles
ikke som en følge av misforståelsen; det ble stilt før den interne prøven.

Kontroll av rapporten før og etter endringen viser én Kim-seksjon, bevart
innledningsavsnitt og identisk tekst utenfor hans bidrag, med linjeskift
normalisert og avsluttende linjeskift ignorert. Enkel mellomromsbasert telling:
250 ord før og 274 etter. Diffen er lest og `git diff --check` er uten feil.
Ingen apptester er kjørt for dokumentendringen.
