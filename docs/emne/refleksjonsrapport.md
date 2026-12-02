<!--
Utkast startet 2026-12-02 av Ragnhild med Claude Code. Faktadelene (1, 2.1, 2.2 fordeling og
regler, 2.3 og 2.4) er satt sammen fra repoet med kilder. Alt som er vurdering, refleksjon
eller mening skrives av gruppa selv. Felter som «Skrives av: ______» viser hva som gjenstår.
Stoff og kilder: docs/emne/refleksjonsrapport-stoffgrunnlag.md. Mal: refleksjonsrapport-mal.md.
KI-logg: docs/ki-logg/2026-12-02-refleksjonsrapport-skjelett.md.
Fjern denne kommentaren før innlevering.
-->

# Refleksjonsrapport – Programmering med KI

## 1. Gruppeinformasjon

**Gruppenavn:** G15 – Turnushjelperen

**Gruppemedlemmer:**
- Johannes W. Gaertner – ______
- Mithad Kuduz – ______
- Kim O. Skinstad – ______
- Ragnhild Sætren – ______

**Dato:** ______

---

## 2. Utviklingsprosessen

### 2.1 Oversikt over prosjektet

Turnushjelperen er et beslutningsstøtteverktøy for en turnusansvarlig som må bemanne én
enkelt vakt på nytt, for eksempel ved sykdom. Hovedmålet er at turnusansvarlig raskt skal
se hvem som faktisk kan ta vakten, hvem som passer best, og hvorfor.

Appen gjør dette i tre lag:

1. **Harde regler** filtrerer bort kandidater som ikke kan ta vakten: manglende
   kompetanse, kolliderende vakt, brudd på 11-timersregelen og brudd på 35-timersregelen.
   Reglene bygger på arbeidsmiljøloven kapittel 10.
2. **En enkel rangeringsmodell** sorterer de gyldige kandidatene etter timebelastning,
   kostnad, ulempebelastning og ansattes egne preferanser.
3. **KI** tolker preferanser skrevet som fritekst og forklarer avveiningene mellom
   kandidatene.

Et grunnprinsipp fra starten var at KI aldri skal beregne harde regler, arbeidstid eller
kostnad, fordi slike resultater må kunne gjenskapes og etterprøves. KI får bare se
kandidater regelmotoren allerede har godkjent, og dette er dekket av egne tester. Appen
kan kjøres uten API-nøkkel i demo-modus.

### 2.2 Arbeidsmetodikk

**Fordeling av oppgaver.** Arbeidet ble delt opp i 30 stories i fem epics. Hver story
hadde én eier, og arbeidet ble som regel levert i en branch med en pull request (PR), som
et annet gruppemedlem skulle se over før den ble merget. Planleggingsdokumentene ble påbegynt slik:
produktbrief av Kim (16.09), PRD og UX av Mithad (26.09), arkitektur av Mithad (29.09) og
epics og stories av Ragnhild (29.09).

| Person | PR-er (story eller tema) |
|---|---|
| Johannes | 2 (modellvalg), 6 (skills-speiling i CI), 7 (1.3), 9 (CI), 13 (2.1), 14 (2.2), 16 (3.1), 20 (komponenttester), 29 (4.4), 32 (4.6), 43 og 44 (tiltak fra retrospektivet for epic 5) |
| Kim | 8 (1.4), 11 (1.6), 12 (PRD-samordning), 21 (arkitekturgjennomgang), 23 (3.2), 24 (4.7), 28 (4.3), 33 (5.1, «Prøv igjen»), 35 (5.3), 37 (5.4), 39 (5.5) |
| Mithad | 3 (1.1), 5 (1.2), 10 (1.5), 15 (2.3), 18 (PRD etter faglærers tilbakemelding), 19 (2.5), 30 (5.1), 31 (4.5), 34 (5.2), 38 (5.7) |
| Ragnhild | 1 (epics og stories), 4 (ulempebelastning og 4.7), 17 (2.4), 22 (2.6), 25 (4.1), 27 (4.2), 36 (5.6), 40 (linter og typesjekk), 41 (5.8), 42 (5.9) |

