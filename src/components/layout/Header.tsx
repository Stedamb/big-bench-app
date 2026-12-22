import { LogIn, LogOut, MapPin, Mountain, Settings as SettingsIcon, User as UserIcon, Sun, Moon } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useThemeTransition } from "@/hooks/useThemeTransition";
import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useHaptics } from "@/lib/haptics";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NavMenu from "@/components/layout/NavMenu";

const Header = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, signOut } = useAuth();
  const { resolvedTheme, setTheme } = useThemeTransition();
  const { playHaptic } = useHaptics();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
    } catch {
      toast.error("Errore durante la disconnessione. Riprova.");
    }
  };

  const userName = user?.user_metadata?.display_name || user?.user_metadata?.full_name || user?.user_metadata?.name || null;

  const initials = (userName || user?.email || "?")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-1000 border-b border-border bg-background">
      <div className="container px-4 sm:px-8 py-2 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center transition-all duration-200 group-hover:bg-primary/15">
            <Mountain className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base leading-tight tracking-tight text-foreground">
              Big Bench
            </span>
            <span className="text-xs text-muted-foreground">
              Mappa e passaporto
            </span>
          </div>
        </Link>

        <nav aria-label="Principale" className="flex items-center gap-1 sm:gap-6">
          {/* Desktop nav links */}
          {[
            { to: "/", label: "Mappa", icon: MapPin },
            { to: "/guestbook", label: "Guestbook" },
            { to: "/progress", label: "Passaporto" },
          ].map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={`hidden sm:flex items-center gap-1.5 py-3 text-sm transition-colors duration-150 ${
                  active
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                {label}
              </Link>
            );
          })}

          {/* Desktop: user avatar / login */}
          <div className="hidden sm:flex items-center gap-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="rounded-full size-11 grid place-items-center focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring" aria-label="Apri menu utente">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.user_metadata?.avatar_url || user.user_metadata?.picture} alt="" />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 z-1100 border-0 shadow-lg">
                  <DropdownMenuLabel>
                    <p className="font-medium text-sm truncate">
                      {userName || user.email?.split("@")[0] || "Utente"}
                    </p>
                    <p className="text-xs text-muted-foreground truncate font-normal">
                      {user.email}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/settings")}>
                    <SettingsIcon className="w-4 h-4 mr-2" /> Impostazioni
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/progress")}>
                    <UserIcon className="w-4 h-4 mr-2" /> Il mio passaporto
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => {
                    playHaptic("light");
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  }}>
                    {resolvedTheme === "dark" ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                    {resolvedTheme === "dark" ? "Modalità chiara" : "Modalità scura"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 mr-2" /> Esci
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <button
                  onClick={() => {
                    playHaptic("light");
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  }}
                  aria-label={resolvedTheme === "dark" ? "Passa alla modalità chiara" : "Passa alla modalità scura"}
                  className="size-11 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-150"
                >
                  {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <Button asChild variant="outline">
                  <Link to="/auth"><LogIn aria-hidden /> Accedi</Link>
                </Button>
              </>
            )}
          </div>

          {/* Hamburger — mobile only */}
          <div className="sm:hidden"><NavMenu /></div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
