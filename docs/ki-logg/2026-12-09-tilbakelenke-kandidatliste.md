# KI-logg: tilbakelenke fra kandidatlisten til vaktoversikten (issue #26)

Dato: 2026-12-09. Utført av: Ragnhild Sætren med Claude Code (Claude Opus 5.5).

## Oppgave og prompt

[Issue #26](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/issues/26)
(Ragnhild, 2026-11-15): Det var tungvint å komme tilbake til vaktoversikten når en
vakt var valgt og kandidatlisten åpen, men man avbrøt uten å godkjenne. Issuet ble
lukket 2026-12-02 som utsatt til v2. Det tas inn igjen før fristen fordi endringen er
liten.

Issuet foreslo å gjøre «Uke 39–40, 2026» i brødsmulestien klikkbar. Modellen
påpekte at det leddet bare finnes på vaktoversikten selv. Den nevnte to alternativer:
at avdelingsleddet i stien blir klikkbart, eller en egen tilbakelenke. Ragnhild
valgte lenken:

> Lag en egen tilbakelenke på kandidatlisten

Hun ville ha det i egen branch (`issue-26-tilbakelenke-kandidatliste`).

## Hva modellen leverte

- `Kandidatflate.tsx`: Ny valgfri prop `onTilOversikt`. Lenken «Tilbake til
  vaktoversikten» står over overskriften `Vakt #<nr>` og i panelet «vakten finnes
  ikke». Den er en vanlig `<a href="/turnus/kirurgisk-sengepost">`, så den kan åpnes
  i ny fane. Et vanlig klikk blir i appen. Mønsteret er det samme som tilbakelenken
  på godkjenningsflaten.
- `App.tsx`: Sender `tilVaktvalg` inn som `onTilOversikt`. Det er funksjonen
  godkjenningsflaten allerede bruker for «Til Vaktvalg».
- `tekster.ts`: `kandidatflate.tilbake`. `app.css`: `.kandidatflate-tilbake`, bare
  med token for avstand (AV-13).
- Tester: tre i `kandidatflate.test.tsx` og én i `app.test.tsx`. Flytene er ført i
  tabellen i `docs/testing.md`.

Backend, regelmotoren og KI-laget er ikke berørt.

## Hva som ble rettet

En redigering ble avvist fordi Ragnhild ville ha egen branch før endringer. Modellen
gjettet feil på hvilken redigering som var avvist. Den la lenkekoden inn én gang
til, og linjen i «vakten finnes ikke» manglet. `npm run build` stoppet på duplikatet
(`TS2393 Duplicate function implementation`). Det ble rettet før testene ble kjørt.

## Kvalitetssikring

- `npm run build` er grønn, og 151 av 151 komponenttester består.
- Mutasjoner, hver tilbakestilt etterpå:
  - M1: `{tilbakelenke}` er fjernet fra hovedvisningen. Komponenttesten og
    app-testen blir røde:
    `Unable to find role="link" and name "Tilbake til vaktoversikten"`.
  - M2: `onTilOversikt?.()` er fjernet fra klikket. Alle tre testene som klikker,
    blir røde: `expected "vi.fn()" to be called 1 times, but got 0 times`. I
    app-testen er meldingen `Unable to find role="button" and name "Velg vakt — finn erstatter →"`.
  - M3: `{tilbakelenke}` er fjernet fra «vakten finnes ikke». Testen «vises også når
    vakten ikke finnes» blir rød.
  - M4: `App` sender ikke `onTilOversikt`. App-testen blir rød:
    `Unable to find role="link" and name "Tilbake til vaktoversikten"`.
- At klikk med Ctrl/Cmd eller midtknappen åpner lenken i ny fane, er ikke testet
  automatisk. jsdom kan ikke navigere.
- Manuell kontroll: Ragnhild sjekket lenken i Safari på macOS 2026-12-09. Appen hadde
  nye testdata og kjørte i demo-modus. Hun sjekket plasseringen over overskriften, at
  klikk fører til vaktoversikten uten godkjenning, fokus med Tab, at Cmd-klikk åpner
  ny fane, og smalt vindu. Alt var i orden.
