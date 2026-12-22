import { useId } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const VALUES = [1, 2, 3, 4, 5];

const starClass = (filled: boolean) =>
  filled ? "fill-primary text-primary" : "text-muted-foreground/50";

/** Read-only rating, announced once instead of as five loose icons. */
export const Stars = ({ value, className }: { value: number; className?: string }) => (
  <div role="img" aria-label={`${value} stelle su 5`} className="flex items-center gap-0.5">
    {VALUES.map((v) => (
      <Star key={v} aria-hidden className={cn("size-3.5", starClass(v <= value), className)} />
    ))}
  </div>
);

/** Rating input built on native radios, so arrow keys and screen readers just work. */
export const StarRatingInput = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-medium">Valutazione</legend>
      <div className="flex items-center gap-1 mt-1">
        {VALUES.map((v) => (
          <label
            key={v}
            className="size-11 -ml-2 first:-ml-2.5 grid place-items-center rounded-lg cursor-pointer has-focus-visible:ring-2 has-focus-visible:ring-ring"
          >
            <input
              type="radio"
              name={name}
              value={v}
              checked={value === v}
              onChange={() => onChange(v)}
              className="sr-only"
            />
            <span className="sr-only">{v === 1 ? "1 stella" : `${v} stelle`}</span>
            <Star aria-hidden className={cn("size-6 transition-colors", starClass(v <= value))} />
          </label>
        ))}
        {value > 0 && (
          <button
            type="button"
            onClick={() => onChange(0)}
            className="ml-2 h-11 px-2 text-sm text-muted-foreground hover:text-foreground underline underline-offset-4"
          >
            Azzera
          </button>
        )}
      </div>
    </fieldset>
  );
};
