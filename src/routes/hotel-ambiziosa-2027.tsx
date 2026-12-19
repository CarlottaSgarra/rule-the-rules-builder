import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BedDouble,
  CalendarClock,
  Check,
  Copy,
  ExternalLink,
  Footprints,
  KeyRound,
  Mail,
  MapPin,
  Euro,
  RotateCcw,
  Star,
  TrainFront,
  Clock,
  Wine,
} from "lucide-react";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CONTATTO_EMAIL } from "@/components/ambiziosa-2027/grazie-acquisto-kit";
import nologoCamera from "@/assets/ambiziosa-hotel-nologo-camera.webp";
import nologoReception from "@/assets/ambiziosa-hotel-nologo-reception.webp";
import metropoliCamera from "@/assets/ambiziosa-hotel-metropoli-camera.webp";
import metropoliSala from "@/assets/ambiziosa-hotel-metropoli-sala.webp";
import cityCamera from "@/assets/ambiziosa-hotel-city-camera.webp";
import cityIngresso from "@/assets/ambiziosa-hotel-city-ingresso.webp";

// Hotel convenzionati per chi ha il biglietto di Ambiziosa 2027.
// Dati dall'email degli hotel inoltrata da Carlotta il 16/12/2026.
// Le camere invendute tornano libere l'11/01/2027: dopo quella data la pagina va aggiornata o tolta.

export const Route = createFileRoute("/hotel-ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Hotel convenzionati a Genova · Ambiziosa 2027" },
      {
        name: "description",
        content:
          "I tre hotel con il prezzo riservato a chi ha il biglietto di Ambiziosa 2027 e come prenotare.",
      },
      { property: "og:title", content: "Hotel convenzionati a Genova · Ambiziosa 2027" },
      {
        property: "og:description",
        content:
          "I tre hotel con il prezzo riservato a chi ha il biglietto di Ambiziosa 2027 e come prenotare.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: HotelAmbiziosa2027,
});

const PRENOTAZIONI_EMAIL = "reservations@siho.it";

type Hotel = {
  slug: string;
  nome: string;
  breve: string;
  stelle: number;
  id: string;
  da: string;
  frase: string;
  sala: string;
  stazione: string;
  speedDate: string;
  indirizzo: string;
  mapsQuery: string;
  sito: string;
  tassa: string;
  // Foto prese dai siti ufficiali degli hotel, con l'ok di Andrea del 19/12/2026.
  foto: { src: string; alt: string }[];
  camere: { tipo: string; nota?: string; una: string; due: string | null }[];
};

const HOTEL: Hotel[] = [
  {
    slug: "nologo",
    nome: "BW Hotel Nologo",
    breve: "Nologo",
    stelle: 2,
    id: "2716305",
    da: "70€",
    frase: "È il più vicino alla sala dell'evento e anche alla stazione.",
    sala: "10 minuti a piedi (700 m)",
    stazione: "6 minuti a piedi (400 m)",
    speedDate: "circa 14 minuti a piedi",
    indirizzo: "Viale Sauli 5, 16121 Genova",
    mapsQuery: "Hotel Nologo, Viale Sauli 5, Genova",
    sito: "https://www.hotelnologo.it/",
    tassa: "2,50€",
    foto: [
      { src: nologoCamera, alt: "Camera matrimoniale del BW Hotel Nologo" },
      { src: nologoReception, alt: "La reception del BW Hotel Nologo" },
    ],
    camere: [
      { tipo: "Standard", nota: "letto da 140 cm", una: "70€", due: null },
      { tipo: "Comfort", una: "85€", due: "105€" },
    ],
  },
  {
    slug: "metropoli",
    nome: "BW Hotel Metropoli",
    breve: "Metropoli",
    stelle: 3,
    id: "3016350",
    da: "110€",
    frase: "È il tre stelle dei tre e il sabato sera hai lo speed date a pochi minuti.",
    sala: "20 minuti a piedi (1,5 km)",
    stazione: "16 minuti a piedi (1,2 km)",
    speedDate: "circa 6 minuti a piedi",
    indirizzo: "Piazza Fontane Marose, 16123 Genova",
    mapsQuery: "Best Western Hotel Metropoli, Piazza Fontane Marose, Genova",
    sito: "https://www.hotelmetropoli.it/",
    tassa: "3€",
    foto: [
      { src: metropoliCamera, alt: "Camera matrimoniale del BW Hotel Metropoli" },
      { src: metropoliSala, alt: "La sala comune del BW Hotel Metropoli" },
    ],
    camere: [
      { tipo: "Comfort", nota: "letto da 140 cm", una: "110€", due: null },
      { tipo: "Comfort", nota: "matrimoniale o due letti", una: "110€", due: "125€" },
    ],
  },
  {
    slug: "city",
    nome: "BW Plus City Hotel",
    breve: "City",
    stelle: 4,
    id: "2716538",
    da: "120€",
    frase: "È il quattro stelle dei tre e anche il più vicino allo speed date del sabato sera.",
    sala: "19 minuti a piedi (1,4 km)",
    stazione: "17 minuti a piedi (1,2 km)",
    speedDate: "circa 5 minuti a piedi",
    indirizzo: "Via San Sebastiano 6, 16123 Genova",
    mapsQuery: "Best Western Plus City Hotel, Via San Sebastiano 6, Genova",
    sito: "https://www.hotelcitygenova.it/",
    tassa: "4€",
    foto: [
      { src: cityCamera, alt: "Camera del BW Plus City Hotel" },
      { src: cityIngresso, alt: "L'ingresso del BW Plus City Hotel" },
    ],
    camere: [
      { tipo: "Comfort", una: "120€", due: "135€" },
      { tipo: "Deluxe", una: "140€", due: "155€" },
    ],
  },
];

