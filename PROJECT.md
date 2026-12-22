# Big Bench App - Project Status & Architecture

## 🚀 Overview
The Big Bench App has been transitioned from a static React application to a dynamic, database-driven platform. It now fetches live data from Supabase, featuring 485 official benches and 64 under construction (December 2026).

## 🏗️ Technical Architecture

### Frontend
- **Framework**: React 19 with TypeScript (strict) & Vite.
- **State Management**: TanStack Query (React Query) for all server state, including a shared cache of visited benches.
- **Map Engine**: Leaflet (React-Leaflet) using custom SVG markers.
- **Styling**: Tailwind CSS + shadcn/ui.

### Backend (Supabase)
- **Database**: PostgreSQL with Row Level Security (RLS) enabled.
- **Authentication**: Managed via Supabase Auth.
- **Storage**: Guestbook photos and avatars, scoped to the owner's path.

## 📊 Database Schema

### `benches`
The main catalog of official Big Benches.
- `id`: Unique identifier (matches official bench number).
- `name`, `slug`, `location`, `lat`, `lng`: Core spatial and descriptive data.
- `colors`: Array of primary/secondary hex codes.
- `is_official`: Boolean flag (true).

### `bench_colors`
Detailed color metadata for every bench.
- `bench_id`: Reference to `benches.id`.
- `color_name`: Human-readable color (e.g., "red", "blue").
- `color_hex`: Precise hex code extracted from source markers.

### `bench_wip`
Tracking benches currently under construction.
- `source_marker_id`: ID from the community GeoJSON.
- `notes`: Progress updates or community reports.

### `stamp_locations`
Shops that stamp the paper passport, from the official PDF: 1198 shops covering every bench.
- `bench_id`: Reference to `benches.id`.
- `name`, `address`, `opening_hours`, `notes`: As printed in the PDF, obvious typos aside.
- `phone`, `email`: Several values are stored as `a / b`; the UI renders one link for each.
- `location_type`: Italian category that picks the icon (`bar`, `negozio`, `ristorante`, ...), or null.
- A unique index on bench, name and address blocks repeated imports.

### `visited_benches`
User-specific interaction data.
- `user_id`: Reference to Auth profile.
- `bench_id`: Reference to bench.

## 🔁 Keeping the Catalogue Up to Date
Updates ship as SQL migrations, so each one is reviewable and recorded:
1.  **Benches**: compare the markers on the official map with `benches` and `bench_wip`. A bench that opens moves from the second table to the first, matched by `source_marker_id`.
2.  **Stamp shops**: replace the whole table from the new PDF in one transaction, with a row count check. Shops have no stable id, so row-by-row updates are not reliable.
3.  **Before applying**: back up the affected tables.

Known exceptions in the December 2026 data:
- Bench 18 has no row in the PDF. It uses the shops of bench 17, whose row reads "NUM. 2 BIG BENCH".
- Benches 459 (Matera) and 464 (Seggiano) are in the PDF but still under construction on the map, so their shops are left out.

## 🔄 Data Migration Logic
The first migration from `benches.geojson` to Supabase involved a specialized Node.js script (`migrate.js`) that:
1.  **Parsed HTML**: Extracted clean names and numbers from embedded HTML strings.
2.  **Color Extraction**: Used `jimp` to analyze the pixels of the original marker icons to determine the primary and secondary colors of the physical bench.
3.  **Geo-Inference**: Automatically mapped Italian provinces to their respective Regions.
4.  **Deduplication**: Handled overlapping entries between the GeoJSON and existing manual records.

## 🗺️ Map Implementation
- **Custom Bicolor Markers**: Markers split into two halves for benches with multiple colors.
- **Dynamic Bounds**: The map opens on Italy, where 97% of the benches are, then fits the results of each search or filter.
- **Visited benches**: Their markers show a tick instead of the bench glyph.
- **Performance**: Marker rendering is optimized for 500+ points on the map.
