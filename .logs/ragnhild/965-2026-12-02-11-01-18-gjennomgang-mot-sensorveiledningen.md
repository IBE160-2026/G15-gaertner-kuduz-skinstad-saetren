# Gjennomgang mot sensorveiledningen

## 2026-12-02 kl. 11:01 — Ragnhild

### Oppgave
Gå gjennom hele prosjektet mot sensorveiledningen for del 1 nå som det nesten er ferdig,
og finne det som gjenstår. Deretter rette utdaterte tall og status i refleksjonsrapporten,
stoffgrunnlaget og vurderingsmatrisen (punkt 2 i anbefalingen).

### Plan
- Lest `docs/emne/sensorveiledning-del-1.md`, vurderingsmatrisen, den interne vurderingen
  23.11 med etterkontrollen 29.11, refleksjonsrapporten, sjekklisten for live KI,
  sprintstatus, `deferred-work.md` og alle fire `issues.md`.
- Kontrollert repoet: brancher og PR-er (`gh`), issues, filer i roten, commits per måned og
  uke, forfattere, sporede filer (ingen `.env`, database, `node_modules` eller byggemapper),
  søk etter OpenRouter-nøkkelmønster i historikken (ingen treff), TODO/FIXME og
  utkommentert kode (ingen), og PR-er uten godkjenning.
- Kjørt alle tester på `main` (`952a23e`).

### Resultat
- Tester på `952a23e`, macOS: 945 backendtester, 52 modultester og 147 komponenttester
  bestod, og `npm run build` bestod.
- Anslag per kriterium: prosess A, funksjonalitet A, kvalitetssikring A, design B/A,
  kodekvalitet A/B, README A hvis ren-klone-testen går bra, ryddighet A/B.
- Funn:
  - Commits: september 14, oktober 61, november 754, desember 18 så langt. Bør forklares i
    refleksjonsrapporten (planlegging i september og oktober).
  - 13 av 44 merget PR-er har ingen registrert godkjenning på GitHub, blant dem PR #43.
  - Utdaterte åpne punkter hos Mithad og Kim, og issue #26 er åpen.
  - README har ingen skjermbilder. `tilbakemelding-product-brief.md` ligger i roten. Den
    interne vurderingen har mellomrom i filnavnet og en død lenke.
  - Refleksjonsrapporten har bare faktadelene. Seksjon 3–7 og de personlige refleksjonene
    gjenstår. Sensorveiledningen for del 2 finnes ikke i repoet, så rapporten er ikke
    vurdert mot kriterier.
- Rettet i `2d8caf5`:
  - `refleksjonsrapport.md`: 44 PR-er og 13 av 44 uten registrert godkjenning.
  - `refleksjonsrapport-stoffgrunnlag.md` §2.3 og §2.4: fire modelltester, ikke tre.
  - `vurderingsmatrise.md`: T4 merget i PR #44 (`f5a83f4`) i tabellen og under
    «Gjenstår», og testtallene fra 2026-12-02 lagt til.
- Lukket punktet om «tre modelltester» i `issues.md`.
- Slettet `docs/emne/foreløpige intern sensorvurdering 23-11-26.md` i `d426333`. Ragnhild
  bestemte at sensor ikke skal se en egenvurdering med karakter (4,80, A). Filen er skrevet
  av Kim. Funnene og rettelsene står allerede i vurderingsmatrisen, og ingen dokumenter
  lenket til den. Vurderingsmatrisen sier nå «den interne gjennomgangen 23.11». Filen
  finnes fortsatt i historikken (`7642ff5`, `4830213`).
- Lukket GitHub-issue #26 (Ragnhilds forslag om klikkbar brødsmulesti eller knapp tilbake
  til vaktoversikten) som «not planned», med kommentar om at det er utsatt til v2. Sjekket
  først at `Brodsmulesti.tsx` ikke har lenker, så forslaget er ikke gjort.
- Flyttet `tilbakemelding-product-brief.md` fra roten til `docs/emne/` i `d485126`
  (kriterium 7). Lenken i README og teksten i vurderingsmatrisen er oppdatert. Bare
  sesjonslogger nevner den gamle stien, og de er historikk og er ikke endret.
- Lagt inn to skjermbilder i README (kriterium 4 og 6): `docs/figurer/kandidatliste-4127.png`
  under beskrivelsen øverst og `docs/figurer/avveining-4127.png` i avsnittet om KI, begge
  med alternativtekst. Appen ble startet i demo-modus mot en midlertidig database i
  scratchpad (ikke `backend/turnushjelperen.db`), og Ragnhild tok bildene manuelt i
  nettleseren. Et forsøk på å ta dem automatisk med Playwright ble avbrutt, fordi det har
  feilet før. Det første bildet hadde lukket forklaring og ble supplert med et nytt der
  avveiningen er åpen.

### Åpne punkter
- Åpne punkter hos Mithad og Kim som ikke stemmer med sprintstatus. Ta det opp med dem.
- PR #43 mangler registrert gjennomgang.
- Sjekklisten for live KI og refleksjonsrapporten står allerede som åpne punkter og er ikke
  ført på nytt.

## 2026-12-04 kl. 08:28 — Ragnhild

### Oppgave
Sjekke om det åpne punktet om Mithads og Kims `issues.md` (ikke i samsvar med sprintstatus)
er løst etter siste `git pull`, og krysse det av hvis det er det.

### Plan
- Lest de åpne og avkryssede punktene i `.logs/mithad-kuduz/issues.md` og
  `.logs/kimsk81/issues.md` etter pull til `71c5c28`.
- Sammenholdt med punktene som var nevnt i mitt åpne punkt.

### Resultat
- Mithad har krysset av alle de nevnte punktene 2026-12-02 med kilde: PR #15 (`eecebd0`),
  PR #18 (`1d31ea7`), 5.1-vedtaket (AV-19, `e027554`), «Prøv igjen» (`1e66378`) og PR #30
  (`8210278`).
- Kim har krysset av punktet om nåstatus i beslutningsreferatet (§2/§13), med
  sluttkvittering i referatet §14.3 (2026-12-02).
- Punktet er krysset av i `issues.md`. Det trengs ikke tas opp med dem.
- Punktet om PR #43 er lukket etter Ragnhilds avgjørelse: PR-en er merget av Johannes
  2026-11-29. Den har fortsatt ingen kommentarer, så gjennomgangen er ikke registrert på PR-en.

### Åpne punkter
Ingen.
