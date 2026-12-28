import { SchedaQuiz } from "@/components/ambiziosa-2027/quiz";
import { useState } from "react";
import type { PrezziRiservati } from "@/lib/ambiziosa-2027-prezzi.server";
import { BannerPrezziRiservati } from "@/components/ambiziosa-2027/prezzi-riservati";
import {
  Appear,
  BookCta,
  Eyebrow,
  GOLD,
  GoldButton,
  HOTEL_PHOTO,
  P_DARK,
  P_LIGHT,
  ParaGap,
  Ph,
  PhotoPh,
  TICKET_LINKS,
  type VariantSection,
  POSTI_DISPONIBILI,
  WHATSAPP_DOMANDE,
  IconaWhatsAppPiccola,
} from "@/components/ambiziosa-2027/kit";
import carlottaPointing from "@/assets/carlotta-pointing.jpg";
import carlottaChiusura from "@/assets/ambiziosa-carlotta-muro-web.jpg";
import proof3 from "@/assets/social-proof-3.jpg";
import sharonSpeaking from "@/assets/sharon-speaking.jpg";
import fotoVito from "@/assets/vito-longo.webp";
import fotoAndrea from "@/assets/andrea-bonomo.webp";
import fotoMatteo from "@/assets/matteo-pesce.webp";

/* Varianti delle sezioni 16, 17, 18, 19, 21 e 22. Copy identico a src/routes/ambiziosa-2027.tsx:
   cambia solo l'impaginazione. */

/* ============================================================ Copy condiviso */

const VIP_ITEMS: React.ReactNode[] = [
  <>
    <strong>Un posto nelle prime file</strong> durante la formazione del sabato.
  </>,
  <>
    <strong>Le registrazioni</strong> degli interventi del sabato, che restano tue{" "}
    <strong>per sempre</strong>.
  </>,
  <>
    <strong>Tutti i miei corsi</strong>: Rule the Rules, Identity Code e The Content Playbook.
  </>,
];

// Dal 05/12/2026 (Carlotta) la call del workbook non c'è più: sulla tua attività si lavora
// nel mastermind dell'Armatura.
const CALL_STEPS: React.ReactNode[] = [
  <>Dopo Genova riporti sulla tua attività quello che hai costruito nel weekend.</>,
  <>Circa un mese dopo ci ritroviamo online, una sera di circa tre ore, con tutto il team.</>,
  <>Correggiamo il progetto di ognuna, uno alla volta, davanti al gruppo e sui numeri della sua attività.</>,
  <>Torni al lavoro con la tua attività corretta, pezzo per pezzo.</>,
];

const PREMIUM_ITEMS: React.ReactNode[] = [
  <>
    <strong>Tutto quello che c'è nel biglietto Spada.</strong>
  </>,
  <>
    <strong>Il mastermind online con tutto il mio team</strong>, circa un mese dopo l'evento: una
    sera di circa tre ore in cui correggiamo il progetto di ognuna, uno alla volta, davanti al
    gruppo e sui numeri della sua attività.<br />La data te la diamo a Genova.
  </>,
  <>
    <strong>Un mastermind con me</strong>, di circa due ore, tutto sulla tua attività.
  </>,
  <>
    <strong>L'analisi dei tuoi contenuti fatta da me</strong>, dopo l'evento.
  </>,
  <>
    <strong>Un regalo speciale</strong> che ti darò io durante l'evento live.
  </>,
];

type Ticket = {
  n: string;
  name: string;
  full: string;
  price: string;
  features: string[];
  cta: string;
  href: string;
  badge?: string;
};

const TICKETS: Ticket[] = [
  {
    n: "01",
    name: "Biglietto Piuma",
    full: "297 €",
    price: "197 €",
    features: [
      "I due giorni di Ambiziosa: la formazione del sabato e il laboratorio della domenica con la correzione del team",
      "Il workbook per gli appunti del sabato e il lavoro della domenica",
      "Il gruppo WhatsApp riservato a chi ha il biglietto",
    ],
    cta: "Prendi il biglietto",
    href: TICKET_LINKS.standard,
  },
  {
    n: "02",
    name: "Biglietto Spada",
    full: "367 €",
    price: "257 €",
    features: [
      "Tutto quello che c'è nel biglietto Piuma",
      "Un posto nelle prime file il sabato",
      "Le registrazioni degli interventi, per sempre",
      "Tutti i corsi di Carlotta",
    ],
    cta: "Prendi il biglietto",
    href: TICKET_LINKS.vip,
  },
  {
    n: "03",
    name: "Biglietto Armatura",
    full: "857 €",
    price: "771 €",
    features: [
      "Tutto quello che c'è nel biglietto Spada",
      "Il mastermind online con tutto il team, circa un mese dopo l'evento: una sera di circa tre ore sul progetto di ognuna",
      "Un mastermind di circa due ore con Carlotta, sulla tua attività",
      "L'analisi dei tuoi contenuti fatta da Carlotta, dopo l'evento",
      "Un regalo speciale che ti darò durante l'evento live",
    ],
    cta: "Prendi il biglietto",
    href: TICKET_LINKS.premium,
    badge: "Solo 10 posti",
  },
];

// Righe della tabella di confronto: le voci dei tre biglietti senza i "tutto quello che c'è".
const COMPARE_ROWS: { label: string; from: 0 | 1 | 2 }[] = [
  ...TICKETS[0]!.features.map((label) => ({ label, from: 0 as const })),
  ...TICKETS[1]!.features.slice(1).map((label) => ({ label, from: 1 as const })),
  ...TICKETS[2]!.features.slice(1).map((label) => ({ label, from: 2 as const })),
];

function TicketsIntro({ align = "center" }: { align?: "center" | "left" }) {
  const c = align === "center";
  return (
    <Appear>
      <h2
        className={`max-w-3xl font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl ${c ? "mx-auto text-center" : ""}`}
      >
        Scegli il tuo biglietto per <span className={GOLD}>Ambiziosa 2027</span>.
      </h2>
      <div className={`mt-8 flex flex-col gap-3 ${c ? "items-center text-center" : "items-start"}`}>
        <span className="rounded-3xl bg-secondary px-5 py-2 font-condensed text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink sm:text-xs">
          Ancora {POSTI_DISPONIBILI} posti disponibili · Early ticket fino al 31 dicembre 2026
        </span>
        <div className="space-y-3 text-xs italic leading-relaxed text-foreground/70 sm:text-sm">
          <p>Il prezzo early ticket vale per le prenotazioni fatte fino al 31 dicembre.</p>
          <p>A gennaio il prezzo sale e a febbraio torna il prezzo pieno.</p>
          <p>Puoi pagare anche a rate.</p>
        </div>
      </div>
      <SchedaQuiz />
    </Appear>
  );
}

// Riquadro sopra i biglietti: chi ha già un team o dei collaboratori scrive per le condizioni speciali.
const EMAIL_TEAM = `mailto:info@carlottasgarra.it?subject=${encodeURIComponent("Ambiziosa 2027 con il mio team")}`;

function RiquadroTeam() {
  return (
    <Appear className="mx-auto mt-10 max-w-2xl">
      <div className="rounded-3xl border-2 border-primary/60 bg-background px-6 py-6 text-center shadow-lg sm:px-8">
        <h3 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          Vieni con il tuo team?
        </h3>
        <p className={`mt-3 ${P_LIGHT}`}>
          Se hai già <strong>un team o dei collaboratori</strong> e vuoi venire ad Ambiziosa insieme
          a loro, per te ci sono <strong>delle condizioni speciali</strong>.
        </p>
        <p className={`mt-3 ${P_LIGHT}`}>
          Scrivimi a{" "}
          <a
            href={EMAIL_TEAM}
            className="font-semibold text-foreground underline decoration-[#9a7634] decoration-2 underline-offset-4"
          >
            info@carlottasgarra.it
          </a>{" "}
          e ti spiego come funziona.
        </p>
      </div>
    </Appear>
  );
}

// Loghi dei metodi di pagamento (Visa, Mastercard, American Express, PayPal, Klarna) e la riga sul pagamento a rate.
function MetodiPagamento() {
  const badge = "flex h-5 w-[30px] items-center justify-center rounded-[4px] border border-black/10 bg-white";
  return (
    <div className="mt-4 flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-1" aria-label="Carte accettate: Visa, Mastercard, American Express, PayPal, Klarna">
        <span className={badge} aria-hidden>
          <svg viewBox="0 0 48 16" className="h-2.5 w-[26px]">
            <text x="24" y="13" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="15" fontWeight="900" fontStyle="italic" fill="#1a1f71">VISA</text>
          </svg>
        </span>
        <span className={badge} aria-hidden>
          <svg viewBox="0 0 32 20" className="h-3.5 w-6">
            <circle cx="12" cy="10" r="8" fill="#eb001b" />
            <circle cx="20" cy="10" r="8" fill="#f79e1b" />
            <path d="M16 3.07a8 8 0 0 1 0 13.86 8 8 0 0 1 0-13.86z" fill="#ff5f00" />
          </svg>
        </span>
        <span className={`${badge} !border-[#2e77bc] !bg-[#2e77bc]`} aria-hidden>
          <svg viewBox="0 0 48 16" className="h-2.5 w-[26px]">
            <text x="24" y="12.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fontWeight="900" fill="#fff">AMEX</text>
          </svg>
        </span>
        <span className={`${badge} !w-[40px]`} aria-hidden>
          <svg viewBox="0 0 56 16" className="h-2.5 w-[35px]">
            <text x="28" y="12.5" textAnchor="middle" fontFamily="Verdana, Arial, Helvetica, sans-serif" fontSize="13" fontWeight="700" fontStyle="italic">
              <tspan fill="#003087">Pay</tspan>
              <tspan fill="#009cde">Pal</tspan>
            </text>
          </svg>
        </span>
        <span className={`${badge} !w-[40px] !border-[#ffb3c7] !bg-[#ffb3c7]`} aria-hidden>
          <svg viewBox="0 0 56 16" className="h-2.5 w-[35px]">
            <text x="28" y="12.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="13" fontWeight="700" fill="#0b051d">Klarna.</text>
          </svg>
        </span>
      </div>
      <p className="text-center text-[13px] leading-relaxed text-foreground/70">
        <strong>Puoi pagare anche a rate.</strong>
      </p>
    </div>
  );
}

