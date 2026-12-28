import { Appear, GoldButton } from "@/components/ambiziosa-2027/kit";
import { LinkQuiz } from "@/components/ambiziosa-2027/quiz";

// Il programma dei due giorni in stile menù (28/12/2026): testo di Carlotta del 26/12,
// grafica approvata da Andrea. Il PDF ha lo stesso testo: se cambia qui, va rifatto anche quello.
const PDF_PROGRAMMA = "/ambiziosa-2027/programma-ambiziosa-2027.pdf";

type Voce = { titolo: string; nota: string; righe: string[] };

const MATTINA_1: Voce[] = [
  {
    titolo: "Identità",
    nota: "Carlotta Sgarra",
    righe: [
      "Cosa vuol dire avere un'identità e come si cresce senza perdere se stesse.",
      "Farai l'esercizio identitario e ti racconterò com'è stato passare da freelance ad azienda.",
    ],
  },
  {
    titolo: "Contenuti",
    nota: "Sharon Convertino",
    righe: [
      "La strategia di contenuti identitaria, costruita dal vivo: un metodo che ti porti a casa e che poi potrai rifare da sola.",
    ],
  },
];

const MATTINA_2: Voce[] = [
  {
    titolo: "Ads",
    nota: "Vito Longo",
    righe: ["Come si usano le sponsorizzate per far arrivare le persone giuste."],
  },
  {
    titolo: "La parte fiscale",
    nota: "Matteo Pesce",
    righe: [
      "Quando conviene lasciare il forfettario, cosa cambia e quanto si paga di tasse.",
      "Te lo spiega un commercialista.",
    ],
  },
];

const POMERIGGIO: Voce[] = [
  {
    titolo: "Il sistema di offerte",
    nota: "Carlotta Sgarra",
    righe: [
      "Perché un'offerta e una call non bastano più e come far girare insieme low, mid e high ticket.",
    ],
  },
  {
    titolo: "Il funnel",
    nota: "Andrea Bonomo",
    righe: ["Il percorso che porta una persona da quando ti scopre a quando compra."],
  },
  {
    titolo: "Il team",
    nota: "Carlotta Sgarra",
    righe: ["Come si costruisce, quanto chiedere e come tenerlo organizzato."],
  },
  {
    titolo: "Previsionale e visione",
    nota: "Carlotta Sgarra",
    righe: [
      "Le colonne portanti: gli errori, i punti saldi e la gestione emotiva, che è il 90% del fare impresa.",
      "Poi il previsionale e la visione: stare nei vuoti per capire dove vuoi andare.",
    ],
  },
  {
    titolo: "Q&A finale",
    nota: "Un'ora",
    righe: ["Spazio a tutte le domande, poi ti consegniamo il workbook per il giorno dopo."],
  },
];

const DOMENICA: string[] = [
  "La domenica lavorerai con il tuo gruppo su un progetto di business creato dal mio team, vicino alle professioni di chi partecipa.",
  "Ogni gruppo ne riceve uno e lo risolve da cima a fondo, con il workbook e con il team che corregge.",
  "Si lavora in gruppi da 4 a 6 persone, con professioni diverse e mai due concorrenti nello stesso gruppo.",
  "Allenarti su un progetto che non è il tuo ti aiuta a vedere tutto con lucidità, così il lunedì sarai pronta a rifarlo sul tuo business.",
];

const ESERCIZI = [
  "L'identità",
  "La strategia di contenuti",
  "Il sistema di offerte",
  "Le ads",
  "Il funnel",
  "Il previsionale e la visione",
];

const ETICHETTA = "font-condensed text-[13px] font-semibold uppercase tracking-[0.12em]";
const SCHEDA = "flex flex-col gap-9 rounded-3xl px-5 py-8 sm:px-10 sm:py-12 lg:p-[60px]";

// I puntini che portano dal titolo al nome, come nei menù.
function Puntini() {
  return (
    <span
      className="mb-1.5 min-w-5 flex-1 border-b-2 border-dotted border-[#c9a45c]"
      aria-hidden
    />
  );
}

function VoceMenu({ voce }: { voce: Voce }) {
  return (
    <li>
      <div className="flex items-end gap-2.5">
        <h5 className="font-display text-2xl leading-[1.15] tracking-normal text-foreground">
          {voce.titolo}
        </h5>
        <Puntini />
        <span className={`${ETICHETTA} whitespace-nowrap leading-normal text-foreground`}>
          {voce.nota}
        </span>
      </div>
      <div className="mt-1.5 space-y-0.5 text-[15px] leading-normal text-[#5c5a56]">
        {voce.righe.map((riga) => (
          <p key={riga}>{riga}</p>
        ))}
      </div>
    </li>
  );
}

function Pausa({ testo }: { testo: string }) {
  return (
    <p className={`${ETICHETTA} flex items-center gap-4 text-[#5c5a56]`}>
      <span className="h-px flex-1 bg-[#cfcac1]" aria-hidden />
      {testo}
      <span className="h-px flex-1 bg-[#cfcac1]" aria-hidden />
    </p>
  );
}

