/* Pezzi comuni della sales page Ambiziosa 2027 e della pagina delle varianti. */
import { useEffect, useRef, useState } from "react";
import fotoPiazzaVittoria from "@/assets/ambiziosa-location-piazza-vittoria.webp";

// Checkout pubblici su Systeme (funnel "Ambiziosa Live 2027", creati il 04/12/2026).
const CHECKOUT_BASE = "https://ambiziosa.carlottasgarra.it";
export const TICKET_LINKS = {
  standard: `${CHECKOUT_BASE}/checkout-piuma-ambiziosa-2027`,
  vip: `${CHECKOUT_BASE}/checkout-spada-ambiziosa-2027`,
  premium: `${CHECKOUT_BASE}/checkout-armatura-ambiziosa-2027`,
};

// Video di presentazione di Carlotta su Vimeo (2:57, dal 21/12/2026).
export const PRESENTATION_VIDEO_EMBED: string | null =
  "https://player.vimeo.com/video/1257079241?title=0&byline=0&portrait=0&dnt=1";

// Piazza della Vittoria, in fondo a Viale Brigata Bisagno.
export const HOTEL_PHOTO: string | null = fotoPiazzaVittoria;

// Posti ancora liberi sui 100 totali: si aggiorna a mano qui e cambia in tutta la pagina.
export const POSTI_DISPONIBILI = 82;

export const MICROCOPY = `Ancora ${POSTI_DISPONIBILI} posti disponibili su 100 · prezzo di gennaio fino al 31 gennaio`;

/* ---------------------------------------------------------------- Utilità */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return reduced;
}

export function useIsDesktop() {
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

export function useInView<T extends HTMLElement>({
  threshold = 0.2,
  rootMargin = "0px",
}: IntersectionObserverInit = {}) {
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
export function Appear({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -10% 0px",
  });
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

export const GOLD = "text-[var(--gold-text)]";

// Segnaposto ben riconoscibile per i punti [DA CONFERMARE], [DA FORNIRE] e [DA APPROVARE].
// Riga vuota dentro un paragrafo che arriva da un elenco: va a capo lasciando lo spazio di un paragrafo.
export function ParaGap() {
  return <span className="block h-4" aria-hidden />;
}

export function Ph({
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
        data-ph
        className={`mx-0.5 inline rounded-md border border-dashed px-1.5 py-0.5 align-baseline text-[0.85em] font-normal leading-relaxed [box-decoration-break:clone] ${box} ${className}`}
      >
        <span
          className={`mr-1.5 inline-block whitespace-nowrap rounded-sm px-1 py-px font-condensed text-[0.72em] uppercase tracking-[0.14em] ${chip}`}
        >
          {kind}
        </span>
        {children}
      </span>
    );
  }
  return (
    <div
      role="note"
      data-ph
      className={`flex flex-col items-start gap-1.5 rounded-xl border-2 border-dashed px-4 py-3 text-sm font-normal leading-relaxed sm:text-[0.95rem] ${box} ${className}`}
    >
      <span
        className={`rounded-full px-2.5 py-0.5 font-condensed text-[10px] uppercase tracking-[0.2em] sm:text-[11px] ${chip}`}
      >
        {kind}
      </span>
      <span>{children}</span>
    </div>
  );
}

export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`font-condensed text-xs uppercase tracking-[0.3em] sm:text-sm ${dark ? "text-ink/70" : "text-foreground/65"} ${className}`}
    >
      {children}
    </p>
  );
}

// Bottone oro unico della pagina: pillola, gradiente a tre ori, testo nero sporco, luce ogni 5s.
export function GoldButton({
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
      // La pagina è dentro un iframe su Systeme: i checkout si aprono nella finestra intera.
      target={href.startsWith("http") ? "_top" : undefined}
      className={`glow-sweep relative inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-3.5 text-center font-condensed text-sm font-semibold uppercase tracking-[0.15em] text-[#282828] transition-transform hover:-translate-y-0.5 sm:px-12 ${className}`}
      style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
    >
      {children}
    </a>
  );
}

export function BookCta({
  dark = false,
  align = "center",
}: {
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div
      className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
    >
      <GoldButton>Prenota il tuo biglietto</GoldButton>
      <p
        className={`text-xs italic leading-relaxed sm:text-sm ${dark ? "text-ink/70" : "text-foreground/70"}`}
      >
        {MICROCOPY}
      </p>
    </div>
  );
}

