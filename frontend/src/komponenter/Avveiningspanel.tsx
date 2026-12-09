import { useContext, useEffect, useState } from "react";
import { gjeldendeSesjonsgenerasjon, type Faktor, type RangertKandidat } from "../api";
import { Avveiningsoppslag, type Panelresultat } from "../avveiningsoppslag";
import { timerOgMinutter, énDesimal } from "../format";
import { preferansetekst } from "../kandidater";
import { NBSP, TEKSTER } from "../tekster";

const t = TEKSTER.kandidatflate.avveining;
const tall = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 1 });
const kroner = new Intl.NumberFormat("nb-NO", { style: "currency", currency: "NOK" });

function kildelinje(svar: Exclude<Panelresultat, "reserve" | "endret">): string {
  switch (svar.ki_kilde) {
    case "live": return t.kilde(svar.modell);
    case "forhandsgenerert": return t.forhandsgenerert(svar.modell, svar.generert);
    case "mal": return t.mal;
  }
}

// `onLastPaaNytt` henter flaten på nytt når grunnlaget er endret (retro 5, T4). `opptatt`
// deaktiverer knappen mens flaten har en annen handling i gang.
export default function Avveiningspanel({ vaktnummer, kandidat, merke, onLastPaaNytt, opptatt = false }: {
  vaktnummer: number; kandidat: RangertKandidat; merke: string; onLastPaaNytt: () => void; opptatt?: boolean;
}) {
  const [svar, settSvar] = useState<Panelresultat | "laster">("laster");
  const slåOpp = useContext(Avveiningsoppslag);
  const id = kandidat.id;
  const sesjon = gjeldendeSesjonsgenerasjon();
  useEffect(() => {
    let aktiv = true;
    const gjelder = () => aktiv && sesjon === gjeldendeSesjonsgenerasjon();
    // Ved StrictMode-opprydding før første mikrooppgave skal bare den aktive effekten sende kallet.
    async function last() {
      if (!gjelder()) return;
      const resultat = await slåOpp(vaktnummer, id, merke);
      if (gjelder()) settSvar(resultat ?? "reserve");
    }
    void Promise.resolve().then(last);
    return () => { aktiv = false; };
  }, [vaktnummer, id, merke, sesjon, slåOpp]);

  const u = kandidat.ulempebelastning;
  const fakta: [Faktor, string][] = [
    ["kostnad", kroner.format(kandidat.kostnad.total)],
    ["timebelastning", `${timerOgMinutter(kandidat.minutter_i_uka)}${NBSP}t:min i uka (${tall.format(kandidat.timebelastning_prosent)}${NBSP}%)`],
    ["ulempe", `${tall.format(u.poeng)}${NBSP}ulempepoeng · ${TEKSTER.kandidatflate.ulempeFordeling(
      tall.format(u.kveldstimer), tall.format(u.helgetimer), tall.format(u.natttimer))}`],
    ["preferanse", `${preferansetekst(kandidat)} · ${TEKSTER.kandidatflate.preferansePoeng(énDesimal.format(kandidat.preferansepoeng))}`],
  ];
  return <section className="avveiningspanel" aria-label={t.tittel(kandidat.navn)}>
    <h3 className="overskrift">{t.tittel(kandidat.navn)}</h3>
    <div role="status" aria-live="polite">
      {svar === "reserve" && <p>{t.reservetekst}</p>}
      {svar === "endret" && <p>{t.endret}</p>}
    </div>
    {svar === "endret" && <button type="button" className="button-secondary button-kompakt" disabled={opptatt} onClick={onLastPaaNytt}>
      {t.lastPaaNytt}
    </button>}
    <p>{t.kvalifisert}</p>
    <p className="meta">{t.sammenligning(énDesimal.format(kandidat.totalscore))}</p>
    <dl>{fakta.map(([faktor, verdi]) => {
      const retning = kandidat.faktorretninger[faktor];
      const poeng = faktor === "preferanse" ? kandidat.preferansepoeng : kandidat.faktorpoeng[faktor];
      return <div key={faktor}>
        <dt>{t[faktor]}</dt>
        <dd>{verdi} {retning && <span className={`retning-${retning}`}>
          <span>{t[retning]}</span> · {énDesimal.format(poeng)}{NBSP}{t.poengnavn[faktor]}
        </span>}</dd>
      </div>;
    })}</dl>
    <div aria-live="polite">
      {typeof svar === "object" && svar.paastander.map((tekst) => <p key={tekst}>{tekst}</p>)}
      {svar !== "reserve" && svar !== "endret" && <p className="meta">{svar === "laster" ? t.laster : kildelinje(svar)}</p>}
    </div>
    {svar === "reserve" && <p className="meta">{t.reserve}</p>}
    {svar === "endret" && <p className="meta">{t.endretKilde}</p>}
  </section>;
}
