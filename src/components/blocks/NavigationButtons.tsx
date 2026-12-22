import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavigationButtonsProps {
  lat: number;
  lng: number;
  className?: string;
}

/** Opens the bench in Google Maps, either as a place or as a route. */
const NavigationButtons = ({ lat, lng, className }: NavigationButtonsProps) => (
  <div className={cn("grid grid-cols-2 gap-2", className)}>
    <Button asChild variant="outline" size="lg" className="px-3">
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
        target="_blank"
        rel="noreferrer"
      >
        <Navigation aria-hidden /> Indicazioni
      </a>
    </Button>
    <Button asChild variant="outline" size="lg" className="px-3">
      <a href={`https://www.google.com/maps?q=${lat},${lng}`} target="_blank" rel="noreferrer">
        <MapPin aria-hidden /> Google Maps
      </a>
    </Button>
  </div>
);

export default NavigationButtons;
