import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  ChartColumn,
  Check,
  CheckCheck,
  CircleHelp,
  Clapperboard,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Hourglass,
  Image as ImageIcon,
  Laptop,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  NotebookPen,
  Play,
  Repeat2,
  Send,
  Smartphone,
  Sparkles,
  Ticket,
  TrainFront,
  Users,
  Wallet,
  Wine,
  X,
} from "lucide-react";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CONTATTO_EMAIL } from "@/components/ambiziosa-2027/grazie-acquisto-kit";
import fotoAbbraccio from "@/assets/ambassador-abbraccio.jpg";
import fotoChiacchiere from "@/assets/ambassador-chiacchiere.jpg";
import fotoGenova from "@/assets/ambassador-genova.jpg";
import fotoPalco from "@/assets/ambassador-palco.jpg";
import fotoSala from "@/assets/ambassador-sala.jpg";
import fotoScrive from "@/assets/ambassador-scrive.jpg";
import fotoPorto from "@/assets/ambassador-porto.jpg";
import fotoMare from "@/assets/ambassador-mare.jpg";
import fotoPietra from "@/assets/ambassador-pietra.jpg";
import fotoMicrofono from "@/assets/ambassador-microfono.jpg";
import fotoAscolta from "@/assets/ambassador-ascolta.jpg";
import fotoIndica from "@/assets/carlotta-pointing.jpg";
import fotoMuro from "@/assets/ambassador-muro.jpg";
import fotoCarlotta from "@/assets/carlotta-call-avatar.jpg";
import fotoSharon from "@/assets/sharon-convertino.jpg";
import fotoVito from "@/assets/vito-longo.webp";
import fotoAndrea from "@/assets/andrea-bonomo.webp";
import fotoMatteo from "@/assets/matteo-pesce.webp";
import hotelNologo from "@/assets/ambiziosa-hotel-nologo-camera.webp";
import hotelMetropoli from "@/assets/ambiziosa-hotel-metropoli-camera.webp";
import hotelCity from "@/assets/ambiziosa-hotel-city-camera.webp";

// Pagina ambassador di Ambiziosa 2027: per chi ha già il biglietto e consiglia l'evento
// con il suo link affiliato. Materiali dal Notion di Carlotta (26/12/2026).
// Il codice personale arriva da ?codice=... (bottone nelle email di Systeme, variabile
// {affiliate_id}); la pagina su Systeme lo passa all'iframe. Non si usa ?sa= perché
// Systeme lo leggerebbe come una visita arrivata da un link affiliato.
// Dal 1° gennaio 2027: grafiche nuove (queste dicono "early bird fino al 31/12").

export const Route = createFileRoute("/ambassador-ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Ambassador · Ambiziosa 2027" },
      {
        name: "description",
        content: "Il tuo link personale e i materiali per consigliare Ambiziosa 2027.",
      },
      { property: "og:title", content: "Ambassador · Ambiziosa 2027" },
      {
        property: "og:description",
        content: "Il tuo link personale e i materiali per consigliare Ambiziosa 2027.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AmbassadorAmbiziosa2027,
});

const PAGINA_VENDITA = "https://ambiziosa.carlottasgarra.it/iscriviti-ambiziosa-2027";
const PAGINA_HOTEL = "https://ambiziosa.carlottasgarra.it/hotel-convenzionati-ambiziosa-2027";
const WHATSAPP_AMBASSADOR_HREF = "https://chat.whatsapp.com/DpILXykN2cAFnKjz6gNtaY";
const CARTELLA = "/ambassador-ambiziosa-2027";
const FRASE_AFFILIATO = "Questo è un link affiliato: se compri da qui, io ricevo una commissione.";

const CAPTION = `Il 6 e 7 febbraio sarò a Genova ad AMBIZIOSA 2027.

Due giorni dal vivo con Carlotta Sgarra e il suo team per costruire la struttura del business: offerte chiare, un percorso di vendita e un piano per il 2027.

Il sabato c'è la formazione, la domenica il laboratorio in gruppo, con il team che corregge il lavoro di ogni tavolo.

Ci vieni con me?

📍 Genova · 6-7 febbraio 2027
🎟️ Solo 100 posti
🔗 Il link per prenotare lo trovi nel mio profilo (è un link affiliato: se compri da lì, io ricevo una commissione)`;

const VERSIONI = [
  { slug: "angelo-sfumata", nome: "Angelo sfumata" },
  { slug: "angelo-con-note", nome: "Angelo con note" },
  { slug: "guerriera-sfumata", nome: "Guerriera sfumata" },
  { slug: "guerriera-con-note", nome: "Guerriera con note" },
];

const REEL = [
  {
    mese: "Dicembre",
    tema: "perché ci vado",
    idee: [
      {
        t: "«Perché ho scelto di andare ad Ambiziosa»",
        foto: fotoPalco,
        pos: "50% 60%",
        d: "Racconta il momento del tuo lavoro: un mese pieno e quello dopo vuoto, le mille domande su offerte, prezzi e tasse. Chiudi con: «Il 6 e 7 febbraio vado a Genova a costruire la struttura».",
      },
      {
        t: "«Il pezzo che mi manca»",
        foto: fotoPietra,
        pos: "40% 15%",
        d: "Hai fatto il corso sui reel, quello sulle ads, hai letto di tutto e ti ritrovi piena di pezzi che non sai come mettere insieme. Ad Ambiziosa il sabato si mettono in ordine, uno dopo l'altro.",
      },
    ],
  },
  {
    mese: "Gennaio",
    tema: "cosa succede ad Ambiziosa",
    idee: [
      {
        t: "«C'è un commercialista sul palco»",
        foto: fotoMatteo,
        pos: "50% 10%",
        d: "Racconta cosa sai davvero del forfettario e di cosa succede quando lo superi (se la risposta è «niente», ancora meglio). Ad Ambiziosa c'è Matteo Pesce che lo spiega.",
      },
      {
        t: "«Non vado a sentire, vado a lavorare»",
        foto: fotoIndica,
        pos: "50% 10%",
        d: "Il sabato c'è la formazione, la domenica il laboratorio al computer su un progetto preparato dal team, che passa fra i tavoli a correggere. E siamo in 100, non in 1000.",
      },
      {
        t: "«Ci vado da sola?»",
        foto: fotoChiacchiere,
        pos: "62% center",
        d: "Sì e va benissimo. Prima dell'evento c'è il gruppo WhatsApp di chi ha il biglietto, il sabato sera lo speed date e la domenica si lavora in gruppo, quindi in compagnia ti ci ritrovi subito.",
      },
      {
        t: "«Sono agli inizi, ha senso?»",
        foto: fotoAscolta,
        pos: "54% center",
        d: "Sì, se hai già venduto qualcosa. Anzi, ha senso proprio perché sei all'inizio: la struttura costa poco quando la costruisci adesso.",
      },
    ],
  },
  {
    mese: "Febbraio",
    tema: "durante e dopo",
    idee: [
      {
        t: "«Preparati con me per Ambiziosa»",
        foto: fotoGenova,
        pos: "center",
        d: "La valigia, il computer (obbligatorio!), il treno per Genova.",
      },
      {
        t: "«Le 3 cose che mi porto a casa da Ambiziosa»",
        foto: fotoAbbraccio,
        pos: "50% 40%",
        d: "Il reel dopo l'evento, a caldo.",
      },
    ],
  },
];

