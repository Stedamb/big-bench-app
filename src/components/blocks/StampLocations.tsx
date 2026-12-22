import { Building, Clock, Coffee, Hotel, Info, Landmark, Mail, MapPin, Mountain, Phone, Store, Tractor, Users, Utensils, Wine, type LucideIcon } from "lucide-react";
import { splitContacts, toPlaceCase, type StampLocation } from "@/lib/benchData";

const ICONS: Record<string, LucideIcon> = {
  bar: Coffee,
  ristorante: Utensils,
  albergo: Hotel,
  cantina: Wine,
  ufficio: Building,
  negozio: Store,
  agriturismo: Tractor,
  rifugio: Mountain,
  circolo: Users,
  attrazione: Landmark,
};

const Row = ({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) => (
  <p className="flex items-start gap-2 text-sm text-muted-foreground">
    <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
    <span className="min-w-0 wrap-anywhere">{children}</span>
  </p>
);

const linkClass = "text-foreground underline decoration-border underline-offset-4 hover:decoration-primary";

/** Where to get the paper passport stamped: usually a bar or shop near the bench. */
const StampLocations = ({ locations }: { locations: StampLocation[] }) => (
  <section aria-labelledby="stamps">
    <h2 id="stamps" className="text-2xl">Dove timbrare il passaporto</h2>
    <ul className="mt-2 divide-y divide-border">
      {locations.map((loc) => {
        const Icon = ICONS[loc.location_type?.toLowerCase() ?? ""] ?? MapPin;
        return (
          <li key={loc.id} className="flex gap-3 py-4">
            <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <h3 className="font-sans text-base font-medium leading-snug tracking-normal">{toPlaceCase(loc.name)}</h3>
              {loc.address && (
                <Row icon={MapPin}>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc.name} ${loc.address}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {loc.address}
                  </a>
                </Row>
              )}
              {loc.opening_hours && <Row icon={Clock}>{loc.opening_hours}</Row>}
              {splitContacts(loc.phone).map((phone) => (
                <Row key={phone} icon={Phone}>
                  <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={`${linkClass} inline-block py-1`}>{phone}</a>
                </Row>
              ))}
              {splitContacts(loc.email).map((email) => (
                <Row key={email} icon={Mail}>
                  <a href={`mailto:${email}`} className={`${linkClass} inline-block py-1`}>{email}</a>
                </Row>
              ))}
              {loc.notes && <Row icon={Info}>{loc.notes}</Row>}
            </div>
          </li>
        );
      })}
    </ul>
  </section>
);

export default StampLocations;
