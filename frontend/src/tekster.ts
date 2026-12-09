// All brukertekst i frontend (UX-DR23). Feiltekster slås opp på API-ets `kode`;
// `melding` fra API-et vises aldri (AD-4).

// Hardt mellomrom mellom tall og enhet, så «2 t» ikke brytes til «2» og «t» på hver
// sin linje i smale celler. Ser ut som et vanlig mellomrom.
export const NBSP = "\u00a0";

export const FEILTEKSTER: Readonly<Record<string, string>> = {
  feil_innlogging: "Feil brukernavn eller passord",
  mangler_sesjon: "Du er ikke innlogget.",
  ugyldig_foresporsel: "Forespørselen ble avvist. Last siden på nytt.",
  ikke_funnet: "Fant ikke det du ba om.",
  metode_ikke_tillatt: "Forespørselen ble avvist. Last siden på nytt.",
  intern_feil: "Feil på serveren. Er testdataene lastet? Se README.",
  endret_grunnlag: "Grunnlaget er endret. Se de oppdaterte opplysningene før du godkjenner på nytt.",
  ugyldig_kandidat: "Kandidaten kan ikke godkjennes for denne vakten.",
  ki_utilgjengelig: "Preferansetolkning er ikke tilgjengelig nå.",
  tolkning_paagar: "Preferansen tolkes allerede. Prøv igjen om litt.",
  ikke_feilet: "Preferansen er endret. Last kandidatene på nytt.",
  allerede_bemannet: "Vakten er allerede bemannet.",
};

export const RESERVETEKST = "Noe gikk galt. Prøv igjen.";
export const INGEN_KONTAKT = "Får ikke kontakt med serveren.";

export function feiltekst(kode: string): string {
  return Object.hasOwn(FEILTEKSTER, kode) ? FEILTEKSTER[kode] : RESERVETEKST;
}

