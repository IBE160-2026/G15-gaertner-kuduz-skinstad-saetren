# Utkast refleksjonsrapport

## 2026-12-02 kl. 17:38 — Mithad Kuduz

### Oppgave
Brukeren ba om å «gjøre vår del i refleksjonsrapporten». Stoffgrunnlaget
(`docs/emne/refleksjonsrapport-stoffgrunnlag.md`) og malen
(`docs/emne/refleksjonsrapport-mal.md`) fantes fra før (Ragnhild, 2026-11-23), men
ingen faktisk rapport var skrevet. Ragnhilds egen logg for stoffgrunnlaget sa
eksplisitt at «selve rapporten og refleksjonene skulle ikke skrives» av agenten —
det styrte hvordan denne oppgaven ble løst.

### Plan
- Oppdatere nøkkeltallene i stoffgrunnlaget mot dagens repo (2026-12-02, commit
  `eb63a42`/`1f91ab4`), siden stoffgrunnlaget er fra 23.11: commit-tall, PR-liste og
  -fordeling per person (`gh pr list`), stories (alle 30 `done` i
  `sprint-status.yaml`), backendtester (`pytest --collect-only -q`: 945), KI-logger
  (58 filer, `docs/ki-logg/`) og sesjonslogger per bruker.
- Skrive `docs/emne/refleksjonsrapport.md` strukturert etter malen:
  - De rent faktiske seksjonene (2.1–2.4, 3.1–3.3, 6.1–6.2, 8) fylt ut direkte fra
    stoffgrunnlaget og kildene i repoet, som sammenhengende tekst.
  - De subjektive seksjonene (4, 5, 6.3, 7, og 7.4 personlig refleksjon) latt stå med
    spørsmålene fra malen og faktagrunnlaget som støtte, men markert
    **[FYLL INN – gruppa]** i stedet for å bli besvart av agenten.
  - Lagt til et fjerde medlem i gruppeinfo (malen har bare plass til tre).
  - Beholdt stoffgrunnlagets liste over det som rett og slett ikke finnes i repoet
    (samarbeidsverktøy utenom GitHub, prompter fra planleggingen i september,
    tidsbruk) som egne FYLL INN-punkter i riktig seksjon, i stedet for en samlet
    liste til slutt.
- Committet direkte på `main`, i tråd med hvordan mal og stoffgrunnlag selv ble
  committet (`1dfcda8`, ingen PR) — samme sjanger dokument.

### Resultat
- Ny fil: `docs/emne/refleksjonsrapport.md`, committet i `1f91ab4`.
- Alle tall i dokumentet er kontrollert mot repoet 2026-12-02, ikke bare kopiert fra
  det eldre stoffgrunnlaget (som er fra 23.11 og nå er noe foreldet på akkurat disse
  tallene).
- Dokumentet er eksplisitt merket som utkast med en forklarende topptekst, slik at
  ingen leser det som gruppas ferdige refleksjon ved en feil.

### Åpne punkter
- Gruppa må fylle inn alle **[FYLL INN – gruppa]**-punktene i
  `docs/emne/refleksjonsrapport.md`, særlig seksjon 4, 5, 6.3, 7 og den individuelle
  refleksjonen i 7.4 (hver person skriver sin egen).
- Student-ID/e-post for alle fire medlemmer mangler i seksjon 1 (bevisst ikke gjettet
  av agenten).
- Promptene fra planleggingsfasen i september (før KI-loggene startet 15.10) og
  hvilke samarbeidsverktøy gruppa brukte utenom GitHub, finnes fortsatt ikke i repoet
  og må hentes fra andre kilder eller skrives fra hukommelse.
- Tidsbruk per person/fase er ikke dokumentert i repoet og må fylles inn av gruppa.