// Segnaposto visivo per una foto che non c'è ancora.
export function PhotoPh({
  label,
  dark = false,
  className = "",
}: {
  label: string;
  dark?: boolean;
  className?: string;
}) {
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

export function PlayCircle({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-primary text-[#282828] ${small ? "h-11 w-11" : "h-14 w-14 sm:h-20 sm:w-20"}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 24 24"
        className={`${small ? "h-5 w-5" : "h-6 w-6 sm:h-9 sm:w-9"} ml-0.5`}
        fill="currentColor"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

export const P_LIGHT =
  "text-[15px] leading-relaxed text-foreground/80 sm:text-[17px] [&_strong]:font-semibold [&_strong]:text-foreground";
export const P_DARK =
  "text-[15px] leading-relaxed text-ink/75 sm:text-[17px] [&_strong]:font-semibold [&_strong]:text-ink";

/* ---------------------------------------------------------------- Pagina delle varianti */

export type Variant = {
  key: string; // "A", "B", "C"
  title: string; // nome breve della proposta
  idea: string; // in una frase: cosa cambia e perché si stacca da Chiara
  render: () => React.ReactNode;
};

export type VariantSection = {
  n: number; // numero della sezione nella pagina
  name: string; // nome della sezione
  chiara: string; // cosa del design attuale è uguale alla pagina di Chiara
  variants: Variant[];
};

// Logo Ambiziosa (variante Gradini): tre gradini oro e la scritta AMBIZIOSA in oro, con il 2027 grande dietro.
export function LogoGradini({ dark = false, year = true, className = "" }: { dark?: boolean; year?: boolean; className?: string }) {
  const stops = dark ? ["#b8914a", "#f0dca6", "#c9a45c"] : ["#8a6a2c", "#c9a45c", "#9a7634"];
  const text = dark
    ? "linear-gradient(100deg,#b8914a 0%,#e6cf95 45%,#c9a45c 70%,#b8914a 100%)"
    : "linear-gradient(100deg,#8a6a2c 0%,#b8914a 50%,#9a7634 100%)";
  const id = dark ? "logo-gradini-d" : "logo-gradini-l";
  return (
    <span className={`inline-flex items-center gap-[0.28em] leading-none ${className}`}>
      <svg viewBox="0 0 100 100" className="h-[0.62em] w-[0.62em] shrink-0" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={stops[0]} />
            <stop offset=".5" stopColor={stops[1]} />
            <stop offset="1" stopColor={stops[2]} />
          </linearGradient>
        </defs>
        <path fill={`url(#${id})`} d="M0 100 V72 H30 V44 H60 V16 H100 V100 Z" />
      </svg>
      <span className="relative inline-block">
        {/* 2027 grande quanto la scritta, dietro, appena più scuro (o più chiaro) dello sfondo. */}
        {year && (
          <svg
            viewBox="0 0 1000 300"
            className="pointer-events-none absolute inset-x-0 top-1/2 block h-auto w-full -translate-y-1/2 overflow-visible"
            aria-hidden
          >
            <text
              x="0"
              y="282"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fontSize="390"
              fill={dark ? "#2f2c28" : "#e4dfd6"}
              style={{ fontFamily: "var(--font-display)" }}
            >
              2027
            </text>
          </svg>
        )}
        <span
          className="relative font-display uppercase tracking-[-0.01em]"
          style={{ backgroundImage: text, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
        >
          Ambiziosa
        </span>
        {year && <span className="sr-only"> 2027</span>}
      </span>
    </span>
  );
}

// Contatti della tendina "Hai una domanda?" nell'header.
// WhatsApp: lo stesso numero del supporto clienti usato in /candidati-ambiziosa (risponde Matilde).
const WHATSAPP_NUMERO = "393513728127";
export const WHATSAPP_DOMANDE = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
  "Ciao, ho una domanda su Ambiziosa 2027.",
)}`;
// Email: la stessa del footer del sito.
export const EMAIL_DOMANDE = `mailto:info@carlottasgarra.it?subject=${encodeURIComponent("Domanda su Ambiziosa 2027")}`;

// Logo di WhatsApp (tracciato di Simple Icons), per i pulsanti "Scrivimi su WhatsApp".
export function IconaWhatsAppPiccola() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
