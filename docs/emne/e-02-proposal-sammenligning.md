# E-02: sammenligning med godkjent proposal

**Oppfølging 2026-12-14:** Endringene frem til
`076b95975f3eca70c64a21d599986a11bd916ce5` er vurdert mot appkontrollen
13.12: appkode, avhengigheter og installasjon er uendret. Endringene består av
dokumentasjon, logger og én komponenttest som er kontrollert separat 13.12.
Ingen ny appkontroll ble utført. Se [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md)
for nøkkel- og filkontrollen på samme commit. Senere endringer må vurderes etter
kriteriene nedenfor.

**Oppfølging 2026-12-14, kveld:** Etter `076b959` er appkode og avhengigheter uendret.
`12f7dad` endret installasjonsstegene i README, fordi API-nøkkelen nå settes før backend
startes. Endringen er prøvd fra en lokal ren kopi av `ca5a0d1` med demo og live KI
([sesjonslogg](../../.logs/kimsk81/951-2026-12-14-21-17-23-sensorproeve-ren-kopi.md)).
De senere README-commitene endrer bare tekst. Detaljene står i
[vurderingsmatrisen](vurderingsmatrise.md).

**Kontroll 2026-12-13, Codex for Kimsk81.** Godkjent proposal er lest direkte fra
`ee6d79833967ad0d6638aca9476ff46cf762a2b2:product-brief.md` (E-02 i
[beslutningsreferatet](../beslutninger/avklaringspunkter.md)). Appversjonen som er
kontrollert er `e6c364e730995306d3103d7fa8b7f27b69a02ee8`. Senere commits
`27c3f69`, `8c940b0` og `8933ebf` endrer bare kontrollkvitteringer og sesjonslogg.
En senere endring retter også en komponenttest; den ble kontrollert separat med
frontendtester og bygg ([sesjonslogg](../../.logs/kimsk81/955-2026-12-13-20-30-34-tidslop-godkjenningssti.md)).
Senere dokumentasjonscommits krever ikke ny appkontroll med mindre appkode,
avhengigheter, installasjon eller prøvde flyter endres. Sensor vurderer likevel siste
commit på main før fristen, ikke nødvendigvis denne appcommiten.

[Ren-klone- og livebevis](../innlevering/sjekkliste-live-ki.md#før-innlevering)
og [liveprøvens logg](../../.logs/kimsk81/957-2026-12-13-17-49-00-liveprove-ved-innlevering.md)
beskriver hva som faktisk ble observert. Automatiske tester er et annet bevis enn en
manuell prøve, og åpne kontroller er ikke regnet som bestått.

| Løfte | Konklusjon og bevis 13.12 |
| --- | --- |
| Fiktiv eksisterende turnus med 20–30 ansatte | Oppfylt: README-oppsettet ga 25 ansatte; se [testdata](../../backend/tester/lagring/test_testdata.py) og ren-klone-prøven. |
| Velge én eksisterende vakt | Oppfylt: #4127 ble valgt i ren klone; vaktvalg er levert i story 1.5–1.6. |
| Alle som bryter en implementert hard regel filtreres i definerte testscenarioer | Oppfylt innenfor fire definerte prototyperegler (AV-04), ikke en generell lovgaranti. Se [regeltestene](../../backend/tester/regelmotor/) og [fasitbeslutningene](../beslutninger/avklaringspunkter.md). |
| Utelukkede anbefales aldri av KI | Oppfylt innenfor testet kontrakt: [lekkasjetestene](../../backend/tester/api/test_lekkasjeinvariant.py) prøver både demo og live-adapter med falsk transport. |
| Kort rangert liste | Oppfylt: fem vises først, flere kan vises (AV-15); #4127 ble prøvd i klonen. |
| Begrunnelse, opp/ned, kostnad og preferanser | Oppfylt: rangering og faktakontrollerte avveininger er levert i story 4.4 og 5.3; både demo- og liveforklaring ble observert på #4127. Reserve er tydelig merket når KI feiler (P-06). |
| Samme strukturerte input gir samme regler og kostnad | Oppfylt som deterministisk domenelogikk med grensetester, ikke som påstand om deterministiske KI-svar. Se [regeltestene](../../backend/tester/regelmotor/) og K-03/AV-05. |
| Billigste er ikke alltid øverst | Oppfylt i definerte scenarioer; se [rangeringstestene](../../backend/tester/regelmotor/test_rangering.py) og KS-02/AV-12. |
| KI tolker definerte preferanser og forklarer | Oppfylt: liveprøven registrerte 19 Luna-tolkninger og forklaring; redigering ga ny tolkning og rangering. Demo er forhåndsgenerert og merket. |
| Mennesket velger og godkjenner | Oppfylt: Mette ble valgt og godkjent for #4127; lagringen ble lest tilbake i prøvebasen. P-09 krever ny kontroll ved endret grunnlag. |
| Enkel innlogging | Oppfylt: README-oppsettet og innlogging i ren klone ga tilgang til flyten; se [sesjonstestene](../../backend/tester/api/). |

## Konkretiseringer og begrensninger

AV-04 velger fire harde regler; AV-06 definerer tilgjengelighet i demoperioden;
P-01/P-02 definerer forenklet merkostnad og kalenderuker; AV-11 fastsetter vekter
og ulempetak; P-06/P-07 regulerer faktakontroll og sammenligningsgrunnlag. AV-03/AV-09
avgrenser startuke og historikk. Dette konkretiserer proposalens brede modell, og er
ikke full lov-, tariff- eller lønnsberegning. Mobil og nettbrett er v2 (AV-17),
historisk lagring av forklaringen er ikke et v1-krav (P-12), og automatiske
beslutninger, ekte persondata og integrasjoner var uttrykkelig utenfor proposal.
Behovssamtalen er ett lokalt signal, ikke bred validering (AV-24). Ingen planlagt
story er utelatt. Ingen ubegrunnet manglende proposal-funksjon er identifisert;
dette fjerner ikke restpunktene i kontrollen nedenfor.

E-02 og den avtalte samlede leveringskontrollen er fullført 13.12. T2 og
godkjenningsflatens T4 ble fremkalt med kontrollert tidsstyring mot ekte
demo-backend, ikke ved observert naturlig timing. Metode og resultat for hver
delkontroll står i [sjekklisten](../innlevering/sjekkliste-live-ki.md).
