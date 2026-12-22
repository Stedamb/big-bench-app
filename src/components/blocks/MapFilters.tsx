import { ChevronDown, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { translateCountry, translateRegion } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FilterMenuProps {
  label: string;
  allLabel: string;
  value: string;
  options: string[];
  translate: (value: string) => string;
  onChange: (value: string) => void;
}

const FilterMenu = ({ label, allLabel, value, options, translate, onChange }: FilterMenuProps) => {
  const active = value !== "all";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={active ? `${label}: ${translate(value)}` : label}
        className={cn(
          "flex h-11 min-w-0 flex-1 items-center justify-between gap-1.5 rounded-lg px-3 text-sm transition-colors hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:flex-none",
          active ? "font-medium text-primary" : "text-muted-foreground",
        )}
      >
        <span className="truncate">{active ? translate(value) : label}</span>
        <ChevronDown aria-hidden className="size-4 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="z-1100 max-h-80 min-w-48 overflow-y-auto">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          <DropdownMenuRadioItem value="all" className="min-h-10">{allLabel}</DropdownMenuRadioItem>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option} value={option} className="min-h-10">
              {translate(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

interface MapFiltersProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  selectedCountry: string;
  onCountryChange: (v: string) => void;
  selectedRegion: string;
  onRegionChange: (v: string) => void;
  onReset: () => void;
  countries: string[];
  regions: string[];
  totalResults: number;
  isReady: boolean;
}

const MapFilters = ({
  searchQuery, onSearchChange,
  selectedCountry, onCountryChange,
  selectedRegion, onRegionChange,
  onReset, countries, regions, totalResults, isReady,
}: MapFiltersProps) => {
  const isFiltering = searchQuery !== "" || selectedCountry !== "all" || selectedRegion !== "all";

  return (
    <div role="search" className="rounded-xl border border-border bg-background/95 p-1 shadow-md">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            name="q"
            autoComplete="off"
            aria-label="Cerca per nome, luogo o numero"
            placeholder="Nome, luogo o numero"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-11 border-none bg-transparent pl-9 pr-11 text-base sm:w-64 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Cancella ricerca"
              className="absolute right-0 top-0 grid size-11 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>

        <div className="flex items-center border-t border-border pt-1 sm:border-l sm:border-t-0 sm:pl-1 sm:pt-0">
          <FilterMenu
            label="Paese" allLabel="Tutti i Paesi" value={selectedCountry}
            options={countries} translate={translateCountry} onChange={onCountryChange}
          />
          {regions.length > 0 && (
            <FilterMenu
              label="Regione" allLabel="Tutte le regioni" value={selectedRegion}
              options={regions} translate={translateRegion} onChange={onRegionChange}
            />
          )}
        </div>
      </div>

      <div role="status">
        {isReady && isFiltering && (
          <p className="flex items-center justify-between gap-3 border-t border-border py-1 pl-3 text-sm text-muted-foreground">
            {totalResults === 0
              ? "Nessuna panchina con questi filtri"
              : totalResults === 1
                ? "1 panchina"
                : `${totalResults} panchine`}
            <button
              type="button"
              onClick={onReset}
              className="h-10 shrink-0 rounded-lg px-3 font-medium text-primary hover:bg-muted"
            >
              Azzera filtri
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

export default MapFilters;
