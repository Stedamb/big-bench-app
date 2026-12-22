/**
 * Pure helpers that turn raw catalogue rows into something presentable.
 * The source (community GeoJSON + stamp PDF) is all caps and was imported more
 * than once, so casing, regions and duplicates are normalised here.
 */

export interface StampLocation {
  id: string;
  bench_id: number;
  name: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  opening_hours: string | null;
  notes: string | null;
  location_type: string | null;
}

const CONNECTORS = new Set([
  "a", "al", "alla", "alle", "ai", "con", "da", "dal", "dalla", "de", "dei", "del", "della",
  "delle", "dello", "degli", "di", "e", "ed", "ex", "in", "la", "le", "lo", "il", "nel", "nella",
  "of", "per", "su", "sul", "sulla",
]);
const ELISIONS = /^(d|l|dell|dall|all|nell|sull)(['’])(.+)$/;

const capitalise = (word: string) => word.charAt(0).toLocaleUpperCase("it") + word.slice(1);

// In all caps Italian writes accents as apostrophes: CARRU' is Carrù. Truncated
// words such as Ca' and de' keep theirs.
const GRAVE: Record<string, string> = { a: "à", e: "è", i: "ì", o: "ò", u: "ù" };
const TRUNCATED = /^(ca|de|po|mo|co|fra)['’]$/;

const restoreAccent = (word: string) =>
  TRUNCATED.test(word) ? word : word.replace(/([aeiou])['’]$/, (_, vowel: string) => GRAVE[vowel]);

/** "CASTIGLIONE D'ASTI (EX SAN ROCCO)" → "Castiglione d'Asti (ex San Rocco)" */
export const toPlaceCase = (value: string): string =>
  value.replace(/[\p{L}\p{M}'’]+/gu, (token, offset: number) => {
    const word = restoreAccent(token.toLocaleLowerCase("it"));
    const opensPhrase = offset === 0 || (value[offset - 1] === "(" && word !== "ex");

    const elided = word.match(ELISIONS);
    if (elided) {
      const [, article, apostrophe, rest] = elided;
      return (opensPhrase ? capitalise(article) : article) + apostrophe + capitalise(rest);
    }
    return !opensPhrase && CONNECTORS.has(word) ? word : capitalise(word);
  });

/** Splits "CLAVESANA, CN" into its place and province code. */
export const parseLocation = (location: string) => {
  const match = location.trim().match(/^(.*?),\s*([A-Z]{2})$/);
  return match
    ? { place: toPlaceCase(match[1]), province: match[2] }
    : { place: toPlaceCase(location.trim()), province: null };
};

// The import script mapped Isernia (IS) to Sardinia instead of Molise.
const REGION_BY_PROVINCE: Record<string, string> = { IS: "Molise" };

export const resolveRegion = (province: string | null, region: string | null) =>
  (province && REGION_BY_PROVINCE[province]) || region;

const normalise = (value: string | null) => (value ?? "").trim().toLowerCase().replace(/\s+/g, " ");

/** Drops the phone, email or address the PDF import repeated inside the hours column. */
export const cleanOpeningHours = (stamp: StampLocation): string | null => {
  if (!stamp.opening_hours) return null;
  const repeated = new Set([stamp.phone, stamp.email, stamp.address].filter(Boolean).map(normalise));
  const parts = stamp.opening_hours
    .split("|")
    .map((part) => part.trim())
    .filter((part) => part && !repeated.has(normalise(part)));
  return parts.length > 0 ? parts.join(" · ") : null;
};

/** A shop can list several numbers or emails, stored as "a / b". */
export const splitContacts = (value: string | null): string[] => [
  ...new Set((value ?? "").split(" / ").map((part) => part.trim()).filter(Boolean)),
];

/** The table holds the same shop up to six times: keep one, filling gaps from its copies. */
export const dedupeStampLocations = (stamps: StampLocation[]): StampLocation[] => {
  const unique = new Map<string, StampLocation>();
  for (const stamp of stamps) {
    const clean = { ...stamp, opening_hours: cleanOpeningHours(stamp) };
    const key = `${normalise(stamp.name)}|${normalise(stamp.address)}`;
    const existing = unique.get(key);
    unique.set(
      key,
      existing
        ? {
            ...existing,
            phone: existing.phone ?? clean.phone,
            email: existing.email ?? clean.email,
            opening_hours: existing.opening_hours ?? clean.opening_hours,
            notes: existing.notes ?? clean.notes,
            location_type: existing.location_type ?? clean.location_type,
          }
        : clean,
    );
  }
  return [...unique.values()];
};
