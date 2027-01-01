import type React from "react";
import { useEffect, useRef, useState } from "react";
import {
  Appear,
  useReducedMotion,
  BookCta,
  Eyebrow,
  GOLD,
  GoldButton,
  MICROCOPY,
  P_DARK,
  P_LIGHT,
  Ph,
  PhotoPh,
  PlayCircle,
  PRESENTATION_VIDEO_EMBED,
  type VariantSection,
} from "@/components/ambiziosa-2027/kit";
import carlottaStage from "@/assets/carlotta-presenting.jpg";
import fotoGuerriera from "@/assets/ambiziosa-guerriera.jpg";
import fotoAngelo from "@/assets/ambiziosa-angelo.jpg";
import fotoDomenica from "@/assets/domenica-lavoro-gruppo.webp";
import fotoVito from "@/assets/vito-longo.webp";
import fotoAndrea from "@/assets/andrea-bonomo.webp";
import fotoMatteo from "@/assets/matteo-pesce.webp";
import carlottaPointing from "@/assets/carlotta-pointing.jpg";
import proof2 from "@/assets/social-proof-2.jpg";
import avatarCarlotta from "@/assets/carlotta-call-avatar.jpg";
import avatarSharon from "@/assets/sharon-call-avatar.jpg";
import proof4 from "@/assets/social-proof-4.jpg";
import proof11 from "@/assets/social-proof-11.jpg";
import proof13 from "@/assets/social-proof-13.jpg";

/* Gruppo 1: header, hero, video, filtro d'apertura, "Tutti ti insegnano", cosa costruiamo.
   Il copy è identico a src/routes/ambiziosa-2027.tsx: cambia solo l'impaginazione. */

/* ================================================================ Copy condiviso */

const EARLY = "Prezzo di gennaio fino al 31 gennaio";

function HeroTitle({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <h1
      className={`font-display tracking-tight ${dark ? "text-ink" : "text-foreground"} ${className}`}
    >
      Costruisci la struttura per trasformare la tua attività da freelance in{" "}
      <span className={dark ? "text-primary" : GOLD}>un'azienda che ti sostiene</span>.
    </h1>
  );
}

const HERO_SUB_1 =
  "Due giorni in cui mettere a terra la struttura per fare il grande passo e trasformare la tua attività attuale in un'azienda stabile e che fattura: offerte, funnel di vendita, team, gestione clienti.";
const HERO_SUB_2 =
  "Accedi alle strategie che ho usato per trasformare la mia attività da freelance in un'azienda con un team alle spalle.";