function mailtoHotel(h: Hotel) {
  const tipi = h.camere.flatMap((c) => {
    const nome = c.nota ? `${c.tipo} ${c.nota}` : c.tipo;
    return [`${nome} per una persona`, ...(c.due ? [`${nome} per due persone`] : [])];
  });
  const body = [
    "Buongiorno,",
    "vorrei prenotare una camera con la tariffa riservata all'evento Ambiziosa 2027.",
    "",
    `Hotel: ${h.nome}`,
    `ID offerta: ${h.id}`,
    "Arrivo: venerdì 5 febbraio 2027",
    "Partenza: domenica 7 febbraio 2027",
    "",
    `Tipo di camera (${tipi.join(", ")}): `,
    "Nome e cognome: ",
    "Telefono: ",
    "Se siamo in due, nome e cognome della seconda persona: ",
    "Se siamo in due, letto matrimoniale o letti separati: ",
    "Pagamento (bonifico o carta di credito): ",
    "",
    "Grazie!",
  ].join("\r\n");
  return `mailto:${PRENOTAZIONI_EMAIL}?subject=${encodeURIComponent(
    `Ambiziosa 2027, prenotazione ${h.nome}, ID ${h.id}`,
  )}&body=${encodeURIComponent(body)}`;
}

/* ---------------------------------------------------------------- Pezzi */

