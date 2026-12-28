import { createFileRoute } from "@tanstack/react-router";
import { LogoGradini } from "@/components/ambiziosa-2027/kit";
import { QuizAmbiziosa } from "@/components/ambiziosa-2027/quiz";
import fotoCarlotta from "@/assets/ambassador-sala.jpg";

/* Pagina del quiz "Ambiziosa fa per te?" (28/12/2026): per chi conosce già Ambiziosa e vuole
   capire se fa per lei. Stesso quiz e stesso modulo del pop up della sales page.
   Testi: "Ambiziosa 2027 Quiz fa per te Carlotta.md". */

export const Route = createFileRoute("/quiz-ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Ambiziosa 2027 fa per te? Fai il quiz" },
      {
        name: "description",
        content: "Rispondi a 6 domande e scopri se Ambiziosa 2027 fa per te.",
      },
      { property: "og:title", content: "Ambiziosa 2027 fa per te?" },
      {
        property: "og:description",
        content: "Rispondi a 6 domande e scopri se Ambiziosa 2027 fa per te.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: QuizAmbiziosa2027,
});

function QuizAmbiziosa2027() {
  return (
    <div className="theme-ambiziosa-2027 flex min-h-dvh flex-col bg-secondary text-foreground">
      <header className="border-b-2 border-primary bg-background px-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 py-4">
          <span className="block whitespace-nowrap text-[17px] leading-none sm:text-2xl">
            <LogoGradini />
          </span>
          <span className="block whitespace-nowrap text-right font-condensed text-[11px] uppercase leading-tight tracking-[0.1em] text-foreground/70 sm:text-xs">
            <span className="block">6 e 7 febbraio</span>
            <span className="block">2027 · Genova</span>
          </span>
        </div>
      </header>

      <main className="relative isolate flex-1 overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
        {/* Carlotta sul palco a destra, solo da computer: da telefono si arriva prima al quiz. */}
        <div className="absolute right-0 top-0 -z-10 hidden h-[34rem] w-[58%] lg:block" aria-hidden>
          <img
            src={fotoCarlotta}
            alt=""
            className="h-full w-full object-cover object-[50%_20%] [mask-image:linear-gradient(to_right,transparent,black_45%)]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#282828]/10 via-[#282828]/20 to-[#282828]" />
        </div>
        <div className="mx-auto max-w-5xl text-center text-ink lg:text-left">
          <h1 className="text-balance font-display lg:max-w-[32rem] text-[2rem] leading-[1.1] tracking-tight sm:text-5xl">
            Vorresti venire ad Ambiziosa, ma non sai{" "}
            <span className="text-primary">se fa per te</span>?
          </h1>
          <div className="mx-auto mt-6 max-w-2xl space-y-3 lg:mx-0 lg:max-w-[29rem] text-[16px] leading-relaxed text-ink/90 sm:text-[18px]">
            <p>
              Il 6 e 7 febbraio ci vediamo a Genova per Ambiziosa 2027, due giorni dal vivo con me e
              il mio team.
            </p>
            <p>
              Il sabato ti facciamo vedere come si costruiscono offerte chiare, un percorso di
              vendita e un piano per l'anno.
              <br />
              La domenica ci lavori in gruppo, su un progetto che abbiamo preparato noi.
            </p>
            <p>
              Magari ti ispira e hai già visto la pagina dell'evento, però hai ancora qualche dubbio
              (ci sta).
              <br />
              Ecco perché ho preparato questo quiz: rispondi e ti dico sinceramente se è giusto per
              te adesso o se ti conviene aspettare.
            </p>
          </div>
        </div>
        <div className="mt-10 sm:mt-12">
          <QuizAmbiziosa inPagina />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer id="footer" className="border-t border-ink/10 bg-[#1f1f1f] px-5 py-12 text-center">
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-0">
          <span className="text-2xl">
            <LogoGradini dark />
          </span>
          <span className="mx-2 text-ink/40 max-sm:hidden" aria-hidden>
            ·
          </span>
          <span className="font-condensed text-xs uppercase tracking-[0.2em] text-ink/75">
            La struttura della tua visione imprenditoriale
          </span>
        </p>
        <nav className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm text-ink/75">
          {/* «Termini e condizioni» torna qui quando Carlotta riattiva il testo su Iubenda. */}
          <a
            href="https://www.iubenda.com/privacy-policy/47892266"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            Privacy policy
          </a>
          <span aria-hidden>·</span>
          <a
            href="https://www.iubenda.com/privacy-policy/47892266/cookie-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            Cookie policy
          </a>
          <span aria-hidden>·</span>
          <a href="mailto:info@carlottasgarra.it" className="underline-offset-4 hover:underline">
            Contatti
          </a>
        </nav>
        <div className="space-y-1 text-xs text-ink/70">
          <p className="font-semibold uppercase tracking-[0.16em] text-ink">
            C.S. ENDLESS GROUP SRL
          </p>
          <p>P.iva: 14295170964</p>
          <p>Viale Emilio Caldara 44 - Milano</p>
          <p>
            Email:{" "}
            <a href="mailto:info@carlottasgarra.it" className="underline underline-offset-2">
              info@carlottasgarra.it
            </a>
          </p>
        </div>
        <p className="mx-auto max-w-xl text-xs leading-relaxed text-ink/60">
          I risultati riportati sono individuali e non rappresentano una promessa o garanzia di
          risultati futuri: dipendono da variabili individuali come mercato di riferimento,
          applicazione pratica del metodo e impegno personale.
        </p>
        <p className="text-xs text-ink/60">© 2026 Ambiziosa</p>
      </div>
    </footer>
  );
}