const FAQ = [
  {
    q: "Ho pochi follower: ha senso lo stesso?",
    a: "Sì, perché il link funziona anche in un messaggio privato. Pensa alla persona con cui parli più spesso di lavoro, raccontale perché hai scelto di venire e magari a Genova ci arrivate insieme.",
  },
  {
    q: "Ricevo la commissione se una persona prende il biglietto Armatura?",
    a: "Sì, il 15% vale per tutti e tre i biglietti: Piuma, Spada e Armatura. L'importante è che li compri dal tuo link a prezzo pubblico.",
  },
  {
    q: "E se la persona è in lista d'attesa o è già mia cliente?",
    a: "Se compra con il prezzo riservato a lei, la commissione non c'è. Vale solo per i biglietti presi a prezzo pubblico dal tuo link.",
  },
  {
    q: "Posso usare il link con le persone del mio team?",
    a: "Il link non vale per le persone del tuo stesso team: se compra una di loro, la commissione non c'è. Puoi mandarlo a chi conosci fuori dal team e alla tua community.",
  },
  {
    q: "Ho comprato il biglietto a un prezzo riservato: posso avere il link anch'io?",
    a: "Sì, basta avere il biglietto di Ambiziosa 2027, qualunque sia.",
  },
  {
    q: "Ho perso il mio link: dove lo ritrovo?",
    a: `Nell'email in cui te l'ho mandato oppure nel tuo account su Systeme. Se non trovi nessuno dei due, scrivi a ${CONTATTO_EMAIL}.`,
  },
];

/* ---------------------------------------------------------------- Pezzi */

// Legge il codice solo nel browser, per non avere differenze tra server e pagina.
// Se l'email non ha sostituito la variabile (es. "{affiliate_id}") il codice si scarta.
function useCodice() {
  const [codice, setCodice] = useState<string | null>(null);
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("codice")?.trim();
    if (c && /^[A-Za-z0-9_-]{6,120}$/.test(c)) setCodice(c);
  }, []);
  return codice;
}

