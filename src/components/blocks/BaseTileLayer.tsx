import { TileLayer } from "react-leaflet";
import { useTheme } from "next-themes";

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const CARTO_ATTRIBUTION = `${OSM_ATTRIBUTION} &copy; <a href="https://carto.com/attributions">CARTO</a>`;

// CARTO basemaps require an API key as of 2026; unauthenticated tiles come back
// stamped "API KEY REQUIRED". The key is website-restricted, so shipping it to
// the client is expected. See https://carto.com/basemaps/apikey
const CARTO_KEY = import.meta.env.VITE_CARTO_API_KEY;

/** Theme-aware basemap. Without a CARTO key it falls back to plain OSM tiles. */
const BaseTileLayer = () => {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  if (!CARTO_KEY) {
    return (
      <TileLayer
        key={dark ? "osm-dark" : "osm"}
        attribution={OSM_ATTRIBUTION}
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        className={dark ? "tiles-dimmed" : ""}
      />
    );
  }

  return (
    <TileLayer
      attribution={CARTO_ATTRIBUTION}
      url={`https://{s}.basemaps.cartocdn.com/${dark ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png?key=${CARTO_KEY}`}
      subdomains="abcd"
      maxZoom={20}
    />
  );
};

export default BaseTileLayer;
