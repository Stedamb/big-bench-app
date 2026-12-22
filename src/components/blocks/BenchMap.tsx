import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, type RefObject } from "react";
import { MapContainer, Marker, Popup, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import MarkerClusterGroup from "react-leaflet-cluster";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import { Crosshair } from "lucide-react";
import { toast } from "sonner";
import { type Bench } from "@/hooks/useBenches";
import { useIsMobile } from "@/hooks/use-mobile";
import { prefersReducedMotion } from "@/lib/utils";
import { benchIcon, clusterIcon } from "@/lib/benchIcon";
import BaseTileLayer from "./BaseTileLayer";
import BenchPopup from "./BenchPopup";

// "You are here" pulsing dot
const locationIcon = L.divIcon({
  html: `<div style="
    width:16px;height:16px;
    background:#3b82f6;
    border:3px solid white;
    border-radius:50%;
    box-shadow:0 0 0 3px rgba(59,130,246,0.4),0 2px 8px rgba(0,0,0,0.3);
  "></div>`,
  className: "",
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function FitBounds({ benches, isFiltered, disabled }: { benches: Bench[]; isFiltered: boolean; disabled?: boolean }) {
  const map = useMap();
  const lastSignatureRef = useRef<string | null>(null);
  // A stable signature of which benches are shown, independent of array
  // identity, so a background refetch that returns the same benches (just a
  // new array reference) doesn't re-trigger fitBounds and snap the viewport
  // back after the user has panned/zoomed away.
  const signature = useMemo(
    () => benches.map((b) => b.id).sort((a, b) => a - b).join(","),
    [benches]
  );

  useEffect(() => {
    // If disabled (popup/drawer open), we mark the current benches as "handled"
    // so we don't snap to them when the drawer/popup finally closes.
    if (disabled) {
      if (benches.length > 0) {
        lastSignatureRef.current = signature;
      }
      return;
    }

    // Only fit bounds if:
    // 1. Not disabled
    // 2. We have benches
    // 3. The set of benches has actually changed (e.g. filters updated)
    if (benches.length > 0 && signature !== lastSignatureRef.current) {
      // 97% of the catalogue is in Italy: a dozen benches abroad shouldn't
      // zoom the opening view out to all of Europe.
      const italian = benches.filter((b) => b.country === "Italy");
      const focus = !isFiltered && italian.length > 0 ? italian : benches;
      const bounds = L.latLngBounds(focus.map((b) => [b.lat, b.lng]));
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 10 });
      lastSignatureRef.current = signature;
    }
  }, [map, benches, isFiltered, disabled, signature]);
  return null;
}

/** Stores the Leaflet map instance in a ref so the outer component can access it. */
function StoreMapRef({ mapRef }: { mapRef: RefObject<L.Map | null> }) {
  const map = useMap();
  useEffect(() => { 
    mapRef.current = map; 
  }, [map, mapRef]);
  return null;
}

/** Shows a "you are here" marker when the user has manually located themselves. */
function UserMarker({ position }: { position: L.LatLng | null }) {
  if (!position) return null;
  return (
    <Marker position={position} icon={locationIcon} title="La tua posizione">
      <Popup>La tua posizione</Popup>
    </Marker>
  );
}

/** Component to handle programmatic map movements (centering, zoom) */
function MapController({ centerId, benches, zoom }: { centerId: number | null; benches: Bench[]; zoom: number }) {
  const map = useMap();
  const lastId = useRef<number | null>(null);

  useEffect(() => {
    if (centerId && benches.length > 0 && lastId.current !== centerId) {
      const bench = benches.find(b => b.id === centerId);
      if (bench) {
        map.setView([bench.lat, bench.lng], zoom);
        lastId.current = centerId;
      }
    }
  }, [centerId, benches, zoom, map]);

  return null;
}

interface BenchMarkersProps {
  benches: Bench[];
  visitedSet: Set<number>;
  onToggleVisited: (id: number) => void;
  onSelectBench: (bench: Bench) => void;
  openPopupId?: number | null;
  onPopupClose?: (id: number) => void;
}

function MarkerWithPopup({
  bench,
  visited,
  onToggleVisited,
  onViewDetail,
  shouldOpen,
  onPopupClose,
}: {
  bench: Bench;
  visited: boolean;
  onToggleVisited: () => void;
  onViewDetail: () => void;
  shouldOpen: boolean;
  onPopupClose?: (id: number) => void;
}) {
  const markerRef = useRef<L.Marker>(null);
  const title = `${bench.name}${visited ? ", visitata" : ""}`;

  // react-leaflet only applies `title` when it creates the marker.
  useEffect(() => {
    const marker = markerRef.current;
    if (!marker) return;
    marker.options.title = title;
    marker.getElement()?.setAttribute("title", title);
  }, [title]);

  useEffect(() => {
    if (shouldOpen && markerRef.current) {
      // Use a timeout to ensure the map has finished moving and the marker is rendered.
      // This is more robust than moveend which might not fire if map is already centered.
      const timer = setTimeout(() => {
        if (markerRef.current) {
          markerRef.current.openPopup();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [shouldOpen]);

  return (
    <Marker
      ref={markerRef}
      position={[bench.lat, bench.lng]}
      icon={benchIcon(bench.colors, visited)}
      title={title}
      eventHandlers={{
        popupclose: () => onPopupClose?.(bench.id),
      }}
    >
      {/* The top padding keeps the popup clear of the filter panel */}
      <Popup maxWidth={320} minWidth={280} autoPanPaddingTopLeft={[16, 180]}>
        <BenchPopup
          bench={bench}
          visited={visited}
          onToggleVisited={onToggleVisited}
          onViewDetail={onViewDetail}
        />
      </Popup>
    </Marker>
  );
}

function BenchMarkers({ benches, visitedSet, onToggleVisited, onSelectBench, openPopupId, onPopupClose, initialZoom = 8 }: BenchMarkersProps & { initialZoom?: number }) {
  const isMobile = useIsMobile();

  // Desktop viewports fit far more pins, so break groups apart earlier and
  // merge only markers that are closer together on screen.
  const clusterZoom = isMobile ? 9 : 7;
  const disableClusteringAtZoom = openPopupId ? Math.min(initialZoom, 10) : clusterZoom;
  const maxClusterRadius = isMobile ? 80 : 50;

  return (
    <MarkerClusterGroup
      // react-leaflet-cluster's prop-update handler is still an unimplemented
      // //TODO as of 3.1.1, so
      // changing disableClusteringAtZoom on an existing instance has no
      // effect; force a remount by keying on the value it should take.
      key={`${disableClusteringAtZoom}-${maxClusterRadius}`}
      chunkedLoading
      showCoverageOnHover={false}
      iconCreateFunction={(cluster: { getChildCount: () => number }) => clusterIcon(cluster.getChildCount())}
      disableClusteringAtZoom={disableClusteringAtZoom}
      maxClusterRadius={maxClusterRadius}
    >
      {benches.map((bench) => (
        <MarkerWithPopup
          key={bench.id}
          bench={bench}
          visited={visitedSet.has(bench.id)}
          onToggleVisited={() => onToggleVisited(bench.id)}
          onViewDetail={() => onSelectBench(bench)}
          shouldOpen={openPopupId === bench.id}
          onPopupClose={onPopupClose}
        />
      ))}
    </MarkerClusterGroup>
  );
}

interface BenchMapProps {
  benches: Bench[];
  isLoading: boolean;
  /** Whether a search or filter is narrowing the list. */
  isFiltered: boolean;
  visitedSet: Set<number>;
  onToggleVisited: (id: number) => void;
  onSelectBench: (bench: Bench) => void;
  openPopupId?: number | null;
  onPopupClose?: (id: number) => void;
  isDrawerOpen?: boolean;
  initialZoom?: number;
}

export interface BenchMapHandle {
  locate: () => void;
  locating: boolean;
  flyTo: (latlng: [number, number], zoom?: number) => void;
}

const BenchMap = forwardRef<BenchMapHandle, BenchMapProps>(({ benches, isLoading, isFiltered, visitedSet, onToggleVisited, onSelectBench, openPopupId, onPopupClose, isDrawerOpen, initialZoom = 8 }, ref) => {
  const mapRef = useRef<L.Map | null>(null);
  const [userPosition, setUserPosition] = useState<L.LatLng | null>(null);
  const [locating, setLocating] = useState(false);

  const handleLocate = useCallback(() => {
    if (!navigator.geolocation || !mapRef.current || locating) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = L.latLng(pos.coords.latitude, pos.coords.longitude);
        setUserPosition(latlng);
        setLocating(false);
        mapRef.current?.flyTo(latlng, 13, { duration: 1.2, animate: !prefersReducedMotion() });
      },
      (err) => {
        setLocating(false);
        const msg =
          err.code === err.PERMISSION_DENIED
            ? "Posizione non disponibile: permesso negato"
            : err.code === err.TIMEOUT
              ? "Posizione non disponibile: richiesta scaduta"
              : "Posizione non disponibile: errore sconosciuto";
        toast.error(msg);
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }, [locating]);

  const flyTo = useCallback((latlng: [number, number], zoom: number = 13) => {
    mapRef.current?.flyTo(latlng, zoom, { duration: 1.2, animate: !prefersReducedMotion() });
  }, []);

  useImperativeHandle(ref, () => ({ locate: handleLocate, locating, flyTo }), [handleLocate, locating, flyTo]);

  return (
    <div className="relative w-full h-full">
      {/* Desktop: indicators + GPS button */}
      <div className="absolute top-4 right-4 z-1001 hidden lg:flex items-center gap-2">
        {isLoading && (
          <div className="bg-background/90 backdrop-blur-xs px-3 py-1.5 rounded-full shadow-xs border flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-medium text-muted-foreground">Carico le panchine…</span>
          </div>
        )}
        <button
          onClick={handleLocate}
          disabled={locating}
          className="size-11 flex items-center justify-center bg-background/95 rounded-full shadow-xs border hover:bg-muted transition-colors disabled:opacity-50"
          aria-label="Trova la mia posizione"
        >
          {locating ? (
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          ) : (
            <Crosshair className="text-foreground" size={18} />
          )}
        </button>
      </div>

      {/* Mobile: loading indicator */}
      {isLoading && (
        <div role="status" className="absolute inset-x-0 bottom-40 z-1001 flex justify-center lg:hidden">
          <div className="bg-background/95 px-4 py-2 rounded-full shadow-sm border flex items-center gap-2">
            <div className="size-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm text-muted-foreground">Carico le panchine…</span>
          </div>
        </div>
      )}

      <MapContainer
        center={[44.9, 9.5]}
        zoom={6}
        className="w-full h-full"
        zoomControl={false}
      >
        <BaseTileLayer />
        <ZoomControl position="bottomright" zoomInTitle="Ingrandisci" zoomOutTitle="Riduci" />
        <FitBounds benches={benches} isFiltered={isFiltered} disabled={!!openPopupId || isDrawerOpen} />
        <StoreMapRef mapRef={mapRef} />
        <MapController centerId={openPopupId || null} benches={benches} zoom={initialZoom} />
        <UserMarker position={userPosition} />
        <BenchMarkers
          benches={benches}
          visitedSet={visitedSet}
          onToggleVisited={onToggleVisited}
          onSelectBench={onSelectBench}
          openPopupId={openPopupId}
          onPopupClose={onPopupClose}
          initialZoom={initialZoom}
        />
      </MapContainer>
    </div>
  );
});

BenchMap.displayName = "BenchMap";

export default BenchMap;
