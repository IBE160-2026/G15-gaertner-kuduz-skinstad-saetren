import { createContext, useState, type ReactNode } from "react";
import { hentAvveining, type Avveiningssvar } from "./api";
import { gyldigAvveining } from "./kandidater";

type Forklaring = Extract<Avveiningssvar, { status: "ok" }>;

// `endret`: svaret gjelder samme vakt og kandidat, men et annet grunnlagsmerke enn
// visningen. Grunnlaget er endret i bakgrunnen, KI har ikke feilet (retro 5, T4, R1).
export type Panelresultat = Forklaring | "reserve" | "endret";

type Kontrollert = {
  resultat: Panelresultat | null;
  /** Svaret som ble forkastet, kontrollert for sitt eget merke. */
  gjenbruk?: { merke: string; resultat: Forklaring | "reserve" };
};

function forMerke(svar: Awaited<ReturnType<typeof hentAvveining>>, vakt: number, id: number, merke: string): Forklaring | "reserve" | null {
  if (gyldigAvveining(svar, vakt, id, merke)) return svar;
  if (svar?.status === "avveining_feilet" && svar.vaktnummer === vakt &&
      svar.kandidat_id === id && svar.grunnlagsmerke === merke) return "reserve";
  return null;
}

async function hentKontrollert(vakt: number, id: number, merke: string): Promise<Kontrollert> {
  try {
    const svar = await hentAvveining(vakt, id);
    const resultat = forMerke(svar, vakt, id, merke);
    if (resultat) return { resultat };
    // Feil vakt, feil kandidat, tomt eller manglende merke gir reservetekst som før.
    if ((svar?.status === "ok" || svar?.status === "avveining_feilet") && svar.vaktnummer === vakt
        && svar.kandidat_id === id && !!merke && typeof svar.grunnlagsmerke === "string" && !!svar.grunnlagsmerke
        && svar.grunnlagsmerke !== merke) {
      const nytt = forMerke(svar, vakt, id, svar.grunnlagsmerke);
      return { resultat: "endret", ...(nytt ? { gjenbruk: { merke: svar.grunnlagsmerke, resultat: nytt } } : {}) };
    }
    return { resultat: null };
  } catch {
    return { resultat: null };
  }
}

function lastKontrollert(vakt: number, id: number, merke: string): Promise<Panelresultat | null> {
  return hentKontrollert(vakt, id, merke).then(({ resultat }) => resultat);
}

export const Avveiningsoppslag = createContext(lastKontrollert);

// App monterer denne på nytt for hver vakt og sesjon. Begge flatene får
// samme løfte også når brukeren velger kandidaten før svaret kommer.
// `endret` slettes fra kartet som `null`: et merke kan komme tilbake, for eksempel
// når «Prøv igjen» lagrer en ny feiltype uten å øke `preferanseversjon` (A–B–A).
export function AvveiningerForVakt({ children }: { children: ReactNode }) {
  const [oppslag] = useState(() => {
    const forespørsler = new Map<string, Promise<Panelresultat | null>>();
    return (vakt: number, id: number, merke: string) => {
      const nøkkel = `${vakt}/${id}/${merke}`;
      const eksisterende = forespørsler.get(nøkkel);
      if (eksisterende) return eksisterende;
      const forespørsel = hentKontrollert(vakt, id, merke).then(({ resultat, gjenbruk }) => {
        if (resultat === null || resultat === "endret") forespørsler.delete(nøkkel);
        // Et forkastet svar som er gyldig for sitt eget merke, vises etter «Last på nytt»
        // uten nytt KI-kall. Det overskriver aldri en forespørsel som finnes fra før.
        if (gjenbruk) {
          const annen = `${vakt}/${id}/${gjenbruk.merke}`;
          if (!forespørsler.has(annen)) forespørsler.set(annen, Promise.resolve(gjenbruk.resultat));
        }
        return resultat;
      });
      forespørsler.set(nøkkel, forespørsel);
      return forespørsel;
    };
  });
  return <Avveiningsoppslag.Provider value={oppslag}>{children}</Avveiningsoppslag.Provider>;
}