async function copiaTesto(testo: string) {
  try {
    await navigator.clipboard.writeText(testo);
    return true;
  } catch {
    // Dentro un iframe gli appunti possono essere bloccati: si prova con una selezione.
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

const ORO = {
  backgroundImage: "var(--gradient-gold)",
  boxShadow: "var(--shadow-gold)",
  color: "var(--primary-foreground)",
} as const;

const BOTTONE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-center font-condensed text-sm font-bold uppercase leading-tight tracking-[0.04em] transition";
const BOTTONE_BORDO = `${BOTTONE} border border-foreground/80 text-foreground hover:bg-foreground hover:text-background`;
const BOTTONE_ORO = `${BOTTONE} min-h-14 sm:text-base hover:-translate-y-0.5`;

function Copia({
  testo,
  label,
  fatto = "Copiato!",
  oro = false,
  className = "",
}: {
  testo: string;
  label: string;
  fatto?: string;
  oro?: boolean;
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
      className={`${oro ? BOTTONE_ORO : BOTTONE_BORDO} ${className}`}
      style={oro ? ORO : undefined}
    >
      {copiato ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copiato ? fatto : label}</span>
    </button>
  );
}

function Contatto() {
  return (
    <a
      href={`mailto:${CONTATTO_EMAIL}`}
      className="font-semibold text-foreground underline underline-offset-4"
    >
      {CONTATTO_EMAIL}
    </a>
  );
}

/* ---------------------------------------------------------------- Barra laterale */

const INDICE = [
  { id: "inizio", nome: "Essere ambassador", icona: Sparkles },
  { id: "link", nome: "Il tuo link", icona: Link2 },
  { id: "systeme", nome: "Vendite e pagamenti", icona: Wallet },
  { id: "reel", nome: "Idee per i reel", icona: Clapperboard },
  { id: "post", nome: "Grafiche per il post", icona: ImageIcon },
  { id: "stories", nome: "Idee per le stories", icona: Smartphone },
  { id: "info", nome: "Info su Ambiziosa", icona: MapPin },
  { id: "domande", nome: "Domande frequenti", icona: CircleHelp },
];

// Sezione che si sta leggendo, per accendere la voce giusta nel menu.
function useSezioneAttiva() {
  const [attiva, setAttiva] = useState("inizio");
  useEffect(() => {
    const oss = new IntersectionObserver(
      (voci) => {
        for (const v of voci) if (v.isIntersecting) setAttiva(v.target.id);
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    for (const s of INDICE) {
      const el = document.getElementById(s.id);
      if (el) oss.observe(el);
    }
    return () => oss.disconnect();
  }, []);
  return attiva;
}

function BottoneLink({ link, onVai }: { link: string | null; onVai?: (() => void) | undefined }) {
  return link ? (
    <Copia testo={link} label="Copia il link" fatto="Link copiato!" oro className="w-full" />
  ) : (
    <a href="#link" onClick={onVai} className={`${BOTTONE_ORO} w-full`} style={ORO}>
      <Mail className="size-4" /> Trova il tuo link
    </a>
  );
}

function ContenutoBarra({
  link,
  attiva,
  onVai,
}: {
  link: string | null;
  attiva: string;
  onVai?: (() => void) | undefined;
}) {
  return (
    <div className="flex min-h-full flex-col gap-5 p-5">
      <div>
        <p className="font-display text-2xl leading-none">Ambiziosa</p>
        <p className="mt-1.5 font-condensed text-xs uppercase tracking-[0.2em] text-[#c9a45c]">
          Ambassador 2027
        </p>
      </div>

      <div className="rounded-2xl bg-white/[0.07] p-4">
        <div className="flex items-center gap-3">
          <p className="font-display text-4xl leading-none text-[#d9bb7a]">15%</p>
          <p className="text-sm leading-snug text-[var(--ink-muted)]">
            per te su ogni biglietto a prezzo pubblico
          </p>
        </div>
        <div className="mt-4">
          <BottoneLink link={link} onVai={onVai} />
        </div>
      </div>

      <nav aria-label="Sezioni della pagina" className="space-y-0.5">
        {INDICE.map(({ id, nome, icona: Icona }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={onVai}
            aria-current={attiva === id ? "true" : undefined}
            className={`flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-[15px] leading-tight transition ${
              attiva === id
                ? "bg-[#c9a45c] font-semibold text-[#282828]"
                : "text-[#f4f2ee]/85 hover:bg-white/10"
            }`}
          >
            <Icona className="size-[18px] flex-none" />
            {nome}
          </a>
        ))}
      </nav>

      <div className="mt-auto space-y-3 border-t border-white/15 pt-4 text-sm text-[var(--ink-muted)]">
        <p className="flex items-center gap-2.5">
          <CalendarDays className="size-4 flex-none text-[#c9a45c]" /> 6 e 7 febbraio 2027, Genova
        </p>
        <a
          href={WHATSAPP_AMBASSADOR_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BOTTONE} w-full bg-[#25D366] text-[#0b2415] hover:bg-[#3ddc79]`}
        >
          <MessageCircle className="size-4" /> Gruppo WhatsApp
        </a>
      </div>
    </div>
  );
}

function BarraLaterale({ link }: { link: string | null }) {
  const attiva = useSezioneAttiva();
  const [aperta, setAperta] = useState(false);
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[290px] overflow-y-auto bg-secondary text-secondary-foreground lg:block">
        <ContenutoBarra link={link} attiva={attiva} />
      </aside>

      <div className="sticky top-0 z-40 bg-secondary text-secondary-foreground lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setAperta((a) => !a)}
            aria-expanded={aperta}
            aria-controls="menu-ambassador"
            className="flex min-h-11 items-center gap-2.5 text-left"
          >
            {aperta ? <X className="size-6" /> : <Menu className="size-6" />}
            <span className="font-display text-lg leading-none">Ambassador</span>
          </button>
          {link ? (
            <Copia testo={link} label="Copia link" oro className="!min-h-11 !px-4 !py-2 !text-sm" />
          ) : (
            <a
              href="#link"
              onClick={() => setAperta(false)}
              className={`${BOTTONE} !min-h-11 !px-4 !py-2`}
              style={ORO}
            >
              Il tuo link
            </a>
          )}
        </div>
        {aperta ? (
          <div
            id="menu-ambassador"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-white/15 bg-secondary shadow-2xl"
          >
            <ContenutoBarra link={link} attiva={attiva} onVai={() => setAperta(false)} />
          </div>
        ) : null}
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- Pezzi grafici */

function Titolo({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">{children}</h2>
  );
}

function Oro({ children }: { children: React.ReactNode }) {
  return <span className="text-[var(--gold-text)]">{children}</span>;
}

function Sezione({
  id,
  chiara = false,
  children,
}: {
  id?: string;
  chiara?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 px-5 py-14 sm:px-8 sm:py-20 lg:scroll-mt-0 xl:px-14 ${chiara ? "bg-card/50" : ""}`}
    >
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

function Tondo({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="flex size-12 flex-none items-center justify-center rounded-full text-[#282828]"
      style={{ backgroundImage: "var(--gradient-gold)" }}
    >
      {children}
    </span>
  );
}

function LinkSysteme({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-foreground underline underline-offset-4"
    >
      {children}
    </a>
  );
}

function CartaAccount({ titolo, passi }: { titolo: string; passi: React.ReactNode[] }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
      <h3 className="font-display text-2xl leading-tight text-foreground">{titolo}</h3>
      <ol className="mt-5 space-y-4">
        {passi.map((passo, i) => (
          <li key={i} className="flex gap-3 text-base leading-relaxed text-foreground/80">
            <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-[#c9a45c]/25 text-sm font-semibold text-foreground">
              {i + 1}
            </span>
            <span className="min-w-0">{passo}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Foto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`w-full object-cover ${className}`}
    />
  );
}

function Scadenza({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-dashed border-[#b8914a] bg-background p-4 text-base leading-relaxed text-foreground/80">
      <CalendarDays className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
      <span>{children}</span>
    </p>
  );
}

function Grafica({ file, nome, storia }: { file: string; nome: string; storia?: boolean }) {
  return (
    <figure className="flex flex-col">
      <img
        src={`${CARTELLA}/anteprima-${file}.jpg`}
        alt={`Grafica di Ambiziosa 2027: ${nome}`}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover shadow-[0_20px_40px_-22px_rgba(0,0,0,0.6)] ${
          storia
            ? "aspect-[9/16] rounded-[1.6rem] border-[5px] border-[#282828]"
            : "aspect-[4/5] rounded-2xl"
        }`}
      />
      <figcaption className="mt-3 text-center text-sm font-semibold leading-snug text-foreground">
        {nome}
      </figcaption>
      <a
        href={`${CARTELLA}/ambiziosa-2027-${file}.png`}
        download={`ambiziosa-2027-${file}.png`}
        aria-label={`Scarica ${nome}`}
        className={`${BOTTONE_BORDO} mt-3 w-full !px-2`}
      >
        <Download className="size-4" /> Scarica
      </a>
    </figure>
  );
}

function RiquadroLink({ link }: { link: string | null }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-secondary text-secondary-foreground xl:grid xl:grid-cols-[1fr_270px]">
      <div className="p-6 sm:p-10">
        <Tondo>{link ? <Link2 className="size-6" /> : <Mail className="size-6" />}</Tondo>
        {link ? (
          <>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Ecco il tuo link personale
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
              È già pronto, con dentro il tuo codice. Copialo tutto intero e mandalo a chi vuoi.
            </p>
            <p
              data-testid="link-personale"
              className="mt-5 select-all break-all rounded-2xl bg-background px-4 py-4 text-base font-semibold text-foreground"
            >
              {link}
            </p>
            <Copia
              testo={link}
              label="Copia il link"
              fatto="Link copiato!"
              oro
              className="mt-4 w-full sm:w-auto sm:px-10"
            />
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-muted)]">
              <strong className="font-semibold text-secondary-foreground">Usa sempre questo</strong>
              , perché con il link normale il sistema non può sapere che la persona arriva da te. E
              manda solo il link, senza girare l'indirizzo di questa pagina.
            </p>
          </>
        ) : (
          <>
            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
              Il tuo link personale è nella tua email
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
              Lo trovi nell'email di ringraziamento, quella che hai ricevuto dopo l'acquisto del
              biglietto. Se il biglietto l'hai preso prima che nascesse questa pagina, te l'abbiamo
              mandato in un'email a parte.
            </p>
            <ol className="mt-5 space-y-3">
              {[
                "Apri l'email e clicca su «pagina delle ambassador».",
                "Torna su questa pagina e qui trovi il link già pronto da copiare.",
              ].map((t, i) => (
                <li key={t} className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-4">
                  <span className="font-display text-3xl leading-none text-[#c9a45c]">{i + 1}</span>
                  <span className="text-base leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-muted)]">
              Se non la trovi, guarda anche in spam e in promozioni. Se non fosse nemmeno lì,
              scrivici e ti aiutiamo noi.
            </p>
            <a
              href={`mailto:${CONTATTO_EMAIL}`}
              className={`${BOTTONE_ORO} mt-5 w-full normal-case sm:w-auto`}
              style={ORO}
            >
              <Mail className="size-5" /> Scrivi a {CONTATTO_EMAIL}
            </a>
          </>
        )}
      </div>
      <Foto
        src={fotoScrive}
        alt="Carlotta scrive e sorride"
        className="hidden h-full object-[72%_center] xl:block"
      />
    </div>
  );
}

// Come appare il link in un messaggio: la frase da copiare dentro una finta chat.
function EsempioMessaggio() {
  return (
    <div className="mt-6 grid items-center gap-8 rounded-3xl border border-border bg-card/60 p-6 sm:p-9 md:grid-cols-2">
      <div>
        <h3 className="font-display text-2xl leading-tight text-foreground">
          Quando lo condividi, scrivi che è un link affiliato
        </h3>
        <p className="mt-3 text-base leading-relaxed text-foreground/80">
          Te lo chiedo per correttezza, così chi clicca sa che ci guadagni anche tu. Basta una riga,
          tipo questa.
        </p>
        <Copia testo={FRASE_AFFILIATO} label="Copia la frase" className="mt-5 w-full sm:w-auto" />
      </div>
      <div className="rounded-3xl bg-[#e2ded7] p-5" aria-label="Esempio di messaggio">
        <div className="ml-auto max-w-[92%] rounded-2xl rounded-br-sm bg-[#282828] p-4 text-[15px] leading-relaxed text-[#f4f2ee]">
          <span className="flex items-center gap-2 rounded-xl bg-white/10 p-3 text-sm">
            <Link2 className="size-4 flex-none text-[#c9a45c]" />
            Il tuo link di Ambiziosa 2027
          </span>
          <span className="mt-3 block">{FRASE_AFFILIATO}</span>
          <span className="mt-1 flex justify-end text-[#c9a45c]">
            <CheckCheck className="size-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

function CartaBiglietto({
  nome,
  emoji,
  children,
}: {
  nome: string;
  emoji: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-[#c9a45c] bg-background">
      <div
        className="flex items-center justify-between gap-3 px-5 py-4 text-[#282828]"
        style={{ backgroundImage: "var(--gradient-gold)" }}
      >
        <h3 className="font-display text-2xl leading-none">{nome}</h3>
        <span className="text-2xl leading-none" aria-hidden>
          {emoji}
        </span>
      </div>
      <p className="flex-1 px-5 py-4 text-base leading-relaxed text-foreground/80">{children}</p>
      <p className="flex items-center gap-2 border-t border-dashed border-border px-5 py-3 text-sm font-semibold text-foreground">
        <Check className="size-4 text-[var(--gold-text)]" />
        Per te il 15%
      </p>
    </div>
  );
}

// Finto telefono con dentro uno sticker di Instagram: fa vedere l'idea, non solo la descrive.
function Telefono({
  foto,
  titolo,
  nota,
  children,
}: {
  foto?: string;
  titolo: string;
  nota?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-[215px] flex-none snap-start sm:w-auto">
      <div
        className={`relative flex aspect-[9/16] overflow-hidden rounded-[1.8rem] border-[5px] border-[#282828] bg-[#3a3732] p-3.5 ${foto ? "items-end pb-11" : "items-center"}`}
      >
        {foto ? (
          <>
            <img
              src={foto}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </>
        ) : null}
        <span className="absolute inset-x-3 top-2.5 h-0.5 rounded bg-white/60" />
        <div className="relative w-full">{children}</div>
        <span className="absolute inset-x-0 bottom-3 text-center text-xs font-semibold text-white">
          @_ambiziosa
        </span>
      </div>
      <p className="mt-3 text-base font-semibold leading-snug text-foreground">{titolo}</p>
      {nota ? <p className="mt-1 text-[15px] leading-relaxed text-foreground/75">{nota}</p> : null}
    </div>
  );
}

const STICKER = "rounded-2xl bg-white p-3 text-center text-[#282828] shadow-lg";
const SCELTA = "rounded-lg bg-[#efece6] px-2 py-2 text-sm font-semibold";
const SCORRI =
  "-mx-5 mt-8 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:overflow-visible sm:px-0";

const SPEAKER = [
  { nome: "Carlotta", tema: "identità, offerte, team e previsionale", foto: fotoCarlotta },
  { nome: "Sharon", tema: "contenuti", foto: fotoSharon },
  { nome: "Vito", tema: "ads", foto: fotoVito },
  { nome: "Matteo", tema: "commercialista", foto: fotoMatteo },
  { nome: "Andrea", tema: "percorso di vendita", foto: fotoAndrea },
];

/* ---------------------------------------------------------------- Pagina */

function AmbassadorAmbiziosa2027() {
  const codice = useCodice();
  const link = codice ? `${PAGINA_VENDITA}?sa=${codice}` : null;
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <BarraLaterale link={link} />

      <div className="lg:pl-[290px]">
        <main>
          {/* Apertura */}
          <section
            id="inizio"
            className="scroll-mt-16 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:scroll-mt-0 xl:px-14"
          >
            <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1.15fr_1fr]">
              <div>
                <p className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--gold-text)] sm:text-sm">
                  Per chi ha il biglietto di Ambiziosa 2027
                </p>
                <h1 className="mt-4 font-display text-4xl leading-[1.1] text-foreground sm:text-5xl">
                  Parla alla tua community di <Oro>Ambiziosa 2027</Oro> e ricevi una commissione sui
                  biglietti che vendi
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-foreground/80">
                  Il biglietto ce l'hai già e il 6 e 7 febbraio ci vediamo a Genova. Magari mentre
                  lo prendevi hai pensato a una persona a cui servirebbe la stessa cosa.
                </p>
                <p className="mt-3 text-lg leading-relaxed text-foreground/80">
                  <strong className="font-semibold text-foreground">
                    Puoi consigliarle Ambiziosa con un link tutto tuo
                  </strong>{" "}
                  e ricevere il 15% sul suo biglietto.
                </p>
                <a
                  href="#link"
                  className={`${BOTTONE_ORO} mt-7 w-full sm:w-auto sm:px-12`}
                  style={ORO}
                >
                  Vai al tuo link
                </a>
                <p className="mt-3 text-sm text-foreground/70">Ricevi il 15% su ogni biglietto</p>
              </div>
              <div className="relative pb-8 pr-6 sm:pr-10">
                <Foto
                  src={fotoPorto}
                  alt="Carlotta Sgarra al porto"
                  className="aspect-[4/5] rounded-3xl object-top"
                />
                <div
                  className="absolute bottom-0 right-0 flex size-32 rotate-6 flex-col items-center justify-center rounded-full text-center text-[#282828] sm:size-36"
                  style={{
                    backgroundImage: "var(--gradient-gold)",
                    boxShadow: "var(--shadow-gold)",
                  }}
                >
                  <span className="font-display text-4xl leading-none sm:text-5xl">15%</span>
                  <span className="mt-1 text-sm font-semibold leading-tight">per te</span>
                </div>
              </div>
            </div>
          </section>

          {/* Come funziona */}
          <Sezione chiara>
            <Titolo>
              Cosa vuol dire essere ambassador <Oro>e quanto guadagni?</Oro>
            </Titolo>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  i: <Send className="size-6" />,
                  t: "Mandi il tuo link",
                  d: "Nelle stories, nella newsletter o in un messaggio a una persona sola. Decidi tu quando e quanto parlarne.",
                },
                {
                  i: <Ticket className="size-6" />,
                  t: "La tua collega prende il biglietto",
                  d: "Il sistema sa che arriva da te. Paga il prezzo che trova sulla pagina, quindi non prometterle sconti.",
                },
                {
                  i: <Wallet className="size-6" />,
                  t: "Tu ricevi il 15%",
                  d: "Si calcola sul prezzo senza IVA e si sblocca 30 giorni dopo ogni acquisto. Non c'è una cifra minima da raggiungere.",
                },
              ].map((p, i) => (
                <li
                  key={p.t}
                  className="relative rounded-3xl border border-border bg-background p-6"
                >
                  <Tondo>{p.i}</Tondo>
                  <h3 className="mt-4 font-display text-xl leading-tight text-foreground">{p.t}</h3>
                  <p className="mt-2 text-base leading-relaxed text-foreground/80">{p.d}</p>
                  {i < 2 ? (
                    <ArrowRight
                      aria-hidden
                      className="absolute -right-[1.35rem] top-1/2 z-10 hidden size-7 -translate-y-1/2 rounded-full bg-secondary p-1.5 text-[#c9a45c] md:block"
                    />
                  ) : null}
                </li>
              ))}
            </ol>

            <h3 className="mt-12 font-display text-2xl leading-tight text-foreground">
              Su quali biglietti ricevi la commissione?
            </h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <CartaBiglietto nome="Biglietto Piuma" emoji="🪶">
                I due giorni, il workbook e il gruppo WhatsApp di chi ha il biglietto.
              </CartaBiglietto>
              <CartaBiglietto nome="Biglietto Spada" emoji="⚔️">
                Tutto quello che c'è nel biglietto Piuma, più un posto nelle prime file il sabato,
                le registrazioni degli interventi per sempre e tutti i miei corsi.
              </CartaBiglietto>
              <CartaBiglietto nome="Biglietto Armatura" emoji="🛡️">
                Solo 10 posti. Tutto quello che c'è nel biglietto Spada, più il mastermind online
                con tutto il team circa un mese dopo l'evento, un mastermind con me sulla propria
                attività, l'analisi dei contenuti e un regalo speciale durante l'evento.
              </CartaBiglietto>
            </div>
            <p className="mt-5 text-base leading-relaxed text-foreground/80">
              La commissione vale per i biglietti comprati{" "}
              <strong className="font-semibold text-foreground">a prezzo pubblico</strong>, cioè
              quello che si vede sulla pagina di Ambiziosa. Restano fuori i prezzi riservati alla
              lista d'attesa e alle vecchie clienti.{" "}
              <strong className="font-semibold text-foreground">
                Il link non vale nemmeno per le persone del tuo stesso team
              </strong>
              : se compra una di loro, la commissione non c'è.
            </p>
          </Sezione>

          {/* Link */}
          <Sezione id="link">
            <RiquadroLink link={link} />
            <EsempioMessaggio />
          </Sezione>

          {/* WhatsApp */}
          <section className="relative isolate overflow-hidden bg-secondary text-[#f4f2ee]">
            <img
              src={fotoChiacchiere}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-72 w-full object-cover object-[center_30%] md:absolute md:inset-0 md:-z-20 md:h-full"
            />
            <span className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#1d1c1a]/95 via-[#1d1c1a]/80 to-[#1d1c1a]/20 md:block" />
            <div className="px-5 py-10 sm:px-8 md:py-24 xl:px-14">
              <div className="mx-auto max-w-5xl">
                <div className="max-w-lg">
                  <h2 className="font-display text-3xl leading-tight sm:text-4xl">
                    Entra nel gruppo WhatsApp{" "}
                    <span className="text-[#d9bb7a]">delle ambassador</span>
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#f4f2ee]/90 sm:text-lg">
                    È per chi, come te, sarà ad Ambiziosa e ha voglia di consigliarla. È un gruppo
                    diverso da quello delle partecipanti, quindi puoi stare in tutti e due.
                  </p>
                  <a
                    href={WHATSAPP_AMBASSADOR_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BOTTONE} mt-7 min-h-14 w-full bg-[#25D366] text-[#0b2415] hover:bg-[#3ddc79] sm:w-auto sm:px-10 sm:text-base`}
                  >
                    <MessageCircle className="size-5" /> Entra nel gruppo WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Systeme */}
          <Sezione id="systeme">
            <Titolo>
              Dove vedi le vendite <Oro>e come ti fai pagare?</Oro>
            </Titolo>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              Per vedere vendite e guadagni devi prima entrare su Systeme, la piattaforma che usiamo
              per i biglietti. Ti serve quindi un account: è gratuito e deve avere{" "}
              <strong className="text-foreground">
                la stessa email con cui hai preso il tuo biglietto
              </strong>
              .
            </p>
            <h3 className="mt-12 font-display text-2xl leading-tight text-foreground">
              Prima di tutto, il tuo account
            </h3>
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <CartaAccount
                titolo="Non hai un account Systeme"
                passi={[
                  <>
                    Apri la pagina di registrazione:{" "}
                    <LinkSysteme href="https://systeme.io/register">
                      systeme.io/register
                    </LinkSysteme>
                    .
                  </>,
                  "Scrivi la stessa email con cui hai preso il biglietto di Ambiziosa.",
                  "Segui i passaggi che ti chiede Systeme per completare la registrazione.",
                  "Resta sul piano gratuito: per ricevere le commissioni non devi comprare niente.",
                ]}
              />
              <CartaAccount
                titolo="Hai già un account Systeme"
                passi={[
                  "Controlla con quale email l'hai creato: deve essere quella del biglietto.",
                  <>
                    Se è la stessa, entra da{" "}
                    <LinkSysteme href="https://systeme.io/dashboard">
                      systeme.io/dashboard
                    </LinkSysteme>
                    . Non devi crearne un altro.
                  </>,
                  <>
                    Se è diversa, scrivici a <Contatto /> prima di condividere il link e ti diciamo
                    come fare.
                  </>,
                  "Se su Systeme entri solo per seguire un corso, quello è un accesso da studente e non basta: segui i passaggi di chi non ha un account.",
                ]}
              />
            </div>
            <h3 className="mt-12 font-display text-2xl leading-tight text-foreground">
              Una volta entrata, vedi le vendite e ti fai pagare
            </h3>
            <ol className="relative mt-8 space-y-8 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:bg-[#c9a45c]/50">
              {[
                {
                  i: <ChartColumn className="size-6" />,
                  t: "Controlla le tue vendite",
                  d: (
                    <>
                      Con l'account aperto, vai alla{" "}
                      <LinkSysteme href="https://systeme.io/dashboard/affiliate-dashboard">
                        pagina delle affiliazioni
                      </LinkSysteme>
                      . Quando una persona compra il biglietto dal tuo link, lì vedi la vendita e la
                      commissione.
                    </>
                  ),
                },
                {
                  i: <CreditCard className="size-6" />,
                  t: "Dopo la prima vendita, inserisci i dati per farti pagare",
                  d: "Clicca sulla tua foto profilo, poi su «Impostazioni» e su «Pagamenti delle commissioni». Scegli PayPal oppure il bonifico, con IBAN, BIC e nome. Fino a quel momento Systeme non te lo fa fare.",
                },
                {
                  i: <Hourglass className="size-6" />,
                  t: "Aspetta 30 giorni",
                  d: "È il tempo che passa tra ogni acquisto e lo sblocco della tua commissione.",
                },
                {
                  i: <Wallet className="size-6" />,
                  t: "Ricevi il pagamento",
                  d: "Il 10 del mese Systeme prepara il conto delle commissioni sbloccate e noi ti paghiamo con il metodo che hai scelto. Ecco perché è importante che i tuoi dati siano già lì.",
                },
              ].map((p) => (
                <li key={p.t} className="relative flex gap-5">
                  <Tondo>{p.i}</Tondo>
                  <div className="pt-1">
                    <h3 className="font-display text-xl leading-tight text-foreground">{p.t}</h3>
                    <p className="mt-1.5 max-w-xl text-base leading-relaxed text-foreground/80">
                      {p.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-base leading-relaxed text-foreground/80">
              Se qualcosa non ti torna, scrivici a <Contatto /> e lo guardiamo insieme.
            </p>
          </Sezione>

          {/* Reel */}
          <Sezione id="reel" chiara>
            <Titolo>
              Cosa puoi raccontare <Oro>nei tuoi reel?</Oro>
            </Titolo>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              Parla con la tua voce e racconta perché hai scelto di esserci, non serve copiare i
              nostri testi. Scegli le idee che senti di più, anche una sola.
            </p>
            {REEL.map((m) => (
              <div key={m.mese} className="mt-12">
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  <Oro>{m.mese}</Oro> · {m.tema}
                </h3>
                <div className="mt-5 grid gap-5 xl:grid-cols-2">
                  {m.idee.map((r) => (
                    <article
                      key={r.t}
                      className="grid grid-cols-[112px_1fr] overflow-hidden rounded-3xl border border-border bg-background sm:grid-cols-[150px_1fr]"
                    >
                      <div className="relative min-h-[200px]">
                        <img
                          src={r.foto}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover"
                          style={{ objectPosition: r.pos }}
                        />
                        <span className="absolute inset-0 flex items-end p-3">
                          <span className="flex size-11 items-center justify-center rounded-full bg-white/90 text-[#282828]">
                            <Play className="ml-0.5 size-5 fill-current" />
                          </span>
                        </span>
                      </div>
                      <div className="p-4 sm:p-5">
                        <h4 className="font-display text-lg leading-tight text-foreground sm:text-xl">
                          {r.t}
                        </h4>
                        <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{r.d}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
            <p className="mt-10 rounded-2xl bg-secondary p-5 text-base leading-relaxed text-secondary-foreground">
              Quando ne pubblichi uno{" "}
              <strong className="font-semibold text-[#d9bb7a]">tagga @_ambiziosa</strong>, così
              ricondividiamo. Nella descrizione scrivi che il link è nel tuo profilo e che è un link
              affiliato.
            </p>
          </Sezione>

          {/* Post */}
          <Sezione id="post">
            <Titolo>
              Scarica la grafica <Oro>per il tuo post</Oro>
            </Titolo>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
              Sono quattro versioni in formato 4:5, scegli quella che sta meglio nel tuo profilo.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-4 xl:gap-x-5">
              {VERSIONI.map((v) => (
                <Grafica key={v.slug} file={`carosello-${v.slug}`} nome={v.nome} />
              ))}
            </div>
            <Scadenza>
              <strong className="font-semibold text-foreground">
                Pubblicala solo fino al 31 dicembre.
              </strong>{" "}
              Sulla grafica c'è scritto «Biglietti early bird fino al 31/12», quindi da gennaio non
              va più usata.
            </Scadenza>

            <div className="mt-14 overflow-hidden rounded-3xl border border-border bg-card/60 md:grid md:grid-cols-[2fr_3fr]">
              <img
                src={`${CARTELLA}/anteprima-carosello-guerriera-sfumata.jpg`}
                alt="Esempio di post con la grafica di Ambiziosa 2027"
                loading="lazy"
                decoding="async"
                className="hidden h-full w-full object-cover md:block"
              />
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  Una caption da cui partire
                </h3>
                <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-foreground/80">
                  {CAPTION}
                </p>
                <Copia
                  testo={CAPTION}
                  label="Copia la caption"
                  fatto="Caption copiata!"
                  className="mt-6 w-full"
                />
                <p className="mt-3 text-center text-sm text-foreground/70">
                  Cambiala come vuoi: deve suonare come te
                </p>
              </div>
            </div>
          </Sezione>

          {/* Stories */}
          <Sezione id="stories" chiara>
            <Titolo>
              Cosa puoi mettere <Oro>nelle stories?</Oro>
            </Titolo>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              In ogni story prima dell'evento metti lo sticker con il tuo link personale, scrivi
              vicino «link affiliato» e tagga @_ambiziosa.
            </p>

            <h3 className="mt-10 font-display text-2xl leading-tight text-foreground">
              Prima dell'evento
            </h3>
            <div className={`${SCORRI} sm:grid-cols-3 xl:grid-cols-4`}>
              <Telefono
                foto={fotoMare}
                titolo="Ho preso il biglietto"
                nota="Lo screenshot della conferma e due righe sul perché. Copri i tuoi dati e il prezzo che hai pagato."
              >
                <div className={STICKER}>
                  <Ticket className="mx-auto size-7 text-[var(--gold-text)]" />
                  <p className="mt-1.5 font-display text-lg leading-tight">Ci vado!</p>
                </div>
              </Telefono>
              <Telefono titolo="Sondaggio">
                <div className={STICKER}>
                  <p className="text-[15px] font-bold leading-snug">
                    Ti è mai capitato un mese pieno e uno vuoto?
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <p className={SCELTA}>Sì</p>
                    <p className={SCELTA}>Ogni mese 😅</p>
                  </div>
                </div>
              </Telefono>
              <Telefono
                foto={fotoMatteo}
                titolo="Box domande"
                nota={`Mandaci le più belle a ${CONTATTO_EMAIL}.`}
              >
                <div className={STICKER}>
                  <p className="text-[15px] font-bold leading-snug">
                    Cosa chiederesti a un commercialista se l'avessi davanti?
                  </p>
                  <p className={`${SCELTA} mt-3 !font-normal text-[#5c5a56]`}>Scrivi qui...</p>
                </div>
              </Telefono>
              <Telefono titolo="Quiz">
                <div className={STICKER}>
                  <p className="text-[15px] font-bold leading-snug">
                    Quanti posti ci sono ad Ambiziosa?
                  </p>
                  <div className="mt-3 space-y-1.5">
                    <p className="rounded-lg bg-[#c9a45c] px-2 py-2 text-sm font-bold">100</p>
                    <p className={SCELTA}>500</p>
                    <p className={SCELTA}>1000</p>
                  </div>
                </div>
              </Telefono>
              <Telefono
                titolo="Conto alla rovescia"
                nota="Lo sticker per il 31 gennaio, quando finisce il prezzo di gennaio, poi quello per il 6 febbraio."
              >
                <div className={STICKER}>
                  <Hourglass className="mx-auto size-7 text-[var(--gold-text)]" />
                  <p className="mt-1.5 text-sm font-semibold">Ambiziosa 2027</p>
                  <p className="font-display text-xl leading-tight">6 febbraio</p>
                </div>
              </Telefono>
              <Telefono
                foto={fotoGenova}
                titolo="Dietro le quinte"
                nota="Il treno o l'hotel prenotato, il computer pronto."
              >
                <div className="flex justify-center gap-2.5 text-[#282828]">
                  {[TrainFront, BedDouble, Laptop].map((I, i) => (
                    <span
                      key={i}
                      className="flex size-11 items-center justify-center rounded-full bg-white"
                    >
                      <I className="size-5" />
                    </span>
                  ))}
                </div>
              </Telefono>
              <Telefono
                foto={`${CARTELLA}/anteprima-story-2-guerriera-sfumata.jpg`}
                titolo="Ricondivisioni"
                nota="I post e i reel di @_ambiziosa."
              >
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-[#282828]">
                  <Repeat2 className="size-7" />
                </span>
              </Telefono>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <div className="overflow-hidden rounded-3xl border border-border bg-background">
                <Foto
                  src={fotoSala}
                  alt="Carlotta parla sul palco durante un evento"
                  className="aspect-[16/9]"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl leading-tight text-foreground">
                    Durante l'evento
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-foreground/80">
                    <li className="flex gap-3">
                      <NotebookPen className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
                      Le slide e gli appunti del sabato che ti colpiscono di più.
                    </li>
                    <li className="flex gap-3">
                      <Wine className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
                      Lo speed date del sabato sera.
                    </li>
                    <li className="flex gap-3">
                      <Users className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
                      Il tuo gruppo al lavoro la domenica (chiedi sempre l'ok prima di riprendere
                      qualcuno).
                    </li>
                  </ul>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border bg-background">
                <Foto
                  src={fotoAbbraccio}
                  alt="Un abbraccio tra due partecipanti alla fine dell'evento"
                  className="aspect-[16/9] object-[center_38%]"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl leading-tight text-foreground">
                    Dopo l'evento
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-foreground/80">
                    <li className="flex gap-3">
                      <Sparkles className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
                      Le 3 cose che ti porti a casa e cosa farai dal lunedì.
                    </li>
                    <li className="flex gap-3">
                      <Link2 className="mt-1 size-5 flex-none text-[var(--gold-text)]" />
                      Qui il link non serve più: basta il tag.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <h3 className="mt-14 font-display text-2xl leading-tight text-foreground sm:text-3xl">
              Scarica le stories già pronte
            </h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
              Sono due grafiche, ognuna in quattro versioni. Aggiungi lo sticker con il tuo link e
              la scritta «link affiliato», poi pubblicale.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-4 xl:gap-x-5">
              {VERSIONI.flatMap((v) =>
                [1, 2].map((n) => (
                  <Grafica
                    key={`${v.slug}-${n}`}
                    file={`story-${n}-${v.slug}`}
                    nome={`Story ${n} · ${v.nome}`}
                    storia
                  />
                )),
              )}
            </div>
            <Scadenza>
              <strong className="font-semibold text-foreground">
                Anche queste valgono solo fino al 31 dicembre
              </strong>
              , perché riportano la scadenza dell'early bird. Da gennaio non usarle più.
            </Scadenza>
          </Sezione>

          {/* Info evento */}
          <Sezione id="info">
            <Titolo>
              Cosa rispondi a chi ti chiede <Oro>com'è Ambiziosa?</Oro>
            </Titolo>
            <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
              <Foto
                src={fotoPalco}
                alt="Carlotta sorride tra le partecipanti di un evento dal vivo"
                className="aspect-[4/5] rounded-3xl object-[center_35%] md:max-h-[520px]"
              />
              <div className="space-y-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
                <p>
                  Sono due giorni dal vivo a Genova per costruire la struttura del proprio business.
                  Tutti insegnano a fare contenuti, qualcuno insegna a trovare clienti, ma nessuno
                  insegna davvero a fare l'imprenditrice.
                </p>
                <p className="border-l-4 border-[#c9a45c] pl-4 font-semibold text-foreground">
                  Ad Ambiziosa si vede come si costruiscono le fondamenta: offerte chiare, un
                  percorso di vendita che porta le persone fino a te e un piano per il 2027.
                </p>
                <p>
                  È per chi è freelance e ha una visione più grande di quello che fattura oggi,
                  anche se i clienti non sono ancora stabili. Se invece la tua amica non ha ancora
                  venduto niente, dille di partire dai primi clienti e di pensare alla struttura più
                  avanti.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-5 xl:grid-cols-[3fr_2fr]">
              <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground sm:p-8">
                <p className="font-condensed text-sm uppercase tracking-[0.15em] text-[#c9a45c]">
                  Sabato 6 febbraio · 9:30-18
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight">La formazione</h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {SPEAKER.map((s) => (
                    <li key={s.nome} className="flex items-center gap-3">
                      <img
                        src={s.foto}
                        alt={s.nome}
                        loading="lazy"
                        decoding="async"
                        className="size-14 flex-none rounded-full border-2 border-[#c9a45c] object-cover"
                      />
                      <span className="text-[15px] leading-snug">
                        <strong className="block font-semibold">{s.nome}</strong>
                        <span className="text-[var(--ink-muted)]">{s.tema}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-center gap-3 border-t border-white/15 pt-4 text-base">
                  <Wine className="size-5 flex-none text-[#c9a45c]" /> Dalle 19:30 c'è lo speed
                  date.
                </p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border bg-card/60">
                <Foto
                  src={fotoMicrofono}
                  alt="Carlotta spiega dal palco"
                  className="aspect-[16/9]"
                />
                <div className="p-6">
                  <p className="font-condensed text-sm uppercase tracking-[0.15em] text-[var(--gold-text)]">
                    Domenica 7 febbraio · 9-16
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-foreground">
                    Il laboratorio
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground/80">
                    Si lavora al computer, in gruppo, su un progetto preparato dal mio team, mentre
                    noi passiamo fra i tavoli a correggere. Poi a casa ognuna lo rifà sulla sua
                    attività.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-3xl border border-border bg-card/60">
              <Foto
                src={fotoGenova}
                alt="Piazza della Vittoria a Genova"
                className="h-48 sm:h-64"
              />
              <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
                {[
                  {
                    i: <MapPin className="size-6" />,
                    t: "La sala",
                    d: "Space4Business, Viale Brigata Bisagno 2/25, a due passi dalla stazione di Brignole.",
                  },
                  {
                    i: <Wine className="size-6" />,
                    t: "Lo speed date",
                    d: "Mentelocale Bistrot di Palazzo Ducale, Piazza Matteotti 5, a 15 minuti a piedi dalla sala.",
                  },
                  {
                    i: <Laptop className="size-6" />,
                    t: "Da portare",
                    d: "Il computer, che è obbligatorio.",
                  },
                  {
                    i: <Ticket className="size-6" />,
                    t: "I prezzi",
                    d: "Il prezzo di gennaio vale fino al 31 gennaio, poi torna il prezzo pieno. Si può pagare a rate con PayPal o Klarna.",
                  },
                ].map((x) => (
                  <div key={x.t}>
                    <Tondo>{x.i}</Tondo>
                    <h3 className="mt-3 font-display text-xl leading-tight text-foreground">
                      {x.t}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/80">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-3xl border border-border bg-card/60 md:grid md:grid-cols-2">
              <div className="grid grid-cols-3 gap-1">
                {[hotelNologo, hotelMetropoli, hotelCity].map((h, i) => (
                  <Foto
                    key={h}
                    src={h}
                    alt={`Camera di uno dei tre hotel convenzionati, ${i + 1}`}
                    className="h-44 md:h-full"
                  />
                ))}
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  E per dormire?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-foreground/80">
                  Ci sono tre hotel in centro con un prezzo riservato a chi viene ad Ambiziosa, da
                  70€ a notte con la colazione inclusa. Le informazioni per prenotare arrivano a chi
                  compra il biglietto. Se ti servono di nuovo, le trovi qui.
                </p>
                <a
                  href={PAGINA_HOTEL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BOTTONE_BORDO} mt-5 w-full`}
                >
                  Guarda gli hotel convenzionati <ExternalLink className="size-4 flex-none" />
                </a>
              </div>
            </div>
          </Sezione>

          {/* Domande */}
          <Sezione id="domande" chiara>
            <Titolo>
              Hai ancora un dubbio <Oro>sul tuo link?</Oro>
            </Titolo>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg leading-snug text-foreground sm:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="text-2xl leading-none text-[var(--gold-text)] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 text-base leading-relaxed text-foreground/80">{f.a}</p>
                </details>
              ))}
            </div>
          </Sezione>

          {/* Chiusura */}
          <Sezione>
            <div className="overflow-hidden rounded-3xl bg-secondary text-secondary-foreground md:grid md:grid-cols-2">
              <Foto
                src={fotoMuro}
                alt="Carlotta Sgarra"
                className="aspect-[4/3] object-[40%_center] md:aspect-auto md:h-full"
              />
              <div className="p-7 sm:p-10">
                <h2 className="font-display text-3xl leading-tight sm:text-4xl">
                  Ci vediamo a Genova,{" "}
                  <span className="text-[#d9bb7a]">pronte a strutturare il tuo business</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                  Se non sai da dove cominciare, scegli una persona sola e mandale il link con due
                  righe scritte da te. Per qualsiasi dubbio scrivici a{" "}
                  <a
                    href={`mailto:${CONTATTO_EMAIL}`}
                    className="font-semibold text-secondary-foreground underline underline-offset-4"
                  >
                    {CONTATTO_EMAIL}
                  </a>
                  .
                </p>
                <div className="mt-6 sm:max-w-xs">
                  <BottoneLink link={link} />
                </div>
                <p className="mt-8 font-display text-2xl leading-tight">
                  A presto,
                  <br />
                  Carlotta 🌷
                </p>
              </div>
            </div>
          </Sezione>
        </main>

        <SiteFooter showDisclaimers={false} />
      </div>
    </div>
  );
}
