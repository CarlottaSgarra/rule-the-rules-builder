import { useEffect, useRef, useState } from "react";
import {
  Appear,
  GOLD,
  BookCta,
  GoldButton,
  P_LIGHT,
  Ph,
  PRESENTATION_VIDEO_EMBED,
  useInView,
  useIsDesktop,
  useReducedMotion,
  LogoGradini,
  MICROCOPY,
  POSTI_DISPONIBILI,
  WHATSAPP_DOMANDE,
  EMAIL_DOMANDE,
} from "@/components/ambiziosa-2027/kit";
import { AfterA, DueAnime, FilterA } from "@/components/ambiziosa-2027/varianti/gruppo-1";
import {
  ForWhoChecklist,
  HostTimeline,
  NetFullBleed,
  TeamCast,
  VideoPolaroid,
  PercheCentoPosti,
} from "@/components/ambiziosa-2027/varianti/gruppo-2";
import {
  ClosingB,
  FaqA,
  LocationA,
  MAPS_SPEED_DATE,
  TicketsD,
  VipA,
} from "@/components/ambiziosa-2027/varianti/gruppo-3";
import { createFileRoute } from "@tanstack/react-router";
import { InvestimentoNumeriPiccoli, QuattroLeve } from "@/components/ambiziosa-2027/leve-e-investimento";
import { ProgrammaMenu } from "@/components/ambiziosa-2027/programma-menu";
import { PrezziRiservatiPopup } from "@/components/ambiziosa-2027/prezzi-riservati";
import { QuizAmbiziosa, VoceMenuQuiz } from "@/components/ambiziosa-2027/quiz";
import { prezziDaAccesso } from "@/lib/ambiziosa-2027-accesso";
import { ChevronLeft, ChevronRight, Mail, Menu, X } from "lucide-react";
import carlottaStage from "@/assets/carlotta-presenting.jpg";
import carlottaTalking from "@/assets/carlotta-talking.jpg";
import fotoLaboratorio from "@/assets/social-proof-10.jpg";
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
import fotoBrindisi from "@/assets/ambiziosa-networking-brindisi.webp";
import fotoChiacchiere from "@/assets/ambiziosa-networking-chiacchiere.webp";
import fotoAbbraccio from "@/assets/ambiziosa-networking-abbraccio.webp";
import sharonCarlottaRidono from "@/assets/ambiziosa-sharon-carlotta-web.jpg";
import carlottaAbbraccio from "@/assets/carlotta-hug.jpg";

/* ----------------------------------------------------------------------------
   Sales page dell'evento dal vivo Ambiziosa 2027 (Genova, 6 e 7 febbraio 2027).
   Copy: copy-finale-sales-page-ambiziosa-2027.md (23 sezioni), usato alla lettera.
   I punti ancora aperti restano visibili in pagina con il componente <Ph>.
   ------------------------------------------------------------------------- */

export const Route = createFileRoute("/ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Ambiziosa 2027 · Genova, 6 e 7 febbraio 2027" },
      {
        name: "description",
        content:
          "Due giorni dal vivo a Genova per costruire la struttura della tua visione imprenditoriale, con offerte, percorso di vendita e un piano per il 2027. 100 posti.",
      },
      { property: "og:title", content: "Ambiziosa 2027 · Due giorni dal vivo a Genova" },
      {
        property: "og:description",
        content:
          "Il 6 e 7 febbraio vedi come si costruisce la struttura per trovare clienti in modo più prevedibile nel 2027.",
      },
      // Pagina ancora con i segnaposto: online solo per chi ha il link. Togliere prima del lancio.
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  // ?accesso=... è il link personale dei prezzi riservati (dal popup o dalle email).
  validateSearch: (search: Record<string, unknown>): { accesso?: string } =>
    typeof search["accesso"] === "string" && search["accesso"]
      ? { accesso: search["accesso"] }
      : {},
  loaderDeps: ({ search }) => ({ accesso: search.accesso }),
  loader: async ({ deps }) =>
    deps.accesso ? await prezziDaAccesso({ data: { accesso: deps.accesso } }) : null,
  component: Ambiziosa2027,
});

