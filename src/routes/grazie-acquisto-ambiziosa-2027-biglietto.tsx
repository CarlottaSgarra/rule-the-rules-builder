import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, Clock, Laptop, Mail, MapPin, MessageCircle, Wine } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { SiteFooter } from "@/components/landing/SiteFooter";
import {
  BoxFattura,
  CONTATTO_EMAIL,
  GOOGLE_CALENDAR_URL,
  ICS_HREF,
  MAPS_HREF,
  SPEED_DATE_MAPS_HREF,
  WHATSAPP_PARTECIPANTI_HREF,
} from "@/components/ambiziosa-2027/grazie-acquisto-kit";

// Variante "biglietto" della thank you di acquisto. Reference: thank you a popup con
// biglietto digitale (Canva Create 2024): titolo corto a sinistra, un'azione sola
// (calendario) e a destra il biglietto come un pass vero, da condividere nelle storie.
// Il nome sul biglietto arriva da ?nome=...: il checkout su Systeme lo salva nel browser
// mentre la persona lo scrive e la thank you su Systeme lo aggiunge all'URL dell'iframe.

// Legge ?nome= solo nel browser, per non avere differenze tra server e pagina.
function useNome() {
  const [nome, setNome] = useState<string | null>(null);
  useEffect(() => {
    const n = new URLSearchParams(window.location.search).get("nome")?.trim();
    if (n) setNome(n.slice(0, 60));
  }, []);
  return nome;
}

// Codice a barre: barre nere da 1 a 4 unità su fondo chiaro, sempre uguali
// (sequenza fissa), con il codice stampato sotto.
const BARRE = (() => {
  const out: { w: number; nera: boolean }[] = [];
  let x = 20270206;
  for (let i = 0; i < 58; i++) {
    x = (x * 1103515245 + 12345) % 2147483648;
    out.push({ w: 1 + (x % 4), nera: i % 2 === 0 });
  }
  const guardia = [
    { w: 1, nera: true },
    { w: 1, nera: false },
    { w: 1, nera: true },
    { w: 1, nera: false },
  ];
  return [...guardia, ...out, ...guardia.slice(1)];
})();

function CodiceABarre() {
  return (
    <div className="rounded-xl bg-[#f4f2ee] px-4 pb-2.5 pt-3">
      <div className="flex h-14 items-stretch" aria-hidden="true">
        {BARRE.map((b, i) => (
          <span key={i} style={{ flexGrow: b.w, flexBasis: 0, backgroundColor: b.nera ? "#282828" : "transparent" }} />
        ))}
      </div>
      <p className="mt-1.5 text-center font-mono text-[11px] tracking-[0.35em] text-[#282828]">AMB 2027 0206 GE</p>
    </div>
  );
}