function TicketsOutro() {
  return (
    <Appear className="mt-10">
      <p className="text-center text-[15px] leading-relaxed text-foreground/80 sm:text-[17px]">
        Hai un dubbio prima di scegliere?{" "}
        <a
          href="#domande"
          className="font-medium text-foreground underline decoration-[#9a7634] decoration-2 underline-offset-4"
        >
          Leggi le domande frequenti
        </a>
      </p>
      <p className="mt-3 text-center text-[15px] leading-relaxed text-foreground/80 sm:text-[17px]">
        Oppure{" "}
        <a
          href={WHATSAPP_DOMANDE}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-medium text-foreground underline decoration-[#25D366] decoration-2 underline-offset-4"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
            <IconaWhatsAppPiccola />
          </span>
          scrivimi su WhatsApp
        </a>
      </p>
    </Appear>
  );
}

type Faq = { q: string; a: React.ReactNode };

const FAQS: Faq[] = [
  {
    q: "Quando e dove si svolge Ambiziosa 2027?",
    a: (
      <>
        <p>
          Sabato 6 e domenica 7 febbraio 2027 a Genova, da <strong>Space4Business</strong> in Viale
          Brigata Bisagno 2/25.
        </p>
        <p>
          Lo speed date del sabato sera è al <strong>Mentelocale Bistrot di Palazzo Ducale</strong>,
          in Piazza Matteotti 5: sono 15 minuti a piedi.
        </p>
        <p>
          Sei nel pieno centro di Genova e la stazione più comoda è <strong>Genova Brignole</strong>
          . Se arrivi a Piazza Principe, fai una sola fermata di treno fino a Brignole.
        </p>
      </>
    ),
  },
  {
    q: "A che ora si inizia e si finisce?",
    a: (
      <>
        <p>Il sabato dalle 9:30 alle 18, con lo speed date dalle 19:30.</p>
        <p>La domenica dalle 9 alle 16.</p>
      </>
    ),
  },
  {
    q: "La domenica lavoro sulla mia attività?",
    a: (
      <>
<p>No, <strong>lavorerai in gruppo su un progetto preparato dal mio team</strong> e ne costruirai tutta la struttura, così a casa saprai come rifarla sulla tua attività.</p>
<p>Siamo in 100, quindi ognuno del team corregge la sua parte in tutti i gruppi.</p>
<p><strong>Per la tua attività c'è il mastermind del biglietto Armatura</strong>, circa un mese dopo l'evento.</p>
      </>
    ),
  },
  {
    q: "197 € sono tanti per due giorni?",
    a: (
      <>
        <p>Facciamo due conti insieme.</p>
        <p>
          Con il biglietto Piuma, che da questa pagina costa 197 € fino al 31 dicembre,{" "}
          <strong>hai un sabato intero di formazione con me, Sharon, Vito, Matteo e Andrea</strong>:
          identità, contenuti, ads, fisco, offerte, percorso di vendita, team e previsionale.
        </p>
        <p>
          Poi hai la domenica di laboratorio, in cui il mio team corregge pezzo per pezzo il lavoro
          del tuo gruppo, più il workbook e il gruppo WhatsApp con le altre partecipanti.
        </p>
        <p>
          Se ti è più comodo, <strong>puoi anche pagarlo a rate</strong>.
        </p>
      </>
    ),
  },
  {
    q: "Posso pagare a rate?",
    a: (
      <>
        <p>Sì.</p>
        <p>
          Paghi con PayPal e{" "}
          <strong>puoi scegliere di pagare a rate, con PayPal o con Klarna</strong>.
        </p>
      </>
    ),
  },
  {
    q: "Non ho ancora clienti stabili: ha senso che venga?",
    a: (
      <>
<p>Sì, se hai una visione grande.</p>
<p>Anzi, è proprio quando i clienti vanno e vengono che ti serve capire <strong>da dove farli arrivare e cosa proporre</strong>.</p>
<p>Ad Ambiziosa ti mostriamo la strada che abbiamo già fatto noi, così ti eviti un sacco di errori.</p>
<p>Se invece non hai ancora venduto niente, per ora ti conviene partire dai primi clienti.</p>
      </>
    ),
  },
  {
    q: "Fatturo ancora poco: ha senso che venga?",
    a: (
      <>
        <p>Sì, se hai già venduto qualcosa e hai una visione più grande di quello che fatturi oggi.</p>
        <p>
          Anzi, ti conviene capire dove vuoi andare proprio adesso che i numeri sono piccoli,{" "}
          <strong>perché cambiare strada dopo costa molta più fatica</strong> (e anche parecchi più
          soldi).
        </p>
      </>
    ),
  },
  {
    q: "Non so nemmeno se la mia attività può reggersi sulle sue gambe o se è solo una passione costosa.",
    a: (
      <>
<p>È una domanda che mi sono fatta anch'io, quindi ti capisco benissimo.</p>
<p>Il sabato, con il previsionale, <strong>vedrai come si fanno i conti</strong>: quanto incassi, quanto ti resta e cosa ti serve per farla reggere.</p>
<p>Almeno la decisione la prendi con i conti davanti.</p>
      </>
    ),
  },
  {
    q: "Ho ancora un lavoro o una collaborazione accanto: ha senso venire?",
    a: (
      <>
        <p>Sì, anzi, è proprio il momento giusto.</p>
        <p>
          Con il previsionale capisci{" "}
          <strong>quando e come puoi puntare tutto sulla tua attività</strong>, invece di saltare
          senza sapere se i numeri reggono.
        </p>
      </>
    ),
  },
  {
    q: "Sono in regime forfettario: è presto per pensare alla struttura?",
    a: (
      <>
<p>No, anzi, è proprio adesso che ci devi pensare.</p>
<p>Quando superi il tetto devi avere già <strong>offerte, percorso di vendita e conti che funzionano</strong>, sennò è un bel casino.</p>
      </>
    ),
  },
  {
    q: "Ho la giornata già piena: dove li trovo due giorni?",
    a: (
      <>
        <p>
          Ti capisco, quando fai tutto tu la giornata non si ferma mai.
        </p>
        <p>
          Sono un sabato e una domenica di febbraio, quindi puoi bloccarli in agenda già da adesso.
        </p>
        <p>
          E poi, diciamocelo,{" "}
          <strong>quando sai da dove arrivano i clienti ti riprendi anche un po' del tempo che adesso non hai</strong>.
        </p>
      </>
    ),
  },
  {
    q: "Vengo da sola: mi troverò bene?",
    a: (
      <>
        <p>Sì.</p>
        <p>
          Prima dell'evento entrerai nel gruppo WhatsApp di chi ha il biglietto, il sabato sera ci
          sarà lo speed date e la domenica lavorerai in gruppo.
        </p>
        <p>
          Insomma, <strong>ci arrivi da sola ma ti ritrovi già in compagnia</strong> di persone con
          il tuo stesso obiettivo.
        </p>
      </>
    ),
  },
  {
    q: "Cosa devo portare?",
    a: (
      <>
        <p>Il computer, che è obbligatorio.</p>
        <p>
          Ti servirà il sabato per prendere appunti sul workbook e la domenica per tutto il
          laboratorio.
        </p>
        <p>Il resto te lo diamo noi.</p>
      </>
    ),
  },
  {
    q: "Dove posso dormire? Ci sono hotel convenzionati?",
    a: (
      <>
        <p>
          Sì, <strong>ci sono hotel convenzionati a Genova</strong> per chi partecipa all'evento.
        </p>
        <p>Dopo l'acquisto ricevi le informazioni per prenotare.</p>
        <p>La zona più comoda è quella della stazione di Brignole, a due passi dalla location.</p>
        <p>
          Se vuoi dividere la stanza, ti organizzi con le altre partecipanti nel gruppo WhatsApp di
          chi ha il biglietto.
        </p>
      </>
    ),
  },
  {
    q: "E se poi non posso più venire?",
    a: (
      <>
        <p>Puoi cambiare il nome sul biglietto e mandare al tuo posto un'altra persona.</p>
        <p className="mt-3">Il rimborso, invece, non è previsto.</p>
      </>
    ),
  },
  {
    q: "I prezzi sono IVA inclusa?",
    a: <p>Sì, tutti i prezzi che vedi in questa pagina sono IVA inclusa.</p>,
  },
  {
    q: "Non voglio creare un'azienda: Ambiziosa fa per me lo stesso?",
    a: (
      <>
<p>Sì, perché più che sull'azienda lavoriamo su <strong>una struttura che ti permetta di accogliere più clienti</strong>.</p>
<p>Ti servono offerte chiare, un modo per farti trovare e un piano per l'anno, anche se lavori da sola, senza dipendenti e senza uffici.</p>
<p>E ti servono adesso, anche se i clienti oggi sono pochi.</p>
<p>L'azienda è un passo che magari farai più avanti, se ne avrai voglia.</p>
      </>
    ),
  },
  {
    q: "Ho già investito tanto e non ho ancora recuperato quello che ho speso: ha senso spendere ancora?",
    a: (
      <>
<p>Ti capisco, quando hai già speso tanto è normale andarci piano.</p>
<p>Se hai già venduto qualcosa, ma ti mancano <strong>un'offerta chiara, un modo per farti trovare o un piano per l'anno</strong>, ad Ambiziosa lavoriamo proprio su questo.</p>
<p>Se hai ancora il dubbio, scrivimi su WhatsApp prima di prendere il biglietto e raccontami cosa hai già provato.</p>
      </>
    ),
  },
];

// Gruppi della variante 21A: indici delle domande in FAQS.
const FAQ_GROUPS: { label: string; items: number[] }[] = [
  { label: "Logistica", items: [0, 1, 9, 10, 11] },
  { label: "Fa per me?", items: [2, 5, 16, 17, 6, 7, 8] },
  { label: "Il biglietto", items: [3, 4, 12, 13] },
];

function ClosingText({ dark = true }: { dark?: boolean }) {
  return (
    <div className={`space-y-5 ${dark ? P_DARK : P_LIGHT}`}>
      <p>
        L'anno scorso ho lanciato <strong>Ambiziosa per la prima volta</strong> ed è diventato{" "}
        <strong>il mio evento live esclusivo</strong>.
      </p>
<p>E ho deciso di rifarlo perché ogni settimana parlo con clienti che hanno <strong>una visione grande</strong>, ma non sanno da dove cominciare per darle una struttura.</p>
<p>E non è colpa loro: di come funziona l'imprenditoria <strong>non ne parla mai nessuno</strong>, soprattutto quando sei una donna.<br />Ti spiegano come fare un Reel o come trovare i primi clienti, ma come si mette in piedi tutto quello che c'è dietro (le offerte, il percorso di vendita, i numeri, le persone che ti aiutano) quello no.</p>
<p>Io l'ho imparato da sola, sbagliando parecchio.<br />Per questo ho voluto <strong>un evento tutto su questo</strong>, con me e il mio team sul palco e una domenica in cui correggiamo il lavoro di ogni gruppo.</p>
<p><strong>È per chi oggi è freelance, magari senza clienti stabili, ma ha una visione grande e vuole una struttura per trovare clienti in modo più prevedibile.</strong></p>
<p>È per chi preferisce decidere con altre persone accanto invece che da sola alle 23 e per chi vuole far crescere la sua attività senza perdere se stessa (e divertendosi ancora un po').</p>
<p>Quello che voglio per te non è che diventi la grande imprenditrice che fa tanti soldi, ma <strong>un'imprenditrice fedele a se stessa</strong>, con una vita, del tempo libero e lo spazio per continuare a evolvere.</p>
<p>Porta il computer, la voglia di metterti in gioco e <strong>tutte le domande che hai</strong>.</p>
<p><strong>Ci vediamo a Genova.</strong></p>
    </div>
  );
}

// Firma "a mano": Svetze inclinata con un ricciolo d'oro disegnato sotto.
function Signature({ dark = true, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <div className={`inline-block -rotate-3 ${className}`}>
      <p
        className={`font-display text-5xl italic leading-none sm:text-6xl ${dark ? "text-ink" : "text-foreground"}`}
      >
        Carlotta 🌷
      </p>
      <svg viewBox="0 0 220 24" className="mt-1 h-5 w-48 text-primary" fill="none" aria-hidden>
        <path
          d="M4 16 C 50 2, 90 24, 130 12 S 200 4, 216 14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ============================================================ 16. VIP e Premium */

// Mastermind del biglietto Armatura (dal 05/12/2026): figurina della partecipante al centro e,
// sotto, le foto tonde del team collegate a lei. La card del biglietto Spada è stata tolta per
// dare tutto il peso all'Armatura.
const MASTERMIND_TEAM: { name: string; photo?: string; pos?: string }[] = [
  { name: "Carlotta", photo: carlottaPointing, pos: "50% 25%" },
  { name: "Sharon", photo: sharonSpeaking, pos: "35% 40%" },
  { name: "Vito", photo: fotoVito, pos: "50% 35%" },
  { name: "Andrea", photo: fotoAndrea, pos: "50% 35%" },
  { name: "Matteo", photo: fotoMatteo, pos: "50% 35%" },
];

function FigurinaTu() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-primary bg-primary/10 shadow-[0_0_60px_-10px_hsl(var(--primary)/0.6)] sm:h-36 sm:w-36">
        <svg viewBox="0 0 64 64" className="h-16 w-16 text-primary sm:h-20 sm:w-20" aria-hidden>
          <circle cx="32" cy="20" r="11" fill="currentColor" />
          <path d="M10 58c0-13 10-22 22-22s22 9 22 22z" fill="currentColor" />
        </svg>
      </div>
      <p className="mt-4 font-condensed text-sm uppercase tracking-[0.2em] text-ink">
        Tu, con la tua attività
      </p>
    </div>
  );
}

export function VipA() {
  return (
    <section className="bg-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Appear className="mx-auto max-w-3xl text-center">
          <p className="font-condensed text-xs uppercase tracking-[0.25em] text-primary sm:text-sm">
            Solo per il biglietto Armatura
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl lg:-mx-32">
            Con il biglietto Armatura il team lavora sulla tua attività{" "}
            <span className="text-primary">anche quando torni a casa</span>
          </h2>
          <p className={`mt-6 ${P_DARK}`}>
            La domenica ti alleni con il tuo gruppo su un progetto preparato dal mio team.
          </p>
          <p className={`mt-6 ${P_DARK}`}>
            <strong>Il bello arriva quando torni a casa e ti metti sulla tua attività</strong>,
            perché è lì che ti vengono i primi dubbi.
          </p>
        </Appear>

        <Appear className="mt-14 flex flex-col items-center">
          <FigurinaTu />
          <span className="h-12 w-px bg-primary/50" aria-hidden />
          <div className="relative w-full max-w-3xl">
            <span
              className="absolute left-[10%] right-[10%] top-0 hidden h-px bg-primary/50 sm:block"
              aria-hidden
            />
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-6 sm:grid sm:grid-cols-5 sm:gap-0">
              {MASTERMIND_TEAM.map((p) => (
                <li key={p.name} className="flex flex-col items-center">
                  <span className="hidden h-6 w-px bg-primary/50 sm:block" aria-hidden />
                  {p.photo ? (
                    <img
                      src={p.photo}
                      alt={p.name}
                      loading="lazy"
                      className="h-20 w-20 rounded-full border-2 border-primary/60 object-cover sm:h-24 sm:w-24"
                      style={{ objectPosition: p.pos }}
                    />
                  ) : (
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/60 bg-ink/[0.06] font-display text-3xl text-primary sm:h-24 sm:w-24">
                      {p.name[0]}
                    </span>
                  )}
                  <span className="mt-3 text-sm text-ink/80">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-center font-display text-2xl leading-tight tracking-tight text-ink sm:text-3xl">
            Mastermind di gruppo <span className="text-primary">con me e il mio team</span>
          </p>
        </Appear>

        <Appear className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-[2rem] border border-primary/50 p-6 sm:p-8">
            <h3 className="font-display text-2xl leading-tight tracking-tight text-ink sm:text-3xl">
              Con il biglietto Armatura, <span className="text-primary">solo 10 posti</span>
            </h3>
            <ul className={`mt-6 space-y-4 ${P_DARK}`}>
              {PREMIUM_ITEMS.map((it, i) => (
                <li key={i} className="border-t border-ink/10 pt-4">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </Appear>

        <Appear className="mt-14">
          <p className="text-center font-condensed text-xs uppercase tracking-[0.2em] text-ink/70 sm:text-sm">
            Come funziona il mastermind del biglietto Armatura:
          </p>
          <ol className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
            <span
              className="absolute left-0 right-0 top-4 hidden h-px bg-primary/40 md:block"
              aria-hidden
            />
            {CALL_STEPS.map((t, i) => (
              <li key={i} className="relative flex gap-4 md:block">
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-condensed text-sm font-semibold text-[#282828]">
                  {i + 1}
                </span>
                <p className="text-base leading-relaxed text-ink/80 md:mt-4">{t}</p>
              </li>
            ))}
          </ol>
        </Appear>
        <div className="mt-14">
          <BookCta dark />
        </div>
      </div>
    </section>
  );
}

function VipB() {
  // Interruttore VIP / Premium: si legge un biglietto alla volta, con una sola foto tonda accanto al titolo.
  const [tab, setTab] = useState<"vip" | "premium">("vip");
  return (
    <section className="bg-background px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <Appear>
          <div className="flex items-center gap-4">
            <img
              src={proof3}
              alt="Momento di confronto ad Ambiziosa 2026"
              className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20"
            />
            <Eyebrow>Solo per i biglietti Spada e Armatura</Eyebrow>
          </div>
          <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Con Spada e Armatura il lavoro continua <span className={GOLD}>anche dopo Genova</span>.
          </h2>
          <p className={`mt-6 ${P_LIGHT}`}>Il lavoro della domenica è un inizio.</p>
          <p className={`mt-6 ${P_LIGHT}`}>
            Il bello arriva quando lo applichi e ti vengono i primi dubbi.
          </p>
        </Appear>
        <div className="mt-10 inline-flex rounded-full bg-card p-1.5" role="tablist">
          {(["vip", "premium"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-full px-5 py-2.5 font-condensed text-xs uppercase tracking-[0.16em] transition-colors sm:px-8 sm:text-sm ${
                tab === k ? "bg-secondary text-ink" : "text-foreground/70 hover:text-foreground"
              }`}
            >
              {k === "vip" ? "Spada" : "Armatura"}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-[2rem] bg-secondary p-6 text-ink sm:p-10">
          {tab === "vip" ? (
            <>
              <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                Con il biglietto Spada
              </h3>
              <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${P_DARK}`}>
                {VIP_ITEMS.map((it, i) => (
                  <li key={i} className="rounded-2xl bg-ink/[0.05] p-4">
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-condensed text-xs uppercase tracking-[0.2em] text-primary sm:text-sm">
                Come funziona la call del workbook:
              </p>
              <ol className="mt-5 space-y-3">
                {CALL_STEPS.map((t, i) => (
                  <li
                    key={i}
                    className="flex items-baseline gap-4 text-[15px] leading-relaxed text-ink/80 sm:text-[17px]"
                  >
                    <span className="font-condensed text-2xl font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                Con il biglietto Armatura, <span className="text-primary">solo 10 posti</span>
              </h3>
              <ul className={`mt-6 grid gap-4 ${P_DARK}`}>
                {PREMIUM_ITEMS.map((it, i) => (
                  <li key={i} className="rounded-2xl bg-ink/[0.05] p-4">
                    {it}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="mt-10">
          <BookCta align="left" />
        </div>
      </div>
    </section>
  );
}

/* ============================================================ 17. Workbook */

function WorkbookDoc({ dark = false }: { dark?: boolean }) {
  // Un foglio "Notion" che contiene il testo, senza mockup a parte.
  return (
    <div
      className={`rounded-[2rem] shadow-2xl ${dark ? "bg-background" : "bg-white"} overflow-hidden`}
    >
      <div
        className="h-28 sm:h-40"
        style={{ backgroundImage: "var(--gradient-gold)" }}
        aria-hidden
      />
      <div className="px-6 pb-8 sm:px-12 sm:pb-12">
        <span
          className="-mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-md"
          aria-hidden
        >
          📓
        </span>
        <Eyebrow className="mt-6">Per tutti i biglietti</Eyebrow>
        <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Il workbook con cui{" "}
          <span className={GOLD}>metti in pratica quello che hai visto il sabato</span>.
        </h2>
        <div className={`mt-8 space-y-4 ${P_LIGHT}`}>
          {[
            <>Che tu scelga la Piuma, la Spada o l'Armatura, il workbook ce l'hai.</>,
            <>
              L'abbiamo costruito io e il mio team su Notion.
              <ParaGap />
              Il sabato ci scriverai gli appunti di ogni intervento, dall'identità al previsionale.
              <ParaGap />
              La domenica lo riempirai con il tuo gruppo per il progetto del laboratorio e il mio
              team lo correggerà, una parte alla volta.
            </>,
            <>
              Quando chiuderai il computer, alle 16,{" "}
              <strong>avrai in mano il workbook con i tuoi appunti e le correzioni del team</strong>
              , da riprendere a casa sulla tua attività.
            </>,
          ].map((t, i) => (
            <div key={i} className="flex gap-3">
              <span
                className="mt-1.5 h-4 w-4 shrink-0 rounded border-2 border-[#9a7634]"
                aria-hidden
              />
              <p>{t}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] leading-relaxed text-foreground/80">
          Il workbook è su Notion: lo apri dal tuo computer il sabato mattina, a Genova.
        </p>
      </div>
    </div>
  );
}

export function WorkbookA() {
  return (
    <section className="bg-card px-5 py-16 sm:py-20">
      <Appear className="mx-auto max-w-3xl">
        <WorkbookDoc />
        <div className="mt-12">
          <BookCta />
        </div>
      </Appear>
    </section>
  );
}

function WorkbookB() {
  // Il percorso del workbook in tre momenti, con il mockup a tutta larghezza sotto.
  const steps: { when: string; text: React.ReactNode }[] = [
    {
      when: "Sabato",
      text: <>Te lo consegneremo il sabato, alla fine dell'ora di domande e risposte.</>,
    },
    { when: "Domenica", text: <>La domenica lo compilerai insieme al tuo gruppo.</> },
    {
      when: "Alle 16",
      text: (
        <>
          Quando chiuderai il computer, alle 16,{" "}
          <strong>avrai in mano il workbook compilato</strong>, scritto da te e discusso con il tuo
          gruppo.
        </>
      ),
    },
  ];
  return (
    <section className="bg-background px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-16">
          <div>
            <Eyebrow>Per tutti i biglietti</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Il workbook con cui{" "}
              <span className={GOLD}>metti in pratica quello che hai visto il sabato</span>.
            </h2>
          </div>
          <div className={`space-y-4 ${P_LIGHT}`}>
            <p>Che tu scelga la Piuma, la Spada o l'Armatura, il workbook ce l'hai.</p>
            <p>L'abbiamo costruito io e il mio team su Notion.</p>
            <p>
              Per quasi tutti i temi del sabato c'è un esercizio che farai la domenica, al computer,
              nel laboratorio pratico in gruppo.
            </p>
          </div>
        </Appear>
        <Ph className="mt-8 max-w-xl">
          domenica su propria azienda o su progetti definiti prima, da Carlotta
        </Ph>
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Appear key={s.when}>
              <li
                className={`h-full rounded-[2rem] p-6 sm:p-8 ${i === 2 ? "bg-secondary text-ink" : "bg-card"}`}
              >
                <p
                  className={`font-condensed text-4xl font-semibold uppercase tracking-wide ${i === 2 ? "text-primary" : GOLD}`}
                >
                  {s.when}
                </p>
                <p className={`mt-4 ${i === 2 ? P_DARK : P_LIGHT}`}>{s.text}</p>
              </li>
            </Appear>
          ))}
        </ol>
        <div
          className="mt-6 flex min-h-48 items-center justify-center rounded-[2rem] p-6"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgb(40 40 40 / 0.05) 0 12px, transparent 12px 24px)",
          }}
        >
          <Ph kind="DA FORNIRE" className="max-w-sm">
            mockup del workbook su Notion
          </Ph>
        </div>
        <div className="mt-12">
          <BookCta />
        </div>
      </div>
    </section>
  );
}

/* ============================================================ 18. Biglietti */

function Check({ on, dark = false }: { on: boolean; dark?: boolean }) {
  return on ? (
    <span
      className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${dark ? "bg-primary text-[#282828]" : "bg-[#282828] text-primary"}`}
      aria-label="incluso"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        aria-hidden
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  ) : (
    <span className="inline-block h-px w-4 bg-foreground/25" aria-label="non incluso" />
  );
}

export function TicketsA() {
  // Tabella di confronto: righe di voci, tre colonne di spunte, prezzi e bottoni in testa.
  return (
    <section id="biglietti" className="scroll-mt-28 bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <TicketsIntro />
        <Appear className="mt-14">
          {/* Da computer: tabella vera. */}
          <div className="hidden overflow-hidden rounded-[2rem] bg-background shadow-xl md:block">
            <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr]">
              <div className="p-8" />
              {TICKETS.map((t, i) => (
                <div
                  key={t.name}
                  className={`flex flex-col items-start p-6 lg:p-8 ${i === 2 ? "bg-secondary text-ink" : i === 1 ? "bg-primary/15" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-3xl leading-none lg:text-4xl">{t.name}</h3>
                    {t.badge ? (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.14em] text-[#282828]">
                        {t.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 flex items-baseline gap-2">
                    <s className="font-condensed text-base opacity-60">{t.full}</s>
                    <span className="font-condensed text-4xl font-semibold lg:text-5xl">
                      {t.price}
                    </span>
                  </p>
                  <p className="font-condensed text-[11px] uppercase tracking-[0.16em] opacity-60">
                    IVA inclusa
                  </p>
                  <GoldButton href={t.href} className="mt-5 w-full !px-3 !text-xs">
                    {t.cta}
                  </GoldButton>
                </div>
              ))}
              {COMPARE_ROWS.map((r) => (
                <div key={r.label} className="contents">
                  <div className="border-t border-border px-8 py-4 text-[15px] leading-relaxed text-foreground/85">
                    {r.label}
                  </div>
                  {[0, 1, 2].map((c) => (
                    <div
                      key={c}
                      className={`flex items-center justify-center border-t px-4 py-4 ${c === 2 ? "border-ink/10 bg-secondary" : c === 1 ? "border-border bg-primary/15" : "border-border"}`}
                    >
                      <Check on={c >= r.from} dark={c === 2} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {/* Da telefono: tre righe di prezzo e la lista con le spunte S V P. */}
          <div className="md:hidden">
            <div className="space-y-3">
              {TICKETS.map((t, i) => (
                <div
                  key={t.name}
                  className={`rounded-3xl p-5 ${i === 2 ? "bg-secondary text-ink" : i === 1 ? "bg-primary/20" : "bg-background"}`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-3xl leading-none">{t.name}</h3>
                    <p className="flex items-baseline gap-2">
                      <s className="font-condensed text-sm opacity-60">{t.full}</s>
                      <span className="font-condensed text-3xl font-semibold">{t.price}</span>
                    </p>
                  </div>
                  {t.badge ? (
                    <span className="mt-2 inline-block rounded-full bg-primary px-2.5 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.14em] text-[#282828]">
                      {t.badge}
                    </span>
                  ) : null}
                  <GoldButton href={t.href} className="mt-4 w-full !px-3">
                    {t.cta}
                  </GoldButton>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl bg-background p-5">
              <div className="grid grid-cols-[1fr_repeat(3,2rem)] gap-x-2 pb-2 font-condensed text-[10px] uppercase tracking-[0.12em] text-foreground/60">
                <span>IVA inclusa</span>
                <span className="text-center">Piu</span>
                <span className="text-center">Spa</span>
                <span className="text-center">Arm</span>
              </div>
              {COMPARE_ROWS.map((r) => (
                <div
                  key={r.label}
                  className="grid grid-cols-[1fr_repeat(3,2rem)] items-center gap-x-2 border-t border-border py-3"
                >
                  <span className="text-sm leading-snug text-foreground/85">{r.label}</span>
                  {[0, 1, 2].map((c) => (
                    <span key={c} className="flex justify-center">
                      <Check on={c >= r.from} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Appear>
        <TicketsOutro />
      </div>
    </section>
  );
}

function TicketsB() {
  // Tre livelli impilati come gradini: ogni biglietto è una fascia larga, più scura man mano che sale.
  const tones = ["bg-background text-foreground", "text-[#282828]", "bg-secondary text-ink"];
  return (
    <section className="bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <TicketsIntro align="left" />
        <div className="mt-14 space-y-4">
          {TICKETS.map((t, i) => (
            <Appear key={t.name}>
              <article
                className={`grid gap-6 rounded-[2rem] p-6 shadow-lg sm:p-8 md:grid-cols-[14rem_1fr_15rem] md:items-center md:gap-10 ${tones[i]}`}
                style={{
                  marginLeft: `min(${i * 4}%, ${i * 3}rem)`,
                  ...(i === 1 ? { backgroundImage: "var(--gradient-gold)" } : {}),
                }}
              >
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.2em] opacity-70">
                    {t.n}
                  </p>
                  <h3 className="mt-2 font-display text-4xl leading-none tracking-tight sm:text-5xl">
                    {t.name}
                  </h3>
                  {t.badge ? (
                    <span className="mt-3 inline-block rounded-full bg-primary px-3 py-1 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-[#282828]">
                      {t.badge}
                    </span>
                  ) : null}
                </div>
                <ul className="space-y-2">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-3 text-[15px] leading-relaxed opacity-90 sm:text-base"
                    >
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rotate-45 ${i === 1 ? "bg-[#282828]" : i === 2 ? "bg-primary" : "bg-[#9a7634]"}`}
                        aria-hidden
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 md:items-end md:text-right">
                  <p className="flex flex-wrap items-baseline gap-x-2 md:justify-end">
                    <s className="font-condensed text-lg opacity-60">{t.full}</s>
                    <span className="font-condensed text-5xl font-semibold leading-none">
                      {t.price}
                    </span>
                  </p>
                  <p className="font-condensed text-[11px] uppercase tracking-[0.16em] opacity-60">
                    IVA inclusa
                  </p>
                  {i === 1 ? (
                    <div className="rounded-full bg-secondary p-1">
                      <GoldButton href={t.href} className="w-full !px-4">
                        {t.cta}
                      </GoldButton>
                    </div>
                  ) : (
                    <GoldButton href={t.href} className="w-full !px-4">
                      {t.cta}
                    </GoldButton>
                  )}
                </div>
              </article>
            </Appear>
          ))}
        </div>
        <TicketsOutro />
      </div>
    </section>
  );
}

function TicketsC() {
  // Un pass alla volta in primo piano (come Unscripted e Bali Mastermind): scegli il biglietto in alto e la card mostra tutto quello che include.
  const [sel, setSel] = useState(1);
  const t = TICKETS[sel]!;
  const rows = COMPARE_ROWS.filter((r) => r.from <= sel);
  return (
    <section className="bg-secondary px-5 py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl leading-tight tracking-tight sm:text-5xl">
            Scegli il tuo biglietto per <span className="text-primary">Ambiziosa 2027</span>.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-center ${P_DARK}`}>
            I posti sono 100 in tutto: ho voluto un evento piccolo, così il mio team riesce a
            correggere il lavoro di tutti i gruppi e nessuna si perde in sala.
          </p>
        </Appear>
        <Appear className="mx-auto mt-12 max-w-xl">
          <div className="grid grid-cols-3 gap-1 rounded-full bg-ink/10 p-1" role="tablist">
            {TICKETS.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={i === sel}
                onClick={() => setSel(i)}
                className={`rounded-full px-3 py-3 font-condensed text-xs font-semibold uppercase tracking-[0.18em] transition-colors sm:text-sm ${
                  i === sel ? "text-[#282828]" : "text-ink/70 hover:text-ink"
                }`}
                style={i === sel ? { backgroundImage: "var(--gradient-gold)" } : undefined}
              >
                {x.name}
              </button>
            ))}
          </div>
          <article className="mt-6 overflow-hidden rounded-[2rem] border border-ink/10 bg-[#1f1f1f] shadow-2xl">
            <div
              className="flex items-center justify-between gap-3 px-7 py-5 text-[#282828]"
              style={{ backgroundImage: "var(--gradient-gold)" }}
            >
              <h3 className="font-condensed text-xl font-semibold uppercase tracking-[0.14em] sm:text-2xl">
                {t.name}
              </h3>
              {t.badge ? (
                <span className="rounded-full bg-[#282828] px-3 py-1 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                  {t.badge}
                </span>
              ) : null}
            </div>
            <div className="p-7 sm:p-9">
              <ul className="space-y-4">
                {rows.map((r) => (
                  <li
                    key={r.label}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink/90 sm:text-base"
                  >
                    <span className="shrink-0">
                      <Check on dark />
                    </span>
                    <span>{r.label}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-3xl bg-ink/[0.06] px-6 py-7 text-center">
                <s className="font-condensed text-lg text-ink/50">{t.full}</s>
                <p className="font-display text-6xl leading-none tracking-tight text-ink">
                  {t.price}
                </p>
                <p className="mt-3 font-condensed text-[11px] uppercase tracking-[0.16em] text-ink/60 sm:text-xs">
                  IVA inclusa · Early ticket fino al 31 dicembre 2026
                </p>
              </div>
              <p className="mt-6 text-center text-sm text-ink/70">
                <span className="font-semibold text-primary">
                  {t.badge ?? "100 posti in tutto"}
                </span>
              </p>
              <GoldButton href={t.href} className="mt-4 w-full">
                {t.cta}
              </GoldButton>
            </div>
          </article>
          <div className="mt-8 space-y-2 text-center text-xs italic leading-relaxed text-ink/65 sm:text-sm">
            <p>Il prezzo early ticket vale per le prenotazioni fatte fino al 31 dicembre.</p>
            <p>
              Da gennaio torna il prezzo pieno e più ci avviciniamo a febbraio, più il prezzo sale.
            </p>
            <p>Puoi pagare con PayPal, anche a rate con PayPal o con Klarna.</p>
          </div>
        </Appear>
      </div>
    </section>
  );
}

// Quanto si risparmia rispetto al prezzo pieno (prezzi scritti come "297 €" o "157,60 €"), già scritto con la virgola.
function risparmio(t: { full: string; price: string }) {
  const n = (x: string) => Number(x.replace(/[^0-9,]/g, "").replace(",", "."));
  const d = Math.round((n(t.full) - n(t.price)) * 100) / 100;
  return Number.isInteger(d) ? String(d) : d.toFixed(2).replace(".", ",");
}

export function TicketsD({ riservati = null }: { riservati?: PrezziRiservati | null } = {}) {
  // Con ?accesso=... valido il server manda i prezzi e i link del gruppo: sostituiscono quelli pubblici.
  const keys = ["standard", "vip", "premium"] as const;
  const tickets = TICKETS.map((t, i) => {
    const r = riservati?.biglietti[keys[i]!];
    return r ? { ...t, price: r.prezzo, full: r.pieno, href: r.href } : t;
  });
  // Biglietti con la testata colorata e il bordo smerlato (come Marketers Village): prezzo grande al centro, poi le voci.
  const heads = ["bg-[#e9e1d3] text-[#282828]", "text-[#282828]", "bg-secondary text-ink"];
  const tilt = ["md:-rotate-2", "md:-translate-y-4", "md:rotate-2"];
  // Al passaggio del mouse il biglietto si solleva un po' (quello centrale parte già più in alto).
  const lift = [
    "hover:-translate-y-2",
    "hover:-translate-y-2 md:hover:-translate-y-6",
    "hover:-translate-y-2",
  ];
  return (
    <section id="biglietti" className="scroll-mt-28 bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <TicketsIntro />
        {riservati ? <BannerPrezziRiservati gruppo={riservati.gruppo} /> : null}
        <RiquadroTeam />
        <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {tickets.map((t, i) => (
            <Appear key={t.name}>
              <article
                className={`flex h-full flex-col overflow-hidden rounded-3xl bg-background shadow-xl transition-all duration-300 ease-out hover:shadow-2xl motion-reduce:transition-none ${tilt[i]} ${lift[i]}`}
              >
                <div
                  className={`relative px-6 pb-7 pt-6 ${heads[i]}`}
                  style={i === 1 ? { backgroundImage: "var(--gradient-gold)" } : undefined}
                >
                  <p className="font-condensed text-[11px] uppercase tracking-[0.18em] opacity-70">
                    {t.n} · Sabato 6 e domenica 7 febbraio 2027 · Genova
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-4xl leading-none">{t.name}</h3>
                    {t.badge ? (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.14em] text-[#282828]">
                        {t.badge}
                      </span>
                    ) : null}
                  </div>
                  {/* Bordo smerlato della testata */}
                  <span
                    className="absolute inset-x-0 -bottom-[7px] h-3.5"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 7px 0, transparent 6.5px, var(--background) 7px)",
                      backgroundSize: "14px 14px",
                    }}
                    aria-hidden
                  />
                </div>
                <div className="px-6 pt-8 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <p className="font-display text-6xl leading-none tracking-tight text-foreground">
                      {t.price}
                    </p>
                    {risparmio(t) !== "0" ? (
                      <span className="rounded-full bg-[#282828] px-3 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                        Risparmi {risparmio(t)} €
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 font-condensed text-[11px] uppercase tracking-[0.14em] text-foreground/75">
                    <s>{t.full}</s> · IVA inclusa
                  </p>
                </div>
                <div
                  className="relative mx-6 my-7 border-t-2 border-dashed border-border"
                  aria-hidden
                >
                  <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-card" />
                  <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-card" />
                </div>
                {/* "Tutto quello che c'è nella..." resta fuori, le cose in più vanno nel riquadro. */}
                {(() => {
                  const base = t.features.filter((f) => f.startsWith("Tutto quello"));
                  const extra = t.features.filter((f) => !f.startsWith("Tutto quello"));
                  return (
                    <div className="flex-1 px-6">
                      {base.map((f) => (
                        <p
                          key={f}
                          className="mb-4 flex gap-3 text-[15px] font-semibold leading-relaxed text-foreground"
                        >
                          <span className={`mt-0.5 ${GOLD}`}>✓</span>
                          <span>{f}</span>
                        </p>
                      ))}
                      {/* Il riquadro "In più hai" solo su Spada e Armatura: il Piuma ha la lista semplice. */}
                      <div
                        className={
                          base.length ? "rounded-2xl border-2 border-[#b8914a]/60 bg-primary/10 p-4" : ""
                        }
                      >
                        {base.length ? (
                          <p
                            className={`font-condensed text-[11px] font-bold uppercase tracking-[0.18em] ${GOLD}`}
                          >
                            In più hai
                          </p>
                        ) : null}
                        <ul className={base.length ? "mt-3 space-y-3" : "space-y-3"}>
                          {extra.map((f) => (
                            <li
                              key={f}
                              className="flex gap-3 text-[15px] leading-relaxed text-foreground/90"
                            >
                              <span className={`mt-0.5 font-semibold ${GOLD}`}>✓</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })()}
                <div className="p-6 pt-8">
                  <GoldButton href={t.href} className="w-full !px-4">
                    {t.cta}
                  </GoldButton>
                  {/* Sotto il bottone: le carte accettate e che si può fare a rate. */}
                  <MetodiPagamento />
                </div>
              </article>
            </Appear>
          ))}
        </div>
        <TicketsOutro />
      </div>
    </section>
  );
}

function TicketsE() {
  // Ogni biglietto con la lista completa: le voci che non include restano barrate (come Instabrunch), così vedi cosa ti perdi.
  return (
    <section className="bg-background px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <TicketsIntro />
        <div className="mt-14 grid gap-6 md:grid-cols-3 md:items-start lg:gap-8">
          {TICKETS.map((t, i) => (
            <Appear key={t.name}>
              <article
                className={`relative rounded-3xl bg-card p-6 sm:p-7 ${i === 2 ? "border-2 border-[#b8914a] shadow-2xl" : "border border-border shadow-md"}`}
              >
                {t.badge ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#282828] px-4 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {t.badge}
                  </span>
                ) : null}
                <div className="text-center">
                  <p className={`font-condensed text-xs uppercase tracking-[0.2em] ${GOLD}`}>
                    Ambiziosa 2027
                  </p>
                  <h3 className="mt-1 font-display text-4xl leading-none text-foreground">
                    {t.name}
                  </h3>
                  <p className="mt-4 flex items-baseline justify-center gap-2">
                    <span className="font-condensed text-4xl font-semibold text-foreground">
                      {t.price}
                    </span>
                    <s className="font-condensed text-lg text-foreground/45">{t.full}</s>
                  </p>
                  <p className="font-condensed text-[11px] uppercase tracking-[0.16em] text-foreground/55">
                    IVA inclusa
                  </p>
                </div>
                <ul className="mt-6 divide-y divide-border border-t border-border">
                  {COMPARE_ROWS.map((r) => {
                    const on = r.from <= i;
                    return (
                      <li
                        key={r.label}
                        className={`flex gap-3 py-2.5 text-sm leading-snug ${on ? "text-foreground/90" : "text-foreground/35 line-through"}`}
                      >
                        <span
                          className={`mt-px shrink-0 font-semibold ${on ? GOLD : "text-foreground/35"}`}
                          aria-label={on ? "incluso" : "non incluso"}
                        >
                          {on ? "✓" : "✕"}
                        </span>
                        <span>{r.label}</span>
                      </li>
                    );
                  })}
                </ul>
                <GoldButton href={t.href} className="mt-6 w-full !px-4">
                  {t.cta}
                </GoldButton>
              </article>
            </Appear>
          ))}
        </div>
        <TicketsOutro />
      </div>
    </section>
  );
}

function TicketsF() {
  // I lotti di prezzo in fila (come Connect): l'early ticket è acceso, gennaio e febbraio spenti, e per ogni biglietto i due prezzi a confronto.
  const phases = [
    { when: "Fino al 31 dicembre 2026", what: "Early ticket", on: true },
    { when: "Da gennaio", what: "Torna il prezzo pieno", on: false },
    { when: "Verso febbraio", what: "Più ci avviciniamo, più il prezzo sale", on: false },
  ];
  return (
    <section className="bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <TicketsIntro />
        <Appear className="mt-14">
          <ol className="grid gap-3 md:grid-cols-3">
            {phases.map((p, i) => (
              <li
                key={p.when}
                className={`relative rounded-2xl px-5 py-4 ${p.on ? "bg-secondary text-ink shadow-lg" : "border border-dashed border-foreground/25 text-foreground/50"}`}
              >
                <p className="font-condensed text-[11px] uppercase tracking-[0.18em] opacity-75">
                  Lotto {i + 1}
                </p>
                <p className="mt-1 font-display text-xl leading-snug">{p.when}</p>
                <p className={`mt-1 text-sm ${p.on ? "text-primary" : ""}`}>{p.what}</p>
                {p.on ? (
                  <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.14em] text-[#282828]">
                    Adesso
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </Appear>
        <div className="mt-8 space-y-4">
          {TICKETS.map((t, i) => (
            <Appear key={t.name}>
              <article
                className={`grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-[1.5fr_0.7fr_0.7fr_13rem] md:items-center ${i === 2 ? "bg-secondary text-ink" : "bg-background text-foreground shadow-md"}`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-3xl leading-none sm:text-4xl">{t.name}</h3>
                    {t.badge ? (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.14em] text-[#282828]">
                        {t.badge}
                      </span>
                    ) : null}
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm leading-snug opacity-85">
                    {t.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className={i === 2 ? "text-primary" : GOLD}>·</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-3 md:contents">
                  <div className="rounded-2xl bg-primary/20 px-4 py-3">
                    <p className="font-condensed text-[10px] uppercase tracking-[0.16em] opacity-70">
                      Lotto 1 · adesso
                    </p>
                    <p className="font-condensed text-4xl font-semibold leading-tight">{t.price}</p>
                    <p className="font-condensed text-[10px] uppercase tracking-[0.16em] opacity-60">
                      IVA inclusa
                    </p>
                  </div>
                  <div className="px-4 py-3 opacity-50">
                    <p className="font-condensed text-[10px] uppercase tracking-[0.16em]">
                      Da gennaio
                    </p>
                    <p className="font-condensed text-3xl leading-tight">{t.full}</p>
                    <p className="font-condensed text-[10px] uppercase tracking-[0.16em]">
                      IVA inclusa
                    </p>
                  </div>
                </div>
                <GoldButton href={t.href} className="w-full !px-4">
                  {t.cta}
                </GoldButton>
              </article>
            </Appear>
          ))}
        </div>
        <TicketsOutro />
      </div>
    </section>
  );
}

/* ============================================================ 19. Location */

function Sky() {
  // Cielo azzurro dietro la cartolina; la foto di Genova sta dentro la cartolina.
  return (
    <div
      className="absolute inset-0 bg-gradient-to-b from-[#7fb6e6] via-[#b9daf3] to-[#e8f2f8]"
      aria-hidden
    />
  );
}

function FotoGenova() {
  return HOTEL_PHOTO ? (
    <figure className="mt-8">
      <img
        src={HOTEL_PHOTO}
        alt="Piazza della Vittoria a Genova, a due passi dalla sala di Ambiziosa 2027"
        className="aspect-[4/3] w-full rounded-2xl object-cover"
        loading="lazy"
      />
      <figcaption className="mt-2 text-[11px] text-[#282828]/55">
        Piazza della Vittoria, a due passi dalla sala
      </figcaption>
    </figure>
  ) : null;
}

function LocationTitle() {
  return (
    <Appear className="max-w-2xl">
      <h2 className="font-display text-3xl leading-tight tracking-tight text-[#282828] sm:text-5xl">
        Ci vediamo a{" "}
        <span className="underline decoration-[#282828]/40 decoration-4 underline-offset-[6px]">
          Genova
        </span>
        , il 6 e 7 febbraio 2027.
      </h2>
      <p className="mt-5 text-[15px] leading-loose text-[#282828] sm:text-[17px]">
        <strong>Space4Business</strong> ·{" "}
        <a
          href={MAPS_SPACE4BUSINESS}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[#282828]/40 underline-offset-4 hover:decoration-[#282828]"
        >
          Viale Brigata Bisagno 2/25, Genova
        </a>
      </p>
    </Appear>
  );
}

const MAPS_SPACE4BUSINESS =
  "https://www.google.com/maps/search/?api=1&query=Space4Business%2C+Viale+Brigata+Bisagno+2%2F25%2C+Genova";

export const MAPS_SPEED_DATE =
  "https://www.google.com/maps/search/?api=1&query=Mentelocale+Bistrot+Palazzo+Ducale%2C+Piazza+Matteotti+5%2C+Genova";

const WHATSAPP_LINE =
  "Se arrivi da fuori, nel gruppo WhatsApp potrai organizzarti con le altre partecipanti per il viaggio e per dormire.";

export function LocationA() {
  // Cartolina: a sinistra il messaggio, a destra le righe "dell'indirizzo" con date e orari, e il francobollo.
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:py-20">
      <Sky />
      <div className="relative mx-auto max-w-6xl">
        <LocationTitle />
        <Appear className="mt-12">
          <div className="relative rotate-0 rounded-md bg-[#fbfaf6] p-6 shadow-2xl sm:p-10 md:-rotate-1">
            {/* Francobollo */}
            <div className="absolute right-5 top-5 flex h-20 w-16 flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#9a7634] bg-[#c9a45c]/15 text-center sm:right-8 sm:top-8 sm:h-24 sm:w-20">
              <span className="font-display text-sm leading-tight text-[#282828]">Genova</span>
              <span className="mt-1 font-condensed text-[10px] uppercase tracking-[0.12em] text-[#9a7634]">
                6 · 7 feb
              </span>
            </div>
            <div className="grid gap-8 md:grid-cols-2 md:gap-0">
              <div className="md:border-r md:border-[#282828]/15 md:pr-10">
                {/* Solo titolo e prima frase lasciano spazio al francobollo */}
                <div className="pr-20 md:pr-0">
                  <p className="font-display text-2xl leading-snug text-[#282828] sm:text-3xl">
                    Ambiziosa 2027
                  </p>
                  <p className="mt-5 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                    Siamo <strong>nel pieno centro di Genova</strong>, a pochi passi dalla stazione
                    di <strong>Genova Brignole</strong>: è quella che ti consiglio.
                  </p>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                  Se il tuo treno arriva a <strong>Genova Piazza Principe</strong>, prendi un treno
                  regionale e fai <strong>una sola fermata</strong> fino a Brignole.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                  {WHATSAPP_LINE}
                </p>
                <FotoGenova />
              </div>
              <div className="md:pl-10 md:pt-24">
                {[
                  <>Sabato 6 e domenica 7 febbraio 2027</>,
                  <>
                    <span className="font-semibold">Sabato</span> · Formazione dalle 9:30 alle 18,
                    speed date dalle 19:30 a Palazzo Ducale, a 15 minuti a piedi
                  </>,
                  <>
                    <span className="font-semibold">Domenica</span> · Laboratorio dalle 9 alle 16
                  </>,
                  <>
                    <span className="font-semibold">Dormire</span> · La zona più comoda è quella della
                    stazione di Brignole, a due passi dalla location
                  </>,
                ].map((line, i) => (
                  <p
                    key={i}
                    className="border-b border-[#282828]/25 py-3 text-[15px] leading-relaxed text-[#282828] sm:text-base"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Appear>
        {!HOTEL_PHOTO ? (
          <Ph kind="DA FORNIRE" className="mt-10 max-w-md bg-background/85">
            foto della location a tutta sezione con cielo azzurro
          </Ph>
        ) : null}
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

function LocationB() {
  // Linea del tempo del weekend in orizzontale (in verticale da telefono), dormire e WhatsApp in due note sotto.
  const days: { day: string; stops: { time: string; what: string }[] }[] = [
    {
      day: "Sabato 6 febbraio",
      stops: [
        { time: "9:30", what: "Formazione dalle 9:30 alle 18" },
        { time: "19:30", what: "speed date dalle 19:30" },
      ],
    },
    {
      day: "Domenica 7 febbraio",
      stops: [
        { time: "9", what: "Laboratorio dalle 9 alle 16" },
      ],
    },
  ];
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:py-20">
      <Sky />
      <div className="relative mx-auto max-w-6xl">
        <LocationTitle />
        <Appear className="mt-14">
          <div className="grid gap-10 md:grid-cols-2 md:gap-6">
            {days.map((d) => (
              <div key={d.day}>
                <p className="font-display text-2xl text-[#282828] sm:text-3xl">{d.day}</p>
                <ol className="relative mt-6 space-y-6 border-l-2 border-[#282828]/30 pl-6 md:flex md:gap-6 md:space-y-0 md:border-l-0 md:border-t-2 md:pl-0 md:pt-6">
                  {d.stops.map((s) => (
                    <li key={s.time} className="relative md:flex-1">
                      <span
                        className="absolute -left-[1.95rem] top-1 h-3.5 w-3.5 rounded-full bg-[#282828] ring-4 ring-[#b9daf3] md:-top-[2.05rem] md:left-0"
                        aria-hidden
                      />
                      <p className="font-condensed text-4xl font-semibold leading-none text-[#282828]">
                        {s.time}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#282828]/85 sm:text-base">
                        {s.what}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Appear>
        <Appear className="mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-background/90 p-5 text-[15px] leading-relaxed text-[#282828] sm:p-6 sm:text-base">
            <p className="font-display text-xl">Dormire</p>
            <p className="mt-2">
              La zona più comoda è quella della stazione di Brignole, a due passi dalla location.
            </p>
          </div>
          <div className="rounded-3xl bg-background/90 p-5 text-[15px] leading-relaxed text-[#282828] sm:p-6 sm:text-base">
            <p>{WHATSAPP_LINE}</p>
          </div>
        </Appear>
        {!HOTEL_PHOTO ? (
          <Ph kind="DA FORNIRE" className="mt-10 max-w-md bg-background/85">
            foto della location a tutta sezione con cielo azzurro
          </Ph>
        ) : null}
      </div>
    </section>
  );
}

/* ============================================================ 21. Domande frequenti */

export function FaqA() {
  // Tre colonne per argomento, con domande e risposte tutte aperte: si scorre con gli occhi.
  return (
    <section id="domande" className="scroll-mt-28 bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-foreground sm:text-6xl">
            Domande <span className={GOLD}>frequenti</span>
          </h2>
        </Appear>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {FAQ_GROUPS.map((g) => (
            <Appear key={g.label}>
              <p className="border-b-2 border-[#282828] pb-3 font-condensed text-sm uppercase tracking-[0.2em] text-foreground">
                {g.label}
              </p>
              <div className="divide-y divide-border">
                {g.items.map((i) => {
                  const f = FAQS[i]!;
                  return (
                    <div key={f.q} className="py-5">
                      <h3 className="font-display text-lg leading-snug text-foreground sm:text-xl">
                        {f.q}
                      </h3>
                      <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-foreground/75">
                        {f.a}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Appear>
          ))}
        </div>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

function FaqB() {
  // Indice delle domande a sinistra e risposta grande a destra (da telefono: le domande scorrono in orizzontale).
  const [active, setActive] = useState(0);
  const f = FAQS[active]!;
  return (
    <section className="bg-secondary px-5 py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Domande <span className="text-primary">frequenti</span>
          </h2>
        </Appear>
        <div className="mt-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <ol className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:block md:space-y-1 md:overflow-visible md:px-0">
            {FAQS.map((x, i) => (
              <li key={x.q} className="shrink-0 snap-start md:shrink">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex w-64 gap-3 rounded-2xl px-4 py-3 text-left text-sm leading-snug transition-colors md:w-full md:text-base ${
                    i === active
                      ? "bg-primary text-[#282828]"
                      : "bg-ink/[0.05] text-ink/80 hover:bg-ink/10"
                  }`}
                >
                  <span className="font-condensed font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{x.q}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="rounded-[2rem] bg-background p-6 text-foreground sm:p-10 md:sticky md:top-24 md:self-start">
            <p className={`font-condensed text-sm uppercase tracking-[0.2em] ${GOLD}`}>
              Domanda {String(active + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-2xl leading-snug sm:text-3xl">{f.q}</h3>
            <div className={`mt-5 space-y-4 ${P_LIGHT}`}>{f.a}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ 22. Chiusura */

function ClosingA() {
  // Foto di Carlotta a tutta altezza accanto al testo allineato a sinistra e firma inclinata.
  return (
    <section className="grid bg-secondary md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative h-80 md:h-auto">
        <img
          src={carlottaPointing}
          alt="Carlotta durante Ambiziosa"
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#282828] to-transparent md:bg-gradient-to-l"
          aria-hidden
        />
      </div>
      <Appear className="px-5 py-16 sm:px-10 sm:py-24 md:px-14 lg:px-20">
        <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
          Perché ho deciso di fare una seconda edizione di <span className="text-primary">Ambiziosa</span>?
        </h2>
        <div className="mt-8">
          <ClosingText />
        </div>
        <Signature className="mt-10" />
      </Appear>
    </section>
  );
}

export function ClosingB() {
  // Titolo enorme a tutta larghezza su chiaro, poi il testo in due colonne con una polaroid di Carlotta appuntata.
  return (
    <section className="overflow-hidden bg-card px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <h2 className="font-display text-[2.6rem] leading-[1.02] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
            Perché ho deciso di fare una seconda edizione di <span className={GOLD}>Ambiziosa</span>?
          </h2>
        </Appear>
        {/* Da telefono: testo, foto, firma. Da computer la foto sta a destra su tutta l'altezza. */}
        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_18rem] md:gap-x-16 md:gap-y-10">
          <Appear>
            <div className="md:columns-2 md:gap-10 [&_p]:break-inside-avoid">
              <ClosingText dark={false} />
            </div>
          </Appear>
          <Appear className="md:col-start-2 md:row-span-2 md:row-start-1">
            <figure className="mx-auto w-60 rotate-3 bg-white p-3 pb-10 shadow-xl md:w-full">
              {/* Foto di chiusura. */}
              <img
                src={carlottaChiusura}
                alt="Carlotta"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </figure>
          </Appear>
          <Appear className="md:col-start-1 md:row-start-2">
            <Signature dark={false} />
          </Appear>
        </div>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

/* ============================================================ Elenco */

export const GRUPPO_3: VariantSection[] = [
  {
    n: 16,
    name: "VIP e Premium",
    chiara:
      "masonry di foto a sinistra e testo a destra su fondo scuro, con etichetta dei biglietti in alto: è la stessa impaginazione delle tavole rotonde.",
    variants: [
      {
        key: "A",
        title: "Striscia di foto e due colonne",
        idea: "Le foto diventano una striscia a tutta larghezza in testa, VIP e Premium stanno affiancati e la call del workbook è un percorso orizzontale in 4 passi: niente masonry e niente colonna di testo singola.",
        render: () => <VipA />,
      },
      {
        key: "B",
        title: "Interruttore VIP / Premium",
        idea: "Su fondo chiaro si legge un biglietto alla volta con un interruttore: è un pezzo interattivo che Chiara non ha e accorcia la sezione.",
        render: () => <VipB />,
      },
    ],
  },
  {
    n: 17,
    name: "Workbook",
    chiara:
      "mockup del manuale a sinistra e testo con bottone a destra, come il bonus del manuale di 150 pagine.",
    variants: [
      {
        key: "A",
        title: "La sezione è una pagina di Notion",
        idea: "Il testo sta dentro un foglio stile Notion con copertina oro, icona e caselle da spuntare: il workbook si vede usandolo, senza mockup a parte.",
        render: () => <WorkbookA />,
      },
      {
        key: "B",
        title: "Sabato, domenica, alle 16",
        idea: "Il workbook raccontato in tre momenti affiancati (l'ultimo scuro, il risultato) e il mockup a tutta larghezza sotto: si legge come un percorso e non come un prodotto.",
        render: () => <WorkbookB />,
      },
    ],
  },
  {
    n: 18,
    name: "Biglietti",
    chiara:
      "tre card uguali a forma di biglietto con tacche e perforazione e quella centrale a colore pieno, come Standard, Round Table e Mastermind.",
    variants: [
      {
        key: "A",
        title: "Tabella di confronto",
        idea: "Una tabella con le voci in riga e i tre biglietti in colonna (spunte): si vede subito cosa aggiunge ogni biglietto; da telefono prezzi in alto e lista con spunte S V P.",
        render: () => <TicketsA />,
      },
      {
        key: "B",
        title: "Livelli a gradini",
        idea: "Tre fasce larghe impilate e sfalsate come gradini, dalla chiara allo scuro: il biglietto è un livello da salire e non un tagliando.",
        render: () => <TicketsB />,
      },
      {
        key: "C",
        title: "Un pass alla volta",
        idea: "Come Unscripted e Bali Mastermind: scegli il biglietto in alto e una sola card scura mostra tutto quello che include, il prezzo e i posti.",
        render: () => <TicketsC />,
      },
      {
        key: "D",
        title: "Biglietti con la testata",
        idea: "Come Marketers Village: testata colorata con il bordo smerlato, prezzo grande al centro, perforazione e voci sotto.",
        render: () => <TicketsD />,
      },
      {
        key: "E",
        title: "Voci barrate",
        idea: "Come Instabrunch: ogni biglietto ha la lista completa e le voci che non include restano barrate.",
        render: () => <TicketsE />,
      },
      {
        key: "F",
        title: "Lotti di prezzo",
        idea: "Come Connect: i tre lotti in fila con l'early ticket acceso, poi ogni biglietto con il prezzo di adesso e quello da gennaio.",
        render: () => <TicketsF />,
      },
    ],
  },
  {
    n: 19,
    name: "Dove ci vediamo",
    chiara:
      "card con tabella etichetta e valore in stile scheda tecnica (date, sabato, domenica, dormire), come la card scura di Chiara.",
    variants: [
      {
        key: "A",
        title: "Cartolina da Genova",
        idea: "Sopra il cielo azzurro le informazioni stanno su una cartolina con francobollo: messaggio a sinistra e righe dell'indirizzo a destra, niente tabella.",
        render: () => <LocationA />,
      },
      {
        key: "B",
        title: "Linea del tempo del weekend",
        idea: "Gli orari diventano una linea del tempo con i numeri grandi (9:30, 19:30, 9, 16): si vede la giornata e non si legge una scheda.",
        render: () => <LocationB />,
      },
    ],
  },
  {
    n: 21,
    name: "Domande frequenti",
    chiara: "accordion stretto e centrato con titolo centrato sopra, come la FAQ di Chiara.",
    variants: [
      {
        key: "A",
        title: "Tre colonne per argomento",
        idea: "Domande divise in Logistica, Fa per me? e Il biglietto (etichette nuove da approvare), con le risposte già aperte: niente accordion.",
        render: () => <FaqA />,
      },
      {
        key: "B",
        title: "Indice e risposta grande",
        idea: "Su fondo scuro, l'elenco delle domande a sinistra e la risposta in una card chiara grande a destra; da telefono le domande scorrono in orizzontale.",
        render: () => <FaqB />,
      },
    ],
  },
  {
    n: 22,
    name: "Chiusura",
    chiara:
      'lettera centrata su fondo scuro con righe brevi e firma sotto, come la chiusura "Sei Unconventional?".',
    variants: [
      {
        key: "A",
        title: "Foto di Carlotta e firma",
        idea: "Metà sezione è la foto di Carlotta a tutta altezza, il testo è allineato a sinistra e la firma è inclinata con un ricciolo d'oro.",
        render: () => <ClosingA />,
      },
      {
        key: "B",
        title: "Titolo gigante e polaroid",
        idea: "Su chiaro, la domanda a caratteri enormi a tutta larghezza, il testo in due colonne e una polaroid di Carlotta appuntata di lato.",
        render: () => <ClosingB />,
      },
    ],
  },
];
