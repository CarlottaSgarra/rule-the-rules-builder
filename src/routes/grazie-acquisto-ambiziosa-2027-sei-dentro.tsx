import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, MessageCircle } from "lucide-react";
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

// Variante "sei dentro" della thank you di acquisto. Reference: pagina di accesso di
// Mik Cosentino (Attention & Profit): titolo di due parole, data subito sotto, una frase
// sul percorso, nota IMPORTANTE. In più il programma ora per ora dei due giorni.

export const Route = createFileRoute("/grazie-acquisto-ambiziosa-2027-sei-dentro")({
  head: () => ({
    meta: [
      { title: "Sei dentro · Ambiziosa 2027" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: VarianteSeiDentro,
});

type Tappa = { ora: string; cosa: React.ReactNode };

const SABATO: Tappa[] = [
  { ora: "9:30", cosa: <>Si parte con la formazione: io, Sharon, Vito, Matteo e Andrea</> },
  { ora: "18:00", cosa: <>Fine della giornata in sala</> },
  {
    ora: "19:30",
    cosa: (
      <>
        Speed date al{" "}
        <a href={SPEED_DATE_MAPS_HREF} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          Mentelocale Bistrot di Palazzo Ducale
        </a>
      </>
    ),
  },
];
const DOMENICA: Tappa[] = [
  { ora: "9:00", cosa: <>Laboratorio in gruppo, con il mio team che corregge il vostro lavoro</> },
  { ora: "16:00", cosa: <>Aperitivo con il team</> },
];

function Giorno({ giorno, data, tappe }: { giorno: string; data: string; tappe: Tappa[] }) {
  return (
    <div className="rounded-3xl border border-border bg-card/60 p-6 sm:p-8">
      <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[var(--gold-text)]">{data}</p>
      <p className="mt-1 font-display text-3xl text-foreground">{giorno}</p>
      <ol className="mt-6 space-y-5 border-l-2 border-border pl-6">
        {tappe.map((t) => (
          <li key={t.ora} className="relative">
            <span className="absolute -left-[31px] top-1.5 size-3 rounded-full" style={{ backgroundImage: "var(--gradient-gold)" }} />
            <p className="font-display text-xl leading-none text-foreground">{t.ora}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/80">{t.cosa}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function VarianteSeiDentro() {
  const bottone =
    "group flex items-center gap-4 rounded-2xl border border-border bg-background p-5 text-left transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]";
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <section className="bg-secondary px-5 py-20 text-center text-secondary-foreground sm:py-28">
        <Reveal>
          <h1 className="font-display text-7xl leading-none sm:text-9xl">Sei dentro.</h1>
          <p className="mt-8 font-condensed text-sm uppercase tracking-[0.3em] text-[#c9a45c] sm:text-base">
            6 e 7 febbraio 2027 · Genova · Space4Business
          </p>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-secondary-foreground/80">
            Il sabato impari, la domenica lo metti in pratica sulla tua attività.{" "}
            <strong className="font-semibold text-secondary-foreground">
              Ti arriva anche un'email di conferma
            </strong>{" "}
            (occhio allo spam).
          </p>
        </Reveal>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              <a href={GOOGLE_CALENDAR_URL} target="_blank" rel="noopener noreferrer" className={bottone}>
                <span className="font-display text-4xl text-[var(--gold-text)]">1</span>
                <span className="flex-1">
                  <span className="block font-display text-xl text-foreground">Salva le date</span>
                  <span className="text-sm text-foreground/70">Google Calendar</span>
                </span>
                <CalendarPlus className="size-6 text-foreground/60 transition group-hover:text-foreground" />
              </a>
              {WHATSAPP_PARTECIPANTI_HREF ? (
                <a href={WHATSAPP_PARTECIPANTI_HREF} target="_blank" rel="noopener noreferrer" className={bottone}>
                  <span className="font-display text-4xl text-[var(--gold-text)]">2</span>
                  <span className="flex-1">
                    <span className="block font-display text-xl text-foreground">Entra nel gruppo</span>
                    <span className="text-sm text-foreground/70">WhatsApp delle partecipanti</span>
                  </span>
                  <MessageCircle className="size-6 text-foreground/60 transition group-hover:text-foreground" />
                </a>
              ) : (
                <div className={`${bottone} cursor-default border-dashed hover:translate-y-0 hover:shadow-none`}>
                  <span className="font-display text-4xl text-[var(--gold-text)]">2</span>
                  <span className="flex-1">
                    <span className="block font-display text-xl text-foreground">Gruppo WhatsApp</span>
                    <span className="text-sm text-foreground/70">Il link ti arriva via email</span>
                  </span>
                  <MessageCircle className="size-6 text-foreground/40" />
                </div>
              )}
            </div>
            <a
              href={ICS_HREF}
              download="ambiziosa-2027-genova.ics"
              className="mt-3 inline-block text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
            >
              Usi Apple Calendar o Outlook? Scarica il file con le date
            </a>
          </Reveal>

          <Reveal delay={60}>
            <h2 className="mt-16 font-display text-3xl leading-tight text-foreground sm:text-4xl">
              Il programma <span className="text-[var(--gold-text)]">ora per ora</span>
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Giorno giorno="Sabato" data="6 febbraio" tappe={SABATO} />
              <Giorno giorno="Domenica" data="7 febbraio" tappe={DOMENICA} />
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-foreground/80">
              La sala è da Space4Business in Viale Brigata Bisagno 2/25 (
              <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                mappa
              </a>
              ). La stazione più comoda è <strong className="font-semibold text-foreground">Genova Brignole</strong>.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 rounded-3xl border-2 border-[var(--gold-text)] p-6 sm:p-8">
              <span className="inline-block rounded-full bg-[var(--gold-text)] px-3 py-1 font-condensed text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                Importante
              </span>
              <p className="mt-4 font-display text-2xl leading-snug text-foreground">Porta il computer.</p>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">
                <strong className="font-semibold text-foreground">È obbligatorio</strong>: il sabato ci prendi gli
                appunti sul workbook, la domenica ci fai tutto il laboratorio. Il resto te lo diamo noi.
              </p>
            </div>
          </Reveal>

          <div className="mt-12">
            <BoxFattura />
          </div>

          <p className="mt-12 text-center text-[15px] leading-relaxed text-foreground/70">
            Se poi non puoi più venire, puoi cambiare il nome sul biglietto. Per qualsiasi dubbio scrivici a{" "}
            <a href={`mailto:${CONTATTO_EMAIL}`} className="font-semibold text-foreground underline underline-offset-2">
              {CONTATTO_EMAIL}
            </a>
            .
          </p>
          <p className="mt-10 text-center font-display text-3xl text-foreground">Ci vediamo a Genova, Carlotta 🌷</p>
        </div>
      </section>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
