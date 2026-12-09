// App: sesjonsvarsleren ved 401 (story 1.4/1.5) og ruten til godkjenningsflaten
// (story 3.1). Stien settes med history.replaceState før render, fordi App
// leser window.location.pathname ved oppstart.
import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../src/App";
import { INNLOGGING_STI, OVERSIKT_STI, godkjenningssti, kandidatsti } from "../../src/navigasjon";
import { TEKSTER } from "../../src/tekster";
import { GODKJENNING_JONAS, MEG, TO_GYLDIGE, VAKT_4127, VAKTOVERSIKT, falskFetchMedReserve as falskFetch, feil, kallTil, ok } from "./hjelpere";

function settSti(sti: string) {
  window.history.replaceState(null, "", sti);
}

test("401 fra vaktoversikten etter bekreftet sesjon viser innloggingen med «sesjonen er utløpt»", async () => {
  settSti(OVERSIKT_STI);
  const fetch = falskFetch({
    "/api/meg": ok(MEG),
    "/api/vaktoversikt": feil(401, "mangler_sesjon"),
    "/api/innloggingsinfo": ok({ passord_kilde: "tilfeldig" }),
  });
  render(<App />);

  expect(await screen.findByRole("heading", { name: TEKSTER.loggInn.overskrift })).toBeTruthy();
  expect(screen.getByRole("alert").textContent).toBe(TEKSTER.sesjonUtlopt);
  expect(window.location.pathname).toBe(INNLOGGING_STI);
  expect(kallTil(fetch, "/api/vaktoversikt")).toBe(1);
});

// Retro 5, T3 (deferred-work 2026-11-28): «Prøv igjen» (POST) og «Lagre» (PUT) er beskyttede kall.
test.each(["POST", "PUT"] as const)("401 på %s …/preferanse viser innloggingen med «sesjonen er utløpt»", async (metode) => {
  settSti(kandidatsti(4127));
  const jonas = { ...TO_GYLDIGE.kandidater[0], tolkestatus: "kunne_ikke_tolkes" as const, preferansekategori: null };
  const preferanse = `/api/vakter/4127/kandidater/${jonas.id}/preferanse`;
  const fetch = falskFetch({
    "/api/meg": ok(MEG),
    "/api/vakter/4127": ok(VAKT_4127),
    "/api/vakter/4127/kandidater": ok({ ...TO_GYLDIGE, kandidater: [jonas, TO_GYLDIGE.kandidater[1]] }),
    [`${metode} ${preferanse}`]: feil(401, "mangler_sesjon"),
    "/api/innloggingsinfo": ok({ passord_kilde: "tilfeldig" }),
  });
  render(<App />);
  const bruker = userEvent.setup();
  const kf = TEKSTER.kandidatflate;
  if (metode === "POST") {
    await bruker.click(await screen.findByRole("button", { name: kf.provPreferanse(jonas.navn) }));
  } else {
    await bruker.click(await screen.findByRole("button", { name: kf.redigerPreferanse.endreEtikett(jonas.navn) }));
    await bruker.click(screen.getByRole("button", { name: kf.redigerPreferanse.lagreEtikett(jonas.navn) }));
  }

  expect(await screen.findByRole("heading", { name: TEKSTER.loggInn.overskrift })).toBeTruthy();
  expect(screen.getByRole("alert").textContent).toBe(TEKSTER.sesjonUtlopt);
  expect(window.location.pathname).toBe(INNLOGGING_STI);
  expect(kallTil(fetch, `${metode} ${preferanse}`)).toBe(1);
});

test("stien /vakt/4127/godkjenning/6 viser godkjenningsflaten for kandidaten", async () => {
  const sti = godkjenningssti(4127, 6);
  expect(sti).toBe("/vakt/4127/godkjenning/6");
  settSti(sti);
  const fetch = falskFetch({
    "/api/meg": ok(MEG),
    "/api/vakter/4127/kandidater/6": ok(GODKJENNING_JONAS),
  });
  render(<App />);

  expect(await screen.findByRole("heading", { name: "Jonas Bakke" })).toBeTruthy();
  expect(screen.getByRole("button", { name: TEKSTER.godkjenning.godkjenn })).toBeTruthy();
  expect(screen.queryByRole("heading", { name: TEKSTER.sideIkkeFunnet })).toBeNull();
  expect(window.location.pathname).toBe(sti);
  // Verken kandidatflaten eller vaktvalget er rendret.
  expect(kallTil(fetch, "/api/vakter/4127")).toBe(0);
  expect(kallTil(fetch, "/api/vaktoversikt")).toBe(0);
});

