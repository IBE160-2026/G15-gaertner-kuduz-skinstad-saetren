# Oppdatert avhengighetsfigur

## Oppgave og prompt

Kim ba om å oppdatere `docs/figurer/epics-stories-avhengigheter.svg` før alle lokale endringer pushes. Codex brukte gjeldende sprintstatus, AV-21/22 og den dokumenterte lukkingen av P-13 som grunnlag.

## Leveranse og rettinger

Fem ruter hadde foreldet gul status: 4.6, 5.5, 5.7, 5.8 og 5.9. Alle 30 stories er nå grønne. Tittelfeltet oppgir kontrolldato og skiller ferdige stories fra innleveringskontrollene i 5.8. Merknadene viser at P-13 er lukket og sensornøkkelen valgt, mens leveringen gjenstår.

Den første epic-boksen dekket andre linje i tegnforklaringen. Diagramdelen er flyttet 60 enheter ned og lerretet utvidet tilsvarende. Visuell kontroll avdekket også fire eksisterende pilruter som gikk over etiketter; disse er flyttet rundt rutene. Diagrammet beholder de samme forbindelsene. Ingen synkroniseringskode eller CI-kontroll er gjeninnført; brukeren fjernet den ordningen 22.11.

## Kvalitetssikring

En engangskontroll med standardbibliotekets XML-parser godtok SVG-en. Den sammenlignet alle 30 unike story-ID-er og statusklasser med `sprint-status.yaml`: alle er `done`. Antall forbindelser og rekkefølgen på farge-/linjeklassene er beholdt; fire pilgeometrier er endret.

Figuren ble rendret to ganger i skjult Chrome ved 1800 × 1990 px og bildene inspisert. Etter rettingen er tegnforklaringen synlig, de endrede merknadene passer i rutene og de fire pilrutene går utenom etikettene. Playwrights navigasjon og skjermbilde ga tidsavbrudd; lokal Chrome-rendering ble derfor brukt. `git diff --check` bestod. Ingen applikasjonskode er endret, og ingen apptester eller live KI-kall er kjørt for figurendringen.
