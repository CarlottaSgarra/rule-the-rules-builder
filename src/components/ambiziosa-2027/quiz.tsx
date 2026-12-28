/* Quiz "Ambiziosa fa per te?" della sales page Ambiziosa 2027 (28/12/2026).
   Pop up con 6 domande, 3 finali e il modulo per ricevere l'audio personale di Carlotta.
   Testi: "Ambiziosa 2027 Quiz fa per te Carlotta.md".
   Si apre da tre punti: programma, biglietti e menu "Hai una domanda?".
   Con inPagina il quiz sta fermo dentro la pagina /quiz-ambiziosa-2027, senza pop up,
   e i link finali portano alla sales page. */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, X } from "lucide-react";
import fotoCarlotta from "@/assets/ambiziosa-quiz-carlotta.jpg";
import { inviaQuiz } from "@/lib/ambiziosa-2027-quiz";

const EVENTO = "apri-quiz-ambiziosa";

// Dopo 10 secondi sulla pagina il quiz si apre da solo, una volta sola per dispositivo.
const ATTESA_APERTURA = 10_000;
const GIA_VISTO = "ambiziosa-2027-quiz-visto";

function giaVisto(): boolean {
  try {
    return localStorage.getItem(GIA_VISTO) !== null;
  } catch {
    return false;
  }
}

function segnaVisto() {
  try {
    localStorage.setItem(GIA_VISTO, "1");
  } catch {
    // Memoria del browser bloccata: il quiz si riaprirà alla prossima visita.
  }
}

// Non si interrompe chi ha aperto una storia o il menu, o ha avviato un video.
function occupata(): boolean {
  if (document.querySelector('dialog[open], [role="dialog"], [aria-expanded="true"]')) return true;
  const f = document.activeElement;
  if (f?.tagName !== "IFRAME") return false;
  const r = f.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight;
}

export function apriQuiz() {
  // Toglie il fuoco dal bottone, altrimenti la tendina "Hai una domanda?" resta aperta.
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  window.dispatchEvent(new Event(EVENTO));
}

/* ---------------------------------------------------------------- Domande e finali */

type Finale = 1 | 2 | 3;
type Dubbio = "numeri" | "spesa" | "teoria" | "sola" | "azienda";
type Opzione = { t: string; voto?: 1 | 2; stop?: boolean; dubbio?: Dubbio };

// voto 1 = clienti e offerte, voto 2 = tutto sulle sue spalle. "stop" porta sempre al finale 3.
const DOMANDE: { q: string; r: Opzione[] }[] = [
  {
    q: "Di cosa ti occupi?",
    r: [
      { t: "Sono consulente o freelance" },
      { t: "Sono coach o mentor" },
      { t: "Lavoro nel benessere, nell'estetica o nello yoga" },
      { t: "Ho uno studio o sono architetta" },
      { t: "Faccio altro" },
    ],
  },
  {
    q: "Come va con i clienti in questo periodo?",
    r: [
      { t: "Ne ho tutti i mesi, più o meno con regolarità" },
      { t: "Un mese ci sono e quello dopo no" },
      { t: "Finora ne ho avuti pochi" },
      { t: "Non ho ancora venduto niente", stop: true },
    ],
  },
  {
    q: "Quale di queste frasi ti ripeti più spesso?",
    r: [
      { t: "«Questo mese ho clienti, ma non so se li avrò fra due mesi»", voto: 1 },
      { t: "«Se mi fermo io, si ferma tutto»", voto: 2 },
      { t: "«Pubblico di continuo e non so se mi porta clienti»", voto: 1 },
      { t: "«Decido tutto da sola e non ho nessuno con cui confrontarmi»", voto: 2 },
    ],
  },
  {
    q: "Su quale parte ti senti più scoperta?",
    r: [
      { t: "Le offerte: cosa vendere e a che prezzo", voto: 1 },
      { t: "Le tasse e i conti: quanto mi resta davvero in tasca", voto: 2 },
      { t: "Come portare chi mi segue fino all'acquisto", voto: 1 },
      { t: "Come organizzarmi e a chi passare una parte del lavoro", voto: 2 },
    ],
  },
  {
    q: "Cosa vorresti riuscire a fare nel 2027?",
    r: [
      { t: "Avere clienti più costanti", voto: 1 },
      { t: "Lavorare senza avere tutto sulle mie spalle", voto: 2 },
      { t: "Sapere quanto voglio fatturare e con quali offerte", voto: 1 },
      { t: "Capire se la mia attività può reggersi sulle sue gambe", voto: 2 },
    ],
  },
  {
    q: "E cosa ti frena dal venire ad Ambiziosa?",
    r: [
      { t: "Ho paura che sia un passo troppo grande per i miei numeri", dubbio: "numeri" },
      { t: "In questo momento la spesa mi pesa", dubbio: "spesa" },
      { t: "Ho paura che sia la solita teoria", dubbio: "teoria" },
      { t: "Verrei da sola e non conosco nessuno", dubbio: "sola" },
      { t: "Mi sembra pensato per chi vuole creare un'azienda", dubbio: "azienda" },
    ],
  },
];

