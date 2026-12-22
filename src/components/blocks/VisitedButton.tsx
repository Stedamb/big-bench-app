import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, LogIn, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useHaptics } from "@/lib/haptics";
import { cn } from "@/lib/utils";

interface VisitedButtonProps {
  visited: boolean;
  onToggleVisited: () => void;
  className?: string;
}

const CONFIRM_TIMEOUT = 3000;

/**
 * Marks a bench as visited in one tap. Removing a visit is the destructive
 * direction, so that is the one asking for a second tap.
 */
const VisitedButton = ({ visited, onToggleVisited, className }: VisitedButtonProps) => {
  const { user } = useAuth();
  const location = useLocation();
  const { playHaptic } = useHaptics();
  const [confirming, setConfirming] = useState(false);
  const [justMarked, setJustMarked] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (!user && !visited) {
    return (
      <Button asChild variant="secondary" className={className}>
        <Link to="/auth" state={{ from: location.pathname }}>
          <LogIn aria-hidden /> Accedi per segnarla
        </Link>
      </Button>
    );
  }

  const handleClick = () => {
    clearTimeout(timer.current);
    if (visited && !confirming) {
      playHaptic("light");
      setConfirming(true);
      timer.current = setTimeout(() => setConfirming(false), CONFIRM_TIMEOUT);
      return;
    }
    playHaptic(visited ? "medium" : "success");
    setConfirming(false);
    setJustMarked(!visited);
    onToggleVisited();
  };

  return (
    <Button
      variant={confirming ? "outline" : visited ? "accent" : "default"}
      className={cn(justMarked && visited && "animate-pop", className)}
      onClick={handleClick}
    >
      {confirming ? <Undo2 aria-hidden /> : <Check aria-hidden />}
      <span aria-live="polite">
        {confirming ? "Rimuovere la visita?" : visited ? "Visitata" : "Segna come visitata"}
      </span>
    </Button>
  );
};

export default VisitedButton;
