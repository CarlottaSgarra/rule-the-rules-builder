/* Sales page Ambiziosa 2027, sezioni aggiunte il 14/12/2026 (richiesta di Andrea sulle obiezioni):
   - QuattroLeve: le 4 differenze rispetto agli altri eventi, in 4 riquadri, sopra "Chi ti guida".
   - InvestimentoNumeriPiccoli: risposta a "è un passo troppo grande per i miei numeri", subito prima dei biglietti.
   Testi in clienti/carlotta-sgarra/lanci/ambiziosa-2027/pagine/sales-page-2027/proposta-modifiche-obiezioni-sales-page-ambiziosa-2027.md */
import { Appear, BookCta, GOLD, P_DARK, P_LIGHT } from "@/components/ambiziosa-2027/kit";

const LEVE: { titolo: string; righe: string[] }[] = [
  {
    titolo: "La domenica apri il computer e costruisci",
    righe: [
      "Agli altri eventi di solito funziona così: stai seduta due giorni ad ascoltare, riempi un quaderno di appunti e il lunedì non sai da dove partire.",
      "Ecco, ci sono passata un sacco di volte anch'io: uscivo carica a mille e dopo una settimana ero punto e a capo.",
      "Per questo ad Ambiziosa la domenica è un laboratorio, dove ti siedi con il tuo gruppo, apri il computer e costruisci la struttura di un progetto dall'inizio alla fine.",
      "Così torni a casa con uno schema già provato da riportare sulla tua attività.",
    ],
  },
  {
    titolo: "A correggervi è chi fa questo lavoro ogni giorno insieme a me",
    righe: [
      "Di solito sul palco c'è un relatore che ti spiega la teoria e poi se ne va.",
      "Qui con me salgono Sharon, Vito, Matteo e Andrea, cioè le persone che ogni giorno seguono i miei contenuti, le ads, le tasse, i percorsi di vendita e i lanci.",
      "La domenica poi passeranno da ogni gruppo e ognuno correggerà la sua parte.",
      "Insomma, vedi con i tuoi occhi chi fa cosa e come ci dividiamo il lavoro.",
    ],
  },
  {
    titolo: "Siamo in 100 e ci conosciamo tutte",
    righe: [
      "Agli eventi da mille persone di solito torni a casa con le slide e nessun contatto nuovo.",
      "Qui invece ci si conosce già prima di partire, nel gruppo WhatsApp.",
      "A Genova poi ci si ritrova allo speed date del sabato sera e al tavolo del laboratorio.",
      "Magari ci arrivi da sola, ma riparti con delle colleghe con cui restare in contatto.",
    ],
  },
  {
    titolo: "Te lo racconto io, che ci sono passata",
    righe: [
      "Capita spesso che a parlare di struttura sul palco sia chi l'ha studiata sui libri.",
      "Io la mia l'ho costruita un pezzo alla volta, partendo da pochi clienti e da mesi molto magri, quindi i dubbi di chi oggi è ancora piccola li conosco uno per uno.",
      "Per questo ad Ambiziosa ti racconto le scelte che ho fatto, gli sbagli e quello che rifarei, così ti risparmi un bel po' di errori.",
    ],
  },
];

export function QuattroLeve() {
  return (
    <section className="bg-secondary px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Appear className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-5xl">
            Perché Ambiziosa è diverso dagli{" "}
            <span className="text-primary">altri eventi a cui sei stata</span>?
          </h2>
          <p className="mt-6 text-lg italic leading-relaxed text-ink/85 sm:text-xl">Beh, considera queste quattro cose.</p>
        </Appear>
        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          {LEVE.map((l, i) => (
            <Appear key={l.titolo} className="h-full">
              <article className="h-full rounded-3xl border border-primary/40 bg-[#F4F2EE]/[0.04] p-7 sm:p-9">
                <p className="font-display text-5xl leading-none text-primary sm:text-6xl" aria-hidden>
                  {i + 1}
                </p>
                <h3 className="mt-5 font-display text-2xl leading-tight tracking-tight text-ink sm:text-[1.7rem]">
                  {l.titolo}
                </h3>
                <div className="mt-5 space-y-3">
                  {l.righe.map((r) => (
                    <p key={r} className={P_DARK}>
                      {r}
                    </p>
                  ))}
                </div>
              </article>
            </Appear>
          ))}
        </div>
        <Appear className="mt-12">
          <BookCta dark />
        </Appear>
      </div>
    </section>
  );
}

const INVESTIMENTO = [
  "Ti capisco, perché sono genovese e sono cresciuta sentendomi ripetere che bisogna essere braccino corto e risparmiare su tutto.",
  "Poi ho aperto la partita IVA e mi sono accorta che quando lavori in proprio i soldi escono in continuazione: commercialista, tasse, strumenti, formazione, collaboratori.",
  "All'inizio andavo in panico a ogni spesa.",
  "A un certo punto però ho capito che con quei soldi stavo costruendo le fondamenta di quello che ho oggi.",
  "Ed è proprio nei mesi in cui fatturi poco che conviene scegliere dove andare, perché correggere la rotta più avanti ti costerà tempo e soldi che a quel punto avrai meno voglia di spendere.",
  "Il sabato lo chiudiamo con il previsionale, così tornerai a casa sapendo come si decide quanto fatturare nel 2027, quanto mettere da parte per le tasse e quanto ti resta per crescere.",
];

export function InvestimentoNumeriPiccoli() {
  return (
    <section className="bg-background px-5 py-16 sm:py-20">
      <Appear className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Ti sembra un investimento troppo grande per{" "}
          <span className={GOLD}>quello che fatturi adesso</span>?
        </h2>
        <div className="mt-8 space-y-3">
          {INVESTIMENTO.map((r) => (
            <p key={r} className={P_LIGHT}>
              {r}
            </p>
          ))}
          <p className={P_LIGHT}>
            <strong>E se ti è più comodo, puoi pagare il biglietto a rate con PayPal o con Klarna, allo stesso prezzo.</strong>
          </p>
        </div>
      </Appear>
      <Appear className="mt-12">
        <BookCta />
      </Appear>
    </section>
  );
}
