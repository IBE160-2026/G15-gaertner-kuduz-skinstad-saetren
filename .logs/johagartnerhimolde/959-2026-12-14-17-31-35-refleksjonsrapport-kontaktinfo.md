# Refleksjonsrapport: kontaktinfo i siste versjon

## 2026-12-14 kl. 17:31 — johagartnerHiMolde

### Oppgave
Johannes ba om å hente de siste endringene og få en gjennomgang av dem. Deretter ba han om å
legge inn kandidatnummer og e-post for Johannes, Mithad og Kim i siste versjon av
refleksjonsrapporten.

### Plan
- `git pull --ff-only` (43 commits, `a05b77f..fbdc0f9`) og gjennomgang av commitene.
- Siste versjon av rapporten er `docs/emne/refleksjonsrapport_REV01.md` (Kim, `fbdc0f9`,
  2026-12-13). Seksjon 1 fylt ut der etter mønsteret Mithad brukte i originalen.

### Resultat
- Gjennomgang av innkomne endringer. Viktigst for Johannes: AV-21 om å levere nøkkelen er
  bortfalt etter beskjed fra faglærer 2026-12-09 (`b036177`). Ingen nøkkel sendes til sensor.
- `docs/emne/refleksjonsrapport_REV01.md` §1:
  - Johannes W. Gärtner – kandidatnr. 26, johannes.w.gaertner@himolde.no
    (tidligere «Johannes W. Gaertner»; skrivemåten med ä er valgt av Johannes)
  - Mithad Kuduz – kandidatnr. 90, Mithad.kuduz@himolde.no
  - Kim O. Skinstad – kandidatnr. 81, kim.o.skinstad@himolde.no
  - Ragnhild Sætren – kandidatnr. 106, Ragnhild.saetren@himolde.no (oppgitt av Johannes;
    originalen hadde ingen info om henne)
- Originalen `refleksjonsrapport.md` er ikke endret og har bare Mithads info. Rapporten er
  committet i `6ff982c` og pushet.
- Gjennomgang av REV01 med Johannes. Funn: navnet var stavet ulikt i §1 og §7.4,
  §7.4 er omformulert av Kim, ordtallet ligger på grensen (oppgitt 5 005, malen sier
  3 000–5 000), datoen manglet, og tallene er fra 29.–30.11. Johannes står for
  formuleringene i §7.4 og tok ordtallet og tallgrunnlaget til etterretning.
- Overskriften i §7.4 er endret til «Johannes W. Gärtner», og datoen er satt til 14.12.2026.
- §2.4 fase 1: setningen om K-05-kontrollen er fjernet. Påstanden om at manglende prompter
  gjør det vanskeligere å se veien til valgene, er sporet til Ragnhilds gruppetekst
  (`3bdb2c4`, 02.12). Den hadde nyansen «Beslutningene er dokumentert i memlog-filene», som
  falt bort i REV01. Nyansen er satt inn igjen: «Beslutningene er dokumentert, men promptene
  fra september mangler, så det er vanskeligere å se hvordan vi kom fram til valgene og hva
  KI bidro med.» Ingen konkret episode der beslutningsgrunnlag ikke ble funnet, er
  dokumentert. Påstanden er Ragnhilds erfaring. Ordtallet er justert fra 5 005 til 4 989
  (−16 ord, telt med mellomrom som skille).
- Setningen «Beslutningsspor finnes i dokumentene og loggene …» er fjernet fordi den
  overlappet med den nye setningen. Ordtallet er nå 4 974 (−15).
- §4.1 «Effektivitet og produktivitet»: tallene er kontrollert (30 stories `done` i
  `4830213`, 43 PR-er merget før 01.12 ifølge GitHub, 945/52/147 tester i
  `2026-11-29-retro-5-t4.md`). Opptellingen sa likevel ikke noe om effektivitet. Ragnhilds
  tekst (`3bdb2c4`) hadde «på omtrent seks uker», som falt bort i en senere revisjon.
  Avsnittet er skrevet om: tiden er satt inn igjen, tellingene og «Enkelte
  innleveringsoppgaver gjensto» er fjernet, og avsnittet sier at en del av gevinsten gikk
  med til gjennomgang og dokumentasjon. Til «Kvalitet på koden» er det lagt til at over
  1 100 tester sier mer om omfang enn kvalitet, og at mutasjonene viser at testene fanger
  feil. Johannes støtter begge vurderingene. Ordtallet er nå 4 980 (+6).
