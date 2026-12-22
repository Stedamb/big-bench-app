import { Link } from "react-router-dom";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const NotFound = () => {
  useDocumentTitle("Pagina non trovata");

  return (
    <>
      <main className="container grid flex-1 place-items-center py-20 text-center">
        <div className="max-w-sm">
          <h1 className="mb-3 text-4xl sm:text-5xl">Qui non c'è nessuna panchina</h1>
          <p className="mb-6 text-muted-foreground">
            La pagina che cerchi non esiste o è stata spostata.
          </p>
          <Button asChild size="lg">
            <Link to="/">Torna alla mappa</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
