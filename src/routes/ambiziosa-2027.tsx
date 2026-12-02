import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import carlottaStage from "@/assets/carlotta-presenting.jpg";
import carlottaPointing from "@/assets/carlotta-pointing.jpg";
import sharonSpeaking from "@/assets/sharon-speaking.jpg";
import proof1 from "@/assets/social-proof-1.jpg";
import proof2 from "@/assets/social-proof-2.jpg";
import proof3 from "@/assets/social-proof-3.jpg";
import proof4 from "@/assets/social-proof-4.jpg";
import proof5 from "@/assets/social-proof-5.jpg";
import proof7 from "@/assets/social-proof-7.jpg";
import proof8 from "@/assets/social-proof-8.jpg";
import proof11 from "@/assets/social-proof-11.jpg";
import proof13 from "@/assets/social-proof-13.jpg";

/* ----------------------------------------------------------------------------
   Sales page dell'evento dal vivo Ambiziosa 2027 (Genova, 6 e 7 febbraio 2027).
   Copy: copy-finale-sales-page-ambiziosa-2027.md (23 sezioni), usato alla lettera.
   I punti ancora aperti restano visibili in pagina con il componente <Ph>.
   ------------------------------------------------------------------------- */

// SEGNAPOSTO: link di pagamento dei tre biglietti, da sostituire prima della pubblicazione.
const TICKET_LINKS = {
  standard: "#link-checkout-standard-da-fornire",
  vip: "#link-checkout-vip-da-fornire",
  premium: "#link-checkout-premium-da-fornire",
};

// SEGNAPOSTO: URL dell'embed del video di presentazione (Vimeo o YouTube), quando c'è.
const PRESENTATION_VIDEO_EMBED: string | null = null;

// SEGNAPOSTO: foto dell'hotel con il cielo azzurro (import da src/assets), quando c'è.
const HOTEL_PHOTO: string | null = null;

const MICROCOPY = "100 posti in tutto · prezzi IVA inclusa · early ticket fino al 31 dicembre";

export const Route = createFileRoute("/ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Ambiziosa 2027 · Genova, 6 e 7 febbraio 2027" },
      {
        name: "description",
        content:
          "Due giorni dal vivo a Genova per costruire la struttura che trasforma la tua attività da freelance in un'azienda che ti sostiene. 100 posti.",
      },
      // Pagina ancora con i segnaposto: online solo per chi ha il link. Togliere prima del lancio.
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Ambiziosa2027,
});

/* ---------------------------------------------------------------- Utilità */

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return reduced;
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

function useInView<T extends HTMLElement>({ threshold = 0.2, rootMargin = "0px" }: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return { ref, inView };
}

// Da telefono un blocco entra dal basso quando ci si arriva; da computer è sempre visibile
// (stesso comportamento della lista d'attesa).
function Appear({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12, rootMargin: "0px 0px -10% 0px" });
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const shown = desktop || reduced || inView;
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translate3d(0, 28px, 0)",
        transition: "opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Pezzi comuni */

const GOLD = "text-[var(--gold-text)]";

// Segnaposto ben riconoscibile per i punti [DA CONFERMARE], [DA FORNIRE] e [DA APPROVARE].
function Ph({
  kind = "DA CONFERMARE",
  children,
  dark = false,
  inline = false,
  className = "",
}: {
  kind?: "DA CONFERMARE" | "DA FORNIRE" | "DA APPROVARE";
  children: React.ReactNode;
  dark?: boolean;
  inline?: boolean;
  className?: string;
}) {
  const box = dark
    ? "border-primary/80 bg-primary/10 text-ink"
    : "border-[#b8914a] bg-[#c9a45c]/15 text-foreground";
  const chip = dark ? "bg-primary text-[#282828]" : "bg-[#282828] text-primary";
  if (inline) {
    return (
      <span
        className={`mx-0.5 inline rounded-md border border-dashed px-1.5 py-0.5 align-baseline text-[0.85em] font-normal leading-relaxed [box-decoration-break:clone] ${box} ${className}`}
      >
        <span className={`mr-1.5 inline-block whitespace-nowrap rounded-sm px-1 py-px font-condensed text-[0.72em] uppercase tracking-[0.14em] ${chip}`}>
          {kind}
        </span>
        {children}
      </span>
    );
  }
  return (
    <div
      role="note"
      className={`flex flex-col items-start gap-1.5 rounded-xl border-2 border-dashed px-4 py-3 text-sm font-normal leading-relaxed sm:text-[0.95rem] ${box} ${className}`}
    >
      <span className={`rounded-full px-2.5 py-0.5 font-condensed text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${chip}`}>
        {kind}
      </span>
      <span>{children}</span>
    </div>
  );
}

function Eyebrow({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={`font-condensed text-xs uppercase tracking-[0.3em] sm:text-sm ${dark ? "text-ink/70" : "text-foreground/65"} ${className}`}
    >
      {children}
    </p>
  );
}

// Bottone oro unico della pagina: pillola, gradiente a tre ori, testo nero sporco, luce ogni 5s.
function GoldButton({
  href = "#biglietti",
  children,
  className = "",
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`glow-sweep relative inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3.5 text-center font-condensed text-sm font-semibold uppercase tracking-[0.15em] text-[#282828] transition-transform hover:-translate-y-0.5 sm:px-12 ${className}`}
      style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
    >
      {children}
    </a>
  );
}

function BookCta({ dark = false, align = "center" }: { dark?: boolean; align?: "center" | "left" }) {
  return (
    <div className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}>
      <GoldButton>Prenota il tuo biglietto</GoldButton>
      <p className={`text-xs italic leading-relaxed sm:text-sm ${dark ? "text-ink/70" : "text-foreground/70"}`}>{MICROCOPY}</p>
    </div>
  );
}

