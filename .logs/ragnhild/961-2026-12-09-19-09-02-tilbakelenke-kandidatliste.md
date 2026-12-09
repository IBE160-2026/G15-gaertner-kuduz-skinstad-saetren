# Tilbakelenke kandidatliste

## 2026-12-09 kl. 19:09 — Ragnhild

### Oppgave
Ragnhild ville finne igjen issuet om en tilbake- eller hjem-knapp. Det var
[issue #26](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/issues/26),
som ble lukket 2026-12-02 som utsatt til v2. Hun spurte hvor mye arbeid løsningen er, og
ba så om en egen tilbakelenke på kandidatlisten i en egen branch.

### Plan
- Fant issuet med `gh issue list` og sporet lukkingen i `issues.md`.
- Vurderte forslaget i issuet. «Uke 39–40, 2026» står bare på vaktoversikten selv. Ragnhild
  valgte en egen lenke i stedet for en klikkbar brødsmulesti.
- Laget branchen `issue-26-tilbakelenke-kandidatliste` og lenken med samme mønster som
  tilbakelenken på godkjenningsflaten. Skrev tester og kjørte mutasjoner M1–M4.

### Resultat
- Committet `9395136` på `issue-26-tilbakelenke-kandidatliste`, ikke pushet. Filer:
  `Kandidatflate.tsx` (prop `onTilOversikt`, lenken over overskriften og i «vakten finnes
  ikke»), `App.tsx` (sender `tilVaktvalg`), `tekster.ts`, `app.css`, tre nye tester i
  `kandidatflate.test.tsx`, én i `app.test.tsx`, flyttabellen i `docs/testing.md` og
  [KI-loggen](../../docs/ki-logg/2026-12-09-tilbakelenke-kandidatliste.md).
- `npm run build` er grønn, og 151 av 151 komponenttester består. Alle fire mutasjonene
  ga rød test. Mutasjonene og meldingene står i KI-loggen.
- Generert kode ble rettet: duplikat etter en avvist redigering (TS2393).
- Ragnhild valgte å gå rett på `main` uten PR. De andre er opptatt med eksamener, og
  endringen er avgrenset og lett å etterprøve (Policy i AGENTS.md). Branchen ble
  fast-forward-merget og pushet. Issue #26 ble ikke åpnet igjen. Det fikk i stedet en
  [kommentar](https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren/issues/26#issuecomment-7561335617)
  om at det er gjort i v1.
- Manuell kontroll: Ragnhild kontrollerte lenken i Safari mot ny testdata (`adaptere.lagring.testdata`, demo-modus) med plassering, klikk til oversikten, tastaturfokus, Cmd-klikk til ny fane og smalt vindu. Alt var i orden.
- README-bildet `docs/figurer/kandidatliste-4127.png` er tatt på nytt med lenken. Det er tatt i
  hodeløs Chrome via CDP med 1280 × 714 piksler, demo-modus og begrunnelsene lukket, slik som
  forrige bilde. Ragnhild godkjente bildet. Alt-teksten i README nevner lenken.
- Ragnhild oppdaget at README-bildet `docs/figurer/avveining-4127.png` heller ikke viste
  lenken. Det er tatt på nytt med avveiningen for Jonas åpen, 1280 × 840 piksler. Det er 40
  piksler høyere enn før, så kildelinja som alt-teksten nevner, kommer med. Ragnhild
  godkjente bildet.

### Åpne punkter
Ingen.
