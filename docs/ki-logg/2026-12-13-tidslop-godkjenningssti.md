# KI-logg: tidsløp i testen av ny sesjonskontroll på godkjenningsstien

Dato: 2026-12-13. Utfører: Codex for Kimsk81, med en underagent etter brukerens
uttrykkelige bestilling. Grunnlag: `869c61a`, sluttkontrollene for del 1, T7 i
retroen for epic 5 og [den tilsvarende testrettingen 09.12](2026-12-09-tidslop-test-sesjonsbytte.md).

## Oppgave og prompt

Brukeren ba: «Kjør en underagent for å rette denne siste feilen som ble funnet slik
at vi er leveringsklare», og deretter «fortsett». Feilen var funnet i
[frontend-CI på main](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/actions/runs/49145492266)
med Node 26.13.1: parameteren 4189 i testen «ny sesjonskontroll på godkjenningsstien
for vakt %i deler ingen tidligere forespørsel» feilet, mens 150 komponenttester
bestod. Node 22.12, backend og speilingstestene bestod.

Underagentens avgrensede oppdrag var å vente eksplisitt på det første
forklaringskallet før `popstate`, beholde eksisterende forventninger og fremkalle
feilen med styrt forsinkelse i en separat TEMP-kopi. Ingen apprefaktorering,
pakkeoppdatering eller nye livekall inngikk i oppgaven.

## Hva som var galt, og hva modellen leverte

Testen fra story 5.3 ventet på lasteteksten før den navigerte. Lasteteksten vises
før effekten i `Avveiningspanel` sender forklaringskallet. Ved navigasjon i denne
luka avbryter appen riktig nok det gamle kallet før det starter. Testhjelperen
`forsinkFørste` har da ikke mottatt noe kall som `fullfør` kan svare på.

Underagenten la til én `waitFor` før navigasjonen:

```ts
await waitFor(() => expect(kallTil(fetch, forklaring(JONAS))).toBe(1));
```

En kommentar forklarer rekkefølgen. Eksisterende kontroller av gamle svar og
antall forklaringskall er uendret. Ingen produksjonskode eller avhengighet er
endret, så demo-/live- og backendbevisene fra sluttkontrollen gjelder fortsatt.

## Kvalitetssikring og konkret feilinnsprøyting

Underagenten brukte en separat frontendkopi i TEMP med samme avhengigheter.
Bare i prøvekopien ble `Promise.resolve().then(last)` i `Avveiningspanel.tsx`
erstattet med `setTimeout(last, 30)` for å gjøre luka reproduserbar.

- Med gammel test feilet 4189 med den faktiske CI-meldingen:
  `GET /api/vakter/4127/kandidater/6/avveining er ikke kalt ennå, så det forsinkede svaret kan ikke sendes.`
  Feilen kom fra `forsinkFørste` ved fullføring av det gamle svaret.
- Med den nye ventingen og samme forsinkelse bestod begge parameterverdiene,
  4127 og 4189 (2 bestått, 71 andre tester utelatt i den målrettede kjøringen).
- En tilleggsmutasjon som fjernet sesjonsdelen fra providerens nøkkel i
  `App.tsx`, gjorde ikke 4127-testen rød. Den testen dokumenterer derfor ikke at
  akkurat nøkkeluttrykket er nødvendig; sesjonskontrollen remonterer også
  visningen. Det hevdes ikke et nytt mutasjonsbevis for denne appmekanismen.

Ingen av prøvekopiens produktmutasjoner er lagt inn i repoets arbeidstre.
Hovedagenten leste diffen og forsøksutskriftene uavhengig. Underagenten traff
bruksgrensen etter feilinnsprøytingen; hovedagenten fullførte verifisering og
dokumentasjon.

På Windows med Node 24.19.0 bestod `npm.cmd run test` (52 modultester og
151 komponenttester) og `npm.cmd run build` (typesjekk av kode og tester samt
produksjonsbygg). `git diff --check` er uten feil. Dette er lokale resultater;
ny CI på GitHub må gjelde commitene som faktisk deles.
