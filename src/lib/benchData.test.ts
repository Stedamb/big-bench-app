import { describe, expect, it } from "vitest";
import { dedupeStampLocations, parseLocation, resolveRegion, splitContacts, toPlaceCase, type StampLocation } from "./benchData";

const stamp = (overrides: Partial<StampLocation> = {}): StampLocation => ({
  id: "a",
  bench_id: 1,
  name: "BAR LO SBARANZO",
  address: "Via Murazzano, 15",
  phone: null,
  email: null,
  opening_hours: null,
  notes: null,
  location_type: "bar",
  ...overrides,
});

describe("toPlaceCase", () => {
  it.each([
    ["CLAVESANA (BORGATA GORREA)", "Clavesana (Borgata Gorrea)"],
    ["MONFORTE GRAMOLERE (EX SANTA ROSALIA D'ALBA)", "Monforte Gramolere (ex Santa Rosalia d'Alba)"],
    ["SOGLIANO AL RUBICONE", "Sogliano al Rubicone"],
    ["VIPAVA Fraz. LOŽE", "Vipava Fraz. Lože"],
    ["LA MORRA", "La Morra"],
    ["L'AQUILA", "L'Aquila"],
    ["CARRU'", "Carrù"],
    ["CA' DEL BOSCO", "Ca' del Bosco"],
    ["CLAVESANA (LO SBARANZO)", "Clavesana (Lo Sbaranzo)"],
  ])("%s → %s", (input, expected) => expect(toPlaceCase(input)).toBe(expected));
});

describe("parseLocation", () => {
  it("splits the province code off", () =>
    expect(parseLocation("MACCHIA D'ISERNIA, IS")).toEqual({ place: "Macchia d'Isernia", province: "IS" }));
  it("copes with a missing province", () =>
    expect(parseLocation("CANALE")).toEqual({ place: "Canale", province: null }));
});

describe("resolveRegion", () => {
  it("puts Isernia back in Molise", () => expect(resolveRegion("IS", "Sardinia")).toBe("Molise"));
  it("leaves other provinces alone", () => expect(resolveRegion("CN", "Piedmont")).toBe("Piedmont"));
});

describe("dedupeStampLocations", () => {
  it("merges copies of a shop and fills gaps from them", () => {
    const result = dedupeStampLocations([
      stamp({ id: "a" }),
      stamp({ id: "b", name: "Bar lo Sbaranzo ", phone: "0173.790122" }),
    ]);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ id: "a", phone: "0173.790122" });
  });
  it("keeps shops at different addresses", () =>
    expect(dedupeStampLocations([stamp(), stamp({ address: "Via Roma, 1" })])).toHaveLength(2));
  it("drops a phone number repeated inside the hours", () =>
    expect(
      dedupeStampLocations([stamp({ phone: "0173.790122", opening_hours: "0173.790122 | Chiuso il lunedì." })])[0]
        .opening_hours,
    ).toBe("Chiuso il lunedì."));
});

describe("splitContacts", () => {
  it("returns one entry per number, so each gets its own link", () => {
    expect(splitContacts("333.2254954 / 338.2774263")).toEqual(["333.2254954", "338.2774263"]);
    expect(splitContacts("0173.790122")).toEqual(["0173.790122"]);
    expect(splitContacts(null)).toEqual([]);
  });
});
