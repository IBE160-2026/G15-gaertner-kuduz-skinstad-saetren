# Refleksjonsrapport: skjelett og faktadeler

## 2026-12-02 kl. 10:24 — Ragnhild

### Oppgave
Ragnhild ville begynne på refleksjonsrapporten. Hun valgte:
- Markdown i repoet.
- Første steg er skjelett og faktadeler.
- Seksjon 7.4 får plass til alle fire medlemmene.

Refleksjonene skal skrives av gruppa, ikke av KI.

### Plan
- Lese malen, stoffgrunnlaget og sensorveiledningen.
- Hente oppdaterte tall fra git, GitHub og sprintstatus.
- Skrive faktadelene med kilder og la refleksjonsseksjonene stå tomme med felt for hvem som skriver.
- Kontrollere påstandene mot repoet før commit.

### Resultat
- **Ny fil:** [refleksjonsrapport.md](../../docs/emne/refleksjonsrapport.md).
  - Utfylt: seksjon 1, 2.1, 2.2 (fordeling og regler), 2.3 og 2.4.
  - Står tomme med «Skrives av: ______»: seksjon 3–7 og deler av 2.2 og 2.4.
- **Kontroll mot repoet:** fire påstander ble rettet. Detaljene står i [KI-loggen](../../docs/ki-logg/2026-12-02-refleksjonsrapport-skjelett.md).
  - 12 av 43 PR-er er merget uten formell gjennomgang på GitHub.
  - Det var fire modelltester, ikke tre. Feilen sto også i stoffgrunnlaget.
  - Bare brief, PRD, UX og arkitektur har memlog. Skillen `bmad-create-epics-and-stories` fører ikke memlog. Rapporten viser nå til sporet for epics: `stepsCompleted` i `epics.md`, `9e810ba` og PR #1.
  - PR #40–#44 er lagt til i PR-tabellen.
- **Sjekklisten for innlevering:** punktet om refleksjonsrapporten peker nå på fila. Ved push ble det konflikt med Johannes' omskriving av sjekklisten samme dag. Begge versjonene er tatt med: hans tillegg om Bårds spørsmål og de gamle tallene, og henvisningen til rapportfila.
- **Ny seksjon 7.5 i rapporten:** «Svar på faglærers refleksjonsspørsmål». Den har Bårds to spørsmål ordrett, et felt for hvem som skriver, og kilder: K-01, KI-loggen for ÅB-3, `scripts/ulempe_regneeksempler.py` og PR #18. Den er lagt etter 7.4, slik at nummereringen i malen er uendret.
- **KI-logg:** `docs/ki-logg/2026-12-02-refleksjonsrapport-skjelett.md`.

### Åpne punkter
- Gruppa fordeler seksjonene i refleksjonsrapporten (feltene «Skrives av: ______»), og hver skriver sin personlige refleksjon i 7.4.
- Gruppa leser faktadelene i refleksjonsrapporten og retter det som er feil framstilt.
- `refleksjonsrapport-stoffgrunnlag.md` sier «tre modelltester» (2.3), men lister fire. Rett det, eller la det stå, siden det er et arbeidsdokument.
