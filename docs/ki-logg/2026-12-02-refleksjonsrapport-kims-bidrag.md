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
