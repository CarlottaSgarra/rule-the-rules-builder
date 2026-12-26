import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download, ExternalLink, Link2, Mail, MessageCircle } from "lucide-react";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CONTATTO_EMAIL } from "@/components/ambiziosa-2027/grazie-acquisto-kit";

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
        d: "Racconta il momento del tuo lavoro: un mese pieno e quello dopo vuoto, le mille domande su offerte, prezzi e tasse. Chiudi con: «Il 6 e 7 febbraio vado a Genova a costruire la struttura».",
      },
      {
        t: "«Il pezzo che mi manca»",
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
        d: "Racconta cosa sai davvero del forfettario e di cosa succede quando lo superi (se la risposta è «niente», ancora meglio). Ad Ambiziosa c'è Matteo Pesce che lo spiega.",
      },
      {
        t: "«Non vado a sentire, vado a lavorare»",
        d: "Il sabato c'è la formazione, la domenica il laboratorio al computer su un progetto preparato dal team, che passa fra i tavoli a correggere. E siamo in 100, non in 1000.",
      },
      {
        t: "«Ci vado da sola?»",
        d: "Sì e va benissimo. Prima dell'evento c'è il gruppo WhatsApp di chi ha il biglietto, il sabato sera lo speed date e la domenica si lavora in gruppo, quindi in compagnia ti ci ritrovi subito.",
      },
      {
        t: "«Sono agli inizi, ha senso?»",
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
        d: "La valigia, il computer (obbligatorio!), il treno per Genova.",
      },
      {
        t: "«Le 3 cose che mi porto a casa da Ambiziosa»",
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
    a: "No, la commissione c'è solo su Piuma e Spada.",
  },
  {
    q: "E se la persona è in lista d'attesa o è già mia cliente?",
    a: "Se compra con il prezzo riservato a lei, la commissione non c'è. Vale solo per i biglietti presi a prezzo pubblico dal tuo link.",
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

function Titolo({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-center font-display text-3xl leading-tight text-foreground sm:text-4xl">
      {children}
    </h2>
  );
}

function Oro({ children }: { children: React.ReactNode }) {
  return <span className="text-[var(--gold-text)]">{children}</span>;
}

function Intro({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-4 max-w-2xl space-y-3 text-center text-base leading-relaxed text-foreground/80 sm:text-lg">
      {children}
    </div>
  );
}

function Scheda({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card/60 p-6 text-left sm:p-7">
      <h3 className="font-display text-xl leading-tight text-foreground">{titolo}</h3>
      <div className="mt-3 space-y-2 text-base leading-relaxed text-foreground/80">{children}</div>
    </div>
  );
}

function Punti({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-[var(--gold-text)]">{children}</ul>;
}

function Grafica({
  file,
  nome,
  altezza,
}: {
  file: string;
  nome: string;
  altezza: "aspect-[4/5]" | "aspect-[9/16]";
}) {
  const scarica = `${CARTELLA}/ambiziosa-2027-${file}.png`;
  return (
    <figure className="flex flex-col">
      <img
        src={`${CARTELLA}/anteprima-${file}.jpg`}
        alt={`Grafica di Ambiziosa 2027: ${nome}`}
        loading="lazy"
        decoding="async"
        className={`${altezza} w-full rounded-2xl border border-border object-cover`}
      />
      <figcaption className="mt-3 text-center text-sm font-semibold leading-snug text-foreground">
        {nome}
      </figcaption>
      <a
        href={scarica}
        download={`ambiziosa-2027-${file}.png`}
        aria-label={`Scarica ${nome}`}
        className={`${BOTTONE_BORDO} mt-3 w-full`}
      >
        <Download className="size-4" /> Scarica
      </a>
    </figure>
  );
}

function Scadenza({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-6 max-w-2xl rounded-2xl border-2 border-dashed border-[#b8914a] bg-background p-4 text-center text-base leading-relaxed text-foreground/80 sm:px-6">
      {children}
    </p>
  );
}

function RiquadroLink() {
  const codice = useCodice();
  const link = codice ? `${PAGINA_VENDITA}?sa=${codice}` : null;
  return (
    <div className="rounded-3xl bg-secondary p-6 text-center text-secondary-foreground sm:p-10">
      <span
        className="mx-auto flex size-12 items-center justify-center rounded-full"
        style={{ backgroundImage: "var(--gradient-gold)", color: "var(--primary-foreground)" }}
      >
        {link ? <Link2 className="size-6" /> : <Mail className="size-6" />}
      </span>
      {link ? (
        <>
          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            Ecco il tuo link personale
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            È già pronto, con dentro il tuo codice. Copialo tutto intero e mandalo a chi vuoi. Manda
            solo il link qui sotto, senza girare l'indirizzo di questa pagina.
          </p>
          <p
            data-testid="link-personale"
            className="mx-auto mt-6 max-w-2xl select-all break-all rounded-2xl bg-background px-4 py-4 text-base font-semibold text-foreground"
          >
            {link}
          </p>
          <Copia
            testo={link}
            label="Copia il link"
            fatto="Link copiato!"
            oro
            className="mt-5 w-full sm:w-auto sm:px-10"
          />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
            Porta alla pagina di Ambiziosa, con il programma e i prezzi aggiornati.{" "}
            <strong className="font-semibold text-secondary-foreground">Usa sempre questo</strong>,
            perché con il link normale il sistema non può sapere che la persona arriva da te.
          </p>
        </>
      ) : (
        <>
          <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
            Il tuo link personale è nella tua email
          </h2>
          <div className="mx-auto mt-4 max-w-xl space-y-3 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            <p>
              Lo trovi nell'email di ringraziamento, quella che hai ricevuto dopo l'acquisto del
              biglietto.
            </p>
            <p>
              Se il biglietto l'hai preso prima che nascesse questa pagina, te l'abbiamo mandato in
              un'email a parte.
            </p>
          </div>
          <ol className="mx-auto mt-6 grid max-w-2xl gap-4 text-left sm:grid-cols-2">
            {[
              "Apri l'email e clicca sul bottone del tuo link personale.",
              "Tornerai su questa pagina e qui troverai il link già pronto da copiare.",
            ].map((t, i) => (
              <li key={t} className="flex gap-4 rounded-2xl bg-background p-5 text-foreground">
                <span className="font-display text-3xl leading-none text-[var(--gold-text)]">
                  {i + 1}
                </span>
                <span className="text-base leading-relaxed">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
            Se non la trovi, guarda anche in spam e in promozioni. Se non fosse nemmeno lì, scrivici
            e ti aiutiamo noi.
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
  );
}

/* ---------------------------------------------------------------- Pagina */

const INDICE = [
  ["#link", "Il tuo link"],
  ["#systeme", "Le commissioni"],
  ["#reel", "Idee per i reel"],
  ["#post", "Grafiche post"],
  ["#stories", "Stories"],
  ["#info", "Info evento"],
];

function AmbassadorAmbiziosa2027() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <div className="bg-secondary px-4 py-3 text-center font-condensed text-xs uppercase tracking-[0.2em] text-secondary-foreground sm:text-sm">
        Per chi ha il biglietto di Ambiziosa 2027
      </div>

      <main>
        <section className="px-5 pb-14 pt-12 sm:pb-20 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-4xl leading-tight text-foreground sm:text-6xl">
              Vuoi portare una collega con te <Oro>ad Ambiziosa 2027?</Oro>
            </h1>
            <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/80">
              <p>
                Il biglietto ce l'hai già e il 6 e 7 febbraio ci vediamo a Genova. Magari mentre lo
                prendevi hai pensato a una persona a cui servirebbe la stessa cosa.
              </p>
              <p>
                <strong className="font-semibold text-foreground">
                  Puoi consigliarle Ambiziosa con un link tutto tuo: se compra da lì un biglietto
                  Piuma o Spada a prezzo pubblico, a te va il 15% del prezzo, IVA esclusa.
                </strong>
              </p>
              <p>
                In questa pagina trovi il link, come funziona la commissione e le idee per i tuoi
                reel, i post e le stories, con le grafiche da scaricare.
              </p>
            </div>
            <a href="#link" className={`${BOTTONE_ORO} mt-8 w-full sm:w-auto sm:px-12`} style={ORO}>
              Vai al tuo link
            </a>
            <p className="mt-3 text-sm text-foreground/70">Lo usi solo se ti va</p>
            <nav
              aria-label="Vai alla sezione"
              className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3"
            >
              {INDICE.map(([href, nome]) => (
                <a
                  key={href}
                  href={href}
                  className="flex min-h-12 items-center justify-center rounded-xl border border-foreground/30 px-2 py-2 text-base transition hover:border-foreground"
                >
                  {nome}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Cosa vuol dire essere ambassador <Oro>e quanto guadagni?</Oro>
            </Titolo>
            <Intro>
              <p>
                Vuol dire che ad Ambiziosa ci sarai e hai voglia di parlarne a chi potrebbe averne
                bisogno. Lo fai con un link personale, così il sistema sa che quella persona arriva
                da te.
              </p>
              <p>
                Puoi metterlo nelle stories, nella newsletter oppure mandarlo in un messaggio a una
                persona sola. Decidi tu quando e quanto parlarne.
              </p>
            </Intro>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Scheda titolo="Quanto ricevi?">
                <p>
                  <strong className="font-semibold text-foreground">
                    Il 15% del prezzo, IVA esclusa
                  </strong>
                  , per ogni biglietto Piuma o Spada comprato dal tuo link a prezzo pubblico, cioè
                  quello che si vede sulla pagina di Ambiziosa.
                </p>
              </Scheda>
              <Scheda titolo="Cosa resta fuori?">
                <p>
                  Il biglietto Armatura e i prezzi riservati, quelli per la lista d'attesa e per le
                  vecchie clienti.
                </p>
              </Scheda>
              <Scheda titolo="Quando si sblocca la commissione?">
                <p>
                  Si sblocca 30 giorni dopo ogni acquisto e non c'è una cifra minima da raggiungere.
                </p>
              </Scheda>
              <Scheda titolo="Chi compra dal tuo link paga di meno?">
                <p>
                  No, paga il prezzo che trova sulla pagina. Quindi, quando ne parli, non promettere
                  sconti.
                </p>
              </Scheda>
            </div>
          </div>
        </section>

        <section id="link" className="scroll-mt-4 px-4 py-16 sm:px-5 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <RiquadroLink />
            <div className="mt-6 rounded-3xl border border-border bg-card/60 p-6 text-center sm:p-8">
              <h3 className="font-display text-2xl leading-tight text-foreground">
                Quando lo condividi, scrivi che è un link affiliato
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-foreground/80">
                Te lo chiedo per correttezza, così chi clicca sa che ci guadagni anche tu. Basta una
                riga, tipo questa:
              </p>
              <p className="mx-auto mt-4 max-w-xl text-lg font-semibold leading-relaxed text-foreground">
                «{FRASE_AFFILIATO}»
              </p>
              <Copia
                testo={FRASE_AFFILIATO}
                label="Copia la frase"
                className="mt-5 w-full sm:w-auto"
              />
            </div>
          </div>
        </section>

        <section className="bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Titolo>
              Entra nel gruppo WhatsApp <Oro>delle ambassador</Oro>
            </Titolo>
            <Intro>
              <p>
                Si chiama «AMBASSADOR // AMBIZIOSA 🔥» ed è per chi, come te, sarà ad Ambiziosa e ha
                voglia di consigliarla.
              </p>
              <p>
                È un gruppo diverso da quello delle partecipanti, che hai già ricevuto con il
                biglietto, quindi puoi stare in tutti e due.
              </p>
            </Intro>
            <a
              href={WHATSAPP_AMBASSADOR_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BOTTONE_ORO} mt-8 w-full sm:w-auto sm:px-10`}
              style={ORO}
            >
              <MessageCircle className="size-5" /> Entra nel gruppo WhatsApp
            </a>
          </div>
        </section>

        <section id="systeme" className="scroll-mt-4 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Dove vedi le vendite <Oro>e come ti fai pagare?</Oro>
            </Titolo>
            <Intro>
              <p>
                Il tuo link è creato su Systeme, la piattaforma che usiamo per i biglietti. Lì hai
                un account tuo, dove trovi il link, le vendite arrivate da te e le commissioni.
              </p>
            </Intro>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                [
                  "Apri il tuo account",
                  "Nella stessa email in cui c'è il tuo link personale trovi anche la scritta «vendite e guadagni li vedi qui»: cliccala.",
                ],
                [
                  "Controlla le tue vendite",
                  "Quando una persona comprerà il biglietto dal tuo link, vedrai lì la vendita e la commissione.",
                ],
                [
                  "Inserisci i dati per farti pagare",
                  "Puoi scegliere PayPal oppure il tuo IBAN. Fallo adesso, così sono già a posto quando la prima commissione si sblocca.",
                ],
                [
                  "Aspetta 30 giorni",
                  "È il tempo che passa tra ogni acquisto e lo sblocco della tua commissione.",
                ],
              ].map(([t, d], i) => (
                <li key={t} className="rounded-3xl border border-border bg-card/60 p-6 sm:p-7">
                  <span className="font-display text-4xl leading-none text-[var(--gold-text)]">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl leading-tight text-foreground">{t}</h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground/80">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-8 max-w-xl text-center text-base leading-relaxed text-foreground/80">
              Se qualcosa non ti torna, scrivici a <Contatto /> e lo guardiamo insieme.
            </p>
          </div>
        </section>

        <section id="reel" className="scroll-mt-4 bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Cosa puoi raccontare <Oro>nei tuoi reel?</Oro>
            </Titolo>
            <Intro>
              <p>
                Parla con la tua voce e racconta perché hai scelto di esserci, non serve copiare i
                nostri testi. Scegli le idee che senti di più, anche una sola.
              </p>
              <p>
                I mesi sono un'indicazione: se leggi questa pagina a gennaio, le idee di dicembre
                vanno bene lo stesso.
              </p>
              <p>
                Quando ne pubblichi uno tagga @_ambiziosa, così ricondividiamo. Nella descrizione
                scrivi che il link è nel tuo profilo e che è un link affiliato.
              </p>
            </Intro>
            {REEL.map((m) => (
              <div key={m.mese} className="mt-12">
                <h3 className="font-display text-2xl leading-tight text-foreground sm:text-3xl">
                  <Oro>{m.mese}</Oro> · {m.tema}
                </h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {m.idee.map((r) => (
                    <Scheda key={r.t} titolo={r.t}>
                      <p>{r.d}</p>
                    </Scheda>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="post" className="scroll-mt-4 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Scarica la grafica <Oro>per il tuo post</Oro>
            </Titolo>
            <Intro>
              <p>
                Sono quattro versioni in formato 4:5, scegli quella che sta meglio nel tuo profilo.
              </p>
            </Intro>
            <Scadenza>
              <strong className="font-semibold text-foreground">
                Pubblicala solo fino al 31 dicembre.
              </strong>{" "}
              Sulla grafica c'è scritto «Biglietti early bird fino al 31/12», quindi da gennaio non
              va più usata.
            </Scadenza>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
              {VERSIONI.map((v) => (
                <Grafica
                  key={v.slug}
                  file={`carosello-${v.slug}`}
                  nome={v.nome}
                  altezza="aspect-[4/5]"
                />
              ))}
            </div>
            <div className="mx-auto mt-14 max-w-2xl rounded-3xl border border-border bg-card/60 p-6 sm:p-8">
              <h3 className="font-display text-2xl leading-tight text-foreground">
                Una caption da cui partire
              </h3>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-foreground/80">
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
        </section>

        <section id="stories" className="scroll-mt-4 bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Cosa puoi mettere <Oro>nelle stories?</Oro>
            </Titolo>
            <Intro>
              <p>
                In ogni story prima dell'evento metti lo sticker con il tuo link personale, scrivi
                vicino «link affiliato» e tagga @_ambiziosa.
              </p>
            </Intro>
            <div className="mt-10 grid gap-5 lg:grid-cols-[3fr_2fr]">
              <div className="lg:row-span-2">
                <Scheda titolo="Prima dell'evento">
                  <Punti>
                    {[
                      [
                        "Ho preso il biglietto",
                        "lo screenshot della conferma e due righe sul perché (copri i tuoi dati e il prezzo che hai pagato).",
                      ],
                      [
                        "Sondaggio",
                        "«Ti è mai capitato un mese pieno e uno vuoto?» Sì / Ogni mese 😅",
                      ],
                      [
                        "Box domande",
                        "«Cosa chiederesti a un commercialista se l'avessi davanti?» Mandaci le più belle a info@carlottasgarra.it.",
                      ],
                      ["Quiz", "«Quanti posti ci sono ad Ambiziosa?» 100 · 500 · 1000"],
                      [
                        "Conto alla rovescia",
                        "lo sticker per il 31 dicembre, quando finisce l'early bird, poi quello per il 6 febbraio.",
                      ],
                      ["Dietro le quinte", "il treno o l'hotel prenotato, il computer pronto."],
                      ["Ricondivisioni", "i post e i reel di @_ambiziosa."],
                    ].map(([t, d]) => (
                      <li key={t}>
                        <strong className="font-semibold text-foreground">{t}:</strong> {d}
                      </li>
                    ))}
                  </Punti>
                </Scheda>
              </div>
              <Scheda titolo="Durante l'evento">
                <Punti>
                  <li>Le slide e gli appunti del sabato che ti colpiscono di più.</li>
                  <li>Lo speed date del sabato sera.</li>
                  <li>
                    Il tuo gruppo al lavoro la domenica (chiedi sempre l'ok prima di riprendere
                    qualcuno).
                  </li>
                </Punti>
              </Scheda>
              <Scheda titolo="Dopo l'evento">
                <Punti>
                  <li>Le 3 cose che ti porti a casa e cosa farai dal lunedì.</li>
                  <li>Qui il link non serve più: basta il tag.</li>
                </Punti>
              </Scheda>
            </div>

            <h3 className="mt-16 text-center font-display text-2xl leading-tight text-foreground sm:text-3xl">
              Scarica le stories già pronte
            </h3>
            <Intro>
              <p>
                Sono due grafiche, ognuna in quattro versioni. Aggiungi lo sticker con il tuo link e
                la scritta «link affiliato», poi pubblicale.
              </p>
            </Intro>
            <Scadenza>
              <strong className="font-semibold text-foreground">
                Anche queste valgono solo fino al 31 dicembre
              </strong>
              , perché riportano la scadenza dell'early bird. Da gennaio non usarle più.
            </Scadenza>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
              {VERSIONI.flatMap((v) =>
                [1, 2].map((n) => (
                  <Grafica
                    key={`${v.slug}-${n}`}
                    file={`story-${n}-${v.slug}`}
                    nome={`Story ${n} · ${v.nome}`}
                    altezza="aspect-[9/16]"
                  />
                )),
              )}
            </div>
          </div>
        </section>

        <section id="info" className="scroll-mt-4 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <Titolo>
              Cosa rispondi a chi ti chiede <Oro>com'è Ambiziosa?</Oro>
            </Titolo>
            <Intro>
              <p>
                Sono due giorni dal vivo a Genova per costruire la struttura del proprio business.
                Tutti insegnano a fare contenuti, qualcuno insegna a trovare clienti, ma nessuno
                insegna davvero a fare l'imprenditrice.
              </p>
              <p>
                <strong className="font-semibold text-foreground">
                  Ad Ambiziosa si vede come si costruiscono le fondamenta: offerte chiare, un
                  percorso di vendita che porta le persone fino a te e un piano per il 2027.
                </strong>
              </p>
              <p>
                È per chi è freelance e ha una visione più grande di quello che fattura oggi, anche
                se i clienti non sono ancora stabili. Se invece la tua amica non ha ancora venduto
                niente, dille di partire dai primi clienti e di pensare alla struttura più avanti.
              </p>
            </Intro>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Scheda titolo="Sabato 6 febbraio, la formazione">
                <p>
                  Dalle 9:30 alle 18, un pezzo dopo l'altro: identità (io), contenuti (Sharon), ads
                  (Vito) e prima di pranzo il commercialista Matteo Pesce.
                </p>
                <p>
                  Nel pomeriggio offerte e percorso di vendita (io e Andrea), poi il team e per
                  ultimo il previsionale del 2027.
                </p>
                <p>Dalle 19:30 c'è lo speed date.</p>
              </Scheda>
              <Scheda titolo="Domenica 7 febbraio, il laboratorio">
                <p>
                  Dalle 9 alle 16 si lavora al computer, in gruppo, su un progetto preparato dal mio
                  team. Intanto noi passiamo fra i tavoli a correggere.
                </p>
                <p>Poi a casa ognuna lo rifà sulla sua attività.</p>
              </Scheda>
              <Scheda titolo="I tre biglietti">
                <Punti>
                  <li>
                    <strong className="font-semibold text-foreground">Piuma:</strong> i due giorni,
                    il workbook e il gruppo WhatsApp di chi ha il biglietto.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">Spada:</strong> tutto quello
                    che c'è in Piuma, più un posto nelle prime file il sabato, le registrazioni
                    degli interventi per sempre e tutti i miei corsi.
                  </li>
                  <li>
                    <strong className="font-semibold text-foreground">
                      Armatura (solo 10 posti):
                    </strong>{" "}
                    tutto quello che c'è in Spada, più il mastermind online con tutto il team circa
                    un mese dopo l'evento, un mastermind con me sulla propria attività, l'analisi
                    dei contenuti e un regalo speciale durante l'evento.
                  </li>
                </Punti>
                <p className="pt-2">
                  L'early bird vale fino al 31 dicembre, poi a gennaio il prezzo sale. Si può pagare
                  anche a rate, con PayPal o Klarna. I prezzi aggiornati stanno sempre sulla pagina
                  di Ambiziosa, quella che si apre dal tuo link.
                </p>
              </Scheda>
              <div className="grid gap-5">
                <Scheda titolo="Dove e quando?">
                  <Punti>
                    <li>
                      <strong className="font-semibold text-foreground">La sala:</strong>{" "}
                      Space4Business, Viale Brigata Bisagno 2/25, Genova, a due passi dalla stazione
                      di Brignole.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">Lo speed date:</strong>{" "}
                      Mentelocale Bistrot di Palazzo Ducale, Piazza Matteotti 5, a 15 minuti a piedi
                      dalla sala.
                    </li>
                    <li>
                      <strong className="font-semibold text-foreground">Da portare:</strong> il
                      computer, che è obbligatorio.
                    </li>
                  </Punti>
                </Scheda>
                <Scheda titolo="E per dormire?">
                  <p>
                    Ci sono tre hotel in centro con un prezzo riservato a chi viene ad Ambiziosa, da
                    70€ a notte con la colazione inclusa. Le informazioni per prenotare arrivano a
                    chi compra il biglietto. Se ti servono di nuovo, le trovi qui.
                  </p>
                  <a
                    href={PAGINA_HOTEL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${BOTTONE_BORDO} mt-3 w-full`}
                  >
                    Guarda gli hotel convenzionati <ExternalLink className="size-4 flex-none" />
                  </a>
                </Scheda>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card/40 px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <Titolo>
              Hai ancora un dubbio <Oro>sul tuo link?</Oro>
            </Titolo>
            <div className="mt-10 divide-y divide-border border-y border-border">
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
          </div>
        </section>

        <section className="px-5 py-16 text-center sm:py-24">
          <div className="mx-auto max-w-3xl">
            <Titolo>
              Ci vediamo a Genova, <Oro>magari con qualcuno in più</Oro>
            </Titolo>
            <Intro>
              <p>
                Se non sai da dove cominciare, scegli una persona sola e mandale il link con due
                righe scritte da te.
              </p>
              <p>
                Per qualsiasi dubbio scrivici a <Contatto />.
              </p>
            </Intro>
            <a href="#link" className={`${BOTTONE_ORO} mt-8 w-full sm:w-auto sm:px-12`} style={ORO}>
              Vai al tuo link
            </a>
            <p className="mt-12 font-display text-3xl leading-tight text-foreground">
              A presto, <br /> Carlotta 🌷
            </p>
          </div>
        </section>
      </main>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