const CAMPI = [
  "amb_quiz_1_lavoro",
  "amb_quiz_2_clienti",
  "amb_quiz_3_frase",
  "amb_quiz_4_scoperta",
  "amb_quiz_5_obiettivo",
  "amb_quiz_6_freno",
] as const;

const FINALI: Record<
  Finale,
  {
    titolo: string;
    testo: string[];
    elenco?: string[];
    scheda: string;
    modulo: string[];
    moduloTitolo: string;
  }
> = {
  1: {
    titolo: "Sì, Ambiziosa fa per te se vuoi clienti più costanti",
    scheda: "1. Fa per lei: vuole clienti più costanti",
    testo: [
      "Da quello che mi hai risposto, qualcuno ti ha già scelta e quindi il tuo lavoro lo sai fare.",
      "Ti mancano offerte chiare e una strada che accompagni le persone fino all'acquisto, così non dovrai ripartire da zero ogni volta che finisci un lavoro.",
    ],
    elenco: [
      "Il sabato ti faccio vedere come far lavorare insieme le tue offerte, da quella più accessibile a quella più importante.",
      "Poi Andrea ti spiega il percorso che porta una persona da quando ti scopre a quando compra.",
      "La domenica lo provi con il tuo gruppo, su un progetto preparato dal mio team, che passa a correggere.",
    ],
    moduloTitolo: "Adesso ti registro un audio, solo per te",
    modulo: [],
  },
  2: {
    titolo: "Sì, Ambiziosa fa per te se oggi reggi tutto da sola",
    scheda: "2. Fa per lei: oggi regge tutto da sola",
    testo: [
      "Da quello che mi hai risposto, la tua attività va avanti perché ci sei sempre tu a tenerla in piedi.",
      "Ci sono passata anch'io e so quanto pesa, soprattutto quando devi decidere tutto senza sapere se i conti tornano.",
    ],
    elenco: [
      "Il sabato ti racconto come si costruisce un team, quanto chiedere e come tenerlo organizzato, anche se per adesso ti serve solo una mano ogni tanto.",
      "Matteo, il nostro commercialista, ti spiega le tasse e io chiudo con il previsionale, così saprai come si calcola quanto ti resta.",
      "La domenica lavori in gruppo con altre professioniste e per una volta le decisioni non le prendi da sola.",
    ],
    moduloTitolo: "Adesso ti registro un audio, solo per te",
    modulo: [],
  },
  3: {
    titolo: "Per ora aspetta: prima ti servono i primi clienti",
    scheda: "3. Per ora aspetta: non ha ancora venduto niente",
    testo: [
      "Mi hai detto che non hai ancora venduto niente, quindi te lo dico sinceramente: oggi non ti farei comprare il biglietto.",
      "Ad Ambiziosa lavoriamo su offerte, percorso di vendita e conti, che ti serviranno appena qualcuno avrà iniziato a pagarti.",
      "Se però hai già in testa una visione grande, raccontamela.",
      "Magari sei più avanti di quello che pensi.",
    ],
    moduloTitolo: "Ti dico io da dove partirei",
    modulo: [
      "Lasciami i tuoi contatti: leggerò le tue risposte e ti manderò un audio su WhatsApp, registrato solo per te.",
      "Ti dirò cosa farei al tuo posto per trovare i primi clienti e se fra qualche mese Ambiziosa potrà esserti utile.",
      "È gratis e non devi comprare niente.",
    ],
  },
};
FINALI[1].modulo = FINALI[2].modulo = [
  "Qui sopra hai letto la mia prima risposta, ma la tua attività ha una storia sua e a voce posso dirti molto di più.",
  "Lasciami i tuoi contatti: leggerò le tue risposte e ti manderò un audio su WhatsApp, in cui ti dirò da dove partirei io al tuo posto e se Ambiziosa ti serve adesso.",
  "È gratis e non ti farò nessuna pressione per comprare il biglietto: se secondo me non è giusto per te, te lo dico.",
];