**Regler for samarbeidet.** Reglene ble skrevet inn i `AGENTS.md`, slik at både
gruppemedlemmene og KI-agentene fulgte dem:

- Små rettelser kan gå rett på `main`. Større endringer, og avgjørelser som binder resten
  av gruppa, går i branch med PR og gjennomgang.
- Gruppevedtak føres i et beslutningsreferat med ID-er (AV-, K-, OP- og KS-), slik at det
  i ettertid går an å se hvem som bestemte hva og hvorfor.
- Alle fører sesjonslogg i `.logs/<bruker>/` med en egen liste over åpne punkter.
- Kode generert av KI logges i `docs/ki-logg/` med oppgaven, prompten, hva modellen
  leverte, hva som ble rettet og hvordan resultatet ble kvalitetssikret.
- Tester kjøres automatisk på GitHub ved hver push. Rød test blokkerer ikke merge, men
  den som merger, tar ansvaret.

**Verktøy for samarbeid og hvordan det fungerte.**
GitHub (PR-er, gjennomgang og Actions), git og sesjonsloggene.

> Skrives av: ______. Fyll inn chat og møter utenom GitHub, og hvordan samarbeidet
> fungerte. Stoff: stoffgrunnlaget 2.2 og 3.2.

**Bruk av KI-verktøy i prosessen.**

- **Utviklingsverktøy:** Claude Code og Codex ble brukt side om side. Agentoppsettet
  (skills) ligger i begge formater, og en test kontrollerer at de er like.
- **Metode:** BMAD ble brukt både til planlegging (brief, PRD, UX, arkitektur, epics og
  stories) og til bygging (`bmad-build`).
- **Gjennomgang:** `bmad-build` kjøres med underagenter. Én agent samler konteksten, én
  implementerer, og tre egne agenter går gjennom koden uten å ha sett implementeringen.
  Gruppa vedtok dette i OP-04 (04.11).
- **Menneskelig kontroll:** PR-ene skulle gjennomgås av et annet gruppemedlem. Ikke
  alle har en formell gjennomgang registrert på GitHub. 13 av 44 merget uten, blant annet
  de tidligste.

> Skrives av: ______. Hvordan opplevde dere denne arbeidsformen? Stoff: stoffgrunnlaget 2.2.

### 2.3 Teknologi og verktøy

- **Frontend:** React og TypeScript med Vite. Testet med node:test, Vitest, Testing
  Library og jsdom.
- **Backend:** Python 3.12+ med FastAPI. Domenekjernen (regelmotor og rangering) er ren
  Python uten KI, og en arkitekturtest hindrer at den avhenger av resten av systemet.
- **Database:** SQLite via SQLAlchemy, med fiktive testdata.
- **KI i produktet:** OpenRouter med modellen `openai/gpt-6-luna`, valgt 16.10 etter fire
  modelltester. Før det var Claude Haiku 5.5 valgt.
- **KI i utviklingen:** Claude Code og Codex.
- **Andre verktøy:** BMAD (v6.12.0), VS Code, GitHub Actions, import-linter, ruff og
  nettleserkontroll med skjermbilder.

### 2.4 Utviklingsfaser

**Fase 1: Planlegging (september – midten av oktober)**

Hva vi gjorde:
- Planleggingen fulgte BMAD-rekkefølgen: produktbrief → PRD → UX → arkitektur → epics og
  stories. Alle dokumentene ligger i `_bmad-output/planning-artifacts/`.
- 14.10 ga et endringsforslag (BMAD «correct course») demo-modus, sensornøkkel og
  storyene 5.7–5.8.
