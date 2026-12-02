# KI-logg: Skjelett og faktadeler i refleksjonsrapporten

Dato: 2026-12-02. Utført av: Ragnhild Sætren med Claude Code (Opus 5.5).

## Oppgave

Starte refleksjonsrapporten i `docs/emne/refleksjonsrapport.md`. Ragnhild valgte tre ting:
- Rapporten skrives i Markdown i repoet.
- Denne økten lager skjelettet og fyller ut faktadelene.
- Seksjon 7.4 får plass til alle fire medlemmene.

Refleksjoner, vurderinger og meninger skal skrives av gruppa. KI skal ikke skrive dem.

## Prompt

«Da kan vi begynne på refleksjonsrapporten». Svar på tre avklaringsspørsmål:
- Format: «Markdown i repoet».
- Første steg: «Skjelett + faktadeler».
- Seksjon 7.4: «Legg til en fjerde».

## Hva modellen leverte

- Rapportfila med malens struktur.
- Faktatekst i seksjon 1, 2.1, 2.2 (fordeling, regler og KI-verktøy), 2.3 og 2.4. Teksten er satt sammen fra `refleksjonsrapport-stoffgrunnlag.md`, `AGENTS.md`, `git log`, `gh pr list` og sprintstatus.
- Tallene er oppdatert fra 23.11 til utgangen av november:
  - 43 merget PR-er
  - 30 av 30 stories
  - 59 KI-logger
  - 945 backendtester, 52 modultester og 147 komponenttester i PR #44
- Seksjonene gruppa skal skrive, har et felt «Skrives av: ______» og en henvisning til stoffgrunnlaget.

## Hva som ble rettet og hvorfor

Modellen kontrollerte sine egne påstander mot repoet før commit og rettet fire av dem:
- **Gjennomgang av PR-er:** utkastet sa at et annet gruppemedlem gjennomgikk hver PR. `gh pr view` viser at 12 av 43 PR-er ble merget uten formell gjennomgang på GitHub, blant annet #1–#4. Teksten sier nå at PR-ene *skulle* gjennomgås, og oppgir tallet.
- **Antall modelltester:** utkastet sa «tre modelltester». Det var fire, slik AGENTS.md lister dem. Feilen kom fra stoffgrunnlaget.
- **Coaching path:** utkastet sa at hvert planleggingsdokument ble laget i coaching path, med memlog. Epics og stories har ingen memlog. Teksten gjelder nå bare brief, PRD, UX og arkitektur, som alle har «Coaching» i memloggen.
- **PR-tabellen:** stoffgrunnlagets tabell sluttet ved PR #39. PR #40–#44 er lagt til.

## Kvalitetssikring

- Påstandene er kontrollert mot:
  - `git log`: dato for KI-rutinen 23.09 (`98f3536`) og antall commits
  - `gh pr list`/`gh pr view`: eiere og gjennomganger
  - memlog-filene
  - sprintstatus
  - KI-loggene fra 26.–29.11: testtall
- Ingen refleksjonstekst er skrevet av KI. Utsagnet om at promptene fra september ikke ble lagret, er et faktum Ragnhild bekreftet i samme økt.
- Gruppa bør lese faktadelene før innlevering og rette det som er feil framstilt.
