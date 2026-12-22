import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Footer from "@/components/layout/Footer";

const Cookies = () => {
  useDocumentTitle("Cookie Policy");
  return (
    <div className="flex-1 flex flex-col">
      <main className="container max-w-2xl px-5 sm:px-8 py-10 sm:py-14 flex-1">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl">Cookie Policy</h1>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-foreground/85">
          <p>
            BigBenchApp utilizza esclusivamente cookie tecnici e di sessione, necessari per
            l'autenticazione e per ricordare le tue preferenze (es. tema chiaro/scuro).
          </p>
          <p>
            Non utilizziamo cookie di profilazione o di terze parti a scopo pubblicitario.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cookies;