test("godkjenning navigerer til oppdatert Vaktvalg med konkret melding som fjernes ved neste valg", async () => {
  settSti(godkjenningssti(4127, 6));
  const oppdatert = {
    ...VAKTOVERSIKT,
    krever_handling: [{ ...VAKTOVERSIKT.krever_handling[0], vaktnummer: 4189 }],
    bemannet: [...VAKTOVERSIKT.bemannet, {
      vaktnummer: 4127, vakttype: "dag" as const,
      start: VAKT_4127.start, slutt: VAKT_4127.slutt,
      ansatt: { navn: "Jonas Bakke", stilling: "Sykepleier", ansiennitet: 5 },
    }],
  };
  const fetch = falskFetch({
    "/api/meg": ok(MEG),
    "/api/vakter/4127/kandidater/6": ok(GODKJENNING_JONAS),
    "POST /api/vakter/4127/kandidater/6": ok({ status: "godkjent" }),
    "/api/vaktoversikt": ok(oppdatert),
    "/api/vakter/4189": ok({ ...VAKT_4127, vaktnummer: 4189 }),
    "/api/vakter/4189/kandidater": ok(TO_GYLDIGE),
  });
  render(<App />);
  const bruker = userEvent.setup();
  await screen.findByRole("heading", { name: "Jonas Bakke" });
  await bruker.click(screen.getByRole("button", { name: TEKSTER.godkjenning.godkjenn }));
  const bekreftelse = TEKSTER.vaktvalg.godkjent("Jonas Bakke", 4127);
  expect(await screen.findByText(bekreftelse)).toBeTruthy();
  expect(window.location.pathname).toBe(OVERSIKT_STI);
  expect(kallTil(fetch, "/api/vaktoversikt")).toBe(1);
  expect(screen.getByText("Jonas Bakke")).toBeTruthy();
  await bruker.click(screen.getByRole("button", { name: TEKSTER.vaktvalg.velgVakt }));
  expect(screen.queryByText(bekreftelse)).toBeNull();
});

test("«Tilbake til vaktoversikten» på kandidatlisten viser Vaktvalg uten å godkjenne (issue #26)", async () => {
  settSti(kandidatsti(4127));
  const fetch = falskFetch({
    "/api/meg": ok(MEG),
    "/api/vakter/4127": ok(VAKT_4127),
    "/api/vakter/4127/kandidater": ok(TO_GYLDIGE),
    "/api/vaktoversikt": ok(VAKTOVERSIKT),
  });
  render(<App />);
  const bruker = userEvent.setup();

  await bruker.click(await screen.findByRole("link", { name: TEKSTER.kandidatflate.tilbake }));

  expect(await screen.findByRole("button", { name: TEKSTER.vaktvalg.velgVakt })).toBeTruthy();
  expect(window.location.pathname).toBe(OVERSIKT_STI);
  expect(kallTil(fetch, "/api/vaktoversikt")).toBe(1);
  expect(screen.queryByRole("link", { name: TEKSTER.kandidatflate.tilbake })).toBeNull();
});

test("demo-modus fra /api/meg gir demomerknaden i preferansefeltet (story 5.9)", async () => {
  window.history.replaceState(null, "", kandidatsti(4127));
  const jonas = TO_GYLDIGE.kandidater[0];
  falskFetch({
    "/api/meg": ok({ ...MEG, demomodus: true }),
    "/api/vakter/4127": ok(VAKT_4127),
    "/api/vakter/4127/kandidater": ok(TO_GYLDIGE),
  });
  render(<App />);
  const bruker = userEvent.setup();
  const rp = TEKSTER.kandidatflate.redigerPreferanse;
  await bruker.click(await screen.findByRole("button", { name: rp.endreEtikett(jonas.navn) }));
  expect(screen.getByText(rp.demo)).toBeTruthy();
});