export const TEKSTER = {
  merkevare: "TURNUSHJELPEREN",
  demoModus: "Demo-modus",
  ikkeInnlogget: "Ikke innlogget",
  loggUt: "Logg ut",
  sesjonUtlopt: "Sesjonen er utløpt. Logg inn på nytt.",
  utloggingFeilet: "Fikk ikke bekreftet utloggingen. Prøv igjen.",
  provIgjen: "Prøv igjen",
  sideIkkeFunnet: "Fant ikke siden.",
  innlogget: (navn: string, avdeling: string) =>
    `Innlogget: ${navn} (turnusansvarlig) · Avdeling ${avdeling}`,

  loggInn: {
    overskrift: "Logg inn",
    undertekst: "Beslutningsstøtte for gjenbemanning av vakter. Kun for turnusansvarlig.",
    brukernavn: "Brukernavn",
    passord: "Passord",
    knapp: "Logg inn",
    rollenotat: {
      etikett: "Én rolle:",
      foer: " Turnushjelperen har i denne versjonen kun tilgang for ",
      rolle: "turnusansvarlig",
      etter: ". Ansatte logger ikke inn her og registrerer ikke egne preferanser selv.",
    },
    registrering: "Ingen selvbetjent registrering eller passordgjenoppretting i denne versjonen.",
  },

  // Hvilket passord som gjelder, fra GET /api/innloggingsinfo. Selve passordet
  // vises aldri.
  passordvarianter: {
    tilfeldig: {
      tag: "Testpassord",
      meta: "Laget tilfeldig av testdatakommandoen og står i terminalen.",
    },
    personlig: {
      tag: "Personlig passord",
      meta: "Valgt med TURNUSHJELPEREN_PASSORD.",
    },
    ingen: {
      tag: "Ingen bruker",
      meta: "Last testdataene først, se README.",
    },
  },

  // Vaktvalg (story 1.5, UX-DR5, UX-DR6, UX-DR23).
  vaktvalg: {
    overskrift: "Vaktvalg",
    laster: "Henter vaktene …",
    kreverHandling: "Krever handling",
    ingenKreverHandling: "Ingen vakter krever handling nå",
    bemannet: "Øvrige vakter denne perioden — bemannet",
    ingenBemannet: "Ingen bemannede vakter i perioden",
    godkjent: (navn: string, vaktnummer: number) => `${navn} er godkjent for vakt #${vaktnummer}. Vakten er bemannet.`,
    velgVakt: "Velg vakt — finn erstatter →",
    statusBemannet: "Bemannet",
    kolonner: { vakt: "Vakt", dato: "Dato", tid: "Tid", ansatt: "Ansatt", status: "Status" },
    vaktoverskrift: (nr: number, vakttype: string, avdeling: string) =>
      `Vakt #${nr} — ${vakttype}, ${avdeling}`,
    vaktnummer: (nr: number) => `#${nr}`,
    ansattMeta: (stilling: string, ansiennitet: number) => `${stilling} · ${ansiennitet}${NBSP}år ansiennitet`,
    fotnote: (oppdatert: string, antall: number) =>
      `Turnus oppdatert ${oppdatert} · ${antall} ansatte totalt i avdelingen`,
  },

  kandidatflate: {
    overskrift: (nummer: number) => `Vakt #${nummer}`,
    laster: "Henter vakten …",
    tilbake: "Tilbake til vaktoversikten",
    brodsmule: (nummer: number, vakttype: string, dato: string) => `Vakt #${nummer} — ${vakttype} ${dato}`,
    avdeling: "Avdeling",
    vakttype: "Vakttype",
    tidspunkt: "Tidspunkt",
    start: (tid: string) => `Start: ${tid}`,
    slutt: (tid: string) => `Slutt: ${tid}`,
    kompetanse: "Kompetansekrav",
    minstenivaa: (nivaa: number) => `Minstenivå ${nivaa} av 4`,
    // Kandidatlisten (story 2.1).
    kandidaterOverskrift: "Gyldige kandidater",
    datafeilOverskrift: "Kandidatvurdering",
    // Tomtilstanden (story 2.6, UX-DR16, P-11).
    ingenGyldige:
      "Ingen gyldige kandidater for denne vakten. Dette er ikke en feil eller en lastefeil — regelmotoren har kjørt ferdig og funnet null treff.",
    innleie: "Innleie av personell kan vurderes",
    kandidaterLaster: "Henter kandidatene …",
    nivaaTag: (nivaa: number) => `Nivå ${nivaa}/4`,
    // Timer i uka Vakten starter i (story 4.1, FR8): «32:00 t i uka».
    timerIUka: (verdi: string) => `${verdi}${NBSP}t i uka`,
    timerIUkaOpplest: (verdi: string) => {
      const [timer, minutter] = verdi.split(":").map(Number);
      return `${timer} ${timer === 1 ? "time" : "timer"} og ${minutter} ${minutter === 1 ? "minutt" : "minutter"} i uka`;
    },
    // Belastningslinja (story 4.2): fargen alene bærer ikke «høy», så den har også tekst.
    hoyBelastning: "Høy belastning",
    kostnadOverskrift: "Kostnad",
    kostnadOrdinaer: "Ordinær",
    kostnadOvertid: "Inkluderer overtid",
    kostnadOvertidDel: "Overtid",
    kostnadDetalj: (timer: string, sats: string) => `${timer}${NBSP}t:min ved ${sats}${NBSP}kr/t`,
    ulempePeriode: "Ulempebelastning gjelder de siste 672 timene før vakten og vises avrundet.",
    ulempePoeng: (poeng: string) => `${poeng}${NBSP}p`,
    ulempeFordeling: (kveld: string, helg: string, natt: string) =>
      // NBSP også etter kategorien, så «natt 2 t» flyttes ned samlet.
      `Kveld${NBSP}${kveld}${NBSP}t · helg${NBSP}${helg}${NBSP}t · natt${NBSP}${natt}${NBSP}t`,
    // P-13, ekstern prøve 25.11: «Få turnusgrunnlaget kontrollert» sa ikke hva som var
    // galt. Frontend får ikke vite årsaken (P-08 har flere), så teksten forklarer hva
    // appen trenger uten å påstå én bestemt årsak.
    datafeil: "Kandidatene kan ikke vurderes fordi turnusgrunnlaget rundt vakten mangler eller har feil, så appen kan ikke avgjøre hvem som er gyldig. For å kontrollere hviletid, ukentlig fri og arbeidstid må appen kjenne vaktene i ukene før og dagene etter vakten. Kontroller at turnusen for dagene rundt vakten er lagt inn og riktig, og vurder vakten på nytt.",
    datagrense: (tid: string) => `Turnusgrunnlaget går til ${tid}.`,
    // Rangeringstabellen (story 4.4, UX-DR7–DR11). Kolonnen for «Velg» har en skjult
    // overskrift; der kommer også ekspanderen fra epic 5.
    rangeringstabell: "Rangering av gyldige kandidater",
    kolonner: {
      plass: "Nr.", kandidat: "Kandidat", kompetanse: "Kompetanse", kostnad: "Kostnad",
      timebelastning: "Timebelastning", ulempe: "Ulempe", preferanse: "Preferanse", handling: "Valg",
    },
    kandidatMeta: (stilling: string, ansiennitet: number) => `${stilling} · ${ansiennitet}${NBSP}år ansiennitet`,
    // Vanlig mellomrom med vilje: nummerkolonnen har fast bredde og `overflow-wrap:
    // anywhere`, så med NBSP ble «poeng» delt midt i ordet («poe» + «ng»).
    totalscore: (poeng: string) => `${poeng} poeng`,
    // «poeng», ikke «p»: i ulempekolonnen ved siden av betyr «p» at mer er verre.
    preferansePoeng: (poeng: string) => `${poeng}${NBSP}poeng`,
    // Kategoriene fra PRD §4.5 (FR-10). Nøklene er regelmotorens `PREFERANSEPOENG`.
    preferansekategorier: {
      onsker_flere: "Ønsker flere vakter",
      positiv_ved_behov: "Positiv ved behov",
      noytral: "Nøytral",
      foretrekker_a_slippe: "Foretrekker å slippe",
      vil_unnga: "Vil unngå ekstravakter",
    } as Record<string, string>,
    // Uten tolkning (P-05). «Ingen registrert» er ikke et nøytralt ønske.
    tolkestatuser: {
      venter_paa_tolkning: "Preferanse venter på tolkning",
      kunne_ikke_tolkes: "Preferanse kunne ikke tolkes",
      ingen_registrert: "Ingen registrert",
    },
    avveining: {
      tittel: (navn: string) => `Avveining for ${navn}`,
      vis: "Vis begrunnelse ▾", skjul: "Skjul begrunnelse ▴",
      visEtikett: (navn: string) => `Vis begrunnelse for ${navn}`,
      skjulEtikett: (navn: string) => `Skjul begrunnelse for ${navn}`,
      kvalifisert: "Kandidaten oppfyller kompetansekravet og har ingen kolliderende vakt. Prototypen har kontrollert minst 11 timers hvile før og etter vakten og minst 35 timers sammenhengende hvile i hver kalenderuke vakten berører.",
      opp: "▲ Trekker opp", ned: "▼ Trekker ned",
      sammenligning: (score: string) => `Kandidatens totalscore er ${score}. Retningen viser om faktorpoengene ligger over eller under totalscoren før avrunding.`,
      poengnavn: { kostnad: "kostnadspoeng", timebelastning: "timebelastningspoeng", ulempe: `i${NBSP}ulempescore`, preferanse: "preferansepoeng" },
      laster: "Henter KI-forklaring …", reserve: "Reservetekst · KI-forklaring utilgjengelig",
      reservetekst: "Vi kunne ikke vise en kontrollert KI-forklaring. Du kan bruke nøkkeltallene nedenfor til å vurdere kandidaten.",
      // Svaret gjelder et nyere grunnlagsmerke enn visningen (retro 5, T4, R1). Ikke en KI-feil.
      endret: "Grunnlaget er endret etter at visningen ble hentet. Last på nytt for å se en oppdatert forklaring.",
      endretKilde: "Grunnlaget er endret · forklaringen er ikke vist",
      lastPaaNytt: "Last på nytt",
      forhandsgenerert: (modell: string, dato: string) => `Forhåndsgenerert KI-forklaring · ${modell}, ${dato}`,
      mal: "Satt sammen fra beregnede tall, ikke KI-generert",
      kilde: (modell: string) => `KI-generert · ${modell}`,
      kostnad: "Vaktkostnad", timebelastning: "Timebelastning", ulempe: "Ulempebelastning", preferanse: "Preferanse",
    },
    tolker: "Tolker preferansen og oppdaterer rangeringen …",
    tolket: "Preferansen er tolket. Rangeringen er oppdatert.",
    tolkefeil: "Preferansen kunne ikke tolkes. Du kan prøve igjen.",
    tolkEndret: "Preferansen er endret. Rangeringen er oppdatert.",
    // Etter «Last på nytt» i et avveiningspanel med endret grunnlag (retro 5, T4).
    listeLastetPaaNytt: "Listen er lastet på nytt.",
    provPreferanse: (navn: string) => `Prøv preferansen til ${navn} igjen`,
    // Kort melding i preferansecellen når «Prøv igjen» får et forventet nei fra API-et.
    // Nøkkelen er feilkoden. Rangeringen blir stående og hentes på nytt (retro 5, T2).
    provRad: {
      tolkning_paagar: "Tolkes allerede.",
      ikke_feilet: "Endret nå.",
      ki_utilgjengelig: "Tolkning er ikke tilgjengelig nå.",
    },
    // Redigering av preferanseteksten (story 5.9, P-10B).
    redigerPreferanse: {
      endre: "Endre",
      endreEtikett: (navn: string) => `Endre preferansen til ${navn}`,
      feltEtikett: (navn: string) => `Preferansetekst for ${navn}`,
      lagre: "Lagre",
      lagreEtikett: (navn: string) => `Lagre preferansen til ${navn}`,
      avbryt: "Avbryt",
      avbrytEtikett: (navn: string) => `Avbryt endringen av preferansen til ${navn}`,
      hjelp: "Endringen gjelder den ansatte i alle vakter. Tom tekst betyr «Ingen registrert». Høyst 500 tegn.",
      demo: "I demo-modus tolkes bare de forhåndsdefinerte tekstene.",
      lagrer: "Lagrer og tolker preferansen …",
      // `tolket`, `feilet` og `endret` bruker `tolket`, `tolkefeil` og `tolkEndret` over.
      uendret: "Preferansen er uendret.",
      ingen: "Preferansen er fjernet. Rangeringen er oppdatert.",
      venter: "Preferansen er lagret og venter på tolkning. Rangeringen er oppdatert.",
      avvist: (feil: string) => `Preferansen ble ikke lagret. ${feil}`,
      ikkeGyldig: "Kandidaten er ikke lenger gyldig for vakten. Rangeringen er oppdatert.",
      // Kort utgave i preferansecellen til kandidaten som ble endret (manuell test 2026-11-26).
      rad: {
        tolket: "Lagret og tolket nå.",
        feilet: "Lagret nå, men ikke tolket.",
        endret: "Endret på nytt mens du lagret.",
        ingen: "Lagret nå uten preferanse.",
        venter: "Lagret nå, venter på tolkning.",
        uendret: "Ingen endring.",
      },
    },
    visAlle: "Vis alle gyldige kandidater",
    viserAv: (vist: number, totalt: number) => `Viser ${vist} av ${totalt} gyldige kandidater.`,
    visFærre: (antall: number) => `Vis bare de ${antall} øverste`,
    viserAlle: (totalt: number) => `Viser alle ${totalt} gyldige kandidater.`,
  },

  // Godkjenningsflaten (story 3.1, UX-DR17, UX-DR19, UX-DR23). Egen blokk, så
  // endringene ikke blandes med kandidatflate, som story 2.4 også endrer.
  godkjenning: {
    velg: "Velg",
    velgEtikett: (navn: string) => `Velg ${navn}`,
    overskrift: "Godkjenning",
    laster: "Henter kandidaten …",
    brodsmuleVakt: (nummer: number) => `Vakt #${nummer}`,
    brodsmuleKandidater: "Kandidater",
    brodsmuleGodkjenning: "Godkjenning",
    vaktoverskrift: (nummer: number, vakttype: string, avdeling: string) =>
      `Vakt #${nummer} — ${vakttype}, ${avdeling}`,
    minstenivaa: (nivaa: number) => `Minstenivå ${nivaa} av 4`,
    valgtKandidat: "Valgt kandidat",
    kompetanse: "Kompetanse",
    ulempe: "Ulempebelastning",
    nivaaTag: (nivaa: number) => `Nivå ${nivaa}/4`,
    bekreftOverskrift: "Bekreft erstatning",
    // «Du er i ferd med å sette <navn> inn i <Vakt #nr> (Dagvakt, 27.09.2026,
    // 07:00–15:00). Ingen endring gjøres i turnusen før du trykker <Godkjenn
    // erstatning>.» Delt opp, så navn, vakt og knapp kan utheves.
    bekreft: {
      foer: "Du er i ferd med å sette ",
      inn: " inn i ",
      vakt: (nummer: number) => `Vakt #${nummer}`,
      etter: (vakttype: string, tid: string) => ` (${vakttype}, ${tid}). `,
      ingenEndring: "Ingen endring gjøres i turnusen før du trykker ",
      slutt: ".",
    },
    avbryt: "Avbryt",
    godkjenn: "Godkjenn erstatning",
    lagrer: "Godkjenner erstatningen …",
    usikkert: "Vi fikk ikke bekreftet om godkjenningen ble lagret. Kontroller Vaktvalg før du prøver igjen.",
    tilVaktvalg: "Til Vaktvalg",
    endret: "Grunnlaget er endret. Se de oppdaterte opplysningene før du godkjenner på nytt.",
    statuslinje: "Ikke gjennomført — venter på eksplisitt godkjenning",
    // Beslutning 3A: samme tekst for utelukket og ukjent Ansatt og for en vakt
    // som ikke lenger mangler bemanning.
    ikkeFunnet: "Kandidaten kan ikke velges for denne vakten.",
    tilbake: "Tilbake til kandidatlisten",
    datafeil: "Kan ikke vise godkjenningen fordi nødvendig turnusgrunnlag mangler.",
    datagrense: (tid: string) => `Turnusgrunnlaget går til ${tid}.`,
    // Avviksnotatet (story 4.5, UX-DR18, UX-DR23): bare vist når valgt kandidat
    // ikke er den topprangerte. Nøytral tekst — ingen antydning om at valget er feil.
    avviksnotat: {
      overskrift: "Avvik fra anbefalt rangering",
      innledning: (navn: string) => `${navn} er rangert øverst for denne vakten.`,
      anbefaling: "Turnushjelperen anbefaler, den bestemmer aldri selv.",
      kompetanse: "Kompetanse",
    },
  },

  // Ekskludert-boksen (story 2.5, UX-DR15). Egen mal per årsak: grammatikken er
  // ulik per regel («kolliderende vakt» har ikke «brudd på»). Nøkkelen er
  // regelmotorens eksakte årsaksstreng, ikke en generert tekst.
  ekskludertBoks: {
    totaltUtelukket: (n: number) => `${n} utelukket av harde regler`,
    // Pil-glyfen rendres for seg i et `aria-hidden`-element (som Brodsmulesti og
    // Vaktvalg gjør for andre dekorative tegn), så denne teksten er bare det
    // skjermlesere skal lese opp.
    visFullListe: "Vis full liste",
    skjulFullListe: "Skjul full liste",
    årsaksmaler: {
      "kompetanse-minstekrav": (n: number) => `${n} under kompetanse-minstekrav`,
      "kolliderende vakt": (n: number) => `${n} kolliderende vakt`,
      "11-timersregelen": (n: number) => `${n} brudd på 11-timersregelen`,
      "35-timersregelen": (n: number) => `${n} brudd på 35-timersregelen`,
    } as Record<string, (n: number) => string>,
  },

  brodsmulesti: {
    etikett: "Brødsmulesti",
    turnus: "Turnus",
  },

  // Byggesteiner for format.ts.
  format: {
    ukedager: ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag"],
    vakttyper: { dag: "Dagvakt", mellom: "Mellomvakt", kveld: "Kveldsvakt", natt: "Nattevakt" },
    timer: "t",
    kl: "kl.",
    uke: "Uke",
    meldtFra: "meldt fra",
    manglerBemanning: "Mangler bemanning",
  },
} as const;
