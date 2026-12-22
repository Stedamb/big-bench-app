import { Link } from "react-router-dom";
import type { Bench } from "@/hooks/useBenches";
import { benchColors } from "@/lib/color";

/** Rubber stamp inked in the bench's colour. Tilt derives from the id, so it is stable. */
const PassportStamp = ({ bench }: { bench: Bench }) => {
  const { primary } = benchColors(bench.colors);
  const tilt = ((bench.id * 37) % 15) - 7;

  return (
    <Link
      to={`/bench/${bench.id}`}
      className="group block rounded-xl p-2 text-center focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        aria-hidden
        className="stamp mx-auto grid size-24 place-items-center rounded-full transition-transform duration-200 ease-out group-hover:scale-105"
        style={{ "--stamp": primary, rotate: `${tilt}deg` } as React.CSSProperties}
      >
        <span className="font-display text-3xl leading-none tabular-nums">{bench.number}</span>
      </span>
      <span className="mt-3 line-clamp-2 block text-sm font-medium leading-snug">{bench.name}</span>
      <span className="sr-only">, panchina numero {bench.number}</span>
    </Link>
  );
};

export default PassportStamp;