async function copiaTesto(testo: string) {
  try {
    await navigator.clipboard.writeText(testo);
    return true;
  } catch {
    // Dentro un iframe o su browser vecchi gli appunti possono essere bloccati: si prova con una selezione.
    const area = document.createElement("textarea");
    area.value = testo;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function CopiaButton({
  testo,
  label,
  className = "",
}: {
  testo: string;
  label: string;
  className?: string;
}) {
  const [copiato, setCopiato] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        if (!(await copiaTesto(testo))) return;
        setCopiato(true);
        window.setTimeout(() => setCopiato(false), 2500);
      }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-foreground/80 px-4 font-condensed text-sm font-bold uppercase tracking-[0.04em] text-foreground transition hover:bg-foreground hover:text-background ${className}`}
    >
      {copiato ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copiato ? "Copiato" : label}</span>
    </button>
  );
}

function IconaOro({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="flex size-10 flex-none items-center justify-center rounded-full text-primary-foreground"
      style={{ backgroundImage: "var(--gradient-gold)" }}
    >
      {children}
    </span>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card/60 p-6 text-left sm:p-7">
      <div className="flex items-center gap-3">
        <IconaOro>{icon}</IconaOro>
        <h3 className="font-display text-xl leading-tight text-foreground">{title}</h3>
      </div>
      <div className="mt-4 space-y-2 text-base leading-relaxed text-foreground/80 sm:text-[15px]">
        {children}
      </div>
    </div>
  );
}

function Distanza({ icon, luogo, tempo }: { icon: React.ReactNode; luogo: string; tempo: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 flex-none text-[var(--gold-text)]">{icon}</span>
      <span>
        <strong className="block font-semibold text-foreground">{luogo}</strong>
        {tempo}
      </span>
    </li>
  );
}

function SchedaHotel({ h }: { h: Hotel }) {
  return (
    <article
      id={h.slug}
      className="scroll-mt-6 overflow-hidden rounded-3xl border border-border bg-card/60 text-left lg:grid lg:grid-cols-[2fr_3fr]"
    >
      <div className="grid gap-1 lg:grid-rows-2">
        {h.foto.map((f, i) => (
          <img
            key={f.src}
            src={f.src}
            alt={f.alt}
            loading="lazy"
            decoding="async"
            className={`${i === 0 ? "aspect-[3/2]" : "aspect-[2/1]"} w-full object-cover lg:aspect-auto lg:h-full lg:min-h-0`}
          />
        ))}
      </div>

      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
          <div>
            <p
              className="flex gap-0.5 text-[var(--gold-text)]"
              role="img"
              aria-label={`${h.stelle} stelle`}
            >
              {Array.from({ length: h.stelle }, (_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden />
              ))}
            </p>
            <h3 className="mt-2 font-display text-2xl leading-tight text-foreground sm:text-3xl">
              {h.nome}
            </h3>
          </div>
          <p className="whitespace-nowrap text-base text-foreground/80">
            da <span className="font-display text-3xl text-[var(--gold-text)]">{h.da}</span> a notte
          </p>
        </div>

        <p className="mt-3 text-base leading-relaxed text-foreground/80">{h.frase}</p>

        <ul className="mt-5 grid gap-4 text-base leading-snug text-foreground/80 sm:grid-cols-2 sm:text-[15px]">
          <Distanza
            icon={<Footprints className="size-5" />}
            luogo="Space4Business"
            tempo={h.sala}
          />
          <Distanza
            icon={<TrainFront className="size-5" />}
            luogo="Stazione di Brignole"
            tempo={h.stazione}
          />
          <Distanza
            icon={<Wine className="size-5" />}
            luogo="Speed date a Palazzo Ducale"
            tempo={h.speedDate}
          />
          <li className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
            <span>
              <strong className="block font-semibold text-foreground">{h.indirizzo}</strong>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-3 text-foreground underline underline-offset-4"
              >
                Apri su Google Maps
              </a>
            </span>
          </li>
        </ul>

        <table className="mt-4 w-full border-collapse text-left text-base sm:text-[15px]">
          <caption className="sr-only">
            Prezzi delle camere per notte, colazione inclusa: {h.nome}
          </caption>
          <thead>
            <tr className="align-bottom text-sm text-muted-foreground">
              <th scope="col" className="pb-2 pr-3 font-medium">
                Camera
              </th>
              <th scope="col" className="w-[27%] pb-2 pr-2 font-medium">
                Per una persona
              </th>
              <th scope="col" className="w-[27%] pb-2 font-medium">
                Per due persone
              </th>
            </tr>
          </thead>
          <tbody>
            {h.camere.map((c) => (
              <tr key={c.tipo + (c.nota ?? "")} className="border-t border-border align-top">
                <th scope="row" className="py-3 pr-3 font-semibold text-foreground">
                  {c.tipo}
                  {c.nota ? (
                    <span className="block text-sm font-normal text-muted-foreground">
                      {c.nota}
                    </span>
                  ) : null}
                </th>
                <td className="py-3 pr-2 font-semibold text-foreground">{c.una}</td>
                <td
                  className={`py-3 ${c.due ? "font-semibold text-foreground" : "text-sm text-muted-foreground"}`}
                >
                  {c.due ?? "non prevista"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="border-t border-border pt-3 text-sm text-muted-foreground">
          Tassa di soggiorno: {h.tassa} a persona a notte.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-[#b8914a] bg-background p-4 sm:px-5">
          <p className="text-sm text-foreground/80">
            Codice da scrivere nell'email
            <span className="block font-condensed text-2xl font-bold tracking-[0.04em] text-foreground">
              ID {h.id}
            </span>
          </p>
          <CopiaButton testo={h.id} label="Copia l'ID" className="w-full sm:w-auto" />
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <a
            href={mailtoHotel(h)}
            className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-center font-condensed text-base font-bold uppercase leading-tight tracking-[0.04em] transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundImage: "var(--gradient-gold)",
              boxShadow: "var(--shadow-gold)",
              color: "var(--primary-foreground)",
            }}
          >
            <Mail className="size-5 flex-none" /> Scrivi per prenotare
          </a>
          <a
            href={h.sito}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 px-3 text-base text-foreground underline underline-offset-4"
          >
            Guarda il sito dell'hotel <ExternalLink className="size-4 flex-none" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Passo({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-3xl border border-border bg-card/60 p-6 text-left sm:p-7">
      <span className="font-display text-4xl leading-none text-[var(--gold-text)]">{n}</span>
      <h3 className="mt-3 font-display text-xl leading-tight text-foreground">{title}</h3>
      <p className="mt-3 text-base leading-relaxed text-foreground/80 sm:text-[15px]">{children}</p>
    </li>
  );
}

/* ---------------------------------------------------------------- Pagina */

const TITOLO_SEZIONE =
  "text-center font-display text-3xl leading-tight text-foreground sm:text-4xl";

function HotelAmbiziosa2027() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <div className="bg-secondary px-4 py-3 text-center font-condensed text-xs uppercase tracking-[0.2em] text-secondary-foreground sm:text-sm">
        Per chi ha il biglietto di Ambiziosa 2027
      </div>

      <main>
        <section className="px-5 pb-14 pt-12 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl leading-tight text-foreground sm:text-6xl">
              Dove dormire a Genova{" "}
              <span className="text-[var(--gold-text)]">nel weekend dell'evento</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              Abbiamo trovato tre hotel in centro con un prezzo riservato a chi viene ad Ambiziosa.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-foreground/80">
              Le camere sono per due notti:{" "}
              <strong className="font-semibold text-foreground">
                arrivi venerdì 5 febbraio e riparti domenica{"\u00a0"}7
              </strong>
              , con la colazione già inclusa.
            </p>

            <div className="mx-auto mt-8 flex max-w-xl items-start gap-4 rounded-3xl bg-secondary p-6 text-left text-secondary-foreground sm:p-7">
              <IconaOro>
                <CalendarClock className="size-5" />
              </IconaOro>
              <div className="space-y-2 text-base leading-relaxed text-[var(--ink-muted)]">
                <p>
                  <strong className="font-semibold text-secondary-foreground">
                    Lunedì 11 gennaio le camere rimaste libere non saranno più riservate a noi.
                  </strong>
                </p>
                <p>
                  L'ufficio prenotazioni degli hotel risponde dal lunedì al venerdì fino alle 17.
                </p>
              </div>
            </div>

            <nav
              aria-label="Vai all'hotel"
              className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-2 sm:gap-3"
            >
              {HOTEL.map((h) => (
                <a
                  key={h.slug}
                  href={`#${h.slug}`}
                  className="flex min-h-16 flex-col items-center justify-center rounded-xl border border-foreground/30 px-1 py-2 transition hover:border-foreground"
                >
                  <span className="font-display text-base leading-tight sm:text-lg">{h.breve}</span>
                  <span className="text-sm text-foreground/80">da {h.da}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-5 sm:pb-24">
          <div className="mx-auto max-w-5xl">
            <h2 className={TITOLO_SEZIONE}>
              Scegli <span className="text-[var(--gold-text)]">il tuo hotel</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-foreground/80">
              I prezzi sono per camera a notte e comprendono la colazione.
              <br />
              La tassa di soggiorno è a parte.
            </p>
            <div className="mt-10 space-y-6 sm:space-y-8">
              {HOTEL.map((h) => (
                <SchedaHotel key={h.slug} h={h} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <h2 className={TITOLO_SEZIONE}>
              Come <span className="text-[var(--gold-text)]">si prenota?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-foreground/80">
              Si fa tutto via email e ti abbiamo già preparato il messaggio.
            </p>
            <ol className="mt-10 grid gap-5 lg:grid-cols-3">
              <Passo n={1} title="Scegli l'hotel e la camera">
                Se vieni con un'altra partecipante potete dividere una camera per due.
              </Passo>
              <Passo n={2} title={'Premi "Scrivi per prenotare"'}>
                Ti si apre un'email con l'ID e le date già scritti, tu aggiungi i tuoi dati e la
                mandi.
              </Passo>
              <Passo n={3} title="Scegli come pagare">
                Puoi fare un bonifico oppure usare la carta di credito, con un link sicuro che ti
                manderanno loro.
              </Passo>
            </ol>

            <div className="mt-6 rounded-3xl bg-secondary p-6 text-left text-secondary-foreground sm:p-8">
              <div className="flex items-center gap-3">
                <IconaOro>
                  <KeyRound className="size-5" />
                </IconaOro>
                <h3 className="font-display text-xl leading-tight sm:text-2xl">
                  Controlla che nell'email ci sia l'ID
                </h3>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                È il codice della nostra offerta e cambia da un hotel all'altro.
                <br />
                <strong className="font-semibold text-secondary-foreground">
                  Senza l'ID non ti fanno il prezzo riservato.
                </strong>
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center gap-4 text-center">
              <p className="max-w-xl text-base leading-relaxed text-foreground/80">
                Se non ti si apre niente, scrivi tu a{" "}
                <a
                  href={`mailto:${PRENOTAZIONI_EMAIL}`}
                  className="font-semibold text-foreground underline underline-offset-4"
                >
                  {PRENOTAZIONI_EMAIL}
                </a>{" "}
                con l'ID, le date e la camera che hai scelto.
              </p>
              <CopiaButton testo={PRENOTAZIONI_EMAIL} label="Copia l'indirizzo" />
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <h2 className={TITOLO_SEZIONE}>
              Prima <span className="text-[var(--gold-text)]">di prenotare</span>
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <InfoCard icon={<RotateCcw className="size-5" />} title="Se devi cancellare">
                <p>
                  <strong className="font-semibold text-foreground">
                    Fino al 28 gennaio cancelli gratis.
                  </strong>
                </p>
                <p>
                  Dal 29 gennaio la penale è del 100% e il saldo non è più rimborsabile, quindi
                  pagheresti comunque tutto il soggiorno.
                </p>
              </InfoCard>
              <InfoCard icon={<BedDouble className="size-5" />} title="Le camere">
                <p>Sono tutte per non fumatori e ce ne sono 10 per ogni tipo.</p>
                <p>
                  Se prenotate in due una Comfort o una Deluxe, potete chiedere il letto
                  matrimoniale o i letti separati.
                </p>
              </InfoCard>
              <InfoCard icon={<Euro className="size-5" />} title="La tassa di soggiorno">
                <p>
                  Si aggiunge al prezzo della camera e va da 2,50€ a 4€ a persona a notte, in base
                  all'hotel.
                </p>
                <p>L'importo potrebbe cambiare se cambia la normativa.</p>
              </InfoCard>
              <InfoCard icon={<Clock className="size-5" />} title="Quando rispondono?">
                <p>
                  L'ufficio prenotazioni è aperto dal lunedì al venerdì, dalle 8:30 alle 12:30 e
                  dalle 13 alle 17.
                </p>
                <p>Nei giorni festivi è chiuso.</p>
              </InfoCard>
              <div className="sm:col-span-2">
                <InfoCard icon={<Mail className="size-5" />} title="Hai un dubbio?">
                  <p>
                    Per le camere e i pagamenti scrivi a{" "}
                    <a
                      href={`mailto:${PRENOTAZIONI_EMAIL}`}
                      className="font-semibold text-foreground underline underline-offset-4"
                    >
                      {PRENOTAZIONI_EMAIL}
                    </a>
                    .
                  </p>
                  <p>
                    Per tutto il resto scrivici a{" "}
                    <a
                      href={`mailto:${CONTATTO_EMAIL}`}
                      className="font-semibold text-foreground underline underline-offset-4"
                    >
                      {CONTATTO_EMAIL}
                    </a>{" "}
                    e ti rispondiamo noi.
                  </p>
                </InfoCard>
              </div>
            </div>
            <p className="mt-14 text-center font-display text-3xl text-foreground">
              Ci vediamo a Genova, Carlotta 🌷
            </p>
          </div>
        </section>
      </main>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