const DUBBI: Record<Dubbio, string[]> = {
  numeri: [
    "Lo capisco, però è proprio quando i numeri sono piccoli che ti conviene decidere dove vuoi andare, perché cambiare strada più avanti costa molta più fatica.",
  ],
  spesa: [
    "Ti capisco, sono genovese :)",
    "Il biglietto puoi pagarlo anche a rate, con PayPal o con Klarna, allo stesso prezzo.",
    "Se invece adesso ti metterebbe in difficoltà, dimmelo e ne teniamo conto.",
  ],
  teoria: [
    "Il sabato si ascolta, ma la domenica apri il computer e lavori.",
    "Costruirai con il tuo gruppo la struttura di un progetto preparato dal mio team e a casa saprai come rifarla sulla tua attività.",
  ],
  sola: [
    "Tranquilla, ho pensato anche a questo.",
    "Prima di partire entrerai nel gruppo WhatsApp, il sabato sera c'è lo speed date e la domenica avrai il tuo gruppo.",
  ],
  azienda: [
    "Offerte chiare, un modo per farti trovare e un piano per l'anno ti servono anche se lavori da sola e vuoi continuare così.",
    "L'azienda è un passo che magari farai più avanti, se ne avrai voglia.",
  ],
};

function calcolaFinale(scelte: number[]): Finale {
  if (DOMANDE[1]!.r[scelte[1]!]?.stop) return 3;
  const uno = [2, 3, 4].filter((i) => DOMANDE[i]!.r[scelte[i]!]?.voto === 1).length;
  return uno >= 2 ? 1 : 2;
}

// Senza prefisso il numero si considera italiano.
function numeroCompleto(v: string): string {
  const cifre = v.replace(/\D/g, "");
  if (v.trim().startsWith("+")) return `+${cifre}`;
  if (cifre.startsWith("00")) return `+${cifre.slice(2)}`;
  if (cifre.startsWith("39") && cifre.length > 10) return `+${cifre}`;
  return `+39${cifre}`;
}

/* ---------------------------------------------------------------- Punti da cui si apre */

// Sotto il paragrafo iniziale del programma.
export function LinkQuiz() {
  return (
    <button
      type="button"
      onClick={apriQuiz}
      className="mx-auto mt-5 block min-h-11 cursor-pointer px-1 text-balance text-center text-lg font-semibold leading-relaxed text-foreground underline decoration-primary decoration-2 underline-offset-[6px] hover:text-[var(--gold-text)]"
    >
      Non sai se fa per te? Rispondi a 6 domande e te lo dico in un audio personale
    </button>
  );
}

// Sotto il paragrafo iniziale dei biglietti.
export function SchedaQuiz() {
  return (
    <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-5 rounded-3xl border-2 border-primary bg-background px-6 py-6 text-center shadow-lg md:flex-row md:text-left">
      <img
        src={fotoCarlotta}
        alt="Carlotta Sgarra"
        width={80}
        height={80}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-full object-cover"
      />
      <div className="flex-1">
        <h3 className="font-display text-2xl leading-tight text-foreground">
          Vuoi sapere se Ambiziosa fa per te?
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/80">
          Rispondi a 6 domande: ti registrerò un audio personale in cui ti dico cosa farei io al tuo
          posto.
        </p>
      </div>
      <BottoneOro onClick={apriQuiz}>Fai il quiz</BottoneOro>
    </div>
  );
}

// Voce del menu "Hai una domanda?", da computer e da telefono.
export function VoceMenuQuiz({ onApri }: { onApri?: () => void }) {
  return (
    <button
      type="button"
      onClick={() => {
        onApri?.();
        apriQuiz();
      }}
      className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-primary/15 px-4 py-3 text-left text-[15px] leading-snug text-ink transition-colors hover:bg-primary/25"
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/60 font-display text-lg text-primary"
        aria-hidden
      >
        ?
      </span>
      Non sai se Ambiziosa fa per te? Fai il quiz
    </button>
  );
}

