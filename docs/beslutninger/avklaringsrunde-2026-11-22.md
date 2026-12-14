# Fire gruppevalg – avklaringsrunde 22.11.2026

**Gjeldende status 2026-12-14:** Nøkkelleveransen i AV-21 bortfalt 09.12 etter
faglærers krav. Sensor lager sin egen OpenRouter-nøkkel; gruppa skal ikke levere
eller bytte en nøkkel for sensor. Ren klone med demo og live og nøkkelsøk er
kontrollert 13.12. Se [beslutningsreferatet §14](avklaringspunkter.md#14-statuskontroll-2026-11-29)
og [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md) for omfang og
eventuell oppfølging av senere endringer. Statusen nedenfor viser situasjonen 04.12.

## Oppdatert status 04.12.2026

Dette dokumentet bevarer forslagene og Kims svar fra 22.11. Nyere gjennomføring og
gruppevedtak er ført nedenfor. **Alle fire opprinnelige gruppevalg er avklart.**
Kim bekreftet 04.12 på vegne av gruppa at eksakte versjonslåser videreføres (AV-23).
Gjennomføringen av innleveringsoppgavene gjenstår fortsatt.

| Punkt | Status 04.12 | Grunnlag og videre oppfølging |
| --- | --- | --- |
| 1. Nattevakters sluttdato | Avklart 22.11 | Startdato beholdes i v1, samlet sluttdatoendring er v2. Se [referatet §11](avklaringspunkter.md#2026-11-22--nattevakters-dato-i-v1). AV-02s klokkeslett og KS-03s faktiske varighet gjelder fortsatt. |
| 2. Eksakte versjonslåser | Vedtatt 04.12; lukket (AV-23) | Kim O. Skinstad bekreftet på vegne av gruppa: «ja, faste versjoner». Eksakte låser videreføres i sporede filer; oppdateringer gjøres kontrollert med relevante tester, bygg og CI på støttede versjoner. Ingen pakkeoppdatering kreves nå. Vedtaket er ført i [referatet §11](avklaringspunkter.md#2026-12-04--versjonslåser-og-behovsbevis-avklart-av-23av-24) og tiltaket er lukket i [sprintstatus](../../_bmad-output/implementation-artifacts/sprint-status.yaml). |
| 3. Story 5.9 / P-10B | Levert 28.11 | Forslaget om utsettelse ble ikke vedtatt. Preferanseredigering ble godkjent av Johannes på vegne av gruppa og merget i PR #42 (`c6817df`). Se [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-9-redigere-preferansetekst.md) og [KI-loggen med rettinger og A–B–A-kontroll](../ki-logg/2026-11-26-story-5-9-redigere-preferansetekst.md). |
| 4. Sensornøkkel, ansvar og kreditt | Avklart 28.11, levering gjenstår | AV-21 valgte den felles utviklingsnøkkelen med egen kredittgrense, med Johannes som eier og ansvarlig for levering og bytte etter sensur. Anbefalingen nedenfor om en egen sensornøkkel ble ikke vedtatt. Se [AV-21](avklaringspunkter.md#2026-11-28--sensor-bruker-utviklingsnøkkelen-av-21-åb-8-story-58) og [innleveringssjekklisten](../innlevering/sjekkliste-live-ki.md). |

Nøkkelvalget er lukket; nøkkellevering, historikksjekk, ren klone med demo/live,
stopp av utviklingsbruk og bytte etter sensur gjenstår. Story 5.8 står `done` etter
AV-22, med innleveringsoppgavene skilt ut. Samlet gjennomføringsstatus og øvrige
rester står i [referatet §14](avklaringspunkter.md#14-statuskontroll-2026-11-29).

## Opprinnelig forslag 22.11.2026

Forslag til én samlet avklaringsrunde 22.11.2026. Punkt 1 er godkjent av Kim;
punkt 2–4 står fortsatt som forslag.
Hele gruppa er beslutningseier for sensoropplegget (AV-16/ÅB-8). Kim kan føre
gruppas svar når fullmakten eller enigheten er bekreftet. Ingen nøkkel, betaling
eller kontoendring utføres som del av denne dokumentasjonen.

| Valg | Anbefaling og konsekvens | Konkret vedtakstekst til godkjenning |
| --- | --- | --- |
| Nattevakters sluttdato | Behold startdato som v1-konvensjon og utsett en samlet endring til v2. Det bevarer konsistens mellom flatene og unngår en ny UI-endring før levering. Nattskift går fortsatt over midnatt; faktisk varighet beregnes som før. | «Gruppa viderefører startdato på vaktflatene i v1. Visning av sluttdato for nattevakter utsettes til én samlet UX-endring på alle relevante flater i v2. AV-02s klokkeslett og faktisk varighet etter KS-03 endres ikke.» |
| Eksakte versjonslåser | Viderefør dagens eksakte låser, og oppdater kontrollert med tester på støttede versjoner. Det gjør oppsettet reproduserbart, men krever aktivt vedlikehold ved versjonsdrift. Ingen nye gamle versjonstall kopieres inn som varig fasit. | «Gruppa viderefører eksakte avhengighetslåser i sporede manifest-/lås-/requirements-filer. Oppdateringer gjøres som vanlig vedlikehold med relevante tester og bygg på støttede minsteversjoner og CI-versjoner.» |
| Story 5.9 | Dokumenter utsettelse til etter v1-innlevering, og prioriter 5.4–5.8, ekstern P-13 og leveringskontroll. Kjerneflyten beholder faste preferanser. Ved senere redigering må A–B–A, ugyldiggjøring og ny rangering testes. | «Gruppa utsetter story 5.9 (P-10B) til etter v1-innleveringen. Faste preferanser i seeddata er v1-omfang. P-10B er ikke forkastet; teksten, tilgangskontroll, ugyldiggjøring, A–B–A og ny rangering leveres samlet senere.» |
| Sensornøkkel, ansvar og kreditt | Bruk en egen sensornøkkel med avgrenset forbruk og én navngitt eier; beløpet fastsettes fra målt bruk ved innleveringsversjonen. En konkret innbetaling kan ikke anbefales fra testene her, som brukte falsk transport. Gruppa må oppgi eier, betaler og beløp før punktet kan lukkes. | «Gruppa velger en egen sensornøkkel for live-kjøring i 5.8. Nøkkeleier: [navn]. Betalingsansvarlig: [navn/fordeling]. Før levering måles kostnad for én full sensorøkt på innleveringsversjonen. Tilgjengelig kreditt: [beløp/valuta], valgt for [antall] slike økter med [margin]. Forbrukstak og prøvekjøring dokumenteres uten nøkkelverdien i repoet. Nøkkelen deles sikkert med sensor.» |

For sensoropplegget må målingen ta med preferansetolkning fra en ren database,
forklaringer, planlagt antall sensorøkter og eventuelle nye forsøk. Manglende
forbrukstall er ukjent kostnad, ikke null. Se [testveiledningen](../modelltest-openrouter.md)
og AV-16/ÅB-8 i [referatet](avklaringspunkter.md#13-målbare-prd-mål-og-beslutningseiere-2026-11-13).

## Svar

**Historiske svar fra 22.11.2026.** Punktene nedenfor gjengir status da svarene ble
gitt. Senere avklaringer og gjennomføring står i tabellen øverst.

Kim svarte 22.11: «1 ok 2 avvent til gruppeavgjørelse 3. Holdes åpen foreløpig
4. Holdes åpen foreløpig».

- Punkt 1: startdato beholdes i v1, samlet sluttdatoendring utsettes til v2.
  Godkjent av Kim i denne avklaringsrunden; ført i referatet og Kims punktliste.
- Punkt 2: avventer uttrykkelig gruppeavgjørelse; ingen generell låsepolicy vedtatt her.
- Punkt 3: fortsatt åpen. Forslaget om utsettelse er ikke vedtatt; 5.9 står i backlog.
- Punkt 4: fortsatt åpen. Ingen eier, betalingsforpliktelse eller kreditt er fastsatt.