- Modellen for KI i produktet ble valgt med fire tester 15.–16.10. Beslutningsreglene var
  bestemt før testene ble kjørt:
  1. Haiku alene
  2. Haiku sammenlignet med Luna, Mistral og Gemma
  3. Beslutningstest av Haiku mot Luna
  4. Robusthetstest av Luna mot fasiten i PRD-en
- Faglærer ga tilbakemelding på PRD-en 12.11, og PRD-en ble rettet i PR #18.

Hvordan vi brukte KI:
- Brief, PRD, UX og arkitektur ble laget i samtaler med en BMAD-agent i «coaching
  path». KI stilte spørsmål, og gruppemedlemmet tok valgene.
- Stegene og beslutningene i samtalene står i `.memlog.md` i mappen til hvert av disse
  dokumentene: hva som ble bestemt, hva som ble antatt, og hva som ble endret.
- Epics og stories ble laget med en annen BMAD-skill, som arbeider i faste steg og ikke
  fører memlog. Der står sporet i toppen av `epics.md` (fullførte steg og
  grunnlagsdokumenter), i commit-meldingen (`9e810ba`) og i PR #1.
- De ordrette promptene fra september ble ikke lagret. Fra 23.09 innførte vi en rutine
  for KI-dokumentasjon, og fra 15.10 har alt KI-arbeid en KI-logg med prompten.

> Skrives av: ______. Utfyllende om KI-bruken i planleggingen og hva dere lærte av at
> promptene mangler. Stoff: stoffgrunnlaget 2.4 og «Det som mangler i repoet».

**Fase 2: Utvikling (19.10 – desember)**

Hva vi gjorde:
- Utviklingen gikk epic for epic: 1 (oppsett, testdata, innlogging og vaktoversikt), 2
  (de fire harde reglene), 3 (godkjenning), 4 (rangering, kostnad, belastning og ulempe)
  og 5 (KI-tolkning og forklaring).
- Etter epic 5 holdt vi et retrospektiv og gjennomførte tiltakene T1–T4.

Hvordan vi brukte KI:
- Hver story fikk en spesifikasjon (`_bmad-output/implementation-artifacts/`). En
  KI-agent implementerte den, og tre andre KI-agenter gjennomgikk koden. Hva
  gjennomgangen fant, og hva som ble gjort med hvert funn, står i spesifikasjonens
  «Review Triage Log».
- Hver story med KI-generert kode har en KI-logg. Den viser oppgaven, prompten, hva
  modellen leverte, hva som ble rettet og hvordan resultatet ble kvalitetssikret.

