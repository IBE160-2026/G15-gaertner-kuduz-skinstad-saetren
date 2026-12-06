# Refleksjonsrapport – Johannes' personlige refleksjon (7.4)

## 2026-12-06 kl. 14:22 — johagartnerHiMolde

### Oppgave
Johannes hentet siste endringer og fikk en overordnet gjennomgang av refleksjonsrapporten
og malen. Deretter skrev han sin personlige refleksjon direkte i §7.4 og ba Claude rette
rettskriving, omformulere svakt språk, strukturere teksten og bruke samme språk som resten
av rapporten. Til slutt ville han ha tilbakemelding på hvordan refleksjonen fremstår.

### Plan
- `git pull --ff-only` (`5a91aa4` → `ccdd648`), lese `docs/emne/refleksjonsrapport-mal.md`
  og `docs/emne/refleksjonsrapport.md`, telle ord og samle åpne punkter fra alle brukernes
  `issues.md`.
- Lese Johannes' tekst i §7.4 og redigere bare den. Innholdet og synspunktene beholdes,
  mens språket og strukturen legges tett på resten av rapporten: korte setninger, «emnet»,
  «PR-er», «GitHub», linjebrudd rundt 90 tegn.

### Resultat
- Overblikket: rapporten følger malen punkt for punkt, med to tillegg: fire medlemmer og
  §7.5 med svar på Bårds refleksjonsspørsmål. Den er på rundt 6950 ord uten
  arbeidsmerknader, mot malens 3000–5000. Gjenstående før innlevering står allerede i
  Kims `issues.md` (punktene datert 2026-12-04) og i Mithads (felt i §1 og §8).
- §7.4 Johannes er redigert i `docs/emne/refleksjonsrapport.md`. Bare hans avsnitt er
  endret (`git diff`). Endringen er ikke committet.
  - Teksten er delt i tre lærdommer med en innledningssetning («Her trekker jeg fram tre av
    dem»): menneskelig kontroll som flaskehals, egen rolle (fra å lese kode til overordnet
    styring) og grunnleggende forståelse av KI.
  - Rettskriving: «kvalitetsikrings» → «kvalitetssikring», «egnetlig» → «egentlig»,
    «github» → «GitHub», «kurset» → «emnet».
  - Meningsfeil rettet: «overså hverandres arbeid» betyr ‘ikke la merke til’. Det er
    endret til «så over».
  - Ufullstendig setning i tredje avsnitt («Kvaliteten på prompter, …») er gjort om til en
    kolonliste etter hovedsetningen. «Tenkekraft» er endret til «resonneringsnivå».
  - To tolkninger må Johannes bekrefte: «kontrollfunksjonen vi hadde» er skrevet som
    «kontrollen vi hadde bygd inn, med uavhengige gjennomgangsagenter», og «mindre,
    semantiske ting» er skrevet som «små språklige justeringer».
  - Lengden er rundt 350 ord. De andre personlige refleksjonene er på 250–330 ord.
- Tilbakemelding gitt i chat. Hovedpunktene: refleksjonen har en tydelig egen stemme og et
  synspunkt som skiller seg fra resten av rapporten (kost og nytte ved menneskelig
  gjennomgang). Den står i spenning med §4.2 (PR #16, der mennesker fant en feil tre
  agenter overså), med §7.1 og med Mithads refleksjon, og bør enten anerkjenne det eller
  nyansere påstanden om at agentkontrollen var bedre enn et gruppemedlem. Påstanden om
  «nesten en dobling» av arbeidsøktene er et anslag uten kilde.

- Andre runde (kl. 14:32), etter Johannes' svar på tilbakemeldingen:
  - Nyansering lagt inn: KI skriver og leser kode «langt raskere enn meg, og ofte mer
    grundig», og det menneskelige bidraget var å se helheten, med PR #16 (§4.2) som
    eksempel. Det svarer på spenningen mot §4.2, §7.1 og Mithads refleksjon.
  - Det åpne spørsmålet er besvart med Johannes' eget standpunkt: gjennomgangene var verdt
    tiden fordi dokumentasjonen vurderes direkte i en skoleoppgave, mens et profesjonelt
    miljø ville gjort gjennomgang, kontroll og testing på en annen måte.
  - Doblingen er begrunnet: én økt for implementering og minst én for gjennomgang per
    story. Svar til Johannes: «nesten doblet» er et rimelig anslag, ikke en måling. 13 av
    44 PR-er ble merget uten registrert gjennomgang, og noen gjennomganger tok flere økter.
  - Teksten er kortet til 335 ord (fra rundt 350) med de to tilleggene inkludert. Johannes
    godtok tolkningene implisitt ved å bygge videre på dem.

### Åpne punkter
- Ingen. (Bekreftelsen av tolkningene er lukket i andre runde.)