function Testata({
  giorno,
  frase,
  orario,
  scura = false,
}: {
  giorno: string;
  frase: string;
  orario: string;
  scura?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-8">
      <div>
        <h3
          className={`font-display text-[2.5rem] leading-[1.05] tracking-normal sm:text-[3.5rem] ${scura ? "text-[#f4f2ee]" : "text-foreground"}`}
        >
          {giorno}
        </h3>
        <p className={`mt-1.5 text-[17px] leading-relaxed ${scura ? "text-[#d8d4cc]" : "text-[#5c5a56]"}`}>
          {frase}
        </p>
      </div>
      <p className={`${ETICHETTA} shrink-0 ${scura ? "text-[#f4f2ee]" : "text-foreground"}`}>
        {orario}
      </p>
    </div>
  );
}

const PORTATA = "font-display text-[1.75rem] leading-tight tracking-normal";

export function ProgrammaMenu() {
  return (
    <section className="bg-background px-4 py-14 sm:py-24">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6">
        <Appear className="pb-4 text-center">
          <p className={`${ETICHETTA} text-[#5c5a56]`}>Genova · 6 e 7 febbraio 2027 · 100 posti</p>
          <h2 className="mt-3.5 font-display text-[2.5rem] leading-[1.05] tracking-normal text-foreground text-balance lg:text-[3.5rem]">
            Il <span className="text-[var(--gold-text)]">programma</span> di Ambiziosa 2027
          </h2>
          <p className="mx-auto mt-3.5 max-w-[640px] text-lg leading-relaxed text-[#5c5a56]">
            Due giorni per costruire la struttura del tuo progetto: il sabato impari, la domenica lo
            metti in pratica insieme alle altre.
          </p>
          <LinkQuiz />
        </Appear>

        <Appear>
          <div className={`${SCHEDA} bg-card`}>
            <Testata
              giorno="Sabato"
              frase="Ti facciamo vedere come si costruisce la struttura, un pezzo alla volta."
              orario="Formazione · dalle 9:30 alle 18"
            />
            <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col gap-6">
                <h4 className={`${PORTATA} text-[var(--gold-text)]`}>Mattina</h4>
                <ul className="space-y-6">
                  {MATTINA_1.map((v) => (
                    <VoceMenu key={v.titolo} voce={v} />
                  ))}
                </ul>
                <Pausa testo="Pausa" />
                <ul className="space-y-6">
                  {MATTINA_2.map((v) => (
                    <VoceMenu key={v.titolo} voce={v} />
                  ))}
                </ul>
                <Pausa testo="Pranzo" />
              </div>
              <div className="flex flex-col gap-6">
                <h4 className={`${PORTATA} text-[var(--gold-text)]`}>Pomeriggio</h4>
                <ul className="space-y-6">
                  {POMERIGGIO.map((v) => (
                    <VoceMenu key={v.titolo} voce={v} />
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-background px-6 py-5 md:flex-row md:items-center md:justify-between md:gap-8">
              <div>
                <h4 className={`${PORTATA} text-foreground`}>Speed date</h4>
                <p className="mt-1 text-[15px] leading-normal text-[#5c5a56]">
                  Un minuto a testa e poi si cambia, così puoi conoscere tutti i partecipanti e stringere
                  legami con loro.
                </p>
              </div>
              <p className={`${ETICHETTA} shrink-0 text-foreground`}>Sabato sera · dalle 19:30</p>
            </div>
          </div>
        </Appear>

        <Appear>
          <div className={`${SCHEDA} bg-[#282828]`}>
            <Testata
              giorno="Domenica"
              frase="Si mette in pratica tutto quello che hai imparato il sabato."
              orario="Laboratorio pratico · dalle 9 alle 16"
              scura
            />
            <div className="grid gap-9 lg:grid-cols-2 lg:gap-16">
              <div>
                <h4 className={`${PORTATA} text-[#c9a45c]`}>Un progetto per ogni gruppo</h4>
                <div className="mt-5 space-y-2.5 text-base leading-relaxed text-[#d8d4cc]">
                  {DOMENICA.map((riga) => (
                    <p key={riga}>{riga}</p>
                  ))}
                </div>
              </div>
              <div>
                <h4 className={`${PORTATA} text-[#c9a45c]`}>Sei esercizi, presi dal sabato</h4>
                <ol className="mt-5 space-y-3.5">
                  {ESERCIZI.map((nome, i) => (
                    <li
                      key={nome}
                      className="flex items-end gap-2.5 font-display text-[22px] leading-[1.15] text-[#f4f2ee]"
                    >
                      <span>{nome}</span>
                      <Puntini />
                      <span className="text-[#c9a45c]">{i + 1}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
              <div>
                <h4 className="font-display text-2xl leading-tight tracking-normal text-[#f4f2ee]">
                  Chiusura sul palco
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#d8d4cc]">
                  Ogni capogruppo presenta il progetto del suo gruppo, poi c'è il premio.
                </p>
              </div>
              <div>
                <h4 className="font-display text-2xl leading-tight tracking-normal text-[#f4f2ee]">
                  Con il biglietto Armatura
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#d8d4cc]">
                  Lavorerai sul tuo business nel mastermind successivo, circa un mese dopo l'evento.
                </p>
              </div>
            </div>
          </div>
        </Appear>

        <Appear className="flex flex-col items-center justify-center gap-3.5 pt-4 md:flex-row">
          <GoldButton>Prenota il tuo biglietto</GoldButton>
          <a
            href={PDF_PROGRAMMA}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-foreground px-6 py-3 text-center font-condensed text-sm font-semibold uppercase tracking-[0.15em] text-foreground transition-transform hover:-translate-y-0.5 sm:px-10"
          >
            Scarica il programma in PDF
          </a>
        </Appear>
      </div>
    </section>
  );
}
