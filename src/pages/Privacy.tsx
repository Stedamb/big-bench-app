import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Footer from "@/components/layout/Footer";

const Privacy = () => {
  useDocumentTitle("Privacy Policy");
  return (
    <div className="flex-1 flex flex-col">
      <main className="container max-w-2xl px-5 sm:px-8 py-10 sm:py-14 flex-1">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl">Privacy Policy</h1>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-foreground/85">
          <p>
            BigBenchApp raccoglie l'indirizzo email al momento della registrazione e, su base
            volontaria, nome, username, bio, avatar e fotografie caricate nel Guestbook.
          </p>
          <p>
            I dati sono conservati tramite Supabase e usati esclusivamente per far funzionare le
            funzionalità dell'app (profilo, panchine visitate, guestbook). Non vengono venduti o
            condivisi con terze parti per finalità di marketing.
          </p>
          <p>
            Puoi richiedere la cancellazione del tuo account e dei dati associati in qualsiasi
            momento contattandoci.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