- Johannes leste «men en del av gevinsten gikk med til gjennomgang og dokumentasjon» som
  negativt ladet. Han mener KI gjør grundigere dokumentasjon mulig, og at det styrker
  kvaliteten. Motargumentet var at uten forbeholdet blir 4.1 ensidig og motsier §7.4,
  §6.3 og §7.5. Løsningen ble å snu poenget fra tap til gjenbruk: «Tiden vi sparte, brukte vi
  blant annet på gjennomgang og dokumentasjon, som styrket kvaliteten og sporbarheten.»
  Ordtallet er nå 4 985 (+5).
- §5.3, siste avsnitt, er vurdert kritisk fra sensors ståsted. Teksten kommer fra Ragnhild
  (`0b31635`) og er strammet inn i REV01. Funn: «Man trenger ikke forstå hver kodelinje»
  motsier Mithads §7.4. «Vi har derfor bedt om forklaringer» får det til å se ut som
  risikoen var håndtert. Spørsmålet i malen om fremtidig kompetanse var ikke besvart. «det
  var ikke målet» kunne virke avvisende. Merknaden i originalen om læringen til dem med
  programmeringsbakgrunn ble aldri fulgt opp. Etter to forslag fra Claude skrev Johannes
  sin egen versjon, som er lagt inn uendret. Ordtallet er nå 4 965 (−20).
- §5.5, siste avsnitt, er vurdert kritisk. Setningene om at ingen nøkler leveres og at sensor
  lager sin egen nøkkel, kommer fra Ragnhild (`0b31635`, `b036177`). De var
  leveringsinformasjon som allerede står i README, og svarte ikke på malens spørsmål om hvordan
  man bør tenke på sikkerhet med KI. De er erstattet med Claudes forslag, godkjent av Johannes:
  agenten kan selv lese nøkkelen, AGENTS.md forbyr å lese `.env` (`4623dee`), CI får aldri
  nøkkelen (`89cfee4`), og regelen er en instruks, ikke en teknisk sperre (kontrollert i
  `.claude/settings.json`). Committet i `bf1317d`. Ordtallet er nå 4 988 (+23).
- §6.3: Johannes spurte om å spisse avsnittet mot teorien om kontekstvindu og tenkeinnsats.
  Claude fant støtte for kontekstvinduet (handoff-notatet 14.11, T8 i retroen for epic 5),
  men ingen dokumentert begrunnelse for at resonnering er slått av for Luna, og ingen
  målinger av tenkeinnsats. Johannes valgte å la avsnittet stå på grunn av ordgrensen.
- §7.1 er vurdert mot originalen. Punkt 4 om «det først ulagrede beregningsskriptet» er
  omformulert, slik at skriptet bak taket på 300 Ulempepoeng er navngitt som i originalen.
  Punkt 5 om fagkunnskap sier nå hva den gjorde mulig, ikke bare at den «var nyttig».
  Punkt 1–3 står uendret. Committet i `e94c1ec`. Ordtallet er nå 4 995 (+7).
- Kapittel 8 (vedlegg med lenker) og ordtallslinjen er fjernet etter Johannes' valg. Rapporten
  leveres i Wiseflow, sensor har tilgang til repoet, og kapittelet er valgfritt i malen.
  Lenkene i REV01 var fullstendige GitHub-adresser, ikke mappestier, og ville ha virket. Uten
  dem står tallene i §2.3 og §4.1 uten direkte kildelenke, men datoene i teksten gjør dem
  sporbare. Brødteksten i seksjon 2–7 er uendret og har 4 995 ord. Committet i `50bbaf7`.

### Åpne punkter
Ingen. Gruppa samordner den siste gjennomgangen av rapporten i chat i kveld 14.12, så det
trengs ingen egne punkter for gjennomlesing eller for valget av versjon (Johannes).