function VideoBox({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-secondary ${className}`}>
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
            video di presentazione orizzontale 16:9, montato da Thomas
          </Ph>
        </div>
      )}
    </div>
  );
}

function FilterTitle({ className = "" }: { className?: string }) {
  return (
    <h2 className={`font-display leading-tight tracking-tight text-foreground ${className}`}>
      Per avere clienti più costanti i contenuti da soli non bastano,{" "}
      <span className={GOLD}>ti serve anche tutto il resto</span>.
    </h2>
  );
}

// Paragrafi del filtro d'apertura.
function FilterBody() {
  return (
    <>
<p><strong>Capiamoci subito.</strong></p>
<p>Tutte inseguono il Reel virale, il gancio magico o la strategia "giusta" che finalmente porterà più clienti (spoiler: l'anno prossimo ce ne sarà un'altra).<br />Poche si fermano a guardare la cosa più ovvia, cioè quello che succede <strong>dopo che una persona ha visto il contenuto</strong>.</p>
<p>Per questo la struttura parte da tre cose.</p>
<p><strong>Un'offerta chiara</strong>, così chi ti trova capisce subito cosa può comprare da te e a che prezzo.</p>
<p><strong>Una strada che porta le persone fino a te</strong>, cioè il percorso di vendita, dal contenuto che vedono oggi all'offerta che magari compreranno fra due mesi.</p>
<p><strong>Un piano per l'anno</strong>, dove decidi quanto vuoi incassare, con quali offerte e in quali mesi proporle.</p>
<p>E per non fare tutto da sola ti serve anche sapere a chi passare un lavoro: il sabato vediamo pure questo.</p>
<p>Di solito funziona così: fai contenuti, arriva un cliente, poi un altro, poi un altro ancora.<br />A un certo punto ti fermi e dici: "E adesso cosa faccio?".<br /><strong>Una struttura piccola non ti fa andare oltre</strong>, perché non riesce ad accogliere altri clienti.<br />Ecco perché conviene costruirla adesso, anche se oggi ne hai pochi.</p>
<p>Senza queste tre cose puoi anche pubblicare tutti i giorni, però alla fine corri dalla mattina alla sera e piano piano ti senti soffocare.<br />E oltre ai soldi ci perdi <strong>la tua vena imprenditoriale</strong>: quando non hai mai tempo né spazio in testa, non riesci più a capire cosa vuoi davvero e come vuoi evolvere.</p>
<p>Se un giorno vorrai far diventare la tua attività un'azienda, quello è il passo dopo.<br />Prima ti serve una base che regga.</p>
<p><strong>Ambiziosa 2027 è l'evento dal vivo di due giorni a Genova in cui lavoriamo proprio su QUESTA parte.</strong></p>
<p>Il sabato ti mostreremo come si costruisce e gli appunti li prenderai sul workbook, perché la domenica ti serviranno subito.</p>
<p>La domenica ci metteremo all'opera al computer, in un laboratorio pratico in gruppo su un progetto preparato dal mio team, che <strong>correggerà tutto quello che costruite</strong>.<br />Un proiettore, le slide e tanto lavoro (tipo università).</p>
<p><strong>È pensato per chi è freelance e ha una visione più grande di quello che fattura oggi.</strong><br />Va bene anche se non hai ancora clienti stabili, perché magari sono pochi o un mese ci sono e quello dopo no.</p>
<p>Che tu sia consulente, coach, make up artist, estetista, insegnante di yoga o architetta, conta di più <strong>dove vuoi arrivare</strong> che quanto fatturi adesso.</p>
<p>Se invece parti da zero, cioè non hai ancora venduto niente, per ora aspetta, perché prima di pensare alla struttura ti servono i primi clienti.</p>
    </>
  );
}

const GUERRIERA = (
  <>
    <strong>La guerriera</strong>, che trova clienti, vende, risponde ai messaggi dal letto e regge
    tutto sulle sue spalle.
  </>
);
const ANGELO = (
  <>
    E <strong>l'angelo</strong>, che vorrebbe vivere bene, avere del tempo per sé e restare se
    stessa mentre il lavoro cresce.
  </>
);

const AFTER_TITLE_0 = "Tutti ti insegnano a fare contenuti.";
const AFTER_TITLE_A = "Qualcuno ti insegna a trovare clienti.";
const AFTER_TITLE_B = (
  <>
    Nessuno, però, ti insegna davvero a{" "}
    <span className={GOLD}>fare l'imprenditrice</span>.
  </>
);

function AfterIntro() {
  return (
    <>
<p>A fare contenuti e a trovare i primi clienti, prima o poi, ci arrivi.<br />Però i clienti che arrivano ogni mese, in modo prevedibile, <strong>non sono una botta di c**o</strong>.</p>
<p>E no, non te li porta nemmeno <strong>il Reel virale</strong>.<br />Lo so che tutti ti dicono di inseguirlo, ma un Reel che fa 300.000 visualizzazioni ti porta qualche follower, un po' di DM e magari un paio di clienti.<br />Poi passa la settimana e sei di nuovo lì a chiederti cosa inventarti per il prossimo.</p>
<p>Di solito, poi, va così: <strong>quando hai clienti smetti di farti vedere</strong>, perché il tempo va tutto a loro.<br />Il lavoro finisce, non c'è nessuno che sta aspettando di iniziare con te e riparti da zero.</p>
<p>Quello che ti manca sono le fondamenta: <strong>offerte chiare, una strada che porta le persone fino a te e un piano per l'anno</strong>.<br />È questa <strong>la STRUTTURA</strong> ed è proprio la parte che nessuno ti insegna.</p>
<p>Ti serve per farti trovare anche mentre stai seguendo le clienti che hai già, per decidere con calma e per avere una vita fuori dal lavoro.<br />Insomma, per portare avanti <strong>la tua ambizione</strong> senza farti schiacciare.</p>
    </>
  );
}

// "Se ti conosco bene, tu adesso sei qui" a sinistra, "Ma speri di arrivare a questo punto, no?" a destra, con una freccia in mezzo.
const PRIMA_DOPO: { ora: React.ReactNode; poi: React.ReactNode }[] = [
  {
    ora: (
      <>
        <strong>I clienti arrivano a ondate</strong>: consegni un lavoro e ricominci a cercare il prossimo cliente, così un mese hai l'agenda piena e quello dopo è vuota.</>
    ),
    poi: (
      <>
        <strong>Sai da dove arrivano i tuoi clienti</strong>, grazie a offerte e a un percorso di vendita che lavorano anche quando non pubblichi.</>
    ),
  },
  {
    ora: (
      <>
        <strong>Fai tutto tu</strong>, dai messaggi alle fatture: se ti fermi una settimana si ferma
        tutto.
      </>
    ),
    poi: (
      <>
        <strong>Sai quali lavori puoi passare a qualcun altro</strong> e hai dei processi che ti permettono di staccare ogni tanto.</>
    ),
  },
  {
    ora: (
      <>
        <strong>Scopri quanto ti resta in tasca</strong> solo quando arriva l'F24.
      </>
    ),
    poi: (
      <>
        <strong>Hai un previsionale</strong>: sai quanto pagherai, quando e quanto ti resta per
        crescere.
      </>
    ),
  },
];

function FrecciaOro({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#282828] ${className}`}
      style={{ backgroundImage: "var(--gradient-gold)" }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 max-md:rotate-90" fill="none">
        <path
          d="M5 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

const ETICHETTA_ORA = "Se ti conosco bene, tu adesso sei qui";
const ETICHETTA_POI = "Ma speri di arrivare a questo punto, no?";

function PrimaDopo() {
  const etichetta = "font-condensed text-xs uppercase tracking-[0.2em] sm:text-sm";
  return (
    <div className="mt-12 mb-16">
      {/* Titoletti delle due colonne (da telefono stanno dentro ogni riquadro) */}
      <div className="hidden grid-cols-[1fr_2.75rem_1fr] gap-5 md:grid">
        <p className={`${etichetta} text-foreground/55`}>{ETICHETTA_ORA}</p>
        <span />
        <p className={`${etichetta} text-[var(--gold-text)]`}>{ETICHETTA_POI}</p>
      </div>
      <ol className="mt-4 space-y-8 md:space-y-5">
        {PRIMA_DOPO.map((r, i) => (
          <li key={i} className="grid items-center gap-3 md:grid-cols-[1fr_2.75rem_1fr] md:gap-5">
            <div className="h-full rounded-3xl bg-card p-6 text-[15px] leading-relaxed text-foreground/75 sm:text-[17px] [&_strong]:text-foreground">
              <p className={`${etichetta} mb-2 text-foreground/55 md:hidden`}>{ETICHETTA_ORA}</p>
              {r.ora}
            </div>
            <FrecciaOro className="mx-auto" />
            <div className="h-full rounded-3xl bg-background p-6 text-[15px] leading-relaxed text-foreground ring-2 ring-primary/60 sm:text-[17px]">
              <p className={`${etichetta} mb-2 text-[var(--gold-text)] md:hidden`}>
                {ETICHETTA_POI}
              </p>
              {r.poi}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AfterStoryStart() {
  return (
    <>
      <p>Io l'ho scoperto nel modo peggiore.</p>
      <p>
        Ero uscita dal forfettario senza nessun tipo di previsionale e da due anni lavoravo in
        regime ordinario.
      </p>
      <p>
        Era giugno quando ho aperto l'email e ho trovato <strong>un F24 da 51 mila euro</strong>.
      </p>
    </>
  );
}

function AfterStoryDad() {
  return (
    <>
      <p>Avevo appena comprato casa e di lì a un mese avrei dovuto aprire la mia società.</p>
      <p>Ho chiamato mio padre e gli ho detto: "Pa', perfetto, io posso mollare tutto."</p>
      <p>
        Poi gli ho spiegato perché: "Sto lavorando da due anni per lo Stato, perché{" "}
        <strong>ho il 62% di tasse</strong>."
      </p>
    </>
  );
}

function AfterStoryEnd() {
  return (
    <>
      <p>Il lavoro c'era, quindi.</p>
      <p>
        <strong>Mi mancava la struttura</strong> che mi dicesse quanto avrei pagato, quando e cosa
        mi sarebbe rimasto in tasca.
      </p>
      <AfterClose />
    </>
  );
}

// Chiusura della sezione senza la storia dell'F24.
function AfterClose() {
  return (
    <>
<p>Quindi, se oggi corri tutto il giorno e a fine mese speri che arrivino clienti, <strong>non è colpa tua</strong>.<br />Se sei arrivata fin qui con dei clienti, anche pochi, la bravura l'hai già dimostrata.<br />Ti manca solo la struttura (e quella, tranquilla, si impara).</p>
<p><strong>Ad Ambiziosa 2027 vedi come si costruisce, un pezzo alla volta</strong>: cosa vendere, come farti trovare, come accompagnare le persone fino all'acquisto e quanto vuoi incassare nell'anno.</p>
<p>Il sabato ti faccio vedere il sistema che uso io ogni giorno.<br />La domenica lo provi con il tuo gruppo, su un progetto che il mio team ha preparato prima.<br />Intanto il team passa tra i tavoli e corregge il lavoro di ogni gruppo.</p>
    </>
  );
}


// Due schemi a raggiera: la persona al centro e intorno le cose a cui pensa.
// I pensieri che girano in testa quando fai tutto da sola, detti come li penseresti tu.
const PENSIERI_FREELANCE = [
  "Il post di domani non l'ho ancora fatto",
  "E se questo mese non arriva nessuno?",
  "Ho 30 DM a cui rispondere",
  "Le fatture le faccio stanotte",
  "Se mi ammalo si ferma tutto",
  "Quanto mi toccherà pagare di tasse?",
  "Il Reel che deve andare virale",
];
const TILT_PENSIERI = [-4, 3, -2, 5, -5, 2, -3];
const PENSIERI_AZIENDA = [
  "Le offerte che lavorano insieme",
  "I lanci da fare durante l'anno",
  "Il percorso che porta clienti",
  "Le ads che lo alimentano",
  "Le tasse da mettere da parte",
  "Il previsionale",
  "A chi passare un lavoro",
  "I processi per non fare tutto tu",
  "I numeri e i margini",
  "Dove vuoi essere fra tre anni",
  "Come seguire le clienti",
  "Collaborazioni e partner",
];

function Raggiera({ voci, oro }: { voci: string[]; oro: boolean }) {
  const punti = voci.map((v, i) => {
    const a = (-90 + (360 / voci.length) * i) * (Math.PI / 180);
    // Quando i pensieri sono tanti stanno più stretti attorno a te, quasi addosso.
    const r = oro ? 36 : 34 + (i % 2) * 2;
    return { v, i, x: 50 + r * Math.cos(a), y: 50 + (r + 2) * Math.sin(a) };
  });
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        {punti.map((p) => (
          <line
            key={p.v}
            x1="50"
            y1="50"
            x2={p.x}
            y2={p.y}
            stroke={oro ? "var(--gold-text)" : "currentColor"}
            strokeOpacity={oro ? 0.7 : 0.25}
            strokeWidth="0.5"
            strokeDasharray={oro ? undefined : "1 1.2"}
          />
        ))}
      </svg>
      <span
        className={`absolute left-1/2 top-1/2 flex h-14 w-14 items-center justify-center rounded-full font-condensed text-xs uppercase tracking-[0.15em] sm:h-16 sm:w-16 ${oro ? "text-[#282828]" : "bg-[#dcd8d1] text-foreground/70"}`}
        style={{
          translate: "-50% -50%",
          backgroundImage: oro ? "var(--gradient-gold)" : undefined,
        }}
      >
        Tu
      </span>
      <ul>
        {punti.map((p) => (
          <li
            key={p.v}
            className={`absolute w-max max-w-[7.5rem] rounded-2xl px-3 py-1.5 text-center text-[11px] leading-tight sm:max-w-[9.5rem] sm:text-sm ${oro ? "bg-background font-semibold text-foreground ring-2 ring-primary/60" : "animate-ansia bg-card text-foreground/75 shadow-sm ring-1 ring-foreground/10"}`}
            style={
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                translate: "-50% -50%",
                "--tilt": oro ? undefined : `${TILT_PENSIERI[p.i % TILT_PENSIERI.length]}deg`,
                animationDelay: oro ? undefined : `${(p.i * 0.37) % 2.4}s`,
              } as React.CSSProperties
            }
          >
            {p.v}
          </li>
        ))}
      </ul>
    </div>
  );
}


// Schema dell'azienda: tante voci, metà a sinistra e metà a destra del puntino.
function MappaAzienda({ voci }: { voci: string[] }) {
  const meta = Math.ceil(voci.length / 2);
  const colonne = [voci.slice(0, meta), voci.slice(meta)];
  const y = (i: number, n: number) => 100 * ((i + 0.5) / n);
  return (
    <div className="relative mx-auto h-[30rem] w-full max-w-[34rem] sm:h-[26rem]">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {colonne.map((col, c) =>
          col.map((v, i) => (
            <line
              key={v}
              x1="50"
              y1="50"
              x2={c === 0 ? 38 : 62}
              y2={y(i, col.length)}
              stroke="var(--gold-text)"
              strokeOpacity={0.7}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          )),
        )}
      </svg>
      <span
        className="absolute left-1/2 top-1/2 flex h-14 w-14 items-center justify-center rounded-full font-condensed text-xs uppercase tracking-[0.15em] text-[#282828] sm:h-16 sm:w-16"
        style={{ translate: "-50% -50%", backgroundImage: "var(--gradient-gold)" }}
      >
        Tu
      </span>
      {colonne.map((col, c) => (
        <ul key={c}>
          {col.map((v, i) => (
            <li
              key={v}
              className="absolute w-[38%] rounded-2xl bg-background px-2.5 py-1.5 text-center text-[11px] font-semibold leading-tight text-foreground ring-2 ring-primary/60 sm:px-3 sm:text-sm"
              style={{
                [c === 0 ? "left" : "right"]: 0,
                top: `${y(i, col.length)}%`,
                translate: "0 -50%",
              }}
            >
              {v}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

// Il passaggio dal forfettario all'azienda, su una cartolina come quella dello speed date:
// a sinistra il messaggio, a destra le righe "dell'indirizzo".
function Forfettario() {
  const testo = "text-[15px] leading-relaxed text-[#282828]/85 sm:text-base";
  return (
    <div className="relative mx-auto mt-16 max-w-5xl rounded-md bg-[#fbfaf6] p-6 shadow-2xl sm:p-10 md:-rotate-1">
      <div className="grid gap-8 md:grid-cols-[1.35fr_1fr] md:gap-0">
        <div className="md:border-r md:border-[#282828]/15 md:pr-10">
          <div>
            <p className="font-condensed text-xs uppercase tracking-[0.2em] text-[#9a7634]">
              Se sei in regime forfettario
            </p>
            <p className="mt-3 font-display text-2xl leading-snug text-[#282828] sm:text-3xl">
              Sei in forfettario? Allora c'è una cosa che devi sapere prima di crescere
            </p>
          </div>
          <div className="mt-5 space-y-4">
            <p className={testo}>
              Il forfettario è comodissimo, non te lo nego: hai pochi adempimenti e per un po' va
              benissimo così.
            </p>
            <p className={testo}>
              Il problema è che ha <strong>un tetto di 85.000 €</strong>.<br />E se hai l'ambizione di
              far crescere la tua attività, prima o poi quel tetto lo tocchi.
            </p>
            <p className={testo}>
              Quando lo superi, però, non puoi metterti lì a costruire la struttura con calma.<br /><strong>Le offerte, il percorso di vendita, i lanci, le sponsorizzate e le persone che ti aiutano devono essere già pronti e rodati</strong>, sennò ti ritrovi con più tasse da pagare e un'attività che è ancora tutta sulle tue spalle (e lì sì che diventa un bel casino).</p>
            <p className={testo}>Fidati, non è il momento in cui vuoi improvvisare.</p>
          </div>
        </div>
        <div className="md:pl-10 md:pt-16">
          {[
            <>
              <span className="font-semibold">Finché sei sotto gli 85.000 €</span> · il forfettario
              va benissimo, goditelo
            </>,
            <>
              <span className="font-semibold">Quando inizi ad avvicinarti</span> · offerte e percorso di vendita devono già esserci
            </>,
            <>
              <span className="font-semibold">Quando lo superi</span> · devono già essere rodati
            </>,
          ].map((riga, i) => (
            <p
              key={i}
              className="border-b border-[#282828]/25 py-3 text-[15px] leading-relaxed text-[#282828] sm:text-base"
            >
              {riga}
            </p>
          ))}
          <p className={`mt-6 ${testo}`}>
            Per questo ad Ambiziosa ne parliamo adesso, anche se a quel tetto magari ti manca ancora tanto: <strong>le stesse cose che ti aiutano a trovare clienti oggi ti serviranno quando ci arrivi</strong>.
          </p>
          <p className={`mt-4 ${testo}`}>
            E il sabato Matteo, il nostro commercialista, ti spiega per bene{" "}
            <strong>cosa succede con le tasse quando esci dal forfettario</strong> e quanto ti resta
            davvero in tasca.
          </p>
        </div>
      </div>
    </div>
  );
}

function SchemiFreelanceAzienda() {
  const etichetta = "font-condensed text-xs uppercase tracking-[0.2em] sm:text-sm";
  return (
    <div className="mt-16 grid gap-12 sm:mt-24 md:grid-cols-2 md:gap-8">
      <figure>
        <figcaption className="text-center">
          <p className={`${etichetta} text-foreground/55`}>Oggi, da sola</p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/70 sm:text-[17px]">
            Fai tutto tu e ogni cosa ti pesa addosso, anche quando chiudi il computer.
          </p>
        </figcaption>
        <div className="mt-6">
          <Raggiera voci={PENSIERI_FREELANCE} oro={false} />
        </div>
      </figure>
      <figure>
        <figcaption className="text-center">
          <p className={`${etichetta} text-[var(--gold-text)]`}>
            Quando hai una struttura
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground sm:text-[17px]">
            Eh, le cose cambiano: c'è tanto altro a cui pensare, ma ogni cosa ha il suo posto e non la porti più tutta sulle tue spalle.
          </p>
        </figcaption>
        <div className="mt-6">
          <MappaAzienda voci={PENSIERI_AZIENDA} />
        </div>
      </figure>
    </div>
  );
}

// Dal basso verso l'alto: il primo è il gradino di cui parlano tutti.
const STAIRS_UP = [
  "Contenuti, ganci, script e prime offerte",
  "I funnel di vendita",
  "Le ads",
  "Il previsionale",
  "Il team",
  "La visione della tua azienda",
];

// Chi parla in ogni tappa: cerchietto con la foto (o le iniziali finché manca) e ruolo.
type Relatore = { nome: string; ruolo: string; foto?: string };
const R_CARLOTTA: Relatore = { nome: "Carlotta Sgarra", ruolo: "Fondatrice", foto: avatarCarlotta };
const R_SHARON: Relatore = { nome: "Sharon Convertino", ruolo: "Contenuti e organico", foto: avatarSharon };
const R_VITO: Relatore = { nome: "Vito Longo", ruolo: "Ads", foto: fotoVito };
const R_MATTEO: Relatore = { nome: "Matteo Pesce", ruolo: "Commercialista", foto: fotoMatteo };
const R_ANDREA: Relatore = { nome: "Andrea Bonomo", ruolo: "Percorso di vendita e lanci", foto: fotoAndrea };
const RELATORI_TAPPE: Relatore[][] = [
  [R_CARLOTTA, R_SHARON, R_VITO],
  [R_MATTEO],
  [R_CARLOTTA, R_ANDREA, R_VITO],
  [R_CARLOTTA],
];

// Le domande vere (dal questionario di chi si è iscritta) scritte a mano su una pagina di quaderno,
// come gli appunti che prenderà sul workbook.
function DomandeTappa({ domande }: { domande: string[] }) {
  const riga = 2.25; // rem, altezza di una riga del quaderno
  return (
    <div className="mt-8 max-w-3xl -rotate-[0.6deg]">
      <div
        className="relative overflow-hidden rounded-sm bg-[#fbfaf6] py-5 pl-14 pr-5 shadow-xl sm:pl-20 sm:pr-8"
        style={{
          backgroundImage: `linear-gradient(to right, transparent 2.6rem, #e8a0a0 2.6rem, #e8a0a0 calc(2.6rem + 1.5px), transparent calc(2.6rem + 1.5px)), repeating-linear-gradient(to bottom, transparent 0, transparent calc(${riga}rem - 1px), #c9d6e6 calc(${riga}rem - 1px), #c9d6e6 ${riga}rem)`,
          backgroundPosition: "0 0, 0 0.95rem",
        }}
      >
        {/* Buchi del quaderno ad anelli */}
        <div className="absolute inset-y-0 left-3 flex flex-col justify-around py-3" aria-hidden>
          {[0, 1, 2].map((k) => (
            <span key={k} className="h-3.5 w-3.5 rounded-full bg-[#d9d4ca] shadow-inner" />
          ))}
        </div>
        <p
          className="text-[1.65rem] leading-none text-[#9a7634]"
          style={{ fontFamily: "'Caveat', cursive", lineHeight: `${riga}rem` }}
        >
          Le domande a cui rispondiamo:
        </p>
        <ul>
          {domande.map((d) => (
            <li
              key={d}
              className="flex gap-2 text-[1.45rem] text-[#2b3a55] sm:text-[1.6rem]"
              style={{ fontFamily: "'Caveat', cursive", lineHeight: `${riga}rem` }}
            >
              <span className="shrink-0 text-[#9a7634]">→</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RelatoriTappa({ relatori, dark }: { relatori: Relatore[]; dark: boolean }) {
  if (relatori.length === 0) return null;
  return (
    <div
      className={`mt-8 max-w-3xl rounded-2xl p-5 sm:p-6 ${dark ? "bg-ink/10" : "bg-background ring-1 ring-foreground/10"}`}
    >
      <p
        className={`font-condensed text-xs uppercase tracking-[0.2em] ${dark ? "text-primary" : GOLD}`}
      >
        Sul palco
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-4">
        {relatori.map((r) => (
          <li key={r.nome} className="flex items-center gap-3">
            {r.foto ? (
              <img
                src={r.foto}
                alt=""
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-primary/60"
                loading="lazy"
              />
            ) : (
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-condensed text-sm uppercase tracking-wider ring-2 ring-primary/60 ${dark ? "bg-ink/15 text-ink" : "bg-card text-foreground/70"}`}
                aria-hidden
              >
                {r.nome
                  .split(" ")
                  .map((x) => x[0])
                  .join("")}
              </span>
            )}
            <span className="leading-tight">
              <span className={`block font-semibold ${dark ? "text-ink" : "text-foreground"}`}>
                {r.nome}
              </span>
              <span
                className={`block text-sm ${dark ? "text-ink/65" : "text-foreground/60"}`}
              >
                {r.ruolo}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STAGES: { title: string; body: React.ReactNode; close?: string; domande: string[] }[] = [
  {
    title: "Identità, contenuti e ads per far arrivare persone nuove",
    body: (
      <>
        <p>Si parte da te e da come ti racconti.</p>
        <p>
          Ti racconterò com'è stato passare da freelance ad azienda senza perdere me stessa, un
          passaggio che per me è stato molto difficile.
        </p>
        <p>
          Poi Sharon ti mostrerà dal vivo come si costruisce una strategia di contenuti tua per
          crescere in organico, cioè senza pagare la pubblicità, con un metodo che potrai rifare da
          sola ogni volta che ti servirà.
        </p>
        <p>
          Vedremo anche <strong>come farti riconoscere nel tuo settore</strong>, pure quando sembra che tutte facciano la stessa identica cosa.
        </p>
        <p>Subito dopo Vito ti spiegherà come far arrivare persone nuove con le ads.</p>
        <p><strong>Eh sì, si parte proprio da te, perché quello che costruisci poi te lo porti dietro tutti i giorni.</strong></p>
      </>
    ),
    domande: [
      "Come porto i clienti dai social?",
      "Come converto i follower in clienti?",
      "Come faccio a farmi distinguere nel mio campo?",
      "Cosa racconto di me senza sembrare uguale a tutte le altre?",
      "Quanto devo investire in ads all'inizio per vedere qualcosa?",
    ],
  },
  {
    title: "Quando passare a società e quanto pagherai di tasse",
    body: (
      <>
        <p>Prima di pranzo sale sul palco il commercialista Matteo Pesce.</p>
        <p>
          Ti spiegherà quando conviene passare da freelance a società, cosa cambia e quanto si paga
          di tasse (so che è un argomento noioso, ma è il pezzo che a me nessuno aveva raccontato).
        </p>
        <p>
          Ti dirà anche <strong>quanto ti resta davvero in tasca</strong> se passi a società, così
          fai due conti con calma e capisci se per te è il momento giusto.
        </p>
      </>
    ),
    close: "Fidati, è l'intervento che ti farà tirare un bel sospiro di sollievo.",
    domande: [
      "Sono forfettaria: cosa succede quando supero il tetto?",
      "Quando mi conviene aprire una società?",
      "Su 100 euro che incasso, quanti me ne restano davvero?",
    ],
  },
  {
    title: "Le offerte, il percorso di vendita e i lanci della tua attività",
    body: (
      <>
<p>Magari questo mese i clienti li hai, ma sei sicura di trovarli anche fra due mesi?</p>
<p>Nel pomeriggio ti farò vedere cosa cambia fra vendere una cosa sola e avere un sistema di offerte.<br />All'inizio ti basta un'offerta, una call e via, però se quella rallenta si svuota il mese.</p>
<p>Per questo ti servono <strong>più offerte che girano insieme</strong>: una più accessibile che porta da te persone nuove (ed è anche il modo per farti provare da chi ancora non si fida), una intermedia e una più importante.</p>
<p>Poi Andrea ti porterà il percorso di vendita e i lanci: come accompagni una persona dal tuo profilo all'acquisto e come organizzi l'apertura delle vendite di una tua offerta.</p>
<p>Infine Vito tornerà sul palco per collegare le ads a quel percorso.</p>
<p>Uscirai sapendo <strong>come si imposta un sistema di offerte e da dove si fanno arrivare i clienti dei mesi dopo</strong>, invece di sperarci.</p>
      </>
    ),
    close: "Qua vedi come si costruisce quello che ti porta clienti, perché un anno di lavoro non lo puoi affidare alla fortuna.",
    domande: [
      "Come trovo clienti costanti, invece di dover ricominciare a cercarli ogni mese?",
      "Come trasmetto fiducia in un settore che pensa di sapere già tutto?",
      "Cosa mi manca per avere più numeri?",
      "Quante offerte mi servono e a che prezzo le metto?",
      "Quanti lanci posso fare in un anno senza stancare chi mi segue?",
    ],
  },
  {
    title: "Come costruire il team e fare il previsionale del 2027",
    body: (
      <>
<p>Per chiudere il sabato ti farò vedere come si costruisce un team, anche se oggi lavori da sola: a chi passare una parte del lavoro, quanto chiedere e come tenerlo organizzato (e di errori, credimi, ne ho fatti parecchi).</p>
<p>Poi faremo il previsionale: <strong>come si decide quanto vuoi fatturare nel 2027, con quali offerte e dove vuoi portare la tua attività</strong>.</p>
      </>
    ),
    close: "Ed è qui che capirai da dove cominciare per non fare più tutto da sola.",
    domande: [
      "Come costruisco un team di persone di cui mi posso fidare?",
      "La mia attività può reggersi sulle sue gambe o è solo una passione costosa?",
      "Riuscirò a investire su di me al 100%?",
      "A chi passo il primo pezzo di lavoro e quanto la pago?",
      "Come decido quanto voglio fatturare nel 2027 senza tirare a caso?",
    ],
  },
];

function BuildTitle({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <h2
      className={`font-display leading-tight tracking-tight ${dark ? "text-ink" : "text-foreground"} ${className}`}
    >
      Guardiamo un po' il <span className={dark ? "text-primary" : GOLD}>programma di sabato</span>{" "}
      di Ambiziosa 2027?
    </h2>
  );
}

// Finta fine dell'hero sopra le varianti del video, per vedere il passaggio tra le due sezioni.
function HeroTail({ dark = true }: { dark?: boolean }) {
  return (
    <div
      className={`px-5 py-4 ${dark ? "bg-secondary text-ink/50" : "bg-background text-foreground/45"}`}
    >
      <p className="mx-auto max-w-6xl font-condensed text-[10px] uppercase tracking-[0.25em]">
        fine dell'hero
      </p>
    </div>
  );
}

/* ================================================================ 1. Header */

function HeaderA() {
  return (
    <div className="bg-background">
      <div className="sticky top-0 z-10 border-b-2 border-primary bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-display text-lg leading-none text-foreground sm:text-2xl">
              Ambiziosa <span className={GOLD}>2027</span>
            </p>
            <p className="mt-1 font-condensed text-[10px] uppercase tracking-[0.18em] text-foreground/60 sm:text-xs">
              Sabato 6 e domenica 7 febbraio 2027 · Genova
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href="#domande"
              className="hidden font-condensed text-xs uppercase tracking-[0.16em] text-foreground underline decoration-primary decoration-2 underline-offset-4 md:inline"
            >
              Hai una domanda?
            </a>
            <GoldButton className="!px-4 !py-2.5 !text-[11px] sm:!px-8 sm:!text-sm">
              Prenota il tuo biglietto
            </GoldButton>
          </div>
        </div>
        <div className="overflow-hidden bg-secondary py-1.5">
          <p className="whitespace-nowrap text-center font-condensed text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs">
            {EARLY}
          </p>
        </div>
      </div>
      <div className="relative h-56 px-5 py-8">
        <a
          href="#domande"
          aria-label="Hai una domanda?"
          className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary bg-background font-display text-xl text-foreground shadow-lg md:hidden"
        >
          ?
        </a>
      </div>
    </div>
  );
}

function HeaderB() {
  return (
    <div className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-foreground/55">
          In cima alla pagina
        </p>
      </div>
      <div className="flex items-center justify-between px-4 pb-6 sm:px-6">
        <p className="font-display text-xl text-foreground sm:text-2xl">
          Ambiziosa <span className={GOLD}>2027</span>
        </p>
        <p className="font-condensed text-[11px] uppercase tracking-[0.18em] text-foreground/70">
          6·7 feb · Genova
        </p>
      </div>
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-foreground/55">
          Dopo l'hero: la barra si sposta in basso
        </p>
      </div>
      <div className="relative h-40">
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-secondary p-2 shadow-2xl sm:inset-x-auto sm:left-1/2 sm:w-[640px] sm:-translate-x-1/2">
          <div className="flex items-center gap-2">
            <a
              href="#domande"
              aria-label="Hai una domanda?"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/20 font-display text-lg text-ink"
            >
              ?
            </a>
            <p className="min-w-0 flex-1 font-condensed text-[10px] uppercase leading-tight tracking-[0.12em] text-ink/80 sm:text-xs">
              Prezzo di gennaio fino al 31 gennaio
            </p>
            <GoldButton className="!px-4 !py-3 !text-[11px] sm:!px-6 sm:!text-xs">
              Prenota
            </GoldButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================ 2. Hero */

function HeroA() {
  return (
    <section className="bg-background px-5 pb-16 pt-12 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <Eyebrow>Da freelance ad azienda</Eyebrow>
          <HeroTitle className="mt-5 text-[2.3rem] leading-[1.08] sm:text-7xl" />
        </Appear>
        <Appear className="relative mt-10">
          <img
            src={carlottaStage}
            alt="Carlotta sul palco durante Ambiziosa"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[60%_30%] sm:aspect-[21/8]"
          />
          <div
            className="absolute -bottom-8 right-4 flex h-28 w-28 flex-col items-center justify-center rounded-full text-center text-[#282828] shadow-xl sm:-bottom-10 sm:right-10 sm:h-40 sm:w-40"
            style={{ backgroundImage: "var(--gradient-gold)" }}
          >
            <span className="font-condensed text-3xl font-semibold leading-none sm:text-5xl">
              6·7
            </span>
            <span className="mt-1 font-condensed text-[10px] uppercase tracking-[0.2em] sm:text-xs">
              Febbraio 2027
            </span>
            <span className="font-condensed text-[10px] uppercase tracking-[0.2em] sm:text-xs">
              Genova
            </span>
          </div>
        </Appear>
        <div className="mt-16 grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <Appear>
            <p className="text-[16px] leading-relaxed text-foreground/85 sm:text-[19px]">
              {HERO_SUB_1}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground/70 sm:text-[17px]">
              {HERO_SUB_2}
            </p>
          </Appear>
          <Appear className="md:pt-2">
            <BookCta align="left" />
          </Appear>
        </div>
      </div>
    </section>
  );
}

function HeroB() {
  return (
    <section className="grid bg-background md:min-h-[44rem] md:grid-cols-2">
      <div className="relative min-h-[26rem] md:min-h-0">
        <img
          src={carlottaPointing}
          alt="Carlotta durante Ambiziosa"
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />
      </div>
      <div className="flex items-center px-5 py-14 sm:px-12 md:py-20">
        <div className="max-w-xl">
          <Appear>
            <div className="flex items-stretch gap-4">
              <div className="rounded-2xl bg-secondary px-4 py-3 text-center text-ink">
                <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-primary">
                  Feb 2027
                </p>
                <p className="font-condensed text-4xl font-semibold leading-none">06</p>
                <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-ink/70">
                  sabato
                </p>
              </div>
              <div className="rounded-2xl bg-secondary px-4 py-3 text-center text-ink">
                <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-primary">
                  Feb 2027
                </p>
                <p className="font-condensed text-4xl font-semibold leading-none">07</p>
                <p className="font-condensed text-[10px] uppercase tracking-[0.2em] text-ink/70">
                  domenica
                </p>
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-condensed text-xs uppercase tracking-[0.2em] text-foreground/60">
                  Dove
                </p>
                <p className="font-display text-2xl text-foreground">Genova</p>
              </div>
            </div>
            <Eyebrow className="mt-8">Da freelance ad azienda</Eyebrow>
            <HeroTitle className="mt-4 text-[2.1rem] leading-[1.1] sm:text-5xl" />
            <p className="mt-6 text-[16px] sm:text-[18px] leading-relaxed text-foreground/85">
              {HERO_SUB_1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-foreground/70">{HERO_SUB_2}</p>
          </Appear>
          <Appear className="mt-8">
            <BookCta align="left" />
          </Appear>
        </div>
      </div>
    </section>
  );
}

function HeroC() {
  return (
    <section className="bg-secondary px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/50">
        <div className="grid md:grid-cols-[1fr_0.8fr]">
          <div className="order-2 px-5 py-12 sm:px-10 sm:py-16 md:order-1">
            <Appear>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-ink/20 pb-4 font-condensed text-xs uppercase tracking-[0.2em] text-ink/75">
                <span className="text-primary">Da freelance ad azienda</span>
                <span>Sabato 6 e domenica 7 febbraio 2027</span>
                <span>Genova</span>
              </div>
              <HeroTitle dark className="mt-8 text-[2.1rem] leading-[1.1] sm:text-6xl" />
              <p className="mt-6 text-[16px] sm:text-[18px] leading-relaxed text-ink/90">
                {HERO_SUB_1}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/70">{HERO_SUB_2}</p>
            </Appear>
            <Appear className="mt-8">
              <BookCta dark align="left" />
            </Appear>
          </div>
          <div className="relative order-1 min-h-[20rem] md:order-2 md:min-h-full">
            <img
              src={carlottaStage}
              alt="Carlotta sul palco durante Ambiziosa"
              className="absolute inset-0 h-full w-full object-cover object-[60%_30%] md:rounded-l-[2rem]"
            />
            <p className="absolute bottom-4 left-4 right-4 font-condensed text-[10px] uppercase tracking-[0.25em] text-ink [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
              100 posti in tutto
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 3. Video */

function VideoA() {
  return (
    <>
      <HeroTail />
      <section className="relative bg-background">
        <div className="absolute inset-x-0 top-0 h-40 bg-secondary sm:h-56" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 sm:pb-16">
          <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr] md:items-end md:gap-12">
            <Appear className="pt-6 md:order-2 md:pt-12">
              <VideoBox className="rounded-3xl shadow-2xl ring-4 ring-primary/60" />
            </Appear>
            <Appear className="md:order-1 md:pb-6">
              <h2 className="font-display max-md:mt-2 text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
                Prima di tutto, <span className={GOLD}>guarda questo video</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/80 sm:text-[17px]">
                Ti racconto cosa faremo a Genova e perché ho deciso di farlo così.
              </p>
            </Appear>
          </div>
        </div>
      </section>
    </>
  );
}

function VideoB() {
  return (
    <>
      <HeroTail dark={false} />
      <section className="bg-secondary py-12 sm:py-16">
        <Appear className="px-5">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
              Prima di tutto, <span className="text-primary">guarda questo video</span>.
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-ink/75 md:text-right">
              Ti racconto cosa faremo a Genova e perché ho deciso di farlo così.
            </p>
          </div>
        </Appear>
        <Appear className="mt-8 sm:mt-12 sm:px-5">
          <div className="mx-auto max-w-6xl">
            <div className="border-y-2 border-primary sm:rounded-[2rem] sm:border-2 sm:p-2">
              <VideoBox className="sm:rounded-[1.6rem]" />
            </div>
          </div>
        </Appear>
      </section>
    </>
  );
}

/* ================================================================ 4. Filtro d'apertura */

export function FilterA() {
  const strip = [
    { src: proof2, alt: "Partecipanti all'edizione 2026 di Ambiziosa" },
    { src: proof11, alt: "Una partecipante prende appunti ad Ambiziosa 2026" },
    { src: proof4, alt: "La sala di Ambiziosa 2026" },
    { src: proof13, alt: "Partecipanti in ascolto ad Ambiziosa 2026" },
  ];
  return (
    <section className="bg-background pb-14 pt-8 sm:pb-20 sm:pt-12">
      <div className="mx-auto max-w-6xl px-5">
        <Appear>
          <FilterTitle className="text-3xl sm:text-5xl" />
        </Appear>
        <Appear
          className={`mt-10 gap-12 space-y-5 md:columns-2 [&>p]:break-inside-avoid ${P_LIGHT}`}
        >
          <FilterBody />
        </Appear>
      </div>
      <Appear className="mt-14">
        <div className="flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:gap-4 md:justify-center">
          {strip.map((p) => (
            <img
              key={p.alt}
              src={p.src}
              alt={p.alt}
              className="h-48 w-auto shrink-0 snap-start rounded-2xl object-cover sm:h-64"
              loading="lazy"
            />
          ))}
        </div>
      </Appear>
      <Appear className="mt-12 px-5">
        <BookCta />
      </Appear>
      {/* Blocco "dentro ogni imprenditrice ci sono due parti" tolto il 03/12 su richiesta di Andrea. */}
    </section>
  );
}

function FilterB() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative md:min-h-[40rem]">
          <Appear className="md:absolute md:left-0 md:top-0 md:w-[58%]">
            <img
              src={proof2}
              alt="Partecipanti all'edizione 2026 di Ambiziosa"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover md:aspect-[4/5]"
              loading="lazy"
            />
          </Appear>
          <Appear className="relative -mt-16 ml-4 md:ml-[42%] md:mt-24">
            <div className="rounded-[2rem] bg-card p-6 shadow-2xl sm:p-10">
              <FilterTitle className="text-3xl sm:text-5xl" />
              <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
                <FilterBody />
              </div>
            </div>
          </Appear>
        </div>
      </div>
      <Appear className="mt-16">
        <div className="grid md:grid-cols-2">
          <div className="bg-secondary px-5 py-12 sm:px-12 md:py-16">
            <p className="font-condensed text-xs uppercase tracking-[0.25em] text-primary">
              Ah, dentro ogni imprenditrice ci sono due parti.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink/80 [&_strong]:font-display [&_strong]:text-3xl [&_strong]:font-normal [&_strong]:text-ink">
              {GUERRIERA}
            </p>
          </div>
          <div className="bg-card px-5 py-12 sm:px-12 md:py-16">
            <p className="text-lg leading-relaxed text-foreground/80 md:mt-10 [&_strong]:font-display [&_strong]:text-3xl [&_strong]:font-normal [&_strong]:text-[var(--gold-text)]">
              {ANGELO}
            </p>
          </div>
        </div>
        <div className="px-5 pt-10 text-center">
          <p className="text-[16px] sm:text-[18px] text-foreground">
            Ora, scommetto che oggi in te lavora SOLO la guerriera.
          </p>
          <p className="mt-2 italic text-foreground/70">Ne riparliamo più giù, promesso.</p>
        </div>
      </Appear>
    </section>
  );
}

/* ================================================================ 5. Tutti ti insegnano */

// Scala vera: gradini che salgono da sinistra a destra (da computer), dal basso in alto (da telefono).
function StepsRising() {
  return (
    <figure aria-label="La scala da freelance ad azienda" className="my-12">
      {/* Computer: gradini in orizzontale */}
      <div className="hidden items-end gap-1.5 md:flex">
        {STAIRS_UP.map((label, i) => (
          <div key={label} className="flex flex-1 flex-col items-stretch">
            {i === 1 ? (
              <p className="mb-2 font-condensed text-[10px] uppercase leading-tight tracking-[0.15em] text-foreground/70">
                Qui si fermano quasi tutte
              </p>
            ) : null}
            <div
              className={`flex items-start rounded-t-xl p-3 font-condensed text-xs font-semibold uppercase leading-tight tracking-[0.12em] ${
                i === 0 ? "bg-secondary text-ink" : "text-[#282828]"
              } ${i === 1 ? "border-l-4 border-dashed border-foreground" : ""}`}
              style={{
                height: `${5 + i * 2.6}rem`,
                backgroundImage: i === 0 ? undefined : "var(--gradient-gold)",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      {/* Telefono: gradini che rientrano salendo */}
      <div className="flex flex-col-reverse gap-1.5 md:hidden">
        {STAIRS_UP.map((label, i) => (
          <div key={label}>
            <div
              className={`rounded-xl px-3 py-2.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.12em] ${
                i === 0 ? "bg-secondary text-ink" : "text-[#282828]"
              }`}
              style={{
                marginLeft: `${i * 6}%`,
                backgroundImage: i === 0 ? undefined : "var(--gradient-gold)",
              }}
            >
              {label}
            </div>
            {i === 1 ? (
              <p className="mt-2 border-t-2 border-dashed border-foreground pt-1 text-center font-condensed text-[10px] uppercase tracking-[0.15em] text-foreground/70">
                Qui si fermano quasi tutte
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </figure>
  );
}

export function AfterA() {
  return (
    <section className="bg-background px-5 pt-14 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-5xl text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-6xl">
            <span className="block text-foreground/30">{AFTER_TITLE_0}</span>
            <span className="block text-foreground/45">{AFTER_TITLE_A}</span>
            <span className="block">{AFTER_TITLE_B}</span>
          </h2>
        </Appear>
        <Appear className={`mx-auto mt-10 max-w-3xl space-y-5 text-left ${P_LIGHT}`}>
          <AfterIntro />
        </Appear>
        <Appear>
          <PrimaDopo />
        </Appear>
        {/* Storia dell'F24 (AfterStoryStart, AfterStoryDad e AfterStoryEnd) tolta il 03/12: Andrea la rivede.
            Per rimetterla basta sostituire AfterClose con quei tre blocchi. */}
        <Appear className={`mx-auto max-w-3xl space-y-5 text-left ${P_LIGHT}`}>
          <AfterClose />
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
        <Appear>
          <Forfettario />
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
        <Appear>
          <SchemiFreelanceAzienda />
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

function AfterB() {
  return (
    <section className="bg-secondary px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="max-w-4xl font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            {AFTER_TITLE_0} {AFTER_TITLE_A} <span className="text-primary">{AFTER_TITLE_B}</span>
          </h2>
        </Appear>
        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div>
            <Appear className={`space-y-5 ${P_DARK}`}>
              <AfterIntro />
            </Appear>
            {/* Termometro verticale: si legge dal basso */}
            <Appear>
              <ol
                className="relative mt-10 flex flex-col-reverse gap-4 border-l-2 border-primary/60 pl-6"
                aria-label="La scala da freelance ad azienda"
              >
                {STAIRS_UP.map((label, i) => (
                  <li key={label} className="relative">
                    <span
                      className={`absolute -left-[33px] top-1 h-4 w-4 rounded-full ${i === 0 ? "bg-ink" : "bg-primary"}`}
                      aria-hidden
                    />
                    <span
                      className={`font-condensed text-sm uppercase tracking-[0.15em] ${i === 0 ? "text-ink/70" : "text-primary"}`}
                    >
                      {label}
                    </span>
                    {i === 1 ? (
                      <span className="mt-3 block border-t-2 border-dashed border-ink/50 pt-2 font-condensed text-[11px] uppercase tracking-[0.18em] text-ink">
                        Qui si fermano quasi tutte
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Appear>
          </div>
          <Appear>
            <div className="rounded-[2rem] bg-background p-6 text-foreground shadow-2xl sm:p-10 md:-rotate-1">
              <div className={`space-y-5 ${P_LIGHT}`}>
                <AfterStoryStart />
                <AfterStoryDad />
                <AfterStoryEnd />
              </div>
            </div>
          </Appear>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 6. Cosa costruiamo */


// Numero della tappa con il cerchio che si disegna scorrendo e la linea che scende alla tappa dopo.
function NumeroTappa({
  n,
  primo,
  ultimo,
  dark,
}: {
  n: number;
  primo: boolean;
  ultimo: boolean;
  dark: boolean;
}) {
  // Una sola "punta" al 60% dello schermo: ogni tratto (linea sopra, cerchio, linea sotto) si riempie
  // mentre la punta ci passa sopra, così la linea scende alla stessa velocità in tutti i blocchi.
  const refSopra = useRef<HTMLSpanElement>(null);
  const refCerchio = useRef<HTMLDivElement>(null);
  const refSotto = useRef<HTMLSpanElement>(null);
  const refArco = useRef<SVGCircleElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    // Si scrive direttamente sugli elementi (niente setState a ogni frame) e si misura l'altezza vera
    // con offsetHeight: getBoundingClientRect include lo scaleY e creava un circolo che faceva tremolare la riga.
    const applica = (punta: number | null) => {
      const quota = (el: HTMLElement | SVGElement | null) => {
        if (!el || punta === null) return 1;
        const top = el.getBoundingClientRect().top;
        const h = el instanceof HTMLElement ? el.offsetHeight : el.getBoundingClientRect().height;
        if (h === 0) return punta > top ? 1 : 0;
        return Math.min(1, Math.max(0, (punta - top) / h));
      };
      const sopra = refSopra.current;
      if (sopra) sopra.style.transform = `translateX(-50%) scaleY(${quota(sopra)})`;
      const sotto = refSotto.current;
      if (sotto) sotto.style.transform = `scaleY(${quota(sotto)})`;
      const arco = refArco.current;
      if (arco) arco.style.strokeDashoffset = String(1 - quota(refCerchio.current));
    };
    if (reduced) {
      applica(null);
      return;
    }
    let raf = 0;
    const calcola = () => {
      raf = 0;
      applica(window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calcola);
    };
    calcola();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);
  const colore = dark ? "var(--primary)" : "var(--foreground)";
  return (
    <div className="relative flex flex-col items-start md:items-center">
      {primo ? null : (
        <span
          ref={refSopra}
          className="absolute bottom-full left-1/2 hidden h-14 w-0.5 origin-top sm:h-20 md:block"
          style={{ background: colore, transform: "translateX(-50%) scaleY(0)" }}
          aria-hidden
        />
      )}
      <div
        ref={refCerchio}
        className="relative flex aspect-square w-[8rem] items-center justify-center sm:w-[12.5rem]"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke={colore}
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1}
            ref={refArco}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <p
          className={`font-condensed text-[4.5rem] font-semibold leading-none sm:text-[7.5rem] ${
            dark ? "text-primary" : "text-[var(--gold-text)]/80"
          }`}
          aria-hidden
        >
          0{n}
        </p>
      </div>
      {ultimo ? null : (
        <span
          ref={refSotto}
          className="-mb-14 hidden w-0.5 flex-1 origin-top sm:-mb-20 md:block"
          style={{ background: colore, transform: "scaleY(0)" }}
          aria-hidden
        />
      )}
    </div>
  );
}

function StageClose({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p
      className={`mt-6 font-display text-xl leading-snug sm:text-2xl ${dark ? "text-primary" : GOLD}`}
    >
      {text}
    </p>
  );
}

function BuildA() {
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <BuildTitle className="mx-auto max-w-4xl text-center text-3xl sm:text-5xl" />
        </Appear>
        {/* Linea del tempo: orizzontale da computer, verticale da telefono */}
        <Appear className="mt-14">
          <ol className="relative hidden grid-cols-4 md:grid" aria-hidden>
            <span className="absolute left-[12.5%] right-[12.5%] top-6 h-0.5 bg-primary" />
            {STAGES.map((s, i) => (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full font-condensed text-lg font-semibold text-[#282828] ring-8 ring-background"
                  style={{ backgroundImage: "var(--gradient-gold)" }}
                >
                  {i + 1}
                </span>
                <span className="mt-3 max-w-[12rem] font-condensed text-xs uppercase tracking-[0.15em] text-foreground/70">
                  {s.title}
                </span>
              </li>
            ))}
          </ol>
        </Appear>
        <div className="mt-6 grid gap-x-12 md:mt-14 md:grid-cols-2 md:gap-y-14">
          {STAGES.map((s, i) => (
            <Appear
              key={s.title}
              className="relative border-l-2 border-primary/50 pb-10 pl-8 md:border-l-0 md:pb-0 md:pl-0"
            >
              <span
                className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full font-condensed text-sm font-semibold text-[#282828] md:hidden"
                style={{ backgroundImage: "var(--gradient-gold)" }}
                aria-hidden
              >
                {i + 1}
              </span>
              <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
                <span className="mr-2 font-condensed text-lg text-[var(--gold-text)] max-md:hidden">
                  0{i + 1}
                </span>
                {s.title}
              </h3>
              <div className={`mt-4 space-y-4 ${P_LIGHT}`}>{s.body}</div>
              {s.close ? <StageClose text={s.close} /> : null}
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ Le due anime (dal 05/12/2026) */

// Il concept di Carlotta: ogni imprenditrice ha un'anima da guerriera e una da angelo.
// Riquadro con una foto a sinistra e una a destra e una freccia doppia in mezzo.
const ANIME: { nome: string; foto: string; testo: React.ReactNode }[] = [
  {
    nome: "La guerriera",
    foto: fotoGuerriera,
    testo: (
      <>
        È quella che <strong>trova clienti, vende, risponde ai messaggi dal letto</strong> e regge
        tutto sulle sue spalle.<br />È lei che ti ha portata fin qui e meno male che c'è stata.
      </>
    ),
  },
  {
    nome: "L'angelo",
    foto: fotoAngelo,
    testo: (
      <>
        È quella che vorrebbe <strong>vivere bene, avere del tempo per sé</strong> e restare se
        stessa mentre il lavoro cresce.<br />Quando la guerriera fa tutto da sola, lei resta senza voce.
      </>
    ),
  },
];

function FrecciaDoppia() {
  return (
    <svg viewBox="0 0 64 24" className="h-6 w-16 text-primary" fill="none" aria-hidden>
      <path
        d="M4 12h56M4 12l8-8M4 12l8 8M60 12l-8-8M60 12l-8 8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DueAnime() {
  return (
    <section className="bg-background px-5 pt-4 sm:pt-6">
      <div className="mx-auto max-w-6xl">
        <Appear className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl lg:-mx-32">
            Sai cosa credo? Che ogni imprenditrice abbia{" "}
            <span className={GOLD}>un'anima da guerriera e una da angelo</span>
          </h2>
          <p className={`mt-6 ${P_LIGHT}`}>
            Nessuna delle due è sbagliata, anzi: <strong>ti servono tutte e due</strong>.<br />Il problema arriva quando una prende tutto lo spazio e l'altra sparisce.
          </p>
        </Appear>
        <Appear className="mx-auto mt-12 max-w-4xl">
          <div className="relative grid gap-4 rounded-[2rem] bg-card p-4 sm:p-6 md:grid-cols-2 md:gap-6">
            {ANIME.map((a, i) => (
              <figure
                key={a.nome}
                className={`rounded-[1.5rem] bg-background ${i === 1 ? "order-3 md:order-none" : ""}`}
              >
                {/* Foto intera, senza ritaglio: deve vedersi bene che sono la guerriera e l'angelo. */}
                <div className="relative">
                  <img
                    src={a.foto}
                    alt={`Carlotta: ${a.nome.toLowerCase()}`}
                    loading="lazy"
                    width={1200}
                    height={1800}
                    className="aspect-[2/3] h-auto w-full rounded-t-[1.5rem] object-cover"
                  />
                  {i === 0 && (
                    <div className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-20 w-20 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background shadow-xl md:flex">
                      <FrecciaDoppia />
                    </div>
                  )}
                </div>
                <figcaption className="p-6 sm:p-8">
                  <p className="font-display text-3xl leading-tight tracking-tight text-foreground">
                    {a.nome}
                  </p>
                  <p className={`mt-3 ${P_LIGHT}`}>{a.testo}</p>
                </figcaption>
              </figure>
            ))}
            <div className="order-2 -my-10 flex justify-center md:hidden">
              <div className="relative z-10 flex h-16 w-16 rotate-90 items-center justify-center rounded-full border-2 border-primary bg-background shadow-xl">
                <FrecciaDoppia />
              </div>
            </div>
          </div>
        </Appear>
        <Appear className={`mx-auto mt-10 max-w-3xl space-y-5 text-center ${P_LIGHT}`}>
          <p>
            Ad Ambiziosa non spegniamo la guerriera, <strong>le diamo una struttura</strong>, così
            smette di reggere tutto da sola e anche l'angelo torna ad avere il suo spazio.<br />Ed è proprio per questo che i biglietti si chiamano Piuma, Spada e Armatura.
          </p>
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

export function BuildB() {
  const tones = ["bg-background", "bg-card", "bg-secondary", "bg-card"];
  return (
    <section>
      <div className="bg-background px-5 pb-6 pt-14 sm:pt-20">
        <Appear>
          <BuildTitle className="mx-auto max-w-6xl text-3xl sm:text-6xl" />
          <p className={`mx-auto mt-5 max-w-6xl ${P_LIGHT}`}>Dai un'occhiata qui sotto.</p>
        </Appear>
      </div>
      {STAGES.map((s, i) => {
        const dark = tones[i] === "bg-secondary";
        return (
          <div key={s.title} className={`${tones[i]} px-5 py-14 sm:py-20`}>
            <Appear className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[14rem_1fr] md:gap-12">
              <NumeroTappa
                n={i + 1}
                primo={i === 0}
                ultimo={i === STAGES.length - 1}
                dark={dark}
              />
              <div>
                <h3
                  className={`font-display text-2xl leading-tight tracking-tight sm:text-4xl ${dark ? "text-ink" : "text-foreground"}`}
                >
                  <span className="sr-only">{i + 1}. </span>
                  {s.title}
                </h3>
                <div className={`mt-5 max-w-3xl space-y-4 ${dark ? P_DARK : P_LIGHT}`}>
                  {s.body}
                </div>
                {s.close ? <StageClose text={s.close} dark={dark} /> : null}
                <DomandeTappa domande={s.domande} />
                <RelatoriTappa relatori={RELATORI_TAPPE[i] ?? []} dark={dark} />
              </div>
            </Appear>
            {/* Il sabato finisce con la quarta tappa: il bottone sta lì. */}
            {i === STAGES.length - 1 ? (
              <Appear className="mt-12">
                <BookCta />
              </Appear>
            ) : null}
          </div>
        );
      })}
      <Domenica />
    </section>
  );
}

const DOMENICA_PUNTI: React.ReactNode[] = [
<>Ti siedi al tavolo con il tuo gruppo e lavorate su <strong>un progetto specifico che il mio team ha preparato prima</strong>, vicino alle professioni di chi partecipa.</>,
<>Mettete giù <strong>tutta la struttura di quel progetto</strong>: le offerte, il percorso di vendita, come arrivano i clienti, chi fa cosa.</>,
<>Riempite il workbook con quello che avete sentito il sabato, così gli appunti che avete preso diventano <strong>passaggi concreti</strong>.</>,
<>Il mio team gira tra i tavoli e <strong>vi corregge</strong>, ognuno sulla sua parte, dall'identità fino al percorso di vendita.</>,
<>Ogni gruppo sceglie una capogruppo che presenta il progetto sul palco e <strong>quello più convincente vince un premio</strong>.</>,
<>Torni a casa con uno schema già provato, <strong>da riportare sulla tua attività</strong> appena rientri.</>,
];

function Domenica() {
  return (
    <div className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-6xl">
            La domenica, invece,{" "}
            <span className={GOLD}>metti in pratica quello che hai visto il sabato</span>
          </h2>
          <p className={`mt-5 max-w-3xl ${P_LIGHT}`}>
            Il sabato ascolti, la domenica <strong>si lavora in gruppo</strong>.<br />Dalle 9 alle 16
            prendiamo tutto quello che abbiamo visto e lo mettiamo in pratica, insieme.
          </p>
        </Appear>
        <Appear>
          <div className="mt-10 grid overflow-hidden rounded-[2rem] bg-[#282828] shadow-xl md:grid-cols-[1fr_1.1fr]">
            <div className="relative min-h-[18rem] md:min-h-[34rem]">
              <img
                src={fotoDomenica}
                alt="Un gruppo di donne che lavora insieme attorno a un tavolo con i computer"
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-[#282828]/30 to-[#282828] md:bg-gradient-to-r md:via-[#282828]/45"
                aria-hidden
              />
            </div>
            <ul className="space-y-6 px-6 pb-10 pt-2 sm:px-10 md:self-center md:py-14 md:pl-4 md:pr-12">
              {DOMENICA_PUNTI.map((punto, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-condensed text-sm font-semibold text-[#282828]"
                    style={{ backgroundImage: "var(--gradient-gold)" }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#f4f2ee]/85 sm:text-base [&_strong]:font-semibold [&_strong]:text-[#f4f2ee]">
                    {punto}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </div>
  );
}

/* ================================================================ Elenco */

export const GRUPPO_1: VariantSection[] = [
  {
    n: 1,
    name: "Header",
    chiara:
      "barra fissa con un solo bottone, etichetta del prezzo di lancio che compare dopo l'hero e pillola flottante delle domande in basso a destra: sono i tre elementi identici del suo header.",
    variants: [
      {
        key: "A",
        title: "Barra piena con data e nastro",
        idea: 'Barra a tutta larghezza chiara con filo oro, data e luogo sotto il logo, early ticket in un nastro scuro fisso; la domanda diventa un link nella barra (da telefono un tondo "?" a sinistra), niente pillola.',
        render: () => <HeaderA />,
      },
      {
        key: "B",
        title: "Barra che scende in basso",
        idea: 'In cima solo logo e data; dopo l\'hero la barra si sposta in basso come una dock scura con "?", early ticket e bottone, comoda col pollice da telefono e lontana dal suo header.',
        render: () => <HeaderB />,
      },
    ],
  },
  {
    n: 2,
    name: "Hero",
    chiara:
      "sezione scura a tutto schermo con foto velata, testo a sinistra ancorato in basso e bottone affiancato da data e luogo: è la struttura del suo hero.",
    variants: [
      {
        key: "A",
        title: "Titolo editoriale su crema",
        idea: 'Sfondo chiaro, titolo enorme a tutta larghezza, foto panoramica sotto con un timbro oro rotondo "6·7 febbraio · Genova"; niente velo scuro e niente testo sulla foto.',
        render: () => <HeroA />,
      },
      {
        key: "B",
        title: "Schermo diviso con calendario",
        idea: "Metà foto pulita di Carlotta e metà testo su crema; le date diventano due fogli di calendario 06 e 07 sopra il titolo invece di una riga accanto al bottone.",
        render: () => <HeroB />,
      },
      {
        key: "C",
        title: "Locandina con cornice oro",
        idea: "Hero scuro ma impaginato come una locandina incorniciata: riga di dati in alto, titolo al centro, foto in un pannello a destra senza velo.",
        render: () => <HeroC />,
      },
    ],
  },
  {
    n: 3,
    name: "Video di presentazione",
    chiara:
      "Chiara non ha un video di apertura, ma oggi il nostro è un blocco centrato isolato; qui lo leghiamo all'hero così il passaggio è naturale.",
    variants: [
      {
        key: "A",
        title: "Video che si aggancia all'hero",
        idea: "La fascia scura dell'hero continua per qualche centimetro e il video ci si appoggia sopra a cavallo, con il titolo di fianco: si legge come il seguito dell'hero.",
        render: () => <VideoA />,
      },
      {
        key: "B",
        title: "Sala cinema scura",
        idea: "Dopo un hero chiaro (A o B), banda scura a tutta larghezza con il video grande in cornice oro e titolo e frase sulla stessa riga: stacco netto, il video diventa il momento della pagina.",
        render: () => <VideoB />,
      },
    ],
  },
  {
    n: 4,
    name: "Filtro d'apertura",
    chiara:
      'titolo "se cerchi… non fa per te :)" a sinistra e collage di foto a 2 colonne sfalsate a destra su fondo crema: identico al suo blocco 3.',
    variants: [
      {
        key: "A",
        title: "Testo a due colonne e striscia di foto",
        idea: "Titolo grande a tutta larghezza, testo impaginato a due colonne come una rivista, foto in una sola striscia orizzontale e guerriera e angelo come due schede affiancate, una scura e una chiara.",
        render: () => <FilterA />,
      },
      {
        key: "B",
        title: "Foto grande con scheda sovrapposta",
        idea: "Una sola foto grande con la scheda del testo che la sovrappone di lato, poi una banda divisa a metà: guerriera sul nero e angelo sul chiaro.",
        render: () => <FilterB />,
      },
    ],
  },
  {
    n: 5,
    name: "Tutti ti insegnano a trovare clienti",
    chiara:
      "blocco scuro a colonna singola con un diagramma centrato in mezzo al testo, come la sua tesi di mercato con le due pillole e le statistiche.",
    variants: [
      {
        key: "A",
        title: "Scala vera che sale",
        idea: "Sezione chiara, titolo su due righe (la prima spenta), la scala disegnata con gradini che salgono davvero da sinistra a destra e la telefonata al papà in evidenza come citazione.",
        render: () => <AfterA />,
      },
      {
        key: "B",
        title: "Termometro e foglio della storia",
        idea: "Sezione scura a due colonne: a sinistra la spiegazione con la scala come linea verticale a tappe, a destra la storia dell'F24 su un foglio chiaro leggermente inclinato.",
        render: () => <AfterB />,
      },
    ],
  },
  {
    n: 6,
    name: "Dalla persona all'azienda",
    chiara:
      "titolo fermo a sinistra con l'indicatore di avanzamento 01-04 e le tappe che scorrono a destra: è il suo programma in 4 tappe.",
    variants: [
      {
        key: "A",
        title: "Linea del tempo orizzontale",
        idea: "Titolo centrato, una linea oro con i 4 punti numerati che mostra il percorso in un colpo d'occhio, poi le tappe in una griglia 2 per 2 (da telefono linea verticale).",
        render: () => <BuildA />,
      },
      {
        key: "B",
        title: "Bande alternate con numeri giganti",
        idea: "Ogni tappa è una banda a tutta larghezza (crema, sabbia, scura, sabbia) con un numero enorme a sinistra: niente colonna ferma, il ritmo lo danno i colori.",
        render: () => <BuildB />,
      },
    ],
  },
];