export const Route = createFileRoute("/grazie-acquisto-ambiziosa-2027-biglietto")({
  head: () => ({
    meta: [
      { title: "Ci vediamo a Genova · Ambiziosa 2027" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: VarianteBiglietto,
});

function Biglietto({ nome }: { nome: string | null }) {
  return (
    <div className="relative mx-auto w-full max-w-sm rotate-[2deg] transition-transform duration-500 hover:rotate-0">
      <div className="overflow-hidden rounded-[28px] bg-[#282828] text-[#f4f2ee] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]">
        <div className="px-7 pb-6 pt-7">
          <div className="flex items-center justify-between font-condensed text-[11px] uppercase tracking-[0.3em] text-[#f4f2ee]/60">
            <span>Biglietto</span>
            <span>Nº 2027</span>
          </div>
          <p className="mt-6 font-display text-5xl leading-none">Ambiziosa</p>
          <p className="font-display text-5xl leading-none text-[#c9a45c]">2027</p>
          {nome ? (
            <div className="mt-5">
              <p className="font-condensed text-[10px] uppercase tracking-[0.3em] text-[#f4f2ee]/50">Intestato a</p>
              <p className="mt-1 font-display text-2xl leading-tight text-[#f4f2ee]">{nome}</p>
            </div>
          ) : (
            <p className="mt-5 text-[15px] leading-relaxed text-[#f4f2ee]/75">
              Il tuo posto è <strong className="font-semibold text-[#f4f2ee]">confermato</strong>.
            </p>
          )}
        </div>

        {/* Linea tratteggiata con i due "morsi" laterali del biglietto */}
        <div className="relative h-6">
          <span className="absolute -left-3 top-0 size-6 rounded-full bg-background" />
          <span className="absolute -right-3 top-0 size-6 rounded-full bg-background" />
          <span className="absolute left-5 right-5 top-3 border-t-2 border-dashed border-[#f4f2ee]/20" />
        </div>

        <div className="grid grid-cols-2 gap-y-5 px-7 pb-7 pt-3">
          {[
            ["Quando", "6 · 7 feb 2027"],
            ["Dove", "Genova"],
            ["Sabato", "9:30 → 18"],
            ["Domenica", "9 → 16"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="font-condensed text-[10px] uppercase tracking-[0.3em] text-[#f4f2ee]/50">{k}</p>
              <p className="mt-1 font-display text-xl">{v}</p>
            </div>
          ))}
          <div className="col-span-2 mt-1">
            <CodiceABarre />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 text-left">
      <span className="mt-0.5 flex size-10 flex-none items-center justify-center rounded-full border border-border text-[var(--gold-text)]">
        {icon}
      </span>
      <div className="text-[15px] leading-relaxed text-foreground/80">
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.2em] text-foreground">{title}</p>
        <div className="mt-1.5 space-y-1.5">{children}</div>
      </div>
    </div>
  );
}

function VarianteBiglietto() {
  const nome = useNome();
  const primoNome = nome?.split(/\s+/)[0] ?? null;
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <section className="px-5 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[var(--gold-text)]">
              Pagamento confermato
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-foreground sm:text-7xl">
              {primoNome ? `${primoNome}, ci vediamo a Genova!` : "Ci vediamo a Genova!"}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/80">
              Il tuo posto ad Ambiziosa 2027 c'è. Adesso manca solo una cosa:{" "}
              <strong className="font-semibold text-foreground">bloccare il 6 e 7 febbraio in calendario</strong>,
              prima che quel weekend si riempia di altro.
            </p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-foreground/70">
              <Mail className="mb-0.5 mr-1.5 inline size-4 align-text-bottom" />
              Ti arriva anche un'email di conferma (occhio allo spam, sai com'è).
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-condensed text-sm font-bold uppercase tracking-[0.1em] transition hover:-translate-y-0.5"
                style={{
                  backgroundImage: "var(--gradient-gold)",
                  boxShadow: "var(--shadow-gold)",
                  color: "var(--primary-foreground)",
                }}
              >
                <CalendarPlus className="size-5" />
                Aggiungi al calendario
              </a>
              <a
                href={ICS_HREF}
                download="ambiziosa-2027-genova.ics"
                className="inline-flex items-center justify-center rounded-full border border-foreground/70 px-7 py-4 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-foreground transition hover:bg-foreground hover:text-background"
              >
                Apple o Outlook
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <Biglietto nome={nome} />
            <p className="mx-auto mt-8 max-w-sm text-center text-sm leading-relaxed text-foreground/70">
              Fai uno screenshot del biglietto e mettilo nelle storie taggando{" "}
              <strong className="font-semibold text-foreground">@carlottasgarra.web</strong>: mi fa troppo piacere
              vedere chi viene.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
              Quello che ti serve <span className="text-[var(--gold-text)]">per Genova</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            <Info icon={<MapPin className="size-5" />} title="Dove">
              <p>
                <strong className="font-semibold text-foreground">Space4Business</strong>, Viale Brigata Bisagno 2/25. La
                stazione più comoda è Genova Brignole.
              </p>
              <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-2">
                Apri su Google Maps
              </a>
            </Info>
            <Info icon={<Clock className="size-5" />} title="Orari">
              <p>
                <strong className="font-semibold text-foreground">Sabato 9:30-18</strong>, la formazione.
              </p>
              <p>
                <strong className="font-semibold text-foreground">Domenica 9-16</strong>, il laboratorio.
              </p>
            </Info>
            <Info icon={<Wine className="size-5" />} title="Speed date">
              <p>
                Sabato dalle <strong className="font-semibold text-foreground">19:30</strong> al Mentelocale Bistrot di
                Palazzo Ducale, a 15 minuti a piedi.
              </p>
              <a
                href={SPEED_DATE_MAPS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline underline-offset-2"
              >
                Apri su Google Maps
              </a>
            </Info>
            <Info icon={<Laptop className="size-5" />} title="Cosa portare">
              <p>
                <strong className="font-semibold text-foreground">Il computer, che è obbligatorio.</strong> Il resto te lo
                diamo noi.
              </p>
            </Info>
            <Info icon={<MessageCircle className="size-5" />} title="Gruppo WhatsApp">
              {WHATSAPP_PARTECIPANTI_HREF ? (
                <a
                  href={WHATSAPP_PARTECIPANTI_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline underline-offset-2"
                >
                  Entra nel gruppo delle partecipanti
                </a>
              ) : (
                <p>Il link del gruppo delle partecipanti ti arriva via email.</p>
              )}
            </Info>
            <Info icon={<Mail className="size-5" />} title="Dubbi?">
              <p>
                Scrivici a{" "}
                <a href={`mailto:${CONTATTO_EMAIL}`} className="font-semibold text-foreground underline underline-offset-2">
                  {CONTATTO_EMAIL}
                </a>
                . Se poi non puoi più venire, puoi cambiare il nome sul biglietto.
              </p>
            </Info>
          </div>

          {/* Affiliazione: il link personale sta nell'email, la pagina non riceve il codice */}
          <div className="mt-14 rounded-[28px] bg-[#282828] px-6 py-9 text-[#f4f2ee] sm:px-10 sm:py-11">
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">
              Invita chi conosci <span className="text-[#c9a45c]">e ricevi il 15%</span>
            </h2>
            <div className="mt-5 max-w-2xl space-y-3 text-base leading-relaxed text-[#f4f2ee]/85">
              <p>Hai appena ricevuto anche il tuo link personale per Ambiziosa.</p>
              <p>Puoi mandarlo alla tua community o alle persone che vorresti con te a Genova.</p>
              <p>
                Per ogni biglietto comprato da lì a prezzo pubblico,{" "}
                <strong className="font-semibold text-[#f4f2ee]">a te va il 15% del prezzo</strong>, IVA esclusa.
              </p>
              <p>Il link non vale per le persone del tuo stesso team.</p>
            </div>
            <p className="mt-6 flex max-w-2xl items-start gap-3 border-t border-[#f4f2ee]/15 pt-6 text-base leading-relaxed">
              <Mail className="mt-0.5 size-5 flex-none text-[#c9a45c]" />
              <span>Trovi il link e tutte le informazioni nell'email che ti ho appena inviato.</span>
            </p>
          </div>

          <div className="mt-14">
            <BoxFattura />
          </div>
        </div>
      </section>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
