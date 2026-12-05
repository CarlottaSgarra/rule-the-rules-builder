/* Popup "prezzi riservati" della sales page Ambiziosa 2027.
   Piccolo, in basso a destra, non blocca la pagina (niente sfocatura).
   Parte come pillola (così non copre testo né bottoni) e si apre al tocco in una piccola scheda.
   L'email va al server, che controlla i tag su Systeme e rimanda alla pagina con ?accesso=... */
import { useEffect, useRef, useState } from "react";
import { BellRing, X } from "lucide-react";
import { cercaAccesso } from "@/lib/ambiziosa-2027-accesso";

// Testi del popup (copywriter, controllati dal verificatore).
export const COPY_PREZZI = {
  pill: "Sei in lista d'attesa o già mia cliente?",
  title: "Sei in lista d'attesa?",
  body: "Scrivi l'email con cui ti sei iscritta alla lista d'attesa e qui sotto vedi i prezzi che ho riservato a te.",
  placeholder: "La tua email",
  submit: "Accedi all'offerta per te",
  loading: "Un attimo...",
  generic:
    "Con questa email non risulti in lista d'attesa, quindi valgono i prezzi qui sotto. Se pensi sia un errore, prova con l'altra email che usi o scrivimi a info@carlottasgarra.it.",
  invalid: "Controlla l'email: forse c'è un errore di battitura.",
  error: "Qualcosa è andato storto. Riprova tra un attimo.",
  close: "Chiudi",
  clienti:
    "Se invece sei una cliente nei miei percorsi, inviami un'email: ho un'offerta esclusiva per te",
  clientiHref:
    "mailto:info@carlottasgarra.it?subject=" +
    encodeURIComponent("Sono una tua cliente: offerta per Ambiziosa 2027"),
  bannerLista: "Sei in lista d'attesa: qui sotto vedi i prezzi che ho riservato a te.",
  bannerClienti:
    "Bentornata! Qui sotto trovi i prezzi che ho riservato a chi c'era nel 2026 e a chi ha già lavorato con me.",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function PrezziRiservatiPopup() {
  const [visible, setVisible] = useState(false); // dopo l'hero, non sul footer
  const [open, setOpen] = useState(false);
  const [covers, setCovers] = useState(false); // la pillola sta sopra un bottone o un link
  const [email, setEmail] = useState("");
  const [stato, setStato] = useState<"idle" | "loading" | "generic" | "invalid" | "error">("idle");
  const pillRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.getElementById("hero");
      const footer = document.getElementById("footer");
      const pastHero = !!hero && hero.getBoundingClientRect().bottom <= 120;
      const atFooter = !!footer && footer.getBoundingClientRect().top < window.innerHeight;
      setVisible(pastHero && !atFooter);
      // La pillola si nasconde quando sotto c'è un bottone o un link, così non lo copre mai.
      const pill = pillRef.current;
      if (pill) {
        const r = pill.getBoundingClientRect();
        const pts: [number, number][] = [
          [r.left + 4, r.top + r.height / 2],
          [r.left + r.width / 2, r.top + r.height / 2],
          [r.right - 4, r.top + r.height / 2],
          [r.left + r.width / 2, r.top + 2],
          [r.left + r.width / 2, r.bottom - 2],
        ];
        setCovers(
          pts.some(([x, y]) =>
            document
              .elementsFromPoint(x, y)
              .some(
                (el) =>
                  !pill.contains(el) &&
                  !el.closest("[data-flottante]") &&
                  el.closest("a, button, input"),
              ),
          ),
        );
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const chiudi = () => setOpen(false);
  const apri = () => {
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const invia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setStato("invalid");
    setStato("loading");
    try {
      const r = await cercaAccesso({ data: { email: email.trim() } });
      if (r.ok) {
        const url = new URL(window.location.href);
        url.searchParams.set("accesso", r.accesso);
        url.hash = "biglietti";
        window.location.assign(url.toString());
        return;
      }
      setStato("errore" in r ? "error" : "generic");
    } catch {
      setStato("error");
    }
  };

  const shown = visible || open;
  const pillShown = shown && !open && !covers;

  return (
    <div
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex justify-end transition-[opacity,transform] duration-300 sm:right-6 ${
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-hidden={!shown}
    >
      {open ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="prezzi-riservati-titolo"
          className="relative w-[min(19rem,calc(100vw-2rem))] rounded-2xl border-2 border-primary bg-background p-5 pr-4 shadow-xl"
        >
          <button
            type="button"
            onClick={chiudi}
            aria-label={COPY_PREZZI.close}
            className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-full text-foreground/60 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
          <p
            id="prezzi-riservati-titolo"
            className="pr-9 font-display text-lg leading-tight text-foreground"
          >
            {COPY_PREZZI.title}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-foreground/75">{COPY_PREZZI.body}</p>
          <form onSubmit={invia} noValidate className="mt-4 space-y-2.5">
            <label htmlFor="prezzi-riservati-email" className="sr-only">
              Email
            </label>
            <input
              ref={inputRef}
              id="prezzi-riservati-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (stato !== "loading") setStato("idle");
              }}
              placeholder={COPY_PREZZI.placeholder}
              aria-invalid={stato === "invalid"}
              aria-describedby="prezzi-riservati-msg"
              className="h-11 w-full rounded-full border border-border bg-card px-4 text-[13px] text-foreground placeholder:text-foreground/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button
              type="submit"
              disabled={stato === "loading"}
              className="h-11 w-full rounded-full font-condensed text-[13px] font-semibold uppercase tracking-[0.14em] text-[#282828] disabled:opacity-70"
              style={{ backgroundImage: "var(--gradient-gold)" }}
            >
              {stato === "loading" ? COPY_PREZZI.loading : COPY_PREZZI.submit}
            </button>
            <p
              id="prezzi-riservati-msg"
              aria-live="polite"
              className="text-[12px] leading-relaxed text-foreground/70 empty:hidden"
            >
              {stato === "generic"
                ? COPY_PREZZI.generic
                : stato === "invalid"
                  ? COPY_PREZZI.invalid
                  : stato === "error"
                    ? COPY_PREZZI.error
                    : ""}
            </p>
          </form>
          <a
            href={COPY_PREZZI.clientiHref}
            className="mt-3 block text-center text-[12px] leading-relaxed text-foreground/80 underline decoration-primary underline-offset-2 hover:text-foreground"
          >
            {COPY_PREZZI.clienti}
          </a>
        </div>
      ) : (
        <button
          ref={pillRef}
          type="button"
          onClick={apri}
          tabIndex={pillShown ? undefined : -1}
          className={`flex min-h-12 max-w-[calc(100vw-6rem)] cursor-pointer items-center gap-2.5 rounded-full md:max-w-none border-2 border-primary bg-background py-2.5 pl-3 pr-5 text-left font-condensed text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-foreground shadow-lg transition-opacity duration-200 sm:text-[12px] ${
            pillShown ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#282828]"
            style={{ backgroundImage: "var(--gradient-gold)" }}
            aria-hidden
          >
            <BellRing className="h-4 w-4 origin-top motion-safe:animate-[campanella_2.4s_ease-in-out_infinite]" />
          </span>
          {COPY_PREZZI.pill}
        </button>
      )}
    </div>
  );
}

/* Fascia sopra i biglietti quando i prezzi riservati sono attivi. */
export function BannerPrezziRiservati({ gruppo }: { gruppo: "lista" | "clienti" }) {
  return (
    <p className="mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-primary bg-background px-5 py-4 text-center text-[15px] font-semibold leading-relaxed text-foreground sm:text-base">
      {gruppo === "lista" ? COPY_PREZZI.bannerLista : COPY_PREZZI.bannerClienti}
    </p>
  );
}
