---
title: "Product Brief: IBE160 Turnusprosjekt"
status: draft
created: 2026-09-15
updated: 2026-12-04
---

# Product Brief: IBE160 Turnusprosjekt

## Sammendrag

Endringer i en eksisterende turnus kan være tidkrevende å håndtere. Når en planlagt vakt plutselig må dekkes av en annen ansatt, må den turnusansvarlige finne personer som både er tilgjengelige og kvalifiserte, samtidig som definerte krav til arbeidstid og hviletid må overholdes. Blant de ansatte som faktisk kan ta vakten, kan det i tillegg være forskjeller i kostnad, arbeidsbelastning og individuelle ønsker.

Prosjektet skal utvikle en prototype av en web-app som fungerer som et beslutningsstøtteverktøy og hjelper en turnusansvarlig med å finne gode alternativer når én konkret vakt i en eksisterende turnus må endres. Løsningen skal ikke lage en komplett turnus fra bunnen av. Den skal filtrere bort kandidater som ikke oppfyller nødvendige krav, rangere gyldige kandidater etter et begrenset sett kriterier og presentere et forståelig beslutningsgrunnlag.

Generativ KI gjør det mulig å kombinere kontrollerbar, regelbasert programmering med støtte for mer ustrukturerte og menneskelige hensyn. I denne prototypen filtrerer fire avgrensede regler kandidatene etter kompetanse, kollisjon og de valgte 11-/35-timerskontrollene (AV-04); dette er ingen garanti om full juridisk etterlevelse. KI brukes til å tolke og forklare mykere forhold, som ansattpreferanser og avveininger mellom aktuelle kandidater. KI kan ikke overstyre de harde reglene eller gjennomføre endringer på egen hånd. Den endelige beslutningen tas alltid av brukeren.

## Problemet