| Status ved utgangen av november | Tall |
|---|---|
| Stories ferdige | 30 av 30 |
| PR-er merget | 44 |
| Commits på `main` | over 800 |
| KI-logger | 59 |
| Tester bestått 29.11 (PR #44) | 945 backendtester, 52 modultester og 147 komponenttester i frontend |

> Skrives av: ______. Utfyllende om utviklingsfasen. Eksempel på en hel prompt:
> `docs/ki-logg/2026-11-20-rangering-tolkede-preferanser.md`. Stoff: stoffgrunnlaget 2.4.

---

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer

> Skrives av: ______. Velg 2–3 fra kandidatene i stoffgrunnlaget 3.1. For hver:
> problem, løsning og KI sin rolle.

**Utfordring 1: ______**
- Problem:
- Løsning:
- KI sin rolle:

**Utfordring 2: ______**
- Problem:
- Løsning:
- KI sin rolle:

### 3.2 Samarbeidsutfordringer

> Skrives av: ______. Stoff: stoffgrunnlaget 3.2.

### 3.3 KI-spesifikke utfordringer

> Skrives av: ______. Stoff: stoffgrunnlaget 3.3.

---

## 4. Kritisk vurdering av KI sin påvirkning

> Hele seksjon 4 er gruppas vurdering. Stoffgrunnlaget 4 har eksempler og spørsmål.

### 4.1 Fordeler med KI-assistanse

> Skrives av: ______

**Effektivitet og produktivitet:**

**Læring og forståelse:**

**Kvalitet på koden:**

### 4.2 Begrensninger og ulemper

> Skrives av: ______

**Kvalitet og pålitelighet:**

**Avhengighet og forståelse:**

**Kreativitet og problemløsning:**

### 4.3 Sammenligning: Med og uten KI

> Skrives av: ______

### 4.4 Samlet vurdering

> Skrives av: ______

---

## 5. Etiske implikasjoner

> Hele seksjon 5 er gruppas vurdering. Stoffgrunnlaget 5 har eksempler.

### 5.1 Ansvar og eierskap

> Skrives av: ______

### 5.2 Transparens

> Skrives av: ______

### 5.3 Påvirkning på læring og kompetanse

> Skrives av: ______

### 5.4 Arbeidsmarkedet

> Skrives av: ______

### 5.5 Datasikkerhet og personvern

> Skrives av: ______. Stoffgrunnlaget 5.5 har fakta om hvilke data som ble delt med
> KI-tjenestene (fiktive testdata, API-nøkler holdt utenfor repoet).

---

## 6. Teknologiske implikasjoner

### 6.1 Kodekvalitet og vedlikehold

> Skrives av: ______. Stoff: stoffgrunnlaget 6.1, blant annet teknisk gjeld fra
> retrospektivet for epic 5.

### 6.2 Standarder og beste praksis

> Skrives av: ______. Stoff: stoffgrunnlaget 6.2.

### 6.3 Fremtidig utvikling

> Skrives av: ______

---

## 7. Konklusjon og læring

### 7.1 Viktigste lærdommer

> Skrives av: ______. 3–5 lærdommer. Kilder: stoffgrunnlaget 7.

1.
2.
3.

### 7.2 Hva ville dere gjort annerledes?

> Skrives av: ______

- Tekniske valg:
- Bruk av KI:
- Samarbeid og organisering:

### 7.3 Anbefalinger

> Skrives av: ______

### 7.4 Personlig refleksjon (individuelt)

**Johannes W. Gaertner:**

**Mithad Kuduz:**

**Kim O. Skinstad:**

**Ragnhild Sætren:**

### 7.5 Svar på faglærers refleksjonsspørsmål

Faglærer Bård Pettersen stilte to refleksjonsspørsmål i tilbakemeldingen på PRD-en 12.11
(§7 i `_bmad-output/planning-artifacts/prds/prd-ibe160-turnusprosjekt-2026-09-26/tilbakemelding-prd.md`).

**1. Taket på 300 Ulempepoeng bygger på regneeksempler (PRD §9). Hvordan kontrollerte
dere at eksemplene og skriptet stemte, og hva hadde dere gjort hvis en håndregning ga et
annet svar enn skriptet?**

> Skrives av: ______. Stoff: K-01 i beslutningsreferatet,
> `docs/ki-logg/2026-11-02-ab-3-ulempebelastning.md` og
> `scripts/ulempe_regneeksempler.py`.

**2. PRD-en har fått mange tillegg gjennom vedtak. Hvilke detaljer godtok dere fra
KI-forslag uten å kutte, og hvilke hører egentlig hjemme i testplan eller arkitektur?**

> Skrives av: ______. Stoff: PR #18 (PRD-rettingene etter tilbakemeldingen) og
> stoffgrunnlaget 7.

---

## 8. Vedlegg

- GitHub-repo: https://github.com/IBE160-2026/G15-gaertner-kuduz-skinstad-saetren
- Planleggingsdokumenter: `_bmad-output/planning-artifacts/`
- KI-logger: `docs/ki-logg/`
- Beslutningsreferat: `docs/beslutninger/avklaringspunkter.md`
- Skjermbilder: ______ (kandidater i stoffgrunnlaget 8)

---

**Ordantall:** ______ (forventet 3000–5000 ord)
