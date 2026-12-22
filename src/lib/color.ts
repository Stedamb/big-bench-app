export const DEFAULT_BENCH_COLOR = "#C4572A";

const INK = "#141210";
const PAPER = "#ffffff";

const channel = (value: number) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance of a #rrggbb colour. */
export const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
};

export const contrastRatio = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

/** Bench colours are arbitrary, so pick whichever text colour reads best on them. */
export const readableOn = (background: string) =>
  contrastRatio(background, PAPER) >= contrastRatio(background, INK) ? PAPER : INK;

const HEX = /^#[0-9a-f]{6}$/i;

/** Primary/secondary bench colours; also guards the marker HTML against non-hex values. */
export const benchColors = (colors: string[] = []) => {
  const [first, second] = colors.filter((c) => HEX.test(c));
  const primary = first ?? DEFAULT_BENCH_COLOR;
  return { primary, secondary: second ?? primary };
};
