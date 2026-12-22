import { Suspense, useEffect, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Header from "@/components/layout/Header";

export const PageLoader = () => (
  <div role="status" className="flex-1 grid place-items-center py-20">
    <Loader2 aria-hidden className="size-7 animate-spin text-primary" />
    <span className="sr-only">Caricamento…</span>
  </div>
);

/** Persistent frame: the header stays put while only the page below it changes. */
const AppShell = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  // New pages start at the top; back and forward keep the browser's position.
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <div className="min-h-svh flex flex-col">
      <a
        href="#contenuto"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-3000 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        Vai al contenuto
      </a>
      {pathname !== "/auth" && <Header />}
      <div id="contenuto" tabIndex={-1} className="flex-1 flex flex-col outline-hidden">
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </div>
    </div>
  );
};

export default AppShell;
