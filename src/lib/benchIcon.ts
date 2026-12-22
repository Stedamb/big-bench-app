import L from "leaflet";
import { benchColors } from "@/lib/color";

const iconCache = new Map<string, L.DivIcon>();

/**
 * Two-tone map pin in the bench's own colours. Visited benches swap the bench
 * glyph for a tick, so progress reads straight off the map.
 */
export const benchIcon = (colors: string[], visited = false): L.DivIcon => {
  const { primary, secondary } = benchColors(colors);
  const key = `${primary}-${secondary}-${visited}`;
  const cached = iconCache.get(key);
  if (cached) return cached;

  const glyph = visited
    ? `<circle cx="12" cy="11.5" r="6.5" fill="#141210"/>
       <path d="M8.8 11.8l2.2 2.2 4.2-4.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<circle cx="12" cy="11" r="5" fill="#fff"/>
       <path d="M8 9.5h8V11H8zM9 11.5h1.5v3H9zM13.5 11.5H15v3h-1.5z" fill="#141210"/>`;

  // Two half shapes instead of a gradient: no ids to collide between markers.
  const icon = L.divIcon({
    html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 26 38" width="28" height="42" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24z" fill="${primary}"/>
      <path d="M12 0c6.6 0 12 5.4 12 12 0 9-12 24-12 24z" fill="${secondary}"/>
      <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z" fill="none" stroke="#141210"/>
      ${glyph}
    </svg>`,
    className: "bench-marker",
    iconSize: [28, 42],
    iconAnchor: [14, 42],
    popupAnchor: [0, -40],
  });
  iconCache.set(key, icon);
  return icon;
};

/** Cluster bubble in the app palette; it grows with the number of benches inside. */
export const clusterIcon = (count: number): L.DivIcon => {
  const size = count < 10 ? 36 : count < 100 ? 44 : 54;
  return L.divIcon({
    html: `<span>${count}<span class="sr-only"> panchine, ingrandisci</span></span>`,
    className: "bench-cluster",
    iconSize: [size, size],
  });
};