**Bevisomfang godkjent 04.12.2026 (AV-24):** Kim O. Skinstad bekreftet på vegne
av gruppa at dagens behovsbevis er tilstrekkelig for prototypen.
[Behovssamtalen med MJ](docs/testing/2026-11-22/p13-protokoll.md#mj-25112026)
gir ett begrenset lokalt signal fra en person med turnuserfaring. P-13 gir
forståelsesbevis, og positive regelkontroller gir tekniske bevis. Prosjektet hevder
ikke bred problemvalidering eller målt tidsbesparelse. Beskrivelsene av mulig nytte
nedenfor er antakelser støttet av dette lokale signalet; sterkere påstander krever
flere relevante behovssamtaler eller observasjoner. Se [gruppevedtaket](docs/beslutninger/avklaringspunkter.md#2026-12-04--versjonslåser-og-behovsbevis-avklart-av-23av-24).

Når en ansatt ikke kan gjennomføre en planlagt vakt, må den turnusansvarlige finne en egnet erstatter. Det krever ofte flere vurderinger samtidig:

- Hvem er tilgjengelig?
- Hvem har nødvendig kompetanse?
- Oppfyller kandidaten definerte krav til arbeidstid og hviletid?
- Hvor mye har personen allerede arbeidet?
- Vil vakten medføre overtid eller andre ekstra kostnader?
- Har den ansatte registrerte ønsker eller begrensninger som bør tas hensyn til?

I mange virksomheter håndteres slike situasjoner ved at den ansvarlige manuelt går gjennom turnusplaner, arbeidslister og informasjon om ansatte, og eventuelt kontakter aktuelle personer. En del av vurderingen kan også være basert på den turnusansvarliges egen kjennskap til medarbeiderne.

Denne arbeidsformen kan være tidkrevende og gjør det vanskelig å vurdere alle aktuelle kandidater på en lik og systematisk måte. Gode alternativer kan bli oversett, enkelte ansatte kan få en uforholdsmessig stor belastning, og virksomheten kan pådra seg unødvendige kostnader gjennom for eksempel overtid.

Prosjektets overordnede problemstilling er derfor:

> Hvordan kan regelbasert programmering og kunstig intelligens brukes sammen for å hjelpe en turnusansvarlig med å finne en egnet erstatter når én eksisterende vakt må endres?

## Løsningen

Brukeren tar utgangspunkt i en eksisterende turnus og velger vakten som må bemannes på nytt, i en web-app.

Løsningen identifiserer først hvilke ansatte som faktisk kan vurderes. Kandidater som ikke oppfyller definerte absolutte krav, blir utelukket. Deretter rangeres de gyldige kandidatene deterministisk etter kostnad, arbeidsbelastning og ansattpreferanser. Faktorene får 0–100 poeng og vektes med henholdsvis 40 %, 35 % og 25 %, i samsvar med PRD §4.4. Arbeidsbelastningen består av antall planlagte timer (20 %) og ubekvem arbeidstid på kveld, helg og natt de siste fire ukene (15 %). Kompetanse vurderes bare som et hardt minstekrav for vakten og gir ingen rangeringspoeng.

**Eksempel på kompetanse som hardt krav:** Hvis en vakt på legevakten krever legekompetanse, kan en sykepleier ikke overta denne vakten. Sykepleieren utelukkes selv om vedkommende er tilgjengelig, har lavere kostnad eller ønsker flere vakter. Kompetansenærhet gir ikke unntak fra vaktens kompetansekrav; det er ikke tilstrekkelig å være nær kvalifisert.

Brukeren får presentert inntil fem av de høyest rangerte gyldige kandidatene. For hvert alternativ skal systemet vise:

- hvorfor kandidaten kan ta vakten
- hvilke forhold som trekker opp
- hvilke forhold som trekker ned
- en enkel kostnadsvurdering
- eventuelle relevante ansattpreferanser

KI skal brukes til å tolke myke, tekstbaserte preferanser og til å forklare avveiningene mellom gyldige kandidater på en forståelig måte. Beregning av harde regler, arbeidstid og kostnad skal ikke overlates til KI.

Systemet skal være beslutningsstøtte, ikke en automatisk beslutningstaker. Brukeren velger selv hvilken kandidat som eventuelt skal settes inn i vakten.

### Ansattpreferanser

Preferansefaktoren teller 25 % av totalscoren og bruker fem faste poengnivåer:

| Poeng | Tolkning |
| --- | --- |
| 100 | Ønsker aktivt flere vakter |
| 75 | Positiv til ekstravakt ved behov |
| 50 | Nøytral |
| 25 | Foretrekker å slippe, men er åpen ved behov |
| 0 | Tydelig ønske om å unngå ekstravakter |

Manglende registrert preferanse gir 50 poeng, men vises som «ingen registrert preferanse», ikke som et uttrykkelig nøytralt ønske. En tekst som ikke uttrykker noen tydelig holdning til flere vakter eller ekstravakter, for eksempel bare ønsker om tidspunkt, tolkes som nøytral (50 poeng): personen har verken bedt om eller avslått ekstravakter og regnes som åpen. Skillet mellom 25 og 0 poeng er om personen åpner for ekstravakter ved behov. Preferanser påvirker bare rangeringen av gyldige kandidater og utelukker ingen automatisk; de overstyrer aldri harde regler. De 15 definerte eksempeltekstene med forventet tolkning står i PRD §4.5.

## Hva gjør dette annerledes

En enkel digital turnusløsning kan vise hvem som er ledig. En regelbasert løsning kan i tillegg filtrere bort ansatte som ikke oppfyller bestemte krav. Prosjektet går ett steg videre ved også å hjelpe brukeren med å sammenligne de gyldige kandidatene og forstå konsekvensene av valget.

Løsningens særpreg ligger derfor ikke i en unik teknologi, men i kombinasjonen av:

**kontrollerbare regler + enkel kostnadsberegning + ansattpreferanser + forklarbar KI-støtte + menneskelig sluttbeslutning.**

Denne tilnærmingen gjør det mulig å bruke KI der den er nyttig, uten å overlate absolutte krav eller kritiske beregninger til en språkmodell.

## Hvem dette er for

**Primærbruker**

Primærbrukeren er en turnusansvarlig, ressursplanlegger eller leder som må håndtere endringer i en allerede oppsatt bemanningsplan.

Brukeren trenger raskt å kunne gå fra:

> «Denne vakten mangler bemanning»

til:

> «Dette er de mest aktuelle kandidatene, dette koster de ulike alternativene, og dette er hvorfor de rangeres forskjellig.»

Suksess for primærbrukeren betyr å kunne identifisere realistiske kandidater uten å måtte kontrollere alle ansatte manuelt, samtidig som beslutningsgrunnlaget er forståelig.

**Sekundærbruker**

Ansatte kan være sekundærbrukere i en senere versjon, for eksempel ved å kunne registrere preferanser eller undersøke muligheter for vaktbytte. Dette inngår ikke i kjerneløsningen for første versjon.

## Suksesskriterier

Førsteversjonen regnes som vellykket dersom den kan demonstrere en komplett og forståelig prosess fra en eksisterende turnus til et begrunnet forslag til erstatter. Løsningen skal kunne demonstrere følgende:

- En fiktiv turnus med omtrent 20–30 ansatte kan behandles.
- Brukeren kan velge én eksisterende vakt som må bemannes på nytt.
- I definerte testscenarioer skal 100 % av kandidatene som bryter en implementert hard regel bli filtrert bort.
- En kandidat som er utelukket av en hard regel, skal aldri kunne bli anbefalt av KI.
- Brukeren skal få presentert inntil fem av de høyest rangerte gyldige kandidatene uten å måtte kontrollere alle 20–30 ansatte manuelt. Finnes færre enn fem gyldige kandidater, vises alle; finnes ingen, vises en tydelig melding.
- Systemet skal forklare hvilke faktorer som påvirker rangeringen av hver kandidat.
- Samme strukturerte input skal gi samme resultat for harde regler og kostnadsberegninger hver gang.
- Systemet skal demonstrere minst ett scenario der den billigste kandidaten ikke nødvendigvis rangeres høyest, fordi andre hensyn samlet sett gjør en annen kandidat bedre.
- KI skal kunne tolke de 15 definerte preferansetekstene i PRD §4.5 til forventet kategori (tre eksempler per poengnivå) og bruke tolkningen i forklaringen av kandidatene. Manglende registrert preferanse skal gi 50 poeng og vises som «ingen registrert preferanse».
- Brukeren skal alltid være den som tar den endelige beslutningen.

## Omfang

**Inkludert (in scope)**

Førsteversjonen skal demonstrere håndtering av én turnusendring om gangen i en eksisterende, fiktiv turnus med omtrent 20–30 ansatte. Løsningen skal:

- filtrere kandidater etter fire harde regler: vaktens kompetanse-minstekrav, ingen kolliderende vakter, 11-timersregelen (daglig hvile) og 35-timersregelen (ukentlig fri), som spesifisert i PRD §4.2
- utelukke kandidater under vaktens kompetanse-minstekrav, også når ingen kandidater oppfyller kravet
- rangere gyldige kandidater etter kostnad (40 %), arbeidsbelastning (35 %) og ansattpreferanser (25 %)
- bruke modellert merkostnad ved tildelingen, fordelt på berørte kalenderuker, med samlet Vaktkostnad og ordinær-/overtidsfordeling (P-01–P-03)
- ta hensyn til et begrenset sett ansattpreferanser
- bruke KI til å tolke og forklare myke forhold
- presentere en rangert kandidatliste med begrunnelse
- kreve menneskelig godkjenning før en endring anses som valgt
- tilby enkel innlogging for turnusansvarlig, slik at løsningen ikke er åpen for alle
- starte i demo-modus uten API-nøkkel, med forhåndstolkede preferanser og forhåndsgenererte forklaringer eller maltekst, slik at sensor kan prøve hele kjerneflyten uten betalte tjenester (PRD §4.5 og arkitektur AD-6)

Kjerneflyten bruker faste preferanser i testdata. Feilet/ventende tolkning av registrert tekst gir midlertidig 50 poeng med egen status, ikke «ingen registrert» (P-05). Manglende nødvendig datadekning stopper vurdering og godkjenning (P-08); null gyldige er en egen tomtilstand (P-11). KI-forklaringer faktakontrolleres mot beregnede data og kan sammenligne med én angitt gyldig referanse (P-06/P-07). Vist forklaring lagres ikke historisk ved godkjenning (P-12).

**Ikke inkludert (out of scope)**

Førsteversjonen skal ikke:

- generere en komplett turnus fra bunnen av
- optimalisere en hel turnus automatisk
- garantere full juridisk etterlevelse av arbeidsmiljøloven
- implementere komplette tariff-, lønns- eller overtidsregler
- kontrollere maks arbeidstid per døgn/uke eller overtidsgrenser som harde regler i v1
- beregne full lønnskostnad med alle tillegg og avgifter
- bruke ekte personopplysninger
- integreres mot reelle HR-, lønns- eller turnussystemer
- håndtere flere kompliserte turnusendringer samtidig
- automatisk gjennomføre KI-forslag
- inneholde full ansattportal eller avansert rollebasert autentisering (flere roller, tilgangsnivåer, SSO e.l.)
- inneholde en generell KI-chat for ansatte

P-10B, redigering av preferansetekst av turnusansvarlig, ble planlagt etter fungerende kjerneflyt og er levert i story 5.9 (PR #42, 28.11). Valgfri sammenligning av to merkede kandidater (P-07) er strekkmål etter fungerende v1. Historisk lagring av forklaring (P-12B) er ikke v1-krav. Ansattportal og mer avansert autentisering er senere muligheter. Førsteversjonen har enkel innlogging for turnusansvarlig.

Den godkjente proposalen er identifisert som `ee6d798` (E-02). [Avvikslisten i PRD-beslutningsgrunnlaget](docs/beslutninger/prd-beslutningsgrunnlag-2026-11-07.md) begrunner forskjellene mellom den og gjeldende plan. [Sammenligningen mot levert app](docs/emne/e-02-proposal-sammenligning.md) ble kontrollert 13.12 på appcommit `e6c364e` og fulgt opp 14.12; senere endringer vurderes etter kriteriene der.

## Visjon

Dersom konseptet lykkes, kan løsningen i løpet av 2–3 år utvikles fra en prototype for enkeltstående turnusendringer til et bredere beslutningsstøttesystem for bemanningsplanlegging.

En videreutviklet løsning kan håndtere større turnusplaner, flere samtidige endringer og et mer omfattende regelverk. Den kan integreres med eksisterende HR-, lønns- og turnussystemer og benytte faktiske kostnadsdata.

Ansatte kan få egne brukerkontoer og bruke en KI-assistent til spørsmål som:

- «Hvem kan jeg bytte vakt med på tirsdag?»
- «Hvilke ledige vakter kan jeg ta?»
- «Hvor mye overtid har jeg denne måneden?»

Turnusansvarlige kan samtidig få mer avansert analyse, scenarioevaluering og støtte ved større bemanningsendringer.

Den langsiktige visjonen er et system der KI gjør kompleks bemanningsinformasjon lettere å forstå og bruke, mens faste regler og menneskelig kontroll sørger for at kritiske krav og beslutninger ikke overlates til KI alene.