// Logo di WhatsApp (tracciato di Simple Icons).
function IconaWhatsApp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ---------------------------------------------------------------- 1. Header fisso */

// Voci del menu nel nastro, nell'ordine della pagina: id della sezione ed etichetta.
const VOCI_MENU = [
  { id: "programma", label: "Programma" },
  { id: "team", label: "Il team" },
  { id: "recensioni", label: "Recensioni" },
  { id: "dove", label: "Dove siamo" },
  { id: "biglietti", label: "Biglietti" },
  { id: "domande", label: "Domande" },
];

// Altezza di arrivo sotto la barra fissa: uguale allo scroll-mt-28 delle sezioni.
const SPAZIO_BARRA = 112;

// Nastro scuro sotto la barra: menu al centro e posti a destra. Sotto i 1024px il menu sta
// dietro il pulsante a sinistra.
function NastroMenu() {
  const reduced = useReducedMotion();
  const [attiva, setAttiva] = useState<string | null>(null);
  const [aperto, setAperto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Voce attiva: la sezione che sta sotto la barra.
  useEffect(() => {
    const onScroll = () => {
      const linea = SPAZIO_BARRA + window.innerHeight * 0.25;
      const voce = VOCI_MENU.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return !!box && box.top <= linea && box.bottom > linea;
      });
      setAttiva(voce?.id ?? null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!aperto) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAperto(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAperto(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [aperto]);

  // Scorre senza toccare l'indirizzo, così ?accesso= resta dov'è.
  const vai = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setAperto(false);
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={ref} className="relative bg-secondary">
      <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-3 px-4 sm:px-6 min-[1100px]:justify-center">
        <button
          type="button"
          onClick={() => setAperto((o) => !o)}
          aria-expanded={aperto}
          aria-controls="menu-sezioni"
          className="-ml-2 flex h-11 shrink-0 items-center gap-1.5 px-2 font-condensed text-[11px] uppercase tracking-[0.1em] text-ink lg:hidden"
        >
          {aperto ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          Menu
        </button>
        <nav aria-label="Sezioni della pagina" className="hidden lg:block">
          <ul className="flex items-center">
            {VOCI_MENU.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => vai(e, id)}
                  aria-current={attiva === id ? "location" : undefined}
                  className={`block whitespace-nowrap px-3 py-2 font-condensed text-[13px] uppercase tracking-[0.1em] underline-offset-[6px] transition-colors hover:text-primary ${
                    attiva === id ? "text-primary underline decoration-2" : "text-ink"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Da desktop i posti stanno nella pillola al centro della barra bianca: qui solo sotto i 1100 px. */}
        <p className="whitespace-nowrap text-right font-condensed text-[10px] uppercase tracking-[0.05em] text-primary sm:text-xs sm:tracking-[0.08em] min-[1100px]:hidden">
          <span className="max-sm:hidden">Ancora </span>
          {POSTI_DISPONIBILI} posti disponibili · Prezzo di gennaio fino al 31 gennaio
        </p>
      </div>
      {aperto ? (
        <nav
          id="menu-sezioni"
          aria-label="Sezioni della pagina"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-8rem)] overflow-y-auto border-b-2 border-primary bg-secondary px-4 pb-3 shadow-2xl sm:px-6 lg:hidden"
        >
          <ul>
            {VOCI_MENU.map(({ id, label }) => (
              <li key={id} className="border-t border-ink/15">
                <a
                  href={`#${id}`}
                  onClick={(e) => vai(e, id)}
                  aria-current={attiva === id ? "location" : undefined}
                  className={`flex min-h-12 items-center font-condensed text-base uppercase tracking-[0.1em] ${
                    attiva === id ? "text-primary" : "text-ink"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}

function Header() {
  const [pastHero, setPastHero] = useState(false);
  const [atFaq, setAtFaq] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      setPastHero(!!hero && hero.getBoundingClientRect().bottom <= 120);
      // Il tondo delle domande sparisce quando la FAQ è sullo schermo e sul footer.
      const faq = document.getElementById("domande");
      const footer = document.getElementById("footer");
      const vh = window.innerHeight;
      const faqRect = faq?.getBoundingClientRect();
      const footRect = footer?.getBoundingClientRect();
      setAtFaq(
        (!!faqRect && faqRect.top < vh * 0.85 && faqRect.bottom > 0) ||
          (!!footRect && footRect.top < vh),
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
  const roundVisible = pastHero && !atFaq;

  return (
    <>
      {/* Barra a tutta larghezza con filo oro: logo con data e luogo, domanda e bottone; sotto il nastro con menu ed early ticket. */}
      <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-primary bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3 py-2 sm:gap-5">
            <span className="block whitespace-nowrap text-[15px] leading-none sm:text-2xl">
              <LogoGradini />
            </span>
            {/* Date a destra del logo, su due righe strette. */}
            <span className="block whitespace-nowrap font-condensed text-[9px] uppercase leading-tight tracking-[0.06em] text-foreground/60 sm:text-[11px] sm:tracking-[0.1em]">
              <span className="block">6 e 7 febbraio</span>
              <span className="block">2027 · Genova</span>
            </span>
          </a>
          {/* Pillola dei posti al centro della barra, da desktop. */}
          <a
            href="#biglietti"
            className="hidden shrink-0 items-center gap-3 rounded-full border-2 border-primary/70 bg-primary/5 py-1.5 pl-4 pr-5 transition-colors hover:bg-primary/10 min-[1100px]:flex"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="whitespace-nowrap font-condensed text-[15px] uppercase tracking-[0.08em] text-foreground">
                Ancora <strong className="text-primary">{POSTI_DISPONIBILI} posti</strong> disponibili
              </span>
              <span className="whitespace-nowrap font-condensed text-[10px] uppercase tracking-[0.14em] text-foreground/60">
                Prezzo di gennaio fino al 31 gennaio
              </span>
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-4">
            {/* Passando il mouse si apre la tendina scura con WhatsApp ed email. */}
            <div className="group relative hidden md:block">
              <a
                href="#domande"
                aria-haspopup="true"
                className="font-condensed text-xs uppercase tracking-[0.16em] text-foreground underline decoration-primary decoration-2 underline-offset-4"
              >
                Hai una domanda?
              </a>
              <div className="invisible absolute right-0 top-full z-50 pt-4 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="w-72 rounded-2xl border border-primary/40 bg-secondary p-2 shadow-2xl">
                  <VoceMenuQuiz />
                  <a
                    href={WHATSAPP_DOMANDE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-ink transition-colors hover:bg-ink/10"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <IconaWhatsApp className="h-5 w-5" />
                    </span>
                    Scrivimi su WhatsApp
                  </a>
                  <a
                    href={EMAIL_DOMANDE}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-ink transition-colors hover:bg-ink/10"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/60 text-primary">
                      <Mail className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    Oppure mandami un'email
                  </a>
                </div>
              </div>
            </div>
            <GoldButton className="!px-5 !py-2.5 !text-[11px] sm:!px-8 sm:!text-sm">
              <span className="sm:hidden">Prenota</span>
              <span className="max-sm:hidden">Prenota il tuo biglietto</span>
            </GoldButton>
          </div>
        </div>
        <NastroMenu />
      </header>

      {/* Da telefono "Hai una domanda?" diventa un tondo in basso a sinistra: toccandolo si apre il fumetto con WhatsApp ed email. */}
      <DomandaMobile visible={roundVisible} />
    </>
  );
}

function DomandaMobile({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Si chiude toccando fuori o quando il tondo sparisce.
  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      data-flottante
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 transition-[opacity,transform] duration-300 md:hidden ${
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-hidden={!visible}
    >
      {open ? (
        <div
          role="dialog"
          aria-label="Hai una domanda?"
          className="absolute bottom-full left-0 mb-3 w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-primary/40 bg-secondary p-2 shadow-2xl"
        >
          <p className="px-4 pb-1 pt-3 font-condensed text-[11px] uppercase tracking-[0.16em] text-primary">
            Hai una domanda?
          </p>
          <VoceMenuQuiz onApri={() => setOpen(false)} />
          <a
            href={WHATSAPP_DOMANDE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-ink transition-colors hover:bg-ink/10"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
              <IconaWhatsApp className="h-5 w-5" />
            </span>
            Scrivimi su WhatsApp
          </a>
          <a
            href={EMAIL_DOMANDE}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] text-ink transition-colors hover:bg-ink/10"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/60 text-primary">
              <Mail className="h-[18px] w-[18px]" aria-hidden />
            </span>
            Oppure mandami un'email
          </a>
          {/* Punta del fumetto verso il tondo */}
          <span
            className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-b border-r border-primary/40 bg-secondary"
            aria-hidden
          />
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Hai una domanda?"
        aria-expanded={open}
        tabIndex={visible ? undefined : -1}
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-xl text-foreground shadow-lg"
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : "?"}
      </button>
    </div>
  );
}

/* ---------------------------------------------------------------- 2. Video di presentazione */

function VideoPresentazione() {
  // Al posto delle storie Instagram (21/12/2026): testo a sinistra, video a destra su desktop; su telefono il video sta sotto.
  if (!PRESENTATION_VIDEO_EMBED) return null;
  return (
    <section className="bg-background px-5 pt-14 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <Appear className="text-center md:text-left">
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Prima di tutto, <span className={GOLD}>guarda questo video</span>.
          </h2>
          <p className={`mt-4 ${P_LIGHT}`}>
            Perché dovresti partecipare ad <strong>Ambiziosa 2027</strong>? Te lo spiego nel video che trovi{" "}
            <span className="md:hidden">qui sotto</span>
            <span className="hidden md:inline">qui a fianco</span>: dura meno di tre minuti.{" "}
            <strong>Guardalo, mi raccomando.</strong>
          </p>
        </Appear>
        <Appear>
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-secondary shadow-2xl ring-4 ring-primary/60">
            <iframe
              src={PRESENTATION_VIDEO_EMBED}
              title="Video di presentazione di Ambiziosa 2027"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </Appear>
      </div>
      <Appear className="mt-12">
        <BookCta />
      </Appear>
    </section>
  );
}

/* ---------------------------------------------------------------- 3. Hero */

function Hero() {
  // Variante 2C: riquadro con filo oro, foto di Carlotta a tutto sfondo sulla destra
  // e gradiente nero da sinistra, così il testo si legge bene.
  return (
    <section
      id="hero"
      className="scroll-mt-0 bg-secondary px-3 pb-3 pt-[7.5rem] sm:px-5 sm:pb-5 sm:pt-32"
    >
      <div className="relative flex min-h-[calc(100svh-9rem)] items-center overflow-hidden rounded-[2rem] border border-primary/50">
        <img
          src={carlottaStage}
          alt="Carlotta sul palco durante Ambiziosa"
          className="absolute inset-x-0 top-0 h-[30rem] w-full object-cover object-[27%_30%] sm:h-[36rem] sm:object-[35%_30%] [mask-image:linear-gradient(to_bottom,black_65%,transparent)] xl:inset-y-0 xl:left-[30%] xl:h-full xl:w-[70%] xl:object-[30%_30%] xl:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#282828] via-[#282828]/85 to-[#282828]/20 xl:bg-gradient-to-r xl:from-[#282828] xl:via-[#282828]/90 xl:to-transparent"
          aria-hidden
        />
        <div className="relative w-full px-5 pb-10 pt-64 sm:px-10 sm:pb-16 sm:pt-[26rem] xl:max-w-[min(46rem,60%)] xl:py-16">
          <Appear>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-ink/20 pb-4 font-condensed text-xs uppercase tracking-[0.2em] text-ink/75">
              <span className="text-primary">Per chi è freelance, con una visione grande</span>
              <span>Sabato 6 e domenica 7 febbraio 2027</span>
              <span>Genova</span>
            </div>
            <h1 className="mt-8 font-display text-[2.1rem] leading-[1.1] tracking-tight text-ink sm:text-6xl">
              Due giorni dal vivo, con me e il mio team, per costruire la struttura della tua{" "}
              <span className="text-primary">visione imprenditoriale</span>.
            </h1>
            <p className="mt-6 text-[16px] sm:text-[18px] leading-relaxed text-ink/90">A Genova vedi come si costruiscono offerte chiare, un percorso di vendita e un piano per l'anno: sono i pezzi che ti servono per <strong>trovare clienti in modo più prevedibile nel 2027 e avere una struttura pronta quando saranno di più</strong>.<br />La domenica ci lavori in gruppo, su un progetto preparato dal mio team.</p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/90 sm:text-[18px]">Ti porto <strong>i miei sbagli e quello che ho capito</strong> quando anch'io avevo mesi da 5.000 euro e poi mesi da 800, così ti risparmi un bel pezzo della strada che ho fatto io.</p>
          </Appear>
          <Appear className="mt-8">
            <div className="inline-flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <GoldButton>Prenota il tuo biglietto</GoldButton>
                <a
                  href="#programma"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 border-primary px-7 py-3 font-condensed text-sm font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-[#282828] sm:px-10"
                >
                  Scopri il programma
                </a>
              </div>
              <p className="text-center text-xs italic leading-relaxed text-ink/70 sm:text-sm">{MICROCOPY}</p>
            </div>
          </Appear>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 7. Come funzionano i due giorni */

// I due fogli di calendario in cima alla sezione, con gli orari della giornata.
const GIORNI = [
  {
    giorno: "Sabato",
    data: "06",
    orari: [
      ["9:30-18", "Formazione"],
      ["19:30", "Speed date"],
    ],
  },
  {
    giorno: "Domenica",
    data: "07",
    orari: [
      ["9-16", "Laboratorio"],
    ],
  },
];

function Calendario() {
  return (
    <div className="relative mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:gap-10">
      {/* Filo oro che unisce i due giorni */}
      <span
        className="absolute left-1/4 right-1/4 top-[3.25rem] hidden h-0.5 sm:block"
        style={{ backgroundImage: "var(--gradient-gold)" }}
        aria-hidden
      />
      {GIORNI.map((g) => (
        <div key={g.giorno} className="relative flex flex-col items-center text-center">
          <div className="w-28 overflow-hidden rounded-2xl bg-background shadow-lg ring-1 ring-foreground/10 sm:w-36">
            <p
              className="py-1.5 font-condensed text-xs uppercase tracking-[0.2em] text-[#282828] sm:text-sm"
              style={{ backgroundImage: "var(--gradient-gold)" }}
            >
              {g.giorno}
            </p>
            <p className="font-condensed text-5xl font-semibold leading-none text-foreground sm:text-6xl">
              <span className="block pt-3">{g.data}</span>
            </p>
            <p className="pb-3 pt-1 font-condensed text-xs uppercase tracking-[0.2em] text-foreground/60">
              Feb 2027
            </p>
          </div>
          <ul className="mt-4 space-y-1.5">
            {g.orari.map(([ora, cosa]) => (
              <li key={cosa} className="text-[15px] text-foreground/80 sm:text-base">
                <span className={`font-condensed uppercase tracking-[0.12em] ${GOLD}`}>{ora}</span>{" "}
                · {cosa}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// Riquadro con la foto di sfondo velata di nero, così il testo si legge sempre.
function RiquadroFoto({
  foto,
  alt,
  quando,
  titolo,
  className = "",
  posizione = "center",
  altezzaFoto = "h-full",
  children,
}: {
  foto: string;
  alt: string;
  quando: string;
  titolo: string;
  className?: string;
  posizione?: string;
  altezzaFoto?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`relative isolate flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-secondary p-6 sm:p-8 ${className}`}
    >
      <img
        src={foto}
        alt={alt}
        className={`absolute inset-x-0 top-0 -z-20 w-full object-cover ${altezzaFoto}`}
        style={{ objectPosition: posizione }}
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#282828] from-45% via-[#282828]/75 to-[#282828]/10"
        aria-hidden
      />
      <p className="pt-40 font-condensed text-xs uppercase tracking-[0.2em] text-primary sm:pt-48 sm:text-sm">
        {quando}
      </p>
      <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
        {titolo}
      </h3>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/85 sm:text-[17px] [&_strong]:text-ink">
        {children}
      </div>
    </article>
  );
}

function TwoDays() {
  return (
    <section className="bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Ok, ma in pratica <span className={GOLD}>come funzionano i due giorni</span>?
          </h2>
          <p className={`mx-auto mt-5 max-w-2xl text-center ${P_LIGHT}`}>
            Un weekend intero a Genova, sabato e domenica.<br />Ti racconto com'è fatta ogni giornata.
          </p>
        </Appear>
        <Appear>
          <Calendario />
        </Appear>
        {/* Sabato e sabato sera a sinistra, la domenica più grande a destra. */}
        <div className="mt-14 grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-5">
            <Appear className="h-full">
              <RiquadroFoto
                foto={carlottaTalking}
                alt="Carlotta sul palco durante Ambiziosa"
                posizione="62% 25%"
                altezzaFoto="h-[62%]"
                quando="Sabato 6 febbraio · 9:30-18"
                titolo="La formazione"
              >
                <p>
                  Il sabato ti facciamo vedere come si costruisce la struttura, un pezzo alla volta.
                </p>
                <p>
                  La mattina si parte da te, con identità, contenuti, organico, ads e fisco.<br />Il pomeriggio passiamo alle offerte, al percorso di vendita e alle ads collegate a quel percorso e alla fine chiudo io con il team e il previsionale.
                </p>
                <p>
                  Gli appunti li prendi <strong>direttamente sul workbook</strong>, che tanto la
                  domenica ti serve subito.
                </p>
              </RiquadroFoto>
            </Appear>
            <Appear className="h-full">
              <RiquadroFoto
                foto={fotoBrindisi}
                alt="Due partecipanti brindano durante la serata"
                posizione="50% 35%"
                quando="Sabato sera · dalle 19:30"
                titolo="Lo speed date"
              >
                <p>
                  Invece della solita serata libera ci vediamo per conoscerci tutte, un minuto a testa.<br />Te lo spiego meglio più giù.
                </p>
              </RiquadroFoto>
            </Appear>
          </div>
          <Appear className="h-full">
            <RiquadroFoto
              foto={fotoLaboratorio}
              alt="Partecipanti di Ambiziosa 2026 che prendono appunti"
              posizione="50% 45%"
              altezzaFoto="h-[55%]"
              quando="Domenica 7 febbraio · 9-16"
              titolo="Il laboratorio"
              className="ring-2 ring-primary/60"
            >
              <p>
                Qui si lavora sul serio.<br />Ti siedi con il tuo gruppo, apri il computer e insieme alle altre <strong>costruite la struttura completa di un progetto</strong> che il mio team ha preparato prima, così quando torni a casa sai già come si fa e puoi rifarla sulla tua attività.
              </p>
              <p>
                Per prima cosa riempite il workbook con quello che avete visto il sabato.<br />Poi passa il team a correggere, ognuno la sua parte, dall'identità al percorso di vendita.
              </p>
              <p>
                Alla fine ogni gruppo sceglie una capogruppo che presenta il progetto sul palco e{" "}
                <strong>quello più convincente vince un premio</strong>.
              </p>
              <p>
                Lavorerete in <strong>gruppi da 4 a 6 persone</strong>: prima un'ora e mezza per riempire
                insieme il workbook, poi la correzione del team e alla fine il pitch sul palco.
              </p>
              <div className="space-y-3 rounded-2xl bg-ink/10 p-5">
                <p>
                  Una cosa te la dico subito:{" "}
                  <strong>la domenica non lavori sulla tua attività</strong>.
                </p>
                <p>
                  Con 100 persone in sala il team non riuscirebbe a correggerne 100 diverse e io
                  preferisco prometterti solo quello che riesco a mantenere.<br />Se vuoi che guardino
                  proprio la tua, <strong>c'è il mastermind del biglietto Armatura</strong> (te
                  lo spiego più giù).
                </p>
              </div>
            </RiquadroFoto>
          </Appear>
        </div>
        <Appear className="mt-6">
          <p className="rounded-3xl bg-secondary px-6 py-5 text-center text-[15px] leading-relaxed text-ink/85 sm:text-[17px] [&_strong]:font-semibold [&_strong]:text-primary">
            <strong>Il computer è obbligatorio</strong>: chi si sente ambiziosa viene con il
            computer e il telefono lo lascia in borsa :)
          </p>
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 12. Recensioni */

function Reviews() {
  return (
    <section className="bg-background px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Le recensioni di chi è <span className={GOLD}>già passata da Ambiziosa</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_LIGHT}`}>
            Qualcuna ha preferito scriverlo.
          </p>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_LIGHT}`}>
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

/* ---------------------------------------------------------------- 15. Speed date */

const FOTO_NETWORKING = [
  { src: fotoChiacchiere, alt: "Due partecipanti che chiacchierano sorridendo" },
  { src: fotoBrindisi, alt: "Carlotta che brinda con una cliente al tavolo" },
  { src: proof4, alt: "Partecipanti che si conoscono durante una pausa" },
  { src: fotoAbbraccio, alt: "Due imprenditrici che si salutano con un abbraccio" },
  { src: sharonCarlottaRidono, alt: "Sharon e Carlotta che ridono insieme" },
  { src: carlottaAbbraccio, alt: "Carlotta che abbraccia una partecipante" },
];

// Striscia infinita: le foto sono ripetute due volte e scorrono verso destra.
function FotoCheScorrono({ foto }: { foto: { src: string; alt: string }[] }) {
  return (
    <div className="marquee-destra overflow-hidden" aria-label="Foto delle partecipanti">
      <div className="marquee-destra-track flex w-max gap-3 sm:gap-4">
        {[...foto, ...foto].map((f, i) => (
          <img
            key={i}
            src={f.src}
            alt={i < foto.length ? f.alt : ""}
            aria-hidden={i >= foto.length || undefined}
            className="h-48 w-auto shrink-0 rounded-2xl object-cover sm:h-64"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}

function SpeedDate() {
  // Cartolina: a sinistra come funziona, a destra dove e quando. Sotto, le foto delle partecipanti che scorrono.
  const steps = [
    "Ti siedi davanti a un'altra partecipante.",
    "Hai un minuto per raccontarle chi sei e cosa fai, poi tocca a lei.",
    "Finito il tempo si cambia e via con la prossima.",
  ];
  return (
    <section className="overflow-hidden bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Appear className="max-w-2xl">
          <h2 className="text-balance font-display text-3xl leading-tight tracking-tight text-[#282828] sm:text-5xl lg:w-[60rem]">
            Ah, sabato non c'è solo formazione:{" "}
            <span className="underline decoration-[#282828]/40 decoration-4 underline-offset-[6px]">
              c'è pure lo speed date
            </span>
          </h2>
          <p className="mt-5 text-[15px] leading-loose text-[#282828] sm:text-[17px]">
            <strong>Mentelocale Bistrot, Palazzo Ducale</strong> ·{" "}
            <a
              href={MAPS_SPEED_DATE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#282828]/40 underline-offset-4 hover:decoration-[#282828]"
            >
              Piazza Matteotti 5, Genova
            </a>
          </p>
        </Appear>
        <Appear className="mt-12">
          <div className="relative rounded-md bg-[#fbfaf6] p-6 shadow-2xl sm:p-10 md:rotate-1">
            {/* Francobollo */}
            <div className="absolute right-5 top-5 flex h-20 w-16 flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#9a7634] bg-[#c9a45c]/15 text-center sm:right-8 sm:top-8 sm:h-24 sm:w-20">
              <span className="font-display text-sm leading-tight text-[#282828]">Sabato</span>
              <span className="mt-1 font-condensed text-[10px] uppercase tracking-[0.12em] text-[#9a7634]">
                ore 19:30
              </span>
            </div>
            <div className="grid gap-8 md:grid-cols-2 md:gap-0">
              <div className="md:border-r md:border-[#282828]/15 md:pr-10">
                {/* Solo titolo e prima frase lasciano spazio al francobollo */}
                <div className="pr-20 md:pr-0">
                  <p className="font-display text-2xl leading-snug text-[#282828] sm:text-3xl">
                    Lo speed date
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                    Al posto della solita serata libera, in cui ognuna finisce a cena con chi
                    conosce già, <strong>alle 19:30 ci ritroveremo per lo speed date</strong>.
                  </p>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                  <strong>Funziona così:</strong>
                </p>
                <ol className="mt-4 space-y-4">
                  {steps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-condensed text-base font-semibold text-[#282828]"
                        style={{ backgroundImage: "var(--gradient-gold)" }}
                      >
                        {i + 1}
                      </span>
                      <p className="pt-1 text-[15px] leading-relaxed text-[#282828] sm:text-base">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="md:pl-10 md:pt-24">
                {[
                  <>
                    <span className="font-semibold">Quando</span> · Sabato 6 febbraio, dalle 19:30
                  </>,
                  <>
                    <span className="font-semibold">Dove</span> · Mentelocale Bistrot, dentro
                    Palazzo Ducale, in Piazza Matteotti 5
                  </>,
                  <>
                    <span className="font-semibold">Come arrivi</span> · Sono{" "}
                    <strong>15 minuti a piedi</strong> dalla sala di Ambiziosa, nel pieno centro di
                    Genova
                  </>,
                ].map((line, i) => (
                  <p
                    key={i}
                    className="border-b border-[#282828]/25 py-3 text-[15px] leading-relaxed text-[#282828] sm:text-base"
                  >
                    {line}
                  </p>
                ))}
                <p className="mt-6 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                  Diciamo che è il modo più veloce che conosco per uscire dalla sala con{" "}
                  <strong>qualche contatto in più</strong> (e magari con la tua prossima
                  collaboratrice).
                </p>
              </div>
            </div>
          </div>
        </Appear>
      </div>
      {/* Foto delle partecipanti che scorrono da sinistra a destra */}
      <Appear className="mt-14">
        <FotoCheScorrono foto={FOTO_NETWORKING} />
      </Appear>
      <Appear className="mt-12 px-5">
        <BookCta />
      </Appear>
    </section>
  );
}

/* ---------------------------------------------------------------- 23. Footer */

function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-ink/10 bg-[#1f1f1f] px-5 pb-28 pt-14 text-center sm:pb-16"
    >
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
          <p className="font-semibold uppercase tracking-[0.16em] text-ink">C.S. ENDLESS GROUP SRL</p>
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

/* ---------------------------------------------------------------- Pagina */

// Indirizzo pubblico della pagina: Systeme la mostra dentro un iframe da questo indirizzo.
const INDIRIZZO_PUBBLICO = "https://ambiziosa.carlottasgarra.it/iscriviti-ambiziosa-2027";

function Ambiziosa2027() {
  const riservati = Route.useLoaderData();
  // Se qualcuno apre la pagina direttamente su vercel.app (non dentro l'iframe di Systeme),
  // la porto all'indirizzo di Ambiziosa tenendo parametri (?accesso=, utm) e ancora.
  useEffect(() => {
    if (window.self !== window.top) return;
    if (!window.location.hostname.endsWith("vercel.app")) return;
    const url = new URL(INDIRIZZO_PUBBLICO);
    url.search = window.location.search;
    url.hash = window.location.hash;
    window.location.replace(url.toString());
  }, []);
  return (
    <div id="top" className="theme-ambiziosa-2027 bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <VideoPresentazione />
        <AfterA />
        <FilterA />
        <DueAnime />
        {/* L'ancora parte dal programma in stile menù e copre anche i due giorni. */}
        <div id="programma" className="scroll-mt-28">
          <ProgrammaMenu />
          <TwoDays />
        </div>
        <QuattroLeve />
        <HostTimeline />
        <div id="team" className="scroll-mt-28">
          <TeamCast />
        </div>
        <ForWhoChecklist />
        <div id="recensioni" className="scroll-mt-28">
          <VideoPolaroid />
        </div>
        <PercheCentoPosti />
        <NetFullBleed />
        <SpeedDate />
        <VipA />
        <div id="dove" className="scroll-mt-28">
          <LocationA />
        </div>
        <InvestimentoNumeriPiccoli />
        <TicketsD riservati={riservati} />
        <FaqA />
        <ClosingB />
      </main>
      <Footer />
      {riservati ? null : <PrezziRiservatiPopup />}
      <QuizAmbiziosa />
    </div>
  );
}
