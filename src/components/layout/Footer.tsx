import { Link } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Mappa" },
  { to: "/guestbook", label: "Guestbook" },
  { to: "/progress", label: "Passaporto" },
  { to: "/privacy", label: "Privacy" },
  { to: "/cookies", label: "Cookie" },
];

const Footer = () => (
  <footer className="mt-auto border-t border-border bg-card py-8">
    <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
      <p>
        <span className="font-display text-lg text-foreground">BigBenchApp</span>
        <span className="ml-3">© {new Date().getFullYear()}</span>
      </p>
      <nav aria-label="Piè di pagina" className="flex flex-wrap justify-center gap-x-1">
        {LINKS.map(({ to, label }) => (
          <Link key={to} to={to} className="rounded-lg px-3 py-3 transition-colors hover:text-foreground">
            {label}
          </Link>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;