function BottoneOro({ className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...p}
      className={`min-h-[52px] shrink-0 cursor-pointer rounded-full px-8 py-3 font-condensed text-sm font-semibold uppercase tracking-[0.14em] text-[#282828] transition-[filter] hover:brightness-105 disabled:cursor-default disabled:opacity-70 ${className}`}
      style={{ backgroundImage: "var(--gradient-gold)" }}
    />
  );
}

/* ---------------------------------------------------------------- Pop up */

const CAMPO =
  "mt-1.5 h-[50px] w-full rounded-xl border border-border bg-background px-4 text-base text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/60";
const TONDO =
  "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-card";

// Sales page pubblica, aperta dai link finali della pagina del quiz. Il codice su Systeme passa
// l'ancora all'iframe solo se nell'indirizzo c'è almeno un parametro: utm_source serve anche a quello.
// I parametri di chi arriva (?accesso=, utm) restano.
const PAGINA_VENDITA = "https://ambiziosa.carlottasgarra.it/iscriviti-ambiziosa-2027";

function vaiAllaPaginaDiVendita(ancora = "") {
  const url = new URL(PAGINA_VENDITA);
  url.search = window.location.search;
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "pagina-quiz");
  url.hash = ancora;
  window.open(url.toString(), "_top");
}

export function QuizAmbiziosa({ inPagina = false }: { inPagina?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const riquadroRef = useRef<HTMLDivElement>(null);
  const passoPrima = useRef(-1);
  const corpoRef = useRef<HTMLDivElement>(null);
  const titoloRef = useRef<HTMLHeadingElement>(null);
  const attesa = useRef<number | undefined>(undefined);
  const [aperto, setAperto] = useState(false);
  const [passo, setPasso] = useState(-1); // -1 apertura, 0-5 domande, 6 finale, 7 grazie
  const [scelte, setScelte] = useState<number[]>([]);
  const [nome, setNome] = useState("");

  useEffect(() => {
    if (inPagina) return;
    const apri = () => {
      // Chi aveva già finito e riapre riparte da capo; chi era a metà riprende da dove era.
      setPasso((p) => (p === 7 ? -1 : p));
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      setAperto(true);
      window.clearTimeout(timer);
      segnaVisto();
    };
    const apriDaSolo = () => {
      if (giaVisto()) return;
      if (occupata()) timer = window.setTimeout(apriDaSolo, 2000);
      else apri();
    };
    let timer = window.setTimeout(apriDaSolo, ATTESA_APERTURA);
    window.addEventListener(EVENTO, apri);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(EVENTO, apri);
    };
  }, [inPagina]);

  // Nella pagina, a ogni passo si torna in cima al riquadro. Chi ha iniziato qui non si ritrova
  // il pop up che si apre da solo sulla sales page.
  useEffect(() => {
    if (!inPagina || passoPrima.current === passo) return;
    passoPrima.current = passo;
    segnaVisto();
    titoloRef.current?.focus({ preventScroll: true });
    riquadroRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
  }, [passo, inPagina]);

  // Con il pop up aperto la pagina sotto non scorre.
  useEffect(() => {
    if (!aperto) return;
    const html = document.documentElement;
    const prima = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prima;
    };
  }, [aperto]);

  useEffect(() => {
    if (!aperto) return;
    corpoRef.current?.scrollTo(0, 0);
    titoloRef.current?.focus({ preventScroll: true });
  }, [passo, aperto]);

  // Su iPhone, quando nel pop up non c'è altro da scorrere, il dito trascinerebbe la pagina di
  // Systeme che ci contiene e sotto comparirebbe il suo sfondo bianco.
  useEffect(() => {
    if (!aperto) return;
    let y = 0;
    const inizio = (e: TouchEvent) => {
      y = e.touches[0]?.clientY ?? y;
    };
    const muovi = (e: TouchEvent) => {
      if (e.touches.length > 1) return; // zoom con due dita
      const ora = e.touches[0]?.clientY ?? y;
      const giu = ora < y;
      y = ora;
      const c = corpoRef.current;
      const scorre =
        c?.contains(e.target as Node) &&
        (giu ? c.scrollTop + c.clientHeight < c.scrollHeight - 1 : c.scrollTop > 0);
      if (!scorre && e.cancelable) e.preventDefault();
    };
    document.addEventListener("touchstart", inizio, { passive: true });
    document.addEventListener("touchmove", muovi, { passive: false });
    return () => {
      document.removeEventListener("touchstart", inizio);
      document.removeEventListener("touchmove", muovi);
    };
  }, [aperto]);

  const chiudi = () => dialogRef.current?.close();
  const scegli = (k: number) => {
    if (attesa.current) return;
    setScelte((s) => Object.assign([...s], { [passo]: k }));
    attesa.current = window.setTimeout(() => {
      attesa.current = undefined;
      setPasso((p) => p + 1);
    }, 220);
  };
  const aiBiglietti = () => {
    if (inPagina) {
      vaiAllaPaginaDiVendita("biglietti");
      return;
    }
    chiudi();
    // Dopo la chiusura, quando la pagina può di nuovo scorrere.
    window.setTimeout(
      () => document.getElementById("biglietti")?.scrollIntoView({ behavior: "smooth" }),
      60,
    );
  };

  const domanda = DOMANDE[passo];
  const titolo =
    "font-display text-[1.4rem] leading-[1.12] text-balance outline-none sm:text-[1.75rem]";
  const testo = "text-[0.9375rem] leading-normal text-foreground sm:text-base sm:leading-relaxed";

  const interno = (
    <>
      <div
        className={`relative z-10 flex shrink-0 items-center gap-2 px-3 pt-2 sm:pt-3 ${inPagina && !domanda && passo !== 6 ? "hidden" : ""}`}
      >
        <button
          type="button"
          onClick={() => setPasso((p) => p - 1)}
          aria-label="Torna indietro"
          title="Torna indietro"
          className={`${TONDO} ${passo >= 0 && passo < 7 ? "" : "invisible"}`}
        >
          <ChevronLeft className="h-[22px] w-[22px]" aria-hidden />
        </button>
        <span className="flex-1 text-center text-sm text-muted-foreground">
          {domanda ? `Domanda ${passo + 1} di 6` : ""}
        </span>
        <button
          type="button"
          onClick={chiudi}
          aria-label="Chiudi"
          title="Chiudi"
          className={`${TONDO} ${inPagina ? "invisible" : ""}`}
        >
          <X className="h-[22px] w-[22px]" aria-hidden />
        </button>
      </div>
      <div
        className={`mx-6 mt-2 h-1 shrink-0 overflow-hidden rounded-full bg-card ${domanda ? "" : inPagina ? "hidden" : passo === 6 ? "invisible max-sm:hidden" : "invisible max-sm:-mt-9"}`}
        aria-hidden
      >
        <div
          className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${((passo + 1) / 6) * 100}%` }}
        />
      </div>

      <div
        ref={corpoRef}
        className={`px-5 pb-5 pt-3 sm:px-8 sm:pb-8 sm:pt-6 ${inPagina ? "" : "overflow-y-auto overscroll-contain"}`}
      >
        {passo === -1 ? (
          <div className={`text-center ${inPagina ? "pt-3 sm:pt-2" : ""}`}>
            <img
              src={fotoCarlotta}
              alt="Carlotta Sgarra"
              width={128}
              height={128}
              loading="lazy"
              className="mx-auto mb-3 h-24 w-24 rounded-full sm:mb-4 sm:h-32 sm:w-32 border-[3px] border-primary object-cover"
            />
            <h2 id="quiz-titolo" ref={titoloRef} tabIndex={-1} className={titolo}>
              Ambiziosa fa per te?
            </h2>
            <div className={`mt-4 space-y-2.5 ${testo}`}>
              <p>Rispondi a 6 domande, ci metterai un paio di minuti.</p>
              <p>
                Scoprirai subito se Ambiziosa fa per te e poi ti registrerò un audio personale su
                WhatsApp, per dirti cosa farei io al tuo posto.
              </p>
            </div>
            <BottoneOro className="mb-3 mt-5 sm:mb-3.5 sm:mt-6" onClick={() => setPasso(0)}>
              Inizia il quiz
            </BottoneOro>
            <p className="text-sm text-muted-foreground">
              È gratis e, se per te non è il momento giusto, te lo dico.
            </p>
          </div>
        ) : domanda ? (
          <>
            <h2 id="quiz-titolo" ref={titoloRef} tabIndex={-1} className={titolo}>
              {domanda.q}
            </h2>
            <div className="mt-4 grid gap-2 sm:mt-5 sm:gap-2.5">
              {domanda.r.map((o, k) => (
                <button
                  key={o.t}
                  type="button"
                  aria-pressed={scelte[passo] === k}
                  onClick={() => scegli(k)}
                  className={`min-h-12 cursor-pointer rounded-2xl border-[1.5px] px-4 py-2.5 sm:min-h-14 sm:px-[18px] sm:py-3 text-left text-base leading-snug text-foreground transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    scelte[passo] === k ? "border-primary bg-primary/20" : "border-border bg-white"
                  }`}
                >
                  {o.t}
                </button>
              ))}
            </div>
          </>
        ) : passo === 6 ? (
          <Risultato
            scelte={scelte}
            titoloRef={titoloRef}
            classeTitolo={titolo}
            onInviato={(n) => {
              setNome(n);
              setPasso(7);
            }}
            onBiglietti={aiBiglietti}
          />
        ) : (
          <div className={`text-center ${inPagina ? "pt-3 sm:pt-2" : ""}`}>
            <img
              src={fotoCarlotta}
              alt="Carlotta Sgarra"
              width={128}
              height={128}
              className="mx-auto mb-3 h-24 w-24 rounded-full sm:mb-4 sm:h-32 sm:w-32 border-[3px] border-primary object-cover"
            />
            <h2 id="quiz-titolo" ref={titoloRef} tabIndex={-1} className={titolo}>
              Grazie {nome}, ho ricevuto tutto!
            </h2>
            <div className={`mt-4 space-y-2.5 ${testo}`}>
              <p>Adesso leggo le tue risposte e poi ti registro l'audio.</p>
              <p>Ti arriverà su WhatsApp, al numero che mi hai lasciato.</p>
            </div>
            {inPagina ? (
              <BottoneOro className="mb-3.5 mt-6" onClick={() => vaiAllaPaginaDiVendita()}>
                Vai alla pagina di Ambiziosa
              </BottoneOro>
            ) : (
              <BottoneOro className="mb-3.5 mt-6" onClick={chiudi}>
                Torna alla pagina
              </BottoneOro>
            )}
            <p>Carlotta 🌷</p>
          </div>
        )}
      </div>
    </>
  );

  if (inPagina)
    return (
      <div
        ref={riquadroRef}
        className="mx-auto w-full max-w-[640px] scroll-mt-4 overflow-clip rounded-3xl border-2 border-primary bg-background text-foreground shadow-2xl"
      >
        {interno}
      </div>
    );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quiz-titolo"
      onClose={() => setAperto(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) chiudi();
      }}
      className="fixed m-0 hidden w-full max-w-none flex-col overflow-hidden rounded-t-3xl bg-background p-0 text-foreground shadow-2xl backdrop:bg-[#282828]/80 open:flex max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-auto max-sm:max-h-[88dvh] sm:m-auto sm:max-h-[min(780px,calc(100dvh-2rem))] sm:w-[min(600px,calc(100vw-2rem))] sm:rounded-3xl"
    >
      {interno}
    </dialog>
  );
}

function Risultato({
  scelte,
  titoloRef,
  classeTitolo,
  onInviato,
  onBiglietti,
}: {
  scelte: number[];
  titoloRef: React.RefObject<HTMLHeadingElement | null>;
  classeTitolo: string;
  onInviato: (nome: string) => void;
  onBiglietti: () => void;
}) {
  const n = calcolaFinale(scelte);
  const f = FINALI[n];
  const dubbio = DOMANDE[5]!.r[scelte[5]!]?.dubbio;
  const [errore, setErrore] = useState<{ campo: string; testo: string } | null>(null);
  const [invio, setInvio] = useState(false);

  const invia = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (invio) return;
    const form = e.currentTarget;
    const dati = new FormData(form);
    const nome = String(dati.get("first_name") ?? "").trim();
    const email = String(dati.get("email") ?? "").trim();
    const tel = String(dati.get("phone_number") ?? "");
    const cifre = tel.replace(/\D/g, "").length;
    const err = !nome
      ? { campo: "first_name", testo: "Scrivimi il tuo nome." }
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
        ? { campo: "email", testo: "Controlla l'email: forse c'è un errore di battitura." }
        : cifre < 9 || cifre > 15
          ? {
              campo: "phone_number",
              testo: "Controlla il numero, altrimenti l'audio non ti arriva.",
            }
          : !dati.get("privacy")
            ? { campo: "privacy", testo: "Mi serve il tuo consenso per poterti scrivere." }
            : null;
    setErrore(err);
    if (err) {
      (form.elements.namedItem(err.campo) as HTMLElement | null)?.focus();
      return;
    }
    setInvio(true);
    const risposte = Object.fromEntries(
      CAMPI.map((c, i) => [c, DOMANDE[i]!.r[scelte[i]!]!.t.replace(/[«»]/g, "")]),
    );
    const r = await inviaQuiz({
      data: {
        first_name: nome,
        email,
        phone_number: numeroCompleto(tel),
        ...risposte,
        amb_quiz_finale: f.scheda,
      },
    }).catch(() => ({ ok: false as const, dati: false }));
    setInvio(false);
    if (r.ok) onInviato(nome);
    else
      setErrore({
        campo: "",
        testo: r.dati
          ? "Controlla l'email e il numero: con questi dati non riesco a mandarti l'audio."
          : "Qualcosa è andato storto. Riprova tra un attimo oppure scrivimi a info@carlottasgarra.it.",
      });
  };

  const campo = (name: string) => ({
    name,
    id: `quiz-${name}`,
    "aria-invalid": errore?.campo === name,
    "aria-describedby": "quiz-errore",
    onChange: () => setErrore(null),
  });

  return (
    <div className="text-base leading-relaxed">
      <h2 id="quiz-titolo" ref={titoloRef} tabIndex={-1} className={classeTitolo}>
        {f.titolo}
      </h2>
      <div className="mt-5 space-y-2.5">
        {f.testo.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      {f.elenco ? (
        <>
          <h3 className="mb-2 mt-6 font-display text-xl leading-tight">Cosa ti porti a casa?</h3>
          <ul className="grid gap-2.5">
            {f.elenco.map((t) => (
              <li
                key={t}
                className="relative pl-6 before:absolute before:left-1 before:top-[0.6em] before:h-2 before:w-2 before:rounded-full before:bg-primary"
              >
                {t}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {n !== 3 && dubbio ? (
        <>
          <h3 className="mb-2 mt-6 font-display text-xl leading-tight">
            E il dubbio che hai adesso?
          </h3>
          {DUBBI[dubbio].map((t) => (
            <p key={t}>{t}</p>
          ))}
        </>
      ) : null}

      <form
        onSubmit={invia}
        noValidate
        className="mt-8 rounded-[20px] bg-secondary px-5 py-6 text-ink sm:px-6"
      >
        <h3 className="mb-2.5 font-display text-2xl leading-tight">{f.moduloTitolo}</h3>
        <div className="space-y-2.5">
          {f.modulo.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <label htmlFor="quiz-first_name" className="mt-4 block text-sm">
          Come ti chiami?
        </label>
        <input
          {...campo("first_name")}
          autoComplete="given-name"
          maxLength={100}
          className={CAMPO}
        />
        <label htmlFor="quiz-email" className="mt-4 block text-sm">
          La tua email
        </label>
        <input
          {...campo("email")}
          type="email"
          autoComplete="email"
          maxLength={200}
          className={CAMPO}
        />
        <label htmlFor="quiz-phone_number" className="mt-4 block text-sm">
          Il tuo numero WhatsApp
        </label>
        <input
          {...campo("phone_number")}
          type="tel"
          autoComplete="tel"
          placeholder="+39"
          maxLength={25}
          className={CAMPO}
        />
        <label
          htmlFor="quiz-privacy"
          className="mt-4 flex items-start gap-3 text-sm leading-normal"
        >
          <input
            {...campo("privacy")}
            type="checkbox"
            className="h-[22px] w-[22px] shrink-0 accent-[var(--primary)]"
          />
          <span>
            Ho letto la{" "}
            <a
              href="https://www.iubenda.com/privacy-policy/47892266"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-primary underline-offset-4"
            >
              privacy policy
            </a>{" "}
            e accetto di essere ricontattata via email e WhatsApp.
          </span>
        </label>
        <p id="quiz-errore" role="alert" className="mt-3 text-sm text-[#ffc9b5] empty:hidden">
          {errore?.testo}
        </p>
        <BottoneOro type="submit" disabled={invio} className="mt-5 w-full">
          {invio ? "Un attimo..." : "Voglio il mio audio"}
        </BottoneOro>
      </form>
      {n !== 3 ? (
        <button
          type="button"
          onClick={onBiglietti}
          className="mx-auto mt-5 block min-h-11 cursor-pointer underline decoration-primary underline-offset-[5px]"
        >
          Ho già deciso, portami ai biglietti
        </button>
      ) : null}
    </div>
  );
}