// Segnaposto visivo per una foto che non c'è ancora.
function PhotoPh({ label, dark = false, className = "" }: { label: string; dark?: boolean; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center p-4 ${dark ? "bg-ink/5" : "bg-card"} ${className}`}
      style={{
        backgroundImage: dark
          ? "repeating-linear-gradient(135deg, rgb(244 242 238 / 0.05) 0 12px, transparent 12px 24px)"
          : "repeating-linear-gradient(135deg, rgb(40 40 40 / 0.05) 0 12px, transparent 12px 24px)",
      }}
    >
      <Ph kind="DA FORNIRE" dark={dark} className="max-w-[16rem] text-xs sm:text-sm">
        {label}
      </Ph>
    </div>
  );
}

function PlayCircle({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-primary text-[#282828] ${small ? "h-11 w-11" : "h-14 w-14 sm:h-20 sm:w-20"}`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className={`${small ? "h-5 w-5" : "h-6 w-6 sm:h-9 sm:w-9"} ml-0.5`} fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

/* ---------------------------------------------------------------- 1. Header fisso */

function Header() {
  const [pastHero, setPastHero] = useState(false);
  const [atFaq, setAtFaq] = useState(false);
  // La pillola delle domande compare solo quando si torna su: mentre si legge scorrendo
  // verso il basso resta nascosta e non copre il testo (né da telefono né da computer).
  const [scrollingUp, setScrollingUp] = useState(false);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        setScrollingUp(y < lastY);
        lastY = y;
      }
      const hero = document.getElementById("hero");
      setPastHero(!!hero && hero.getBoundingClientRect().bottom <= 80);
      // La pillola delle domande sparisce quando la FAQ è sullo schermo e sul footer,
      // così non copre le risposte né le ultime righe della pagina.
      const faq = document.getElementById("domande");
      const footer = document.getElementById("footer");
      const vh = window.innerHeight;
      const faqRect = faq?.getBoundingClientRect();
      const footRect = footer?.getBoundingClientRect();
      setAtFaq(
        (!!faqRect && faqRect.top < vh * 0.85 && faqRect.bottom > 0) || (!!footRect && footRect.top < vh),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const pillVisible = pastHero && !atFaq && scrollingUp;

  return (
    <>
      <header className="fixed left-1/2 top-3 z-50 w-[94%] max-w-5xl -translate-x-1/2 rounded-[1.75rem] bg-background/90 shadow-lg backdrop-blur-md sm:top-4">
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-5">
          <a href="#top" className="shrink-0 font-display text-[15px] leading-none tracking-tight text-foreground sm:text-xl">
            Ambiziosa <span className={GOLD}>2027</span>
          </a>
          <span
            className={`hidden min-w-0 text-center font-condensed text-xs uppercase leading-tight tracking-[0.14em] text-foreground/80 transition-opacity duration-300 md:block ${
              pastHero ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!pastHero}
          >
            Early ticket fino al 31 dicembre · -10% per la community
          </span>
          <a
            href="#biglietti"
            className="glow-sweep relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] text-[#282828] transition-transform hover:-translate-y-0.5 sm:px-8 sm:text-sm sm:tracking-[0.15em]"
            style={{ backgroundImage: "var(--gradient-gold)" }}
          >
            Prenota il tuo biglietto
          </a>
        </div>
        {/* Da telefono l'etichetta early ticket scende in una seconda riga, solo dopo l'hero. */}
        <div
          className={`grid transition-[grid-template-rows] duration-300 md:hidden ${pastHero ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          aria-hidden={!pastHero}
        >
          <div className="overflow-hidden">
            <p className="border-t border-border/70 px-3 py-1.5 text-center font-condensed text-[10px] uppercase leading-tight tracking-[0.12em] text-foreground/80">
              Early ticket fino al 31 dicembre · -10% per la community
            </p>
          </div>
        </div>
      </header>

      <a
        href="#domande"
        className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 rounded-full bg-secondary px-4 py-2.5 font-condensed text-xs uppercase tracking-[0.14em] text-ink shadow-lg ring-1 ring-primary/70 transition-[opacity,transform] duration-300 hover:-translate-y-0.5 sm:right-6 sm:text-sm ${
          pillVisible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-hidden={!pillVisible}
        tabIndex={pillVisible ? undefined : -1}
      >
        Hai una domanda?
      </a>
    </>
  );
}

/* ---------------------------------------------------------------- 2. Video di presentazione */

function VideoIntro() {
  return (
    <section id="top" className="bg-background px-5 pb-16 pt-28 sm:pb-20 sm:pt-36">
      <div className="mx-auto max-w-4xl">
        <Appear>
          <h2 className="text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Prima di tutto, <span className={GOLD}>guarda questo video</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-foreground/80 sm:text-lg">
            Ti racconto cosa faremo a Genova e perché ho deciso di farlo così.
          </p>
        </Appear>
        <Appear className="mt-8 sm:mt-10">
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-secondary shadow-2xl">
            {PRESENTATION_VIDEO_EMBED ? (
              <iframe
                src={PRESENTATION_VIDEO_EMBED}
                title="Video di presentazione di Ambiziosa 2027"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 sm:gap-5">
                <PlayCircle />
                <Ph kind="DA FORNIRE" dark className="max-w-md text-xs sm:text-sm">
                  video di presentazione orizzontale 16:9, da Carlotta
                </Ph>
              </div>
            )}
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 3. Hero */

function Hero() {
  return (
    <section id="hero" className="relative flex min-h-svh items-center overflow-hidden bg-secondary px-5 py-24 sm:py-28">
      {/* Da telefono la foto sta dietro a tutto con il velo scuro; da computer occupa
          la parte destra, così il titolo non finisce sopra Carlotta. */}
      <div className="absolute inset-0 md:left-auto md:w-[62%]">
        <img
          src={carlottaStage}
          alt="Carlotta sul palco durante Ambiziosa"
          className="h-full w-full object-cover object-[62%_30%] md:object-[58%_30%]"
        />
        <div className="absolute inset-0 bg-[#282828]/70 md:bg-[#282828]/25" aria-hidden />
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#282828] to-transparent max-md:hidden"
          aria-hidden
        />
      </div>
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl md:max-w-[min(48rem,52vw)]">
          <Appear>
            <Eyebrow dark>Da freelance ad azienda</Eyebrow>
            <h1 className="mt-4 font-display text-[2.15rem] leading-[1.12] tracking-tight text-ink sm:text-6xl">
              Costruisci la struttura per trasformare la tua attività da freelance in{" "}
              <span className="text-primary">un'azienda che ti sostiene</span>.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink/90 sm:text-xl">
              Due giorni in cui mettere a terra la struttura per fare il grande passo e trasformare la tua attività
              attuale in un'azienda stabile e che fattura: offerte, funnel di vendita, fisco, gestione clienti.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
              Un sabato di formazione e una domenica di laboratorio pratico in gruppo, con 100 posti in tutto.
            </p>
          </Appear>
          <Appear className="mt-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
              <GoldButton>Prenota il tuo biglietto</GoldButton>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-ink/30 px-3 py-1.5 font-condensed text-[11px] uppercase tracking-[0.16em] text-ink sm:text-xs">
                  Sabato 6 e domenica 7 febbraio 2027
                </span>
                <span className="rounded-full border border-ink/30 px-3 py-1.5 font-condensed text-[11px] uppercase tracking-[0.16em] text-ink sm:text-xs">
                  Genova
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs italic leading-relaxed text-ink/70 sm:text-sm">{MICROCOPY}</p>
          </Appear>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 4. Filtro d'apertura */

const P_LIGHT = "text-base leading-relaxed text-foreground/80 sm:text-lg [&_strong]:font-semibold [&_strong]:text-foreground";
const P_DARK = "text-base leading-relaxed text-ink/75 sm:text-lg [&_strong]:font-semibold [&_strong]:text-ink";

function OpeningFilter() {
  return (
    <section className="bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <Appear>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Se cerchi un evento in cui applaudire e prendere appunti,{" "}
            <span className={GOLD}>Ambiziosa non fa per te</span> :)
          </h2>
          <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
            <p>Così ci capiamo subito.</p>
            <p>
              Mi sono rotta le palle degli eventi in cui si applaude tanto, si scrivono appunti e poi, quando torni a
              casa, hai ancora più dubbi di prima.
            </p>
            <p>
              Ambiziosa 2027 è un evento dal vivo di due giorni a Genova in cui <strong>si lavora</strong>: il sabato
              ti mostreremo come si costruisce un'azienda e la domenica ci metteremo all'opera, al computer, in un
              laboratorio pratico insieme a un piccolo gruppo di altre imprenditrici.
            </p>
            <p>
              Niente regia, niente sigle, niente "entra lo speaker" con le luci che si abbassano.
              <br />
              Un proiettore, le slide e tanto lavoro (tipo università, ma con l'aperitivo alla fine).
            </p>
            <p>
              <strong>È pensato per chi ha già dei clienti</strong>, anche pochi, anche non tutti i mesi, che tu sia
              consulente, coach, estetista, insegnante di yoga o architetta.
              <br />
              Se hai la visione in grande va bene anche se sei agli inizi, perché vedrai già tutta la strada e ti
              risparmierai un sacco di errori.
              <br />
              Se invece parti da zero, cioè non hai ancora venduto niente, per ora non è il momento giusto.
            </p>
            <p>
              Ah, dentro ogni imprenditrice ci sono due parti.
              <br />
              <strong>La guerriera</strong>, che trova clienti, vende, risponde ai messaggi dal letto e regge tutto
              sulle sue spalle.
              <br />E <strong>l'angelo</strong>, che vorrebbe vivere bene, avere del tempo per sé e restare se stessa
              mentre il lavoro cresce.
            </p>
            <p>Ora, scommetto che oggi in te lavora SOLO la guerriera.</p>
            <p className="italic">Ne riparliamo più giù, promesso.</p>
          </div>
        </Appear>
        <Appear className="md:pt-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:sticky md:top-28">
            <img src={proof2} alt="Partecipanti all'edizione 2026 di Ambiziosa" className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" loading="lazy" />
            <img src={proof11} alt="Una partecipante prende appunti ad Ambiziosa 2026" className="aspect-[4/5] w-full rounded-3xl object-cover" loading="lazy" />
            <img src={proof4} alt="La sala di Ambiziosa 2026" className="aspect-[4/5] w-full rounded-3xl object-cover" loading="lazy" />
            <img src={proof13} alt="Partecipanti in ascolto ad Ambiziosa 2026" className="col-span-2 aspect-[16/9] w-full rounded-3xl object-cover" loading="lazy" />
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 5. Il dopo che nessuno racconta */

// Scala da freelance ad azienda: si legge dal basso. I gradini oro sono quelli che nessuno spiega.
const STAIRS_TOP = ["La visione della tua azienda", "Il team", "Il fisco", "Il previsionale", "Le ads", "I funnel di vendita"];

function Staircase() {
  return (
    <figure className="my-12 rounded-3xl border border-ink/10 bg-ink/[0.04] p-5 sm:p-8" aria-label="La scala da freelance ad azienda">
      <div className="flex flex-col items-center gap-2">
        {STAIRS_TOP.map((label, i) => (
          <div
            key={label}
            className="rounded-lg bg-primary px-3 py-2 text-center font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-[#282828] sm:text-sm"
            style={{ width: `${55 + i * 8}%` }}
          >
            {label}
          </div>
        ))}
        <div className="relative my-3 w-full border-t-2 border-dashed border-ink/50">
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-[#2e2e2e] px-3 font-condensed text-[11px] uppercase tracking-[0.18em] text-ink sm:text-xs">
            Qui si fermano quasi tutte
          </span>
        </div>
        <div className="w-full rounded-lg bg-ink/10 px-3 py-2.5 text-center font-condensed text-[11px] uppercase tracking-[0.16em] text-ink/85 sm:text-sm">
          Contenuti, ganci, script e prime offerte
        </div>
      </div>
    </figure>
  );
}

function AfterNobodyTells() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Appear>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            Tutti ti insegnano a trovare clienti.{" "}
            <span className="text-primary">Nessuno ti spiega cosa fare quando arrivano.</span>
          </h2>
        </Appear>
        <Appear className={`mt-8 space-y-5 ${P_DARK}`}>
          <p>Pensa a come cresce un'attività come la tua, un gradino alla volta.</p>
          <p>
            Sul primo gradino ci sono i contenuti, i ganci, gli script e le prime offerte.
            <br />
            È la parte che ti porta i clienti ed è quella di cui parlano tutti.
          </p>
          <p>
            Subito sopra c'è una riga tratteggiata, quella in cui <strong>si fermano quasi tutte</strong>.
          </p>
          <p>
            Oltre quella riga ci sono i funnel di vendita, cioè il percorso che porta una persona dal tuo profilo
            all'acquisto, poi le ads, il previsionale, il fisco, il team e, in cima, la visione della tua azienda.
            <br />
            Quella parte non te la spiega mai nessuno.
          </p>
        </Appear>
        <Appear>
          <Staircase />
        </Appear>
        <Appear className={`space-y-5 ${P_DARK}`}>
          <p>Io l'ho scoperto nel modo peggiore.</p>
          <p>
            Ero uscita dal forfettario senza nessun tipo di previsionale e da due anni lavoravo in regime ordinario.
            <br />
            Era giugno quando ho aperto l'email e ho trovato <strong>un F24 da 51 mila euro</strong>.
          </p>
          <p>
            Avevo appena comprato casa e di lì a un mese avrei dovuto aprire la mia società.
            <br />
            Ho chiamato mio padre e gli ho detto: "Pa', perfetto, io posso mollare tutto."
            <br />
            Poi gli ho spiegato perché: "Sto lavorando da due anni per lo Stato, perché ho il 62% di tasse."
          </p>
          <p>
            Il lavoro c'era, quindi.
            <br />
            <strong>Mi mancava la struttura</strong> che mi dicesse quanto avrei pagato, quando e cosa mi sarebbe
            rimasto in tasca.
          </p>
          <p>
            Ecco perché, se oggi corri tutto il giorno e a fine mese speri che arrivino clienti, non è colpa tua.
            <br />
            Se sei arrivata fin qui con dei clienti, la bravura l'hai già dimostrata.
            <br />
            Ti manca la struttura, perché nessuno te l'ha mai insegnata.
          </p>
          <p>
            <strong>Ad Ambiziosa 2027 ti porto la mia azienda</strong>: gli errori, le notti insonni e le persone che
            la fanno funzionare ogni giorno.
            <br />
            Poi la domenica ci mettiamo al lavoro insieme, in un laboratorio pratico.
          </p>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 6. Cosa facciamo insieme */

const STAGES: { title: string; body: React.ReactNode; close?: string }[] = [
  {
    title: "Chi sei e come comunichi",
    body: (
      <>
        <p>
          Si parte da te, perché un'azienda regge solo se sopra c'è una persona riconoscibile.
          <br />
          Ti racconterò com'è stato passare da freelance ad azienda senza perdere me stessa: è stato molto difficile,
          te lo assicuro.
          <br />
          Poi Sharon ti mostrerà dal vivo come si costruisce una strategia di contenuti tua, con un metodo che potrai
          rifare da sola ogni volta che ti servirà.
        </p>
        <p>
          <strong>Un'azienda regge solo se la costruisci sulla persona che sei.</strong>
        </p>
      </>
    ),
  },
  {
    title: "Come arrivano i clienti",
    body: (
      <p>
        Trovi clienti ogni mese, ma sei sicura di trovarli anche fra due mesi?
        <br />
        Vito ti spiegherà come far arrivare persone nuove con le ads.
        <br />
        Andrea ti porterà i funnel e i lanci: come accompagni una persona dal tuo profilo all'acquisto e come
        organizzi l'apertura delle vendite di una tua offerta.
        <br />
        <strong>Uscirai sapendo da dove vuoi far arrivare i clienti del mese prossimo</strong>, invece di sperarci.
      </p>
    ),
    close: "Da qui in poi non si va più a fortuna.",
  },
  {
    title: "Le offerte e il fisco",
    body: (
      <p>
        Da freelance basta un'offerta, una call e via.
        <br />
        Da azienda servono più offerte che girano insieme: una più accessibile che porta da te persone nuove, una
        intermedia e una più importante.
        <br />
        Il commercialista Matteo Pesce ti spiegherà quando conviene passare da freelance a società, cosa cambia e
        quanto si paga di tasse (so che è un argomento noioso, ma è il pezzo che a me nessuno aveva raccontato).
        <br />
        <strong>Saprai cosa vendere e cosa cambia con le tasse se passi a società</strong>, prima che te lo dica un
        F24.
      </p>
    ),
    close: "I conti, da adesso, li fai prima di vendere.",
  },
  {
    title: "Il team, il previsionale e la visione",
    body: (
      <p>
        Nel pomeriggio del sabato ti farò vedere come si costruisce un team: a chi passare una parte del lavoro,
        quanto chiedere e come tenerlo organizzato.
        <br />
        Poi ti racconterò le colonne portanti della mia azienda, cioè gli errori che ho fatto e i punti saldi che mi
        tengono in piedi, perché per me il 90% del fare impresa è gestione emotiva (e di errori, credimi, ne ho fatti
        parecchi).
        <br />
        Chiuderemo con il previsionale e la visione:{" "}
        <strong>come si decide che fatturato fare nel 2027, con quali offerte e dove portare la tua azienda</strong>.
      </p>
    ),
    close: "È qui che la guerriera smette di fare tutto da sola.",
  },
];

function WhatWeBuild() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["index"]));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((n) => n && io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="md:sticky md:top-32 md:self-start">
          <Appear>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Dalla persona all'azienda: <span className={GOLD}>ecco cosa costruiamo insieme in due giorni.</span>
            </h2>
            {/* Indicatore di tappa: da computer segue il blocco che si sta leggendo. */}
            <ol className="mt-10 hidden gap-3 md:flex" aria-hidden>
              {STAGES.map((s, i) => (
                <li key={s.title} className="flex-1">
                  <div className={`h-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-primary" : "bg-border"}`} />
                  <p
                    className={`mt-2 font-condensed text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                      i === active ? "text-foreground" : "text-foreground/45"
                    }`}
                  >
                    0{i + 1}
                  </p>
                </li>
              ))}
            </ol>
          </Appear>
        </div>
        <div className="space-y-6">
          {STAGES.map((s, i) => (
            <div key={s.title} ref={(n) => {
                refs.current[i] = n;
              }} data-index={i}>
              <Appear>
                <article className="rounded-3xl border border-border bg-card/60 p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-condensed text-lg font-semibold text-[#282828]"
                      style={{ backgroundImage: "var(--gradient-gold)" }}
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
                      <span className="sr-only">{i + 1}. </span>
                      {s.title}
                    </h3>
                  </div>
                  <div className={`mt-5 space-y-4 ${P_LIGHT}`}>{s.body}</div>
                  {s.close ? (
                    <p className="mt-5 border-t border-dashed border-border pt-4 font-display text-xl leading-snug text-foreground sm:text-2xl">
                      {s.close}
                    </p>
                  ) : null}
                </article>
              </Appear>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 7. Come funzionano i due giorni */

function TwoDays() {
  return (
    <section className="bg-card px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Come funzionano i due giorni di <span className={GOLD}>Ambiziosa 2027</span>?
          </h2>
        </Appear>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Appear>
            <article className="h-full rounded-3xl bg-background p-6 sm:p-8">
              <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
                Sabato 6 febbraio, dalle 9:30 alle 18: la formazione
              </h3>
              <p className={`mt-5 ${P_LIGHT}`}>
                Il sabato ti mostreremo come si costruisce un'azienda, un pezzo alla volta e in crescendo.
                <br />
                La mattina partiremo da te, con identità, contenuti, ads e la parte fiscale.
                <br />
                Dopo il pranzo, che è incluso, entreremo nell'azienda: sistema di offerte, funnel, team e, per
                chiudere, il mio intervento su colonne portanti, previsionale e visione.
                <br />
                Alla fine ci sarà un'ora di domande e risposte e <strong>ti consegneremo il workbook</strong> che
                userai il giorno dopo.
              </p>
            </article>
          </Appear>
          <Appear>
            <article className="h-full rounded-3xl bg-background p-6 sm:p-8">
              <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
                Sabato sera, dalle 19:30: lo speed date
              </h3>
              <p className={`mt-5 ${P_LIGHT}`}>
                Al posto della serata libera c'è lo speed date, per conoscere le altre partecipanti.
                <br />
                Ti spiego come funziona più giù.
              </p>
            </article>
          </Appear>
          <Appear>
            <article className="h-full rounded-3xl bg-background p-6 sm:p-8">
              <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
                Domenica 7 febbraio, dalle 9 alle 16: il laboratorio
              </h3>
              <div className={`mt-5 space-y-4 ${P_LIGHT}`}>
                <p>Ti siederai con il tuo gruppo, aprirai il computer e lavorerai con il workbook in un laboratorio pratico.</p>
                <Ph>domenica su propria azienda o su progetti definiti prima, da Carlotta</Ph>
                <p>
                  Sul workbook c'è un esercizio per ognuno di questi temi: identità, strategia di contenuti, sistema di
                  offerte, ads, funnel, previsionale e visione.
                  <br />
                  Mezz'ora prima delle 16 metterai insieme il lavoro della giornata e{" "}
                  <strong>dirai al tuo gruppo cosa porti a casa</strong>.
                  <br />
                  Poi si chiude con l'aperitivo insieme a me e al team.
                </p>
              </div>
            </article>
          </Appear>
        </div>
        <Appear className="mt-6">
          <p className="rounded-3xl bg-secondary px-6 py-5 text-center text-base leading-relaxed text-ink/85 sm:text-lg [&_strong]:font-semibold [&_strong]:text-primary">
            <strong>Mi raccomando, porta il computer</strong>, perché ti servirà per tutta la giornata.
          </p>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 8. Chi ti guida: Carlotta */

function Host() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <Appear>
          <img
            src={carlottaPointing}
            alt="Carlotta Sgarra sul palco"
            className="mx-auto aspect-[3/4] w-full max-w-sm rounded-3xl object-cover object-[50%_20%] md:max-w-none"
            loading="lazy"
          />
        </Appear>
        <Appear>
          <Eyebrow dark>Chi ti guida</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink sm:text-6xl">
            Carlotta <span className="text-primary">Sgarra</span>
          </h2>
          <div className={`mt-8 space-y-5 ${P_DARK}`}>
            <p>
              Lavoro con professioniste e imprenditrici che vogliono trasformare la loro attività in un'azienda
              strutturata, senza perdere se stesse per strada.
            </p>
            <p>
              Ho iniziato con un telefono in mano, due fratelli nella stessa stanza, un gatto che mi teneva compagnia
              come fosse il mio primo fan e tantissima paura di fallire agli occhi dei miei genitori.
            </p>
            <p>Lavoravo dieci ore al giorno e il mio conto restava fisso sugli 800 euro al mese.</p>
            <p>
              Poi ho studiato tantissimo, ho speso oltre 70.000 euro in formazione e sono arrivate le clienti.
              <br />
              Solo che c'erano mesi da 5.000 euro seguiti da mesi da 800 e io mi sentivo sempre indietro, anche
              facendo tutto GIUSTO.
            </p>
            <p>
              Quando ho rimesso al centro la persona che sono, sono cambiati i contenuti, i clienti e i soldi.
              <br />
              Poi sono arrivati la struttura e il team.
            </p>
            <p>
              Oggi ho un'azienda, un team che è diventato famiglia e{" "}
              <strong>ho accompagnato più di 1.500 professioniste</strong>.
            </p>
            <p>
              Ad Ambiziosa ti porto tutto quello che ho imparato per strada, così tu ci arrivi con meno notti insonni
              di me.
            </p>
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 9. Il team */

const TEAM: { name: string; role: string; line: string; bio?: string; photo?: string; photoPos?: string }[] = [
  {
    name: "Sharon",
    role: "Contenuti",
    line: "Ti mostra dal vivo come si costruisce una strategia di contenuti tua.",
    bio: "una riga di bio con una credenziale di Sharon",
    photo: sharonSpeaking,
    photoPos: "35% 40%",
  },
  {
    name: "Vito",
    role: "Ads",
    line: "Spiega come far arrivare persone nuove con le ads.",
    bio: "una riga di bio con una credenziale di Vito",
  },
  {
    name: "Matteo Pesce",
    role: "Commercialista",
    line: "Chiarisce quando conviene passare da freelance a società, cosa cambia e quanto si paga di tasse.",
    bio: "una riga di bio con una credenziale di Matteo",
  },
  {
    name: "Andrea Bonomo",
    role: "Funnel e lanci",
    line: "Fa vedere come si porta una persona dal tuo profilo all'acquisto e come si organizza un lancio.",
    bio: "una riga di bio con una credenziale di Andrea",
  },
];

function Team() {
  const track = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => {
    const node = track.current;
    if (!node) return;
    const card = node.querySelector("article");
    node.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Appear>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
                Chi sale sul palco con me: <span className={GOLD}>il team che fa funzionare la mia azienda</span>.
              </h2>
              <p className={`mt-6 ${P_LIGHT}`}>
                Sono le persone che conoscono la mia azienda dall'interno e che ti guideranno nei temi dei due giorni.
              </p>
            </div>
            <div className="hidden shrink-0 gap-3 md:flex">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:bg-foreground hover:text-background"
                aria-label="Formatori precedenti"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-colors hover:bg-foreground hover:text-background"
                aria-label="Formatori successivi"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Appear>
      </div>
      <div
        ref={track}
        className="mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] [&::-webkit-scrollbar]:hidden"
      >
        {TEAM.map((m) => (
          <article key={m.name} className="flex w-[78%] shrink-0 snap-start flex-col sm:w-[19rem]">
            {m.photo ? (
              <img
                src={m.photo}
                alt={m.name}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
                style={{ objectPosition: m.photoPos }}
                loading="lazy"
              />
            ) : (
              <PhotoPh label={`foto di ${m.name}`} className="aspect-[4/5] w-full rounded-3xl" />
            )}
            <h3 className="mt-5 font-display text-2xl leading-tight tracking-tight text-foreground">{m.name}</h3>
            <p className={`mt-2 font-condensed text-xs uppercase tracking-[0.2em] ${GOLD}`}>{m.role}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/80 sm:text-base">{m.line}</p>
            {m.bio ? (
              <Ph kind="DA FORNIRE" className="mt-3 text-xs sm:text-sm">
                {m.bio}
              </Ph>
            ) : null}
          </article>
        ))}
        <article className="flex w-[78%] shrink-0 snap-start flex-col sm:w-[19rem]">
          <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl border-2 border-dashed border-border bg-card/60">
            <span className="font-display text-5xl text-foreground/25" aria-hidden>
              +
            </span>
          </div>
          <h3 className="mt-5 font-display text-2xl leading-tight tracking-tight text-foreground">Altri formatori</h3>
          <p className={`mt-2 font-condensed text-xs uppercase tracking-[0.2em] ${GOLD}`}>In arrivo</p>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
            Stiamo chiudendo gli ultimi nomi: li scoprirai qui.
          </p>
        </article>
        <div className="w-1 shrink-0" aria-hidden />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 10. Per chi è e per chi non è */

function ForWho() {
  return (
    <section className="bg-card px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            A chi serve Ambiziosa 2027 <span className={GOLD}>e a chi no?</span>
          </h2>
        </Appear>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Appear>
            <article className="h-full rounded-3xl bg-background p-6 sm:p-10">
              <p className="font-condensed text-xs uppercase tracking-[0.2em] text-foreground sm:text-sm">Fa per te se</p>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
                Hai già dei clienti e senti che così non regge più
              </h3>
              <ol className="mt-6 space-y-4">
                {[
                  "Hai dei clienti (anche pochi o non tutti i mesi) e fai quasi tutto da sola.",
                  "Ti ripeti spesso \"Se mi fermo io, si ferma tutto.\"",
                  "Questo mese il lavoro c'è, ma non sai se ci sarà anche fra due mesi.",
                  "Vuoi entrare nel 2027 sapendo che fatturato vuoi, con quali offerte e chi lavorerà con te.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-condensed text-sm font-semibold text-[#282828]"
                      style={{ backgroundImage: "var(--gradient-gold)" }}
                    >
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </article>
          </Appear>
          <Appear>
            <article className="h-full rounded-3xl border border-border p-6 sm:p-10">
              <p className="font-condensed text-xs uppercase tracking-[0.2em] text-foreground/60 sm:text-sm">Non fa per te se</p>
              <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-foreground/55 sm:text-3xl">
                Adesso non è il momento giusto per te
              </h3>
              <ol className="mt-6 space-y-4">
                {[
                  "Non hai ancora venduto niente: prima ti servono i primi clienti, poi la struttura.",
                  "Cerchi un evento in cui stare seduta in sala ad ascoltare: qui la domenica lavorerai al computer.",
                  "Speri che due giorni sistemino tutto da soli (magari fosse così, lo vorrei anch'io).",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/30 font-condensed text-sm text-foreground/70">
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </article>
          </Appear>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 11. Video testimonianze */

function VideoTestimonials() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            Cosa raccontano le imprenditrici che <span className="text-primary">c'erano l'anno scorso</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_DARK}`}>
            Ambiziosa 2027 è la seconda edizione.
            <br />
            Queste sono alcune delle imprenditrici che c'erano alla prima, con le loro parole.
          </p>
        </Appear>
        <Appear className="mt-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`relative flex aspect-[9/16] flex-col items-center justify-center gap-3 rounded-2xl border border-ink/15 bg-ink/[0.04] ${i > 1 ? "max-md:hidden" : ""}`}
                aria-hidden
              >
                <PlayCircle small />
                <div className="absolute inset-x-3 bottom-3 space-y-1.5">
                  <div className="h-2.5 w-2/3 rounded-full bg-ink/20" />
                  <div className="h-2 w-1/2 rounded-full bg-ink/10" />
                </div>
              </div>
            ))}
          </div>
          <Ph kind="DA FORNIRE" dark className="mx-auto mt-6 max-w-2xl">
            video interviste dell'edizione 2026, con nome, mestiere e una frase per ognuna
          </Ph>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 12. Recensioni */

function Reviews() {
  return (
    <section className="bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Le recensioni di chi è <span className={GOLD}>già passata da Ambiziosa</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_LIGHT}`}>
            Qualcuna ha preferito scriverlo.
            <br />
            Te le lascio qui così come sono arrivate.
          </p>
        </Appear>
        <Appear className="mt-12">
          <div className="grid gap-4 sm:grid-cols-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className={`rounded-3xl bg-card p-5 ${i > 0 ? "max-sm:hidden" : ""}`}>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-border" />
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-24 rounded-full bg-border" />
                    <div className="h-2 w-16 rounded-full bg-border/70" />
                  </div>
                </div>
                <div className="mt-5 space-y-2">
                  <div className="h-2.5 w-full rounded-full bg-border/80" />
                  <div className="h-2.5 w-11/12 rounded-full bg-border/80" />
                  <div className="h-2.5 w-4/5 rounded-full bg-border/80" />
                  <div className="h-2.5 w-2/3 rounded-full bg-border/80" />
                </div>
              </div>
            ))}
          </div>
          <Ph kind="DA FORNIRE" className="mx-auto mt-6 max-w-2xl">
            recensioni scritte o screenshot dell'edizione 2026
          </Ph>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 13. La trasformazione */

function Transformation() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <Appear>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            Domenica alle 16 saprai da dove ripartire lunedì{" "}
            <span className="text-primary">e ci sarai arrivata insieme ad altre imprenditrici.</span>
          </h2>
        </Appear>
        <Appear className={`mt-10 space-y-5 ${P_DARK}`}>
          <p>
            Ti svegli e il telefono è già in mano, prima ancora di aver capito che giorno è.
            <br />
            Rispondi ai messaggi dal letto, fai la call delle 10 e registri un contenuto tra una cosa e l'altra, con il
            pranzo che si raffredda sulla scrivania.
          </p>
          <p>
            Alle 23, sul divano, ti arriva la richiesta di un preventivo.
            <br />
            Quanto chiedere? Fai lo sconto o no?
            <br />
            Non c'è nessuno a cui girare la domanda, quindi decidi tu, come ogni volta.
          </p>
          <p>
            Ecco, quella è la guerriera.
            <br />È lei che ti ha portata fin qui e meno male che c'è stata.
          </p>
          <p>
            Il punto è che, mentre lei regge tutto, <strong>l'angelo resta senza voce</strong>: non hai tempo per te,
            la testa non si spegne mai e sotto sotto c'è la paura di perdere te stessa e la tua libertà.
          </p>
          <p>
            Ad Ambiziosa la guerriera resta, ci mancherebbe.
            <br />
            Le diamo una struttura, così smette di reggere tutto da sola e lascia spazio anche all'angelo.
          </p>
          <p>
            Domenica pomeriggio, alle 15:30, sarai seduta con il tuo gruppo e il workbook aperto.
            <br />
            Dentro ci saranno gli esercizi che avrai fatto sui temi del sabato:{" "}
            <strong>offerte, funnel, previsionale e visione</strong>.
            <br />
            Racconterai ad alta voce al tuo gruppo cosa porti a casa.
            <br />E il prossimo preventivo che ti arriverà alle 23 lo guarderai con un metodo in più.
          </p>
        </Appear>
        <Appear className="mt-12">
          <div className={`space-y-5 rounded-3xl border border-ink/10 bg-ink/[0.04] p-6 sm:p-8 ${P_DARK}`}>
            <p>
              Ti racconto di Martina, una mia cliente.
              <br />
              Faceva la wedding planner: il primo anno ha fatto 18 matrimoni, il secondo ha detto 36 no.
              <br />
              Lavorando insieme ha capito di essere un'imprenditrice con il bisogno di creare ed evolvere, così ha
              costruito un'offerta in più, un programma per le professioniste del mondo wedding.
              <br />
              In sei mesi aveva <strong>30 ragazze dentro e il fatturato raddoppiato</strong>.
            </p>
            <p className="text-[15px] text-ink/65 sm:text-base">
              Te lo dico per correttezza: Martina ha fatto con me un percorso di mentorship, che è un'altra cosa
              rispetto a due giorni a Genova, quindi i suoi numeri non te li prometto.
              <br />
              Partiamo però dallo stesso punto, cioè guardare la tua attività da imprenditrice e darle una struttura.
            </p>
            <p>
              Oggi Martina dice così:{" "}
              <span className="font-display text-xl leading-snug text-ink sm:text-2xl">
                "Ho dato voce a tutte le mie parti. E mi sento completamente Marti."
              </span>
            </p>
          </div>
        </Appear>
        <Appear className="mt-12">
          <p className={P_DARK}>Io voglio che tu esca da Genova pensando:</p>
          <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-ink sm:text-4xl">
            "Carlotta mi ha insegnato a fare l'imprenditrice in modo sano, facendo coincidere l'obiettivo del fatturato
            con l'obiettivo della mia vita, <span className="text-primary">evolvendo e divertendomi</span>."
          </p>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 14. Networking */

function Networking() {
  return (
    <section className="bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Appear className="md:order-2">
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Torni a casa con <span className={GOLD}>un gruppo di imprenditrici</span> con cui hai lavorato la domenica.
          </h2>
          <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
            <p>
              Una partecipante di un mio percorso mi ha detto che la cosa più bella sono state le compagne che ha
              trovato lì.
              <br />
              C'è un gruppo nato a uno dei miei primi percorsi che esiste ancora oggi.
            </p>
            <p>Per questo ad Ambiziosa le altre partecipanti le conosci lavorandoci insieme.</p>
            <p>
              Quando prenoti, ti chiederemo di rispondere a un quiz: ci serve per abbinarti alle professioniste giuste
              per te.
              <br />
              Così la domenica lavorerai in un piccolo gruppo di imprenditrici con professioni diverse che si
              completano, dove <strong>ognuna porta un punto di vista che tu non hai</strong>.
              <br />
              Faremo in modo che nello stesso gruppo non ci sia una tua concorrente (niente due social media manager
              allo stesso tavolo, per capirci).
            </p>
            <Ph>come funziona il matching, da Carlotta: app o no, quando arriva l'abbinamento</Ph>
            <p>
              Il sabato sera ci sarà lo speed date e la domenica si chiuderà con l'aperitivo insieme a me e al team.
            </p>
            <p>
              Prima ancora di partire, poi, entrerai nel <strong>gruppo WhatsApp riservato a chi ha il biglietto</strong>.
              <br />
              Lì ci si conosce prima dell'evento e magari ci si organizza per il viaggio e per dormire.
            </p>
            <Ph>quando arriva il link del gruppo WhatsApp dopo l'acquisto</Ph>
          </div>
        </Appear>
        <Appear className="md:order-1">
          <div className="grid gap-3 sm:gap-4 md:sticky md:top-28">
            <img src={proof7} alt="Partecipanti di Ambiziosa 2026 insieme" className="aspect-[4/3] w-full rounded-3xl object-cover" loading="lazy" />
            <img src={proof1} alt="Partecipanti di Ambiziosa 2026 sorridenti" className="aspect-[16/10] w-full rounded-3xl object-cover" loading="lazy" />
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 15. Speed date */

function SpeedDate() {
  const steps = [
    "Ti siedi davanti a un'altra partecipante.",
    "Hai un minuto per raccontarle chi sei e cosa fai, poi tocca a lei.",
    "Finito il tempo si cambia e via con la prossima.",
  ];
  return (
    <section className="bg-card px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Sabato sera conosci le altre imprenditrici <span className={GOLD}>con lo speed date</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_LIGHT}`}>
            Al posto della solita serata libera, in cui ognuna finisce a cena con chi conosce già, alle 19:30 ci
            ritroveremo per lo speed date.
          </p>
          <p className={`mt-8 text-center ${P_LIGHT}`}>Funziona così:</p>
        </Appear>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Appear key={s}>
              <li className="h-full rounded-3xl bg-background p-6 sm:p-7">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-full font-condensed text-lg font-semibold text-[#282828]"
                  style={{ backgroundImage: "var(--gradient-gold)" }}
                >
                  {i + 1}
                </span>
                <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">{s}</p>
              </li>
            </Appear>
          ))}
        </ol>
        <Appear className="mt-6">
          <Ph className="mx-auto max-w-2xl">dove si fa lo speed date</Ph>
          <p className={`mx-auto mt-8 max-w-2xl text-center ${P_LIGHT}`}>
            Diciamo che è il modo più veloce che conosco per uscire dalla sala con qualche contatto in più (e magari con
            la tua prossima collaboratrice).
          </p>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 16. Cosa aggiungono VIP e Premium */

function VipPremium() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <Appear className="max-md:order-2">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:sticky md:top-28">
            <div className="space-y-3 sm:space-y-4">
              <img src={proof8} alt="Partecipanti di Ambiziosa 2026 in sala" className="aspect-[3/4] w-full rounded-3xl object-cover" loading="lazy" />
              <img src={proof3} alt="Momento di confronto ad Ambiziosa 2026" className="aspect-square w-full rounded-3xl object-cover" loading="lazy" />
            </div>
            <div className="space-y-3 pt-10 sm:space-y-4">
              <img src={proof5} alt="Partecipanti di Ambiziosa 2026" className="aspect-square w-full rounded-3xl object-cover" loading="lazy" />
              <img src={proof13} alt="Partecipanti in ascolto ad Ambiziosa 2026" className="aspect-[3/4] w-full rounded-3xl object-cover object-[60%_50%]" loading="lazy" />
            </div>
          </div>
        </Appear>
        <Appear>
          <p className="inline-block rounded-full border border-primary/60 px-3 py-1.5 font-condensed text-[11px] uppercase tracking-[0.2em] text-primary sm:text-xs">
            Solo per i biglietti VIP e Premium
          </p>
          <h2 className="mt-5 font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            Con VIP e Premium il lavoro continua <span className="text-primary">anche dopo Genova</span>.
          </h2>
          <p className={`mt-8 ${P_DARK}`}>
            Il lavoro della domenica è un inizio.
            <br />
            Il bello arriva quando lo applichi e ti vengono i primi dubbi.
          </p>

          <h3 className="mt-10 font-display text-2xl leading-tight tracking-tight text-ink sm:text-3xl">Con il biglietto VIP</h3>
          <ul className={`mt-5 space-y-3 ${P_DARK}`}>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>Un posto nelle prime file.</strong>{" "}
                <Ph dark inline>se vale solo per la formazione del sabato</Ph>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>Le registrazioni</strong> degli interventi.{" "}
                <Ph dark inline>cosa viene registrato e per quanto tempo resta disponibile</Ph>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>Tutti i miei corsi</strong>:{" "}
                <Ph dark inline kind="DA FORNIRE">elenco dei corsi di Carlotta su Systeme, da Andrea</Ph>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>La call del workbook</strong>, qualche giorno dopo l'evento.
              </span>
            </li>
          </ul>

          <div className="mt-8 rounded-3xl border border-ink/10 bg-ink/[0.04] p-5 sm:p-7">
            <p className="font-condensed text-xs uppercase tracking-[0.2em] text-ink/70 sm:text-sm">
              Come funziona la call del workbook:
            </p>
            <ol className="mt-5 space-y-4">
              {[
                <>La domenica compili il workbook con il tuo gruppo.</>,
                <>
                  Qualche giorno dopo l'evento lo riprendiamo insieme in call.{" "}
                  <Ph dark inline>data, durata e se la call è individuale o di gruppo</Ph>
                </>,
                <>Il team lo corregge.</>,
                <>Torni al lavoro con il workbook corretto.</>,
              ].map((t, i) => (
                <li key={i} className="flex gap-4 text-base leading-relaxed text-ink/80 sm:text-lg">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-condensed text-sm font-semibold text-[#282828]">
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </div>

          <h3 className="mt-10 font-display text-2xl leading-tight tracking-tight text-ink sm:text-3xl">
            Con il biglietto Premium, <span className="text-primary">solo 10 posti</span>
          </h3>
          <ul className={`mt-5 space-y-3 ${P_DARK}`}>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>Tutto quello che c'è nel VIP.</strong>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>Il privé</strong>, dal vivo all'evento.{" "}
                <Ph dark inline>cosa succede nel privé, quando e per quanto tempo</Ph>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" aria-hidden />
              <span>
                <strong>La mastermind</strong>: tre ore online, di gruppo, dopo l'evento.{" "}
                <Ph dark inline>data della mastermind e chi partecipa</Ph>
              </span>
            </li>
          </ul>

          <div className="mt-10">
            <BookCta dark align="left" />
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 17. Il workbook */

function Workbook() {
  return (
    <section className="bg-background px-5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Appear className="max-md:order-2">
          {/* Segnaposto del mockup del workbook su Notion. */}
          <div className="relative overflow-hidden rounded-3xl bg-secondary p-4 shadow-2xl sm:p-6">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-ink/25" />
            </div>
            <div className="mt-4 rounded-2xl bg-background p-5 sm:p-6">
              <div className="space-y-2.5" aria-hidden>
                <div className="h-4 w-2/3 rounded-full bg-border" />
                <div className="h-2.5 w-1/3 rounded-full bg-border/70" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2.5" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-14 rounded-xl bg-card" />
                ))}
              </div>
              <Ph kind="DA FORNIRE" className="mt-5 text-xs sm:text-sm">
                mockup del workbook su Notion
              </Ph>
            </div>
          </div>
        </Appear>
        <Appear>
          <Eyebrow>Per tutti i biglietti</Eyebrow>
          <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Il workbook con cui <span className={GOLD}>metti in pratica quello che hai visto il sabato</span>.
          </h2>
          <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
            <p>Che tu scelga lo Standard, il VIP o il Premium, il workbook ce l'hai.</p>
            <p>
              L'abbiamo costruito io e il mio team su Notion.
              <br />
              Per quasi tutti i temi del sabato c'è un esercizio che farai la domenica, al computer, nel laboratorio
              pratico in gruppo.
            </p>
            <Ph>domenica su propria azienda o su progetti definiti prima, da Carlotta</Ph>
            <p>
              Te lo consegneremo il sabato, alla fine dell'ora di domande e risposte.
              <br />
              La domenica lo compilerai insieme al tuo gruppo.
            </p>
            <p>
              Quando chiuderai il computer, alle 16, <strong>avrai in mano il workbook compilato</strong>, scritto da te
              e discusso con il tuo gruppo.
            </p>
          </div>
          <div className="mt-10">
            <BookCta align="left" />
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 18. Biglietti */

type Ticket = {
  n: string;
  name: string;
  full: string;
  price: string;
  features: string[];
  cta: string;
  href: string;
  badge?: string;
  tone: "light" | "gold" | "dark";
};

const TICKETS: Ticket[] = [
  {
    n: "01",
    name: "Standard",
    full: "357 €",
    price: "321 €",
    features: [
      "I due giorni di Ambiziosa: la formazione del sabato e il laboratorio della domenica",
      "Il workbook con gli esercizi della domenica sui temi del sabato",
      "Il pranzo del sabato e l'aperitivo della domenica",
      "Lo speed date del sabato sera",
      "Il gruppo WhatsApp riservato a chi ha il biglietto",
    ],
    cta: "Prenota lo Standard",
    href: TICKET_LINKS.standard,
    tone: "light",
  },
  {
    n: "02",
    name: "VIP",
    full: "427 €",
    price: "384 €",
    features: [
      "Tutto quello che c'è nello Standard",
      "Un posto nelle prime file",
      "Le registrazioni degli interventi",
      "Tutti i corsi di Carlotta",
      "La call del workbook, qualche giorno dopo l'evento, con la correzione del team",
    ],
    cta: "Prenota il VIP",
    href: TICKET_LINKS.vip,
    tone: "gold",
  },
  {
    n: "03",
    name: "Premium",
    full: "857 €",
    price: "771 €",
    features: [
      "Tutto quello che c'è nel VIP",
      "Il privé, dal vivo all'evento",
      "La mastermind di gruppo di tre ore, online, dopo l'evento",
    ],
    cta: "Prenota il Premium",
    href: TICKET_LINKS.premium,
    badge: "Solo 10 posti",
    tone: "dark",
  },
];

// Card a forma di biglietto: corpo, perforazione con due tacche, matrice con il bottone.
// La matrice di VIP e Premium è nero sporco, così il bottone oro si vede sempre.
function TicketCard({ t }: { t: Ticket }) {
  const body =
    t.tone === "gold"
      ? "text-[#282828]"
      : t.tone === "dark"
        ? "bg-secondary text-ink"
        : "bg-background text-foreground";
  const stub = t.tone === "light" ? "bg-background" : "bg-secondary";
  const soft = t.tone === "dark" ? "text-ink/70" : "text-[#282828]/70";
  const line = t.tone === "dark" ? "text-ink/85" : "text-[#282828]/85";
  return (
    <article className={`relative flex h-full flex-col overflow-visible rounded-3xl shadow-xl ${t.tone === "gold" ? "md:-translate-y-3" : ""}`}>
      <div
        className={`flex flex-1 flex-col rounded-t-3xl p-6 sm:p-8 ${body}`}
        style={t.tone === "gold" ? { backgroundImage: "var(--gradient-gold)" } : undefined}
      >
        <p className={`font-condensed text-[11px] uppercase leading-relaxed tracking-[0.16em] sm:text-xs ${soft}`}>
          {t.n} · Sabato 6 e domenica 7 febbraio 2027 · Genova
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h3 className="font-display text-4xl leading-none tracking-tight sm:text-5xl">{t.name}</h3>
          {t.badge ? (
            <span className="rounded-full bg-primary px-3 py-1 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-[#282828] sm:text-xs">
              {t.badge}
            </span>
          ) : null}
        </div>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <s className={`font-condensed text-lg ${soft}`}>{t.full}</s>
          <span className="font-display text-5xl leading-none tracking-tight sm:text-6xl">{t.price}</span>
          <span className={`font-condensed text-xs uppercase tracking-[0.16em] ${soft}`}>IVA inclusa</span>
        </p>
        <ul className="mt-7 space-y-3">
          {t.features.map((f) => (
            <li key={f} className={`flex gap-3 text-[15px] leading-relaxed sm:text-base ${line}`}>
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rotate-45 ${t.tone === "gold" ? "bg-[#282828]" : t.tone === "dark" ? "bg-primary" : "bg-[#9a7634]"}`}
                aria-hidden
              />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`relative ${stub} rounded-b-3xl px-6 pb-6 pt-7 sm:px-8 sm:pb-8`}>
        {/* Perforazione e tacche del biglietto (del colore del fondo della sezione). */}
        <span className="absolute -left-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-card" aria-hidden />
        <span className="absolute -right-3 top-0 h-6 w-6 -translate-y-1/2 rounded-full bg-card" aria-hidden />
        <span
          className={`absolute inset-x-5 top-0 border-t-2 border-dashed ${t.tone === "light" ? "border-border" : "border-ink/30"}`}
          aria-hidden
        />
        <GoldButton href={t.href} className="w-full !px-4">
          {t.cta}
        </GoldButton>
      </div>
    </article>
  );
}

function Tickets() {
  return (
    <section id="biglietti" className="scroll-mt-20 bg-card px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Scegli il tuo biglietto per <span className={GOLD}>Ambiziosa 2027</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_LIGHT}`}>
            I posti sono 100 in tutto: ho voluto un evento piccolo, con gruppi di lavoro ristretti, così nessuna si
            perde in sala.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 text-center">
            <span className="rounded-3xl bg-secondary px-5 py-2 font-condensed text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink sm:text-xs">
              Early ticket fino al 31 dicembre 2026 · -10% per la community
            </span>
            <p className="text-sm italic leading-relaxed text-foreground/75 sm:text-base">
              Il -10% della community vale per tutte le prenotazioni fatte da questa pagina.
            </p>
            <Ph className="max-w-2xl text-left">
              che lo sconto del 10% finisca il 31 dicembre e quali prezzi valgono dal 1° gennaio 2027
            </Ph>
          </div>
        </Appear>
        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
          {TICKETS.map((t) => (
            <Appear key={t.name}>
              <TicketCard t={t} />
            </Appear>
          ))}
        </div>
        <Appear className="mt-8">
          <Ph kind="DA FORNIRE" className="mx-auto max-w-2xl">
            link di pagamento dei tre biglietti (ora i bottoni puntano a un link segnaposto)
          </Ph>
          <p className="mt-8 text-center text-base leading-relaxed text-foreground/80 sm:text-lg">
            Hai un dubbio prima di scegliere?{" "}
            <a href="#domande" className="font-medium text-foreground underline decoration-[#9a7634] decoration-2 underline-offset-4">
              Leggi le domande frequenti
            </a>
          </p>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 19. Dove ci vediamo */

function Location() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-24 sm:pb-24 sm:pt-32">
      {HOTEL_PHOTO ? (
        <img src={HOTEL_PHOTO} alt="L'hotel di Ambiziosa 2027 a Genova" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        // Cielo azzurro al posto della foto dell'hotel, finché non arriva.
        <div className="absolute inset-0 bg-gradient-to-b from-[#7fb6e6] via-[#b9daf3] to-[#e8f2f8]" aria-hidden />
      )}
      <div className="relative mx-auto max-w-6xl">
        <Appear className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight tracking-tight text-[#282828] sm:text-5xl">
            Ci vediamo a <span className="underline decoration-[#282828]/40 decoration-4 underline-offset-[6px]">Genova</span>, il
            6 e 7 febbraio 2027.
          </h2>
          <p className="mt-5 text-base leading-loose text-[#282828] sm:text-lg">
            <Ph inline>nome dell'hotel</Ph> · <Ph inline>indirizzo completo</Ph>
          </p>
        </Appear>
        <Appear className="mt-10 max-w-xl">
          <div className="rounded-3xl bg-background/95 p-6 shadow-xl backdrop-blur sm:p-8">
            <p className="font-condensed text-xs uppercase tracking-[0.2em] text-foreground/70 sm:text-sm">Ambiziosa 2027</p>
            <dl className="mt-4 divide-y divide-border">
              {[
                ["Date", <>Sabato 6 e domenica 7 febbraio 2027</>],
                ["Sabato", <>Formazione dalle 9:30 alle 18, speed date dalle 19:30</>],
                ["Domenica", <>Laboratorio dalle 9 alle 16, poi aperitivo con il team</>],
                [
                  "Dormire",
                  <>
                    Hotel convenzionati:{" "}
                    <Ph inline kind="DA FORNIRE">elenco degli hotel convenzionati e come prenotare, da Andrea</Ph>
                  </>,
                ],
              ].map(([k, v]) => (
                <div key={k as string} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="font-condensed text-xs uppercase tracking-[0.16em] text-foreground/60 sm:pt-1 sm:text-sm">{k}</dt>
                  <dd className="text-[15px] leading-relaxed text-foreground sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-6 rounded-2xl bg-background/80 px-5 py-4 text-[15px] leading-relaxed text-[#282828] sm:text-base">
            Se arrivi da fuori, nel gruppo WhatsApp potrai organizzarti con le altre partecipanti per il viaggio e per
            dormire.
          </p>
        </Appear>
        {!HOTEL_PHOTO ? (
          <Ph kind="DA FORNIRE" className="mt-10 max-w-md bg-background/85">
            foto dell'hotel a tutta sezione con cielo azzurro
          </Ph>
        ) : null}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 20. Pranzo e aperitivo */

function Meals() {
  return (
    <section className="bg-card px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Appear>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Come funzionano <span className={GOLD}>i pasti</span> ad Ambiziosa 2027?
          </h2>
          <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
            <p>
              Il pranzo del sabato è incluso nel biglietto, quindi all'ora di pranzo non dovrai metterti a cercare un
              posto in giro per Genova con il telefono in mano.
            </p>
            <Ph>dove si pranza e come segnalare allergie o intolleranze</Ph>
            <p>
              Anche l'aperitivo della domenica è incluso: finito il laboratorio, alle 16, brinderemo insieme a me e al
              team.
            </p>
            <Ph>cosa non è incluso, per esempio la cena del sabato prima dello speed date</Ph>
          </div>
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 21. Domande frequenti */

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Quando e dove si svolge Ambiziosa 2027?",
    a: (
      <p>
        Sabato 6 e domenica 7 febbraio 2027 a Genova, in <Ph inline>nome e indirizzo dell'hotel</Ph>.
      </p>
    ),
  },
  {
    q: "A che ora si inizia e si finisce?",
    a: (
      <p>
        Il sabato dalle 9:30 alle 18, con lo speed date dalle 19:30.
        <br />
        La domenica dalle 9 alle 16, poi l'aperitivo con il team.
      </p>
    ),
  },
  {
    q: "Sono agli inizi: ha senso che venga?",
    a: (
      <p>
        Sì, se hai la visione in grande.
        <br />
        Anzi, Ambiziosa ti dà già tutta la strada tracciata e ti fa evitare un sacco di errori.
        <br />
        Se invece non hai ancora venduto niente, per ora ti conviene partire dai primi clienti.
      </p>
    ),
  },
  {
    q: "I miei numeri sono ancora piccoli: non è un passo troppo grande?",
    a: (
      <p>
        È proprio quando i numeri sono piccoli che conviene sapere dove stai andando.
        <br />
        Io la struttura l'ho capita dopo un F24 da 51 mila euro: se le scelte le fai prima, le decidi tu.
      </p>
    ),
  },
  {
    q: "Ho la giornata già piena: dove li trovo due giorni?",
    a: (
      <p>
        Ti capisco, è la giornata della guerriera.
        <br />
        Sono un sabato e una domenica di febbraio, quindi puoi bloccarli in agenda già da adesso.
        <br />
        Però una struttura che regge è proprio quella che ti restituisce il tempo che adesso non hai.
      </p>
    ),
  },
  {
    q: "Vengo da sola: mi troverò bene?",
    a: (
      <p>
        Sì.
        <br />
        Prima dell'evento entrerai nel gruppo WhatsApp di chi ha il biglietto, il sabato sera ci sarà lo speed date e
        la domenica lavorerai in gruppo.
        <br />
        Insomma, ci arrivi da sola ma ti ritrovi già in compagnia di persone con il tuo stesso obiettivo.
      </p>
    ),
  },
  {
    q: "Cosa devo portare?",
    a: (
      <p>
        Il computer, perché ti servirà per tutta la giornata.
        <br />
        Il resto te lo diamo noi.
      </p>
    ),
  },
  {
    q: "Il pranzo è incluso?",
    a: <p>Sì, il pranzo del sabato e l'aperitivo della domenica sono inclusi in tutti i biglietti.</p>,
  },
  {
    q: "Dove posso dormire?",
    a: (
      <p>
        Ci sono degli hotel convenzionati: <Ph inline kind="DA FORNIRE">elenco degli hotel e come prenotare</Ph>.
      </p>
    ),
  },
  {
    q: "E se poi non posso più venire?",
    a: (
      <>
        <p>Puoi cambiare il nome sul biglietto e mandare al tuo posto un'altra persona.</p>
        <Ph className="mt-3">con Carlotta: cambio nome, entro quando e come si chiede; rimborso sì o no</Ph>
      </>
    ),
  },
  {
    q: "I prezzi sono IVA inclusa?",
    a: <p>Sì, tutti i prezzi che vedi in questa pagina sono IVA inclusa.</p>,
  },
];

function Faq() {
  return (
    <section id="domande" className="scroll-mt-20 bg-background px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Appear>
          <h2 className="text-center font-display text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Domande <span className={GOLD}>frequenti</span>
          </h2>
        </Appear>
        <Accordion type="single" collapsible className="mt-10">
          {FAQS.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="gap-4 text-left text-base text-foreground sm:text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-foreground/75 sm:text-base">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 22. Chiusura */

function Closing() {
  return (
    <section className="bg-secondary px-5 py-24 sm:py-32">
      <Appear className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
          Perché ho deciso di rifare <span className="text-primary">Ambiziosa</span>?
        </h2>
        <div className={`mt-10 space-y-5 ${P_DARK}`}>
          <p>L'anno scorso ho fatto la prima edizione e quest'anno la rifaccio.</p>
          <p>Questa volta l'ho voluta più pratica, con meno palco e più tempo per lavorare insieme.</p>
          <p>
            È per chi ha già dei clienti e vuole un'azienda che regga, per chi preferisce decidere con altre persone
            accanto invece che da sola alle 23 e per chi vuole far crescere il fatturato senza perdere se stessa (e
            divertendosi ancora un po').
          </p>
          <p>
            Porta la guerriera, che ti è servita tanto.
            <br />
            Questa volta però portati dietro anche l'angelo.
          </p>
          <p>Ci vediamo a Genova.</p>
        </div>
        <p className="mt-12 font-display text-3xl text-ink sm:text-4xl">Carlotta 🌷</p>
      </Appear>
    </section>
  );
}

/* ---------------------------------------------------------------- 23. Footer */

function Footer() {
  return (
    <footer id="footer" className="border-t border-ink/10 bg-[#1f1f1f] px-5 pb-28 pt-14 text-center sm:pb-16">
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-0">
          <span className="font-display text-xl text-primary">Ambiziosa 2027</span>
          <span className="mx-2 text-ink/40 max-sm:hidden" aria-hidden>
            ·
          </span>
          <span className="font-condensed text-xs uppercase tracking-[0.2em] text-ink/75">Da freelance ad azienda</span>
        </p>
        <nav className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-sm text-ink/75">
          {/* SEGNAPOSTO: link legali ancora da collegare. */}
          <a href="#" className="underline-offset-4 hover:underline">Privacy policy</a>
          <span aria-hidden>·</span>
          <a href="#" className="underline-offset-4 hover:underline">Cookie policy</a>
          <span aria-hidden>·</span>
          <a href="#" className="underline-offset-4 hover:underline">Termini e condizioni</a>
          <span aria-hidden>·</span>
          <a href="#" className="underline-offset-4 hover:underline">Contatti</a>
        </nav>
        <Ph kind="DA FORNIRE" dark className="mx-auto max-w-xl text-left">
          ragione sociale, sede e partita IVA della società di Carlotta
        </Ph>
        <Ph kind="DA APPROVARE" dark className="mx-auto max-w-xl text-left">
          I risultati raccontati in questa pagina vengono da percorsi diversi da Ambiziosa 2027 e dipendono dal lavoro
          di ognuna: non sono una garanzia di risultato.
        </Ph>
        <p className="text-xs text-ink/60">© 2026 Ambiziosa</p>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- Pagina */

function Ambiziosa2027() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <Header />
      <main>
        <VideoIntro />
        <Hero />
        <OpeningFilter />
        <AfterNobodyTells />
        <WhatWeBuild />
        <TwoDays />
        <Host />
        <Team />
        <ForWho />
        <VideoTestimonials />
        <Reviews />
        <Transformation />
        <Networking />
        <SpeedDate />
        <VipPremium />
        <Workbook />
        <Tickets />
        <Location />
        <Meals />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
