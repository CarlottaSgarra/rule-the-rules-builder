import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { VariantSection } from "@/components/ambiziosa-2027/kit";
import {
  Appear,
  BookCta,
  Eyebrow,
  GOLD,
  P_DARK,
  P_LIGHT,
  ParaGap,
  Ph,
  PhotoPh,
  PlayCircle,
  useInView,
  useReducedMotion,
  WHATSAPP_DOMANDE,
  IconaWhatsAppPiccola,
} from "@/components/ambiziosa-2027/kit";
import carlottaPointing from "@/assets/carlotta-pointing.jpg";
import carlottaPorto from "@/assets/carlotta-porto.webp";
import sharonSpeaking from "@/assets/sharon-speaking.jpg";
import fotoVito from "@/assets/vito-longo.webp";
import fotoAndrea from "@/assets/andrea-bonomo.webp";
import fotoMatteo from "@/assets/matteo-pesce.webp";
import proof1 from "@/assets/social-proof-1.jpg";
import proof5 from "@/assets/social-proof-5.jpg";
import proof7 from "@/assets/social-proof-7.jpg";
import proof11 from "@/assets/social-proof-11.jpg";
import proof2Net from "@/assets/social-proof-2.jpg";
import proof4Net from "@/assets/social-proof-4.jpg";
import proof8Net from "@/assets/social-proof-8.jpg";
import proof13Net from "@/assets/social-proof-13.jpg";
import netChiacchiere from "@/assets/ambiziosa-networking-chiacchiere.webp";
import netBrindisi from "@/assets/ambiziosa-networking-brindisi.webp";
import netAbbraccio from "@/assets/ambiziosa-networking-abbraccio.webp";
import netSharonCarlotta from "@/assets/ambiziosa-sharon-carlotta-web.jpg";

/* Gruppo 2: sezioni 8 (Host), 9 (Team), 10 (Per chi è), 11 (Video), 13 (Trasformazione), 14 (Networking).
   Copy identico a src/routes/ambiziosa-2027.tsx: cambia solo l'impaginazione. */

/* ================================================================ 8. Host */

// La bio, scritta come la racconterebbe Carlotta a voce.
const HOST_PARAS: React.ReactNode[] = [
  <>
    Lavoro con professioniste e imprenditrici che hanno voglia di far crescere la loro attività e di darle <strong>una struttura che regga</strong>, però senza snaturarsi per strada.
  </>,
  <>
    Ti racconto un attimo da dove arrivo.<br />Ho iniziato con un telefono in mano, in una stanza che
    dividevo con i miei due fratelli, con il gatto che mi faceva compagnia come se fosse il mio
    primo fan e <strong>una paura matta di deludere i miei genitori</strong>.
  </>,
  <>
    Lavoravo dieci ore al giorno e a fine mese sul conto c'erano sempre gli stessi{" "}
    <strong>800 euro</strong>.<br />Più di una volta mi sono chiesta se fosse un lavoro o solo una
    passione che mi costava un sacco.
  </>,
  <>
    Allora mi sono messa a studiare tantissimo: in formazione ho speso{" "}
    <strong>più di 70.000 euro</strong> e piano piano le clienti sono arrivate.
    <ParaGap />
    Il problema è che avevo mesi da 5.000 euro e poi mesi da 800 e io mi sentivo sempre indietro,
    anche quando facevo tutto giusto.
  </>,
  <>
    Le cose sono cambiate quando ho smesso di guardare cosa facevano le altre e{" "}
    <strong>ho rimesso al centro me stessa</strong>.<br />Da lì sono cambiati i contenuti, le clienti e anche i soldi.<br />Poi, un pezzo alla volta, sono arrivati la struttura e il team.
  </>,
  <>
    Oggi ho un'azienda, un team che per me è una famiglia e{" "}
    <strong>ho accompagnato più di 1.500 professioniste</strong>.
  </>,
  <>
    Ti dico la verità: per imparare tutto questo ho perso{" "}
    <strong>tanto tempo, libertà, felicità e soldi</strong>, perché in Italia nessuno te lo insegna.<br />Un po' di gelosia per quello che ho costruito ce l'ho, però ad Ambiziosa ti porto lo stesso i
    miei sbagli e quello che ho capito, così magari tu ci arrivi prima di me (e con qualche errore
    in meno).
  </>,
];

// A: copertina da rivista. Nome enorme a tutta larghezza, foto orizzontale sotto, testo su due colonne.
function HostCover() {
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <Eyebrow>Chi ti guida</Eyebrow>
          <h2 className="mt-3 font-display text-[3.4rem] leading-[0.95] tracking-tight text-foreground sm:text-[7rem] lg:text-[9rem]">
            Carlotta <span className={GOLD}>Sgarra</span>
          </h2>
        </Appear>
        <Appear className="relative mt-8 sm:mt-10">
          <img
            src={carlottaPointing}
            alt="Carlotta Sgarra sul palco"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_18%] sm:aspect-[2/1] sm:object-[50%_8%]"
            loading="lazy"
          />
          <p className="absolute bottom-4 right-4 max-w-[16rem] rounded-2xl bg-[#282828]/85 px-4 py-3 font-display text-lg leading-snug text-ink backdrop-blur sm:bottom-8 sm:right-8 sm:max-w-sm sm:text-2xl">
            Ho accompagnato più di <span className="text-primary">1.500 professioniste</span>.
          </p>
        </Appear>
        <Appear className="mt-12">
          <div
            className={`gap-12 space-y-5 md:columns-2 [&>p]:break-inside-avoid first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-[var(--gold-text)] ${P_LIGHT}`}
          >
            {HOST_PARAS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Appear>
      </div>
    </section>
  );
}

// B: foto di Carlotta da uno shooting a sinistra, la sua storia raccontata a destra.
const HOST_NUMERI = [
  { n: "30k/mese", t: "con la mia azienda" },
  { n: "70.000 €", t: "spesi in formazione" },
  { n: "1.500", t: "professioniste accompagnate" },
];

export function HostTimeline() {
  return (
    <section className="bg-card px-5 py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[4fr_7fr] md:gap-14 lg:gap-20">
        <Appear className="mx-auto w-full max-w-md md:sticky md:top-32">
          <div className="relative">
            <img
              src={carlottaPorto}
              alt="Carlotta Sgarra al porto di Genova"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[50%_25%] md:aspect-[3/4]"
              loading="lazy"
            />
            <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#282828]/85 px-5 py-4 text-[15px] leading-snug text-ink backdrop-blur sm:inset-x-6 sm:bottom-6 sm:text-base">
              Ho costruito <span className="font-semibold text-primary">un'azienda da <span className="whitespace-nowrap">30.000 €/mese</span></span>.
              <br />
              Ad Ambiziosa ti racconto come ci sono arrivata, sbagli compresi.
            </p>
          </div>
        </Appear>
        <div>
          <Appear>
            <Eyebrow>Chi ti guida</Eyebrow>
            <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight text-foreground sm:text-6xl">
              Ciao, sono <span className={GOLD}>Carlotta</span>
            </h2>
          </Appear>
          <div className="mt-8 space-y-5">
            {HOST_PARAS.map((p, i) => (
              <Appear key={i}>
                <p className={P_LIGHT}>{p}</p>
              </Appear>
            ))}
          </div>
          <Appear>
            <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-[#b8914a]/40 pt-8 sm:gap-6">
              {HOST_NUMERI.map((x) => (
                <div key={x.n}>
                  <dt className="font-condensed text-2xl font-semibold leading-none text-[var(--gold-text)] sm:text-4xl">
                    {x.n}
                  </dt>
                  <dd className="mt-2 text-sm leading-snug text-muted-foreground">{x.t}</dd>
                </div>
              ))}
            </dl>
          </Appear>
        </div>
      </div>
      <Appear className="mt-12">
        <BookCta />
      </Appear>
    </section>
  );
}

/* ================================================================ 9. Team */

const TEAM: {
  name: string;
  role: string;
  line: string;
  bio?: string;
  photo?: string;
  photoPos?: string;
}[] = [
  {
    name: "Sharon Convertino",
    role: "Contenuti e organico",
    line: "Ti mostra dal vivo come si costruisce una strategia di contenuti tua per crescere in organico.",
    bio: "Content creation expert: segue strategia, riprese, montaggio e identità dei contenuti. Ti aiuta a creare quello che le altre non hanno il coraggio di pubblicare.",
    photo: sharonSpeaking,
    photoPos: "35% 40%",
  },
  {
    name: "Vito Longo",
    role: "Ads",
    line: "La mattina spiega come far arrivare persone nuove con le ads, il pomeriggio come collegarle al tuo percorso di vendita.",
    bio: "Esperto di ads: segue campagne, creatività e budget delle sponsorizzate. Ti aiuta a far arrivare il tuo messaggio alle persone giuste, anche a quelle che ancora non ti conoscono.",
    photo: fotoVito,
    photoPos: "50% 35%",
  },
  {
    name: "Matteo Pesce",
    role: "Commercialista",
    line: "Chiarisce quando conviene passare da freelance a società, cosa cambia e quanto si paga di tasse.",
    bio: "Commercialista: la figura che mette più paura alle imprenditrici, ma in realtà quella più preziosa in qualsiasi team. Ti aiuta a capire quanto ti resta davvero in tasca e quando conviene passare a società.",
    photo: fotoMatteo,
    photoPos: "50% 35%",
  },
  {
    name: "Andrea Bonomo",
    role: "Percorso di vendita e lanci",
    line: "Fa vedere come si porta una persona dal tuo profilo all'acquisto e come si organizza un lancio.",
    bio: "Esperto di percorsi di vendita e lanci: segue pagine, email e lanci di percorsi e videocorsi. Ti aiuta a portare chi ti segue fino all'acquisto, senza ansia e senza stress.",
    photo: fotoAndrea,
    photoPos: "50% 35%",
  },
];

function TeamTitle({ dark = false }: { dark?: boolean }) {
  return (
    <>
      <h2
        className={`text-balance font-display text-3xl leading-tight tracking-tight sm:text-5xl lg:w-[60rem] ${dark ? "text-ink" : "text-foreground"}`}
      >
        Sul palco non ci salgo da sola, ma con{" "}
        <span className={dark ? "text-primary" : GOLD}>
          il team che lavora con me ogni giorno
        </span>
      </h2>
      <p className={`mt-6 ${dark ? P_DARK : P_LIGHT}`}>
        Sono le persone che conoscono il mio lavoro dall'interno: il sabato saliranno sul palco con
        i loro interventi e la domenica correggeranno il lavoro del tuo gruppo.
      </p>
    </>
  );
}

// A: locandina, il team come elenco del cast di uno spettacolo. Nessuna card, nessuna freccia.
export function TeamCast() {
  return (
    <section className="bg-secondary px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Appear className="max-w-3xl">
          <TeamTitle dark />
        </Appear>
        <ul className="mt-12 border-t border-ink/15">
          {TEAM.map((m, i) => (
            <Appear key={m.name}>
              <li className="grid gap-4 border-b border-ink/15 py-7 sm:grid-cols-[3rem_6.5rem_1fr_auto] sm:items-center sm:gap-6">
                <span className="hidden font-condensed text-lg text-primary sm:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="h-24 w-24 rounded-full object-cover sm:h-24 sm:w-24"
                    style={{ objectPosition: m.photoPos }}
                    loading="lazy"
                  />
                ) : (
                  <PhotoPh
                    label={`foto di ${m.name}`}
                    dark
                    className="h-24 w-24 rounded-full !p-1 [&_[role=note]]:!px-1.5 [&_[role=note]]:!py-1 [&_[role=note]]:text-[9px]"
                  />
                )}
                <div>
                  <h3 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
                    {m.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink/75 sm:text-base">
                    {m.line}
                  </p>
                  {m.bio ? (
                    <p className="mt-2 max-w-xl text-sm italic leading-relaxed text-ink/60">{m.bio}</p>
                  ) : null}
                </div>
                <p className="font-condensed text-sm uppercase tracking-[0.25em] text-primary sm:text-right">
                  {m.role}
                </p>
              </li>
            </Appear>
          ))}
        </ul>
        <Appear className="mt-12">
          <BookCta dark />
        </Appear>
      </div>
    </section>
  );
}

// B: mosaico. Sharon (l'unica con la foto) in un riquadro grande con il nome sopra la foto,
// gli altri in riquadri più piccoli tutti diversi, l'ultimo pieno d'oro.
function TeamBento() {
  const [sharon, ...rest] = TEAM;
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear className="max-w-3xl">
          <TeamTitle />
        </Appear>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-[auto_auto]">
          {sharon ? (
            <Appear className="md:row-span-2">
              <article className="relative h-full min-h-[28rem] overflow-hidden rounded-[2rem]">
                <img
                  src={sharon.photo}
                  alt={sharon.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: sharon.photoPos }}
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#282828] via-[#282828]/40 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="font-condensed text-xs uppercase tracking-[0.25em] text-primary">
                    {sharon.role}
                  </p>
                  <h3 className="mt-2 font-display text-5xl leading-none tracking-tight text-ink">
                    {sharon.name}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/85 sm:text-base">
                    {sharon.line}
                  </p>
                  {sharon.bio ? (
                    <Ph kind="DA FORNIRE" dark className="mt-3 text-xs sm:text-sm">
                      {sharon.bio}
                    </Ph>
                  ) : null}
                </div>
              </article>
            </Appear>
          ) : null}
          {rest.map((m, i) => (
            <Appear key={m.name}>
              <article
                className={`flex h-full flex-col gap-4 rounded-[2rem] p-6 sm:p-7 ${
                  i === 1 ? "bg-secondary text-ink" : "bg-card text-foreground"
                }`}
              >
                <PhotoPh
                  label={`foto di ${m.name}`}
                  dark={i === 1}
                  className="h-28 w-full shrink-0 rounded-2xl !p-2 [&_[role=note]]:text-[11px]"
                />
                <div>
                  <p
                    className={`font-condensed text-xs uppercase tracking-[0.25em] ${i === 1 ? "text-primary" : GOLD}`}
                  >
                    {m.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                    {m.name}
                  </h3>
                  <p
                    className={`mt-2 text-[15px] leading-relaxed ${i === 1 ? "text-ink/80" : "text-foreground/80"}`}
                  >
                    {m.line}
                  </p>
                  {m.bio ? (
                    <Ph kind="DA FORNIRE" dark={i === 1} className="mt-3 text-xs">
                      {m.bio}
                    </Ph>
                  ) : null}
                </div>
              </article>
            </Appear>
          ))}
          <Appear>
            <article
              className="flex h-full flex-col justify-center rounded-[2rem] p-6 text-[#282828] sm:p-7"
              style={{ backgroundImage: "var(--gradient-gold)" }}
            >
              <p className="font-condensed text-xs uppercase tracking-[0.25em]">In arrivo</p>
              <h3 className="mt-1 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                Altri formatori
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed">
                Stiamo chiudendo gli ultimi nomi: li scoprirai qui.
              </p>
            </article>
          </Appear>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 10. Per chi è */

const YES: React.ReactNode[] = [
<>Hai dei clienti, ma <strong>non sono ancora stabili</strong>: magari sono pochi oppure un mese ci sono e quello dopo no.<br />Intanto fai quasi tutto da sola, dai contenuti ai preventivi alle undici di sera.</>,
<>Ti ripeti spesso <strong>"Se mi fermo io, si ferma tutto"</strong>.<br />Infatti l'ultima volta che hai provato a prenderti una settimana di ferie hai lavorato lo stesso, solo dal telefono.</>,
<>Questo mese il lavoro c'è, ma <strong>non sai se ci sarà anche fra due mesi</strong>, così finisci per dire di sì a tutto per paura del mese vuoto.</>,
<>Vuoi entrare nel 2027 sapendo <strong>quanto vuoi fatturare, con quali offerte e in quali mesi proporle</strong>, invece di scoprirlo un mese alla volta.</>,
];
const NO = [
  "Non hai ancora venduto niente: in quel caso ti conviene partire dai primi clienti e pensare alla struttura più avanti.",
  "Cerchi un evento in cui stare seduta ad ascoltare con il telefono in mano: qui si viene con il computer e la domenica si lavora.",
  "Speri che due giorni sistemino tutto da soli (magari fosse così, perché lo vorrei anch'io per prima).",
];

function ForWhoTitle({ center = false }: { center?: boolean }) {
  return (
    <h2
      className={`font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}
    >
      Ma quindi, Ambiziosa <span className={GOLD}>fa per te o no?</span>
    </h2>
  );
}

// Una riga di checklist che si spunta quando arriva sullo schermo.
function CheckRow({ text, delay, yes }: { text: React.ReactNode; delay: number; yes: boolean }) {
  const { ref, inView } = useInView<HTMLLIElement>({ threshold: 0.4 });
  return (
    <li ref={ref} className="flex items-center gap-4 border-b border-border py-5 sm:gap-6 sm:py-6">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 transition-colors duration-500 sm:h-9 sm:w-9 ${
          yes
            ? inView
              ? "border-[#b8914a] bg-primary"
              : "border-foreground/30"
            : "border-foreground/25"
        }`}
        style={{ transitionDelay: `${delay}ms` }}
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke={yes ? "#282828" : "#9a9690"}
          strokeWidth={3}
        >
          {yes ? (
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 24,
                strokeDashoffset: inView ? 0 : 24,
                transition: `stroke-dashoffset 0.5s ease-out ${delay + 150}ms`,
              }}
            />
          ) : (
            <path d="M7 7l10 10M17 7L7 17" strokeLinecap="round" />
          )}
        </svg>
      </span>
      <span
        className={`text-[15px] leading-relaxed sm:text-[18px] ${yes ? "text-foreground" : "text-foreground/60"}`}
      >
        {text}
      </span>
    </li>
  );
}

// A: una checklist sola che si spunta mentre scorri, poi sotto le tre crocette.
export function ForWhoChecklist() {
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Appear>
          <ForWhoTitle center />
        </Appear>
        <Appear className="mt-12">
          <p className="text-center font-condensed text-xs uppercase tracking-[0.2em] text-foreground sm:text-sm">
            Fa per te se
          </p>
          <h3 className="mt-2 text-center font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
            Sei freelance, hai una visione grande e ti manca la struttura per portarla avanti
          </h3>
          <ul className="mt-4 border-t border-border">
            {YES.map((t, i) => (
              <CheckRow key={i} text={t} delay={i * 120} yes />
            ))}
          </ul>
        </Appear>
        <Appear className="mt-10">
          <BookCta />
        </Appear>
        <Appear className="mt-14 rounded-[2rem] bg-card p-6 sm:p-10">
          <p className="text-center font-condensed text-xs uppercase tracking-[0.2em] text-foreground/60 sm:text-sm">
            Non fa per te se
          </p>
          <h3 className="mt-2 text-center font-display text-2xl leading-tight tracking-tight text-foreground/55 sm:text-3xl">
            Adesso non è il momento giusto per te
          </h3>
          <ul className="mt-4 [&>li:last-child]:border-b-0">
            {NO.map((t) => (
              <CheckRow key={t} text={t} delay={0} yes={false} />
            ))}
          </ul>
        </Appear>
        <Appear className="mt-14 text-center">
          <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
            Non sai se Ambiziosa fa per te? <span className={GOLD}>Chiedilo a me</span>
          </h3>
          <p className={`mx-auto mt-4 max-w-2xl ${P_LIGHT}`}>
            Scrivimi su WhatsApp, anche con un vocale.
            <br />
            Raccontami che lavoro fai e a che punto sei, così vediamo insieme se Ambiziosa ti serve adesso.
          </p>
          <a
            href={WHATSAPP_DOMANDE}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border-2 border-foreground px-6 py-3 font-condensed text-sm uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
              <IconaWhatsAppPiccola />
            </span>
            Scrivimi su WhatsApp
          </a>
        </Appear>
      </div>
    </section>
  );
}

// B: specchio. Le frasi del "sì" diventano grandi come titoli, il "no" scende in una fascia scura stretta.
function ForWhoMirror() {
  return (
    <section className="bg-card">
      <div className="px-5 pb-16 pt-20 sm:pb-20 sm:pt-28">
        <div className="mx-auto max-w-5xl">
          <Appear>
            <ForWhoTitle center />
          </Appear>
          <Appear className="mt-14 text-center">
            <p className="font-condensed text-xs uppercase tracking-[0.2em] text-foreground sm:text-sm">
              Fa per te se
            </p>
            <h3
              className={`mx-auto mt-2 max-w-2xl font-display text-xl leading-tight tracking-tight sm:text-2xl ${GOLD}`}
            >
              Sei freelance, hai una visione grande e ti manca la struttura per portarla avanti
            </h3>
          </Appear>
          <div className="mt-10">
            {YES.map((t, i) => (
              <Appear key={i}>
                <p
                  className={`border-t border-foreground/15 py-7 font-display text-2xl leading-snug tracking-tight text-foreground sm:py-9 sm:text-4xl ${
                    i % 2 ? "sm:pl-[16%] sm:text-right" : "sm:pr-[16%]"
                  }`}
                >
                  {t}
                </p>
              </Appear>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-secondary px-5 py-14 sm:py-16">
        <Appear className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="font-condensed text-xs uppercase tracking-[0.2em] text-ink/60 sm:text-sm">
              Non fa per te se
            </p>
            <h3 className="font-display text-xl leading-tight tracking-tight text-ink/70 sm:text-2xl">
              Adesso non è il momento giusto per te
            </h3>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {NO.map((t) => (
              <li
                key={t}
                className="border-l-2 border-ink/20 pl-4 text-[15px] leading-relaxed text-ink/65 sm:text-base"
              >
                {t}
              </li>
            ))}
          </ul>
        </Appear>
      </div>
    </section>
  );
}

/* ================================================================ 11. Video testimonianze */

function VideoTitle({ dark = false, center = true }: { dark?: boolean; center?: boolean }) {
  return (
    <>
      <h2
        className={`font-display text-3xl leading-tight tracking-tight sm:text-5xl text-balance ${center ? "mx-auto max-w-5xl text-center" : "max-w-5xl"} ${dark ? "text-ink" : "text-foreground"}`}
      >
        Non fidarti solo di me e senti cosa dicono le imprenditrici che{" "}
        <span className={dark ? "text-primary" : GOLD}>c'erano l'anno scorso</span>
      </h2>
      <p
        className={`mt-6 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${dark ? P_DARK : P_LIGHT}`}
      >
        Ambiziosa 2027 è la seconda edizione.
      </p>
      <p
        className={`mt-6 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${dark ? P_DARK : P_LIGHT}`}
      >
        Queste sono alcune delle imprenditrici che c'erano alla prima, con le loro parole.
      </p>
    </>
  );
}

const VIDEO_PH = "video interviste dell'edizione 2026, con nome, mestiere e una frase per ognuna";

// A: un video grande in primo piano con accanto la fila dei prossimi, su chiaro.
export function VideoFeatured() {
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Appear>
          <VideoTitle center={false} />
        </Appear>
        <Appear className="mt-12 grid gap-5 md:grid-cols-[1.6fr_1fr]">
          <div
            className="relative flex aspect-[4/5] flex-col items-center justify-center gap-4 overflow-hidden rounded-[2rem] bg-secondary sm:aspect-video"
            aria-hidden
          >
            <PlayCircle />
            <div className="absolute inset-x-6 bottom-6 space-y-2">
              <div className="h-4 w-3/4 rounded-full bg-ink/20" />
              <div className="h-4 w-1/2 rounded-full bg-ink/20" />
              <div className="mt-4 h-2.5 w-1/3 rounded-full bg-primary/60" />
            </div>
          </div>
          <div
            className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-col md:overflow-visible [&::-webkit-scrollbar]:hidden"
            aria-hidden
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex w-[70%] shrink-0 items-center gap-4 rounded-2xl bg-card p-3 md:w-auto"
              >
                <div className="flex aspect-[9/16] w-16 shrink-0 items-center justify-center rounded-xl bg-secondary sm:w-20">
                  <PlayCircle small />
                </div>
                <div className="w-full space-y-2">
                  <div className="h-2.5 w-2/3 rounded-full bg-border" />
                  <div className="h-2 w-1/2 rounded-full bg-border/70" />
                  <div className="h-2 w-5/6 rounded-full bg-border/70" />
                </div>
              </div>
            ))}
          </div>
        </Appear>
        <Ph kind="DA FORNIRE" className="mt-6 max-w-2xl">
          {VIDEO_PH}
        </Ph>
      </div>
    </section>
  );
}

// B: filo di polaroid appese con le interviste di Ambiziosa 2026. Le anteprime partono da sole
// (mute, in loop) e scorrono piano; cliccando su una si apre il video intero al centro dello schermo.
// Ogni card si sposta da sola (niente copie duplicate), così gli iframe non si ricaricano mai.
// Nota: su Vimeo gli embed sono permessi solo su carlottasgarra.it (e sottodomini).
const VIDEO_TESTIMONIANZE = [
  { id: "1252675041", nome: "Ambiziosa 2026" },
  { id: "1252675017", nome: "La storia di Alessia" },
  { id: "1252675042", nome: "Ambiziosa 2026" },
  { id: "1252672142", nome: "La storia di Mariangela" },
  { id: "1252674874", nome: "Ambiziosa 2026" },
  { id: "1252672140", nome: "Due amiche ad Ambiziosa" },
  { id: "1252676215", nome: "Ambiziosa 2026" },
  { id: "1252676201", nome: "Ambiziosa 2026" },
];
const TILTS = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-3", "-rotate-3", "rotate-1", "-rotate-2", "rotate-2"];

function VideoModal({ id, onClose }: { id: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-10"
      role="dialog"
      aria-modal="true"
      aria-label="Video testimonianza"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white transition hover:bg-white/20 sm:right-8 sm:top-8"
        aria-label="Chiudi il video"
      >
        ×
      </button>
      <div
        className="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`}
          className="h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Video testimonianza Ambiziosa 2026"
        />
      </div>
    </div>
  );
}

export function VideoPolaroid() {
  const reduced = useReducedMotion();
  const { ref: sezione, inView } = useInView<HTMLDivElement>({ rootMargin: "300px" });
  const pista = useRef<HTMLDivElement>(null);
  const card = useRef<(HTMLDivElement | null)[]>([]);
  const [aperto, setAperto] = useState<string | null>(null);
  const fermo = useRef(false);
  const chiudi = useCallback(() => setAperto(null), []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const first = card.current[0];
      if (first) {
        const step = first.offsetWidth;
        const total = step * VIDEO_TESTIMONIANZE.length;
        if (!reduced && !fermo.current) offset = (offset + dt * 0.035) % total;
        // Quando la pista è più larga dello schermo le card ruotano in cerchio; altrimenti stanno ferme in fila.
        const giro = total > el.offsetWidth + step;
        card.current.forEach((c, i) => {
          if (!c) return;
          const x = giro ? ((((i * step - offset) % total) + total) % total) - step : i * step;
          c.style.transform = `translate3d(${x}px,0,0)`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <section className="overflow-hidden bg-card py-14 sm:py-20">
      <div className="px-5">
        <Appear>
          <VideoTitle />
        </Appear>
      </div>
      <div ref={sezione} className="relative mt-14">
        <div className="absolute inset-x-0 top-3 h-px bg-[#b8914a]/60" />
        <div
          ref={pista}
          className="relative h-[14.5rem] sm:h-[17rem]"
          onMouseEnter={() => (fermo.current = true)}
          onMouseLeave={() => (fermo.current = false)}
          onFocus={() => (fermo.current = true)}
          onBlur={() => (fermo.current = false)}
        >
          {VIDEO_TESTIMONIANZE.map((v, i) => (
            <div
              key={v.id}
              ref={(n) => {
                card.current[i] = n;
              }}
              className="absolute left-0 top-0 w-72 pl-3 pr-5 pt-4 will-change-transform sm:w-[22rem]"
              style={{ transform: `translate3d(${i * 288}px,0,0)` }}
            >
              <button
                type="button"
                onClick={() => setAperto(v.id)}
                className={`group relative block w-full text-left transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] focus-visible:rotate-0 ${TILTS[i % TILTS.length]}`}
                aria-label={`Guarda il video: ${v.nome}`}
              >
                <span
                  className="absolute left-1/2 top-[-0.75rem] z-10 h-6 w-14 -translate-x-1/2 rounded-sm opacity-80"
                  style={{ backgroundImage: "var(--gradient-gold)" }}
                />
                <span className="block rounded-md bg-background p-2.5 pb-6 shadow-xl">
                  <span className="relative block aspect-video overflow-hidden rounded-sm bg-[#282828]">
                    {inView ? (
                      <iframe
                        src={`https://player.vimeo.com/video/${v.id}?background=1&dnt=1`}
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2"
                        allow="autoplay; fullscreen"
                        loading="lazy"
                        tabIndex={-1}
                        title={`Anteprima: ${v.nome}`}
                      />
                    ) : null}
                    <span className="absolute inset-0 bg-black/15 transition group-hover:bg-black/0" />
                    <span className="absolute inset-0 flex items-center justify-center transition group-hover:scale-110">
                      <PlayCircle small />
                    </span>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 px-5 text-center text-sm text-muted-foreground">
        Clicca su un video per guardarlo con l'audio.
      </p>
      <Appear className="mt-10 px-5">
        <BookCta />
      </Appear>
      {aperto ? <VideoModal id={aperto} onClose={chiudi} /> : null}
    </section>
  );
}

/* ================================================================ 13. Trasformazione */

function TransTitle({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <h2
      className={`font-display text-3xl leading-tight tracking-tight sm:text-5xl ${dark ? "text-ink" : "text-foreground"} ${className}`}
    >
      Domenica alle 16 avrai il workbook per ripartire lunedì sulla tua attività{" "}
      <span className={dark ? "text-primary" : GOLD}>
        e ci sarai arrivata insieme ad altre imprenditrici.
      </span>
    </h2>
  );
}

// I sei paragrafi della scena, alla lettera.
const SCENE: React.ReactNode[] = [
  <>
    Ti svegli e il telefono è già in mano, prima ancora di aver capito che giorno è.
    <ParaGap />
    Rispondi ai messaggi dal letto, fai la call delle 10 e registri un contenuto tra una cosa e
    l'altra, con il pranzo che si raffredda sulla scrivania.
  </>,
  <>
    Alle 23, sul divano, ti arriva la richiesta di un preventivo.
    <ParaGap />
    Quanto chiedere? Fai lo sconto o no?
    <ParaGap />
    Non c'è nessuno a cui girare la domanda, quindi decidi tu, come ogni volta.
  </>,
  <>
    Ecco, ti ci ritrovi?
    <ParaGap />È così che sei arrivata fin qui e, diciamocelo, hai fatto un gran lavoro.
  </>,
  <>
    Il punto è che, mentre reggi tutto da sola, <strong>per te non resta niente</strong>: non hai
    tempo, la testa non si spegne mai e sotto sotto c'è la paura di perdere te stessa e la tua
    libertà.
  </>,
  <>
    Ad Ambiziosa ti diamo una struttura, così smetti di reggere tutto da sola e ti ritrovi anche un
    po' di spazio per te.
  </>,
  <>
    Domenica pomeriggio vedrai salire sul palco la capogruppo della tua squadra, con il progetto che
    hai costruito insieme alle altre e che il mio team ha corretto pezzo per pezzo (e magari la
    capogruppo sarai proprio tu).
    <ParaGap />
    Sul workbook avrai gli appunti del sabato e le correzioni della domenica:{" "}
    <strong>identità, offerte, funnel, ads e previsionale</strong>.
    <ParaGap />E il prossimo preventivo che ti arriverà alle 23 lo guarderai con un metodo in più.
  </>,
];

function MartinaStory({ dark = false }: { dark?: boolean }) {
  return (
    <>
      <p className={dark ? P_DARK : P_LIGHT}>Ti racconto di Martina, una mia cliente.</p>
      <p className={dark ? P_DARK : P_LIGHT}>
        Faceva la wedding planner: il primo anno ha fatto 18 matrimoni, il secondo ha detto 36 no.
      </p>
      <p className={dark ? P_DARK : P_LIGHT}>
        Lavorando insieme ha capito di essere un'imprenditrice con il bisogno di creare ed evolvere,
        così ha costruito un'offerta in più, un programma per le professioniste del mondo wedding.
      </p>
      <p className={dark ? P_DARK : P_LIGHT}>
        In sei mesi aveva <strong>30 ragazze dentro e il fatturato raddoppiato</strong>.
      </p>
    </>
  );
}

function MartinaNote({ dark = false }: { dark?: boolean }) {
  return (
    <>
      <p
        className={`text-[15px] leading-relaxed sm:text-base ${dark ? "text-ink/65" : "text-foreground/65"}`}
      >
        Te lo dico per correttezza: Martina ha fatto con me un percorso di mentorship, un lavoro
        molto più lungo di due giorni a Genova, quindi i suoi numeri sono suoi.
      </p>
      <p
        className={`text-[15px] leading-relaxed sm:text-base ${dark ? "text-ink/65" : "text-foreground/65"}`}
      >
        Te li racconto per farti vedere da dove si parte, cioè guardare la tua attività da
        imprenditrice e darle una struttura.
      </p>
    </>
  );
}

function FinalWish({ dark = false, big = false }: { dark?: boolean; big?: boolean }) {
  return (
    <>
      <p className={dark ? P_DARK : P_LIGHT}>Io voglio che tu esca da Genova pensando:</p>
      <p
        className={`mt-4 font-display leading-snug tracking-tight ${big ? "text-3xl sm:text-5xl" : "text-2xl sm:text-4xl"} ${dark ? "text-ink" : "text-foreground"}`}
      >
        "Carlotta mi ha insegnato a fare l'imprenditrice in modo sano, facendo coincidere
        l'obiettivo del fatturato con l'obiettivo della mia vita,{" "}
        <span className={dark ? "text-primary" : GOLD}>evolvendo e divertendomi</span>."
      </p>
    </>
  );
}

// A: la giornata scandita dagli orari che il testo già nomina, poi Martina come intervista da rivista.
const TIMES = ["Ore 10", "Ore 23", "", "", "", "Domenica pomeriggio"];

export function TransTimeline() {
  return (
    <section className="bg-background px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <Appear>
          <TransTitle className="max-w-4xl" />
        </Appear>
        <div className="mt-14 space-y-2">
          {SCENE.map((p, i) => (
            <Appear key={i}>
              <div
                className={`grid gap-3 rounded-[1.75rem] px-5 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:px-8 ${
                  i === 4 || i === 5 ? "bg-secondary text-ink" : i === 2 || i === 3 ? "bg-card" : ""
                }`}
              >
                <div>
                  <p
                    className={`font-condensed text-sm uppercase tracking-[0.2em] ${
                      i >= 4 ? "text-primary" : GOLD
                    }`}
                  >
                    {TIMES[i]}
                  </p>
                  {/* Foto manifesto: una accanto alla scena del prima, una accanto a quello che cambia. */}
                  {i === 1 ? (
                    <PhotoPh
                      label="foto della giornata da freelance"
                      className="mt-3 aspect-[3/4] w-32 rounded-2xl !p-1.5 sm:w-full"
                    />
                  ) : null}
                  {i === 4 ? (
                    <PhotoPh
                      label="foto di Carlotta con il team"
                      dark
                      className="mt-3 aspect-[3/4] w-32 rounded-2xl !p-1.5 sm:w-full"
                    />
                  ) : null}
                </div>
                <p className={i >= 4 ? P_DARK : P_LIGHT}>{p}</p>
              </div>
            </Appear>
          ))}
        </div>
        <Appear className="mt-20 grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div>
            <span className={`block font-display text-[7rem] leading-[0.6] ${GOLD}`} aria-hidden>
              “
            </span>
            <p className="mt-2 font-display text-3xl leading-snug tracking-tight text-foreground sm:text-4xl">
              "Ho dato voce a tutte le mie parti. E mi sento completamente Marti."
            </p>
            <p className={`mt-4 font-condensed text-xs uppercase tracking-[0.25em] ${GOLD}`}>
              Oggi Martina dice così
            </p>
          </div>
          <div className="space-y-5 border-l-2 border-[#b8914a]/50 pl-6">
            <MartinaStory />
            <MartinaNote />
          </div>
        </Appear>
        <Appear className="mt-20 rounded-[2rem] bg-card px-6 py-10 sm:px-12 sm:py-14">
          <FinalWish big />
        </Appear>
      </div>
    </section>
  );
}

// B: prima e dopo diviso in due metà, scuro per la guerriera e chiaro per quello che cambia.
export function TransSplit() {
  return (
    <section>
      <div className="bg-background px-5 pb-12 pt-14 sm:pt-20">
        <Appear className="mx-auto max-w-4xl text-center">
          <TransTitle />
        </Appear>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="bg-secondary px-5 py-14 sm:px-12 sm:py-20">
          <Appear className="ml-auto max-w-lg">
            <p className="font-display text-4xl leading-none text-ink/35 sm:text-6xl" aria-hidden>
              La guerriera
            </p>
            <div className={`mt-8 space-y-5 ${P_DARK}`}>
              {SCENE.slice(0, 4).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Appear>
        </div>
        <div className="bg-card px-5 py-14 sm:px-12 sm:py-20">
          <Appear className="max-w-lg">
            <p
              className={`font-display text-4xl leading-none opacity-40 sm:text-6xl ${GOLD}`}
              aria-hidden
            >
              L'angelo
            </p>
            <div className={`mt-8 space-y-5 ${P_LIGHT}`}>
              {SCENE.slice(4).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Appear>
        </div>
      </div>
      <div className="bg-background px-5 py-12 sm:py-16">
        <Appear className="mx-auto max-w-4xl rounded-[2rem] bg-background p-6 shadow-2xl ring-1 ring-border md:-mt-36 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <div className="space-y-5">
              <MartinaStory />
              <MartinaNote />
            </div>
            <div className="flex flex-col justify-center rounded-3xl bg-secondary p-6 sm:p-8">
              <p className="text-sm text-ink/70">Oggi Martina dice così:</p>
              <p className="mt-3 font-display text-2xl leading-snug text-ink sm:text-3xl">
                "Ho dato voce a tutte le mie parti. E mi sento completamente{" "}
                <span className="text-primary">Marti</span>."
              </p>
            </div>
          </div>
        </Appear>
        <Appear className="mx-auto mt-16 max-w-4xl text-center">
          <FinalWish big />
        </Appear>
      </div>
    </section>
  );
}

/* ================================================================ 14. Networking */

function NetTitle({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <h2
      className={`font-display text-3xl leading-tight tracking-tight sm:text-5xl ${dark ? "text-ink" : "text-foreground"} ${className}`}
    >
      Torni a casa con{" "}
      <span className={dark ? "text-primary" : GOLD}>un gruppo di imprenditrici</span> con cui hai
      lavorato la domenica.
    </h2>
  );
}

const NET_BLOCKS: React.ReactNode[] = [
  <div key="a" className="space-y-4">
    <p>
      Una partecipante della <strong>prima edizione di Ambiziosa, quella del 2026</strong>, mi ha
      detto che la cosa più bella sono state <strong>le compagne che ha trovato lì</strong>.
    </p>
    <p>
      E c'è un gruppo nato a uno dei miei primi percorsi che{" "}
      <strong>esiste ancora oggi</strong>.
    </p>
  </div>,
  <div key="z" className="space-y-4">
    <p>
      Negli altri eventi fare networking è <strong>quasi impossibile</strong>: ci sono{" "}
      <strong>troppe persone</strong>, ti scambi due parole in pausa caffè e poi ognuna torna al
      suo posto.
    </p>
    <p>
      Non c'è mai un momento in cui{" "}
      <strong>ti siedi a un tavolo e lavori davvero insieme alle altre</strong> ed è proprio lì
      che nascono i rapporti che restano.
    </p>
  </div>,
  <p key="b">
    Per questo ad Ambiziosa <strong>le altre partecipanti le conosci lavorandoci insieme</strong>.
  </p>,
  <div key="c" className="space-y-4">
    <p>
      Qualche settimana prima dell'evento ti chiederemo di rispondere a{" "}
      <strong>un breve quiz</strong>: ci serve per abbinarti alle professioniste giuste per te.
    </p>
    <p>
      Così la domenica lavorerai in <strong>un gruppo di imprenditrici con professioni diverse</strong>{" "}
      che si completano, dove <strong>ognuna porta un punto di vista che tu non hai</strong>.
    </p>
    <p>
      Faremo il possibile perché nello stesso gruppo{" "}
      <strong>non ci siano tue concorrenti dirette</strong> (niente due social media manager una
      accanto all'altra, per capirci).
    </p>
  </div>,
  <p key="d">
    I gruppi si formano <strong>dopo lo speed date del sabato sera</strong> e, se qualcuna resta
    fuori, ci pensa il mio team a trovarle il posto giusto.
  </p>,
  <div key="f" className="space-y-4">
    <p>
      Prima ancora di partire, poi, entrerai nel{" "}
      <strong>gruppo WhatsApp riservato a chi ha il biglietto</strong>.
    </p>
    <p>
      Lì <strong>ci si conosce prima dell'evento</strong> e magari ci si organizza per il viaggio e
      per dormire.
    </p>
  </div>,
  <p key="g">
    Il link del gruppo ti arriva <strong>subito dopo l'acquisto</strong>, nella pagina di conferma
    e nell'email.
  </p>,
];

// Foto delle partecipanti delle edizioni passate, in due colonne che scorrono verso il basso.
const NET_COL_A = [
  { src: proof1, alt: "Partecipanti di Ambiziosa 2026 sorridenti" },
  { src: netAbbraccio, alt: "Due imprenditrici che si salutano con un abbraccio" },
  { src: proof5, alt: "Partecipanti di Ambiziosa 2026 al lavoro" },
  { src: netBrindisi, alt: "Carlotta che brinda con una cliente al tavolo" },
  { src: proof2Net, alt: "Partecipanti all'edizione 2026 di Ambiziosa" },
];
const NET_COL_B = [
  { src: proof7, alt: "Partecipanti di Ambiziosa 2026 insieme" },
  { src: proof8Net, alt: "Partecipanti di Ambiziosa 2026" },
  { src: netSharonCarlotta, alt: "Sharon e Carlotta che ridono insieme" },
  { src: proof4Net, alt: "Partecipanti che si conoscono durante una pausa" },
  { src: proof13Net, alt: "Partecipanti in ascolto ad Ambiziosa 2026" },
];

function NetColonna({
  foto,
  durata,
  className = "",
}: {
  foto: { src: string; alt: string }[];
  durata: string;
  className?: string;
}) {
  return (
    <div className={`marquee-giu overflow-hidden ${className}`}>
      <div className="marquee-giu-track flex flex-col gap-3 sm:gap-4" style={{ animationDuration: durata }}>
        {[...foto, ...foto].map((f, i) => (
          <img
            key={i}
            src={f.src}
            alt={i < foto.length ? f.alt : ""}
            aria-hidden={i >= foto.length || undefined}
            className="w-full rounded-2xl object-cover"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}

// A: foto dell'evento con il titolo sopra, poi due colonne di foto che scorrono a sinistra e il testo a destra.
export function NetFullBleed() {
  return (
    <section className="bg-background px-5 pt-14 sm:pt-20">
      <div className="relative mx-auto min-h-[30rem] max-w-6xl overflow-hidden rounded-3xl sm:min-h-[36rem]">
        <img
          src={netChiacchiere}
          alt="Due partecipanti di Ambiziosa che chiacchierano sorridendo"
          className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#282828] via-[#282828]/55 to-[#282828]/5"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-12 sm:pb-14">
          <Appear>
            <h2 className="font-display text-3xl leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]">
              Il punto forte di Ambiziosa: dopo l'evento torni a casa{" "}
              <br className="hidden lg:block" />
              con <span className="text-primary">nuovi contatti e potenziali partner di lavoro</span>
            </h2>
          </Appear>
        </div>
      </div>
      <div className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-start md:gap-16">
          <div
            className="grid h-[26rem] grid-cols-2 gap-3 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] sm:gap-4 md:sticky md:top-28 md:h-[40rem]"
            aria-label="Foto delle partecipanti delle edizioni passate"
          >
            <NetColonna foto={NET_COL_A} durata="55s" />
            <NetColonna foto={NET_COL_B} durata="70s" className="-mt-16" />
          </div>
          <Appear className={`space-y-5 ${P_LIGHT}`}>
            {NET_BLOCKS.map((b, i) => (
              <Fragment key={i}>{b}</Fragment>
            ))}
          </Appear>
        </div>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}

// B: cerchi che si sovrappongono come un gruppo che si stringe, testo centrato sotto.
export function NetCircles() {
  const photos = [
    { src: proof7, alt: "Partecipanti di Ambiziosa 2026 insieme" },
    { src: proof1, alt: "Partecipanti di Ambiziosa 2026 sorridenti" },
    { src: proof5, alt: "Partecipanti di Ambiziosa 2026 al lavoro" },
    { src: proof11, alt: "Partecipanti di Ambiziosa 2026 in sala" },
  ];
  return (
    <section className="bg-card px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <Appear className="flex justify-center">
          {photos.map((p, i) => (
            <img
              key={p.src}
              src={p.src}
              alt={p.alt}
              className={`aspect-square w-24 rounded-full object-cover ring-[6px] ring-card sm:w-40 ${i ? "-ml-6 sm:-ml-10" : ""} ${
                i % 2 ? "translate-y-4" : ""
              }`}
              loading="lazy"
            />
          ))}
        </Appear>
        <Appear className="mt-14">
          <NetTitle />
        </Appear>
        <Appear
          className={`mx-auto mt-10 max-w-2xl space-y-5 text-left sm:text-center [&_[role=note]]:text-left ${P_LIGHT}`}
        >
          {NET_BLOCKS.map((b, i) => (
            <Fragment key={i}>{b}</Fragment>
          ))}
        </Appear>
      </div>
    </section>
  );
}

/* ================================================================ Export */

export const GRUPPO_2: VariantSection[] = [
  {
    n: 8,
    name: "Chi ti guida (Carlotta)",
    chiara:
      "foto verticale di lei sul palco a sinistra e testo a destra su fondo scuro, con il nome grande e il cognome colorato: è la sezione host di Chiara quasi identica.",
    variants: [
      {
        key: "A",
        title: "Copertina da rivista",
        idea: "Nome enorme a tutta larghezza, foto orizzontale sotto con il numero delle professioniste, testo su due colonne con capolettera: sembra un articolo su di lei, non una bio a due colonne.",
        render: () => <HostCover />,
      },
      {
        key: "B",
        title: "La strada fatta",
        idea: "Foto rotonda piccola in alto e la bio come linea del tempo, con i numeri che il testo già dice (800 €, 70.000 €, 1.500) in grande accanto: si legge come un percorso, su fondo chiaro.",
        render: () => <HostTimeline />,
      },
    ],
  },
  {
    n: 9,
    name: "Il team",
    chiara:
      'carosello orizzontale di card verticali con foto, nome, ruolo e frecce rotonde, più l\'ultima card "in arrivo": è il carosello degli speaker di Chiara.',
    variants: [
      {
        key: "A",
        title: "Locandina",
        idea: "Il team come elenco dei nomi di uno spettacolo: righe grandi una sotto l'altra con numero, foto tonda, nome, frase e ruolo a destra. Niente card e niente frecce.",
        render: () => <TeamCast />,
      },
      {
        key: "B",
        title: "Mosaico",
        idea: 'Sharon (che ha già la foto) in un riquadro grande con il nome sopra la foto, gli altri in riquadri più piccoli di colori diversi e "altri formatori" pieno d\'oro: tutto visibile senza scorrere.',
        render: () => <TeamBento />,
      },
    ],
  },
  {
    n: 10,
    name: "A chi serve e a chi no",
    chiara:
      'due card affiancate con etichetta, titolo e lista numerata, quella del no in grigio: è lo schema "Entra se / Lascia stare se" di Chiara.',
    variants: [
      {
        key: "A",
        title: "Checklist da spuntare",
        idea: "Una colonna sola: i quattro punti del sì si spuntano in oro mentre scorri, sotto le tre crocette del no in un riquadro più spento. Ti riconosci spuntando, non confrontando due card.",
        render: () => <ForWhoChecklist />,
      },
      {
        key: "B",
        title: "Specchio",
        idea: "Le frasi del sì diventano grandi come titoli, alternate a destra e sinistra; il no scende in una fascia scura stretta in fondo: il peso è tutto sul sì.",
        render: () => <ForWhoMirror />,
      },
    ],
  },
  {
    n: 11,
    name: "Video testimonianze",
    chiara:
      "griglia regolare di riquadri video verticali tutti uguali su fondo scuro con titolo sopra: è la griglia \"chi c'era l'anno scorso\" di Chiara.",
    variants: [
      {
        key: "A",
        title: "Un video in primo piano",
        idea: "Un video grande da guardare subito e accanto la fila dei prossimi (da telefono scorrono di lato), su fondo chiaro: si guarda una storia alla volta invece di una parete.",
        render: () => <VideoFeatured />,
      },
      {
        key: "B",
        title: "Foto appese",
        idea: "I video come fotografie istantanee appese a un filo con il nastro oro, ognuna un po' storta, su fondo carta: ricorda l'album dell'edizione 2026.",
        render: () => <VideoPolaroid />,
      },
    ],
  },
  {
    n: 13,
    name: "La trasformazione",
    chiara:
      'colonna stretta di testo su fondo scuro con il titolo grande e un riquadro bordato in mezzo (lì il dizionario, qui Martina): è l\'impianto della "stanza giusta".',
    variants: [
      {
        key: "A",
        title: "La giornata in orari",
        idea: "La scena scandita dagli orari che il testo già nomina (ore 10, ore 23, domenica 15:30), che passa dal chiaro allo scuro quando arriva Ambiziosa; Martina come intervista con la sua frase in grande.",
        render: () => <TransTimeline />,
      },
      {
        key: "B",
        title: "Guerriera e angelo",
        idea: "Pagina divisa in due: a sinistra su scuro la guerriera, a destra su chiaro cosa cambia ad Ambiziosa; Martina in un riquadro che si appoggia sopra la divisione.",
        render: () => <TransSplit />,
      },
    ],
  },
  {
    n: 14,
    name: "Networking",
    chiara:
      "foto impilate a sinistra e testo lungo a destra: è la sezione delle tavole rotonde di Chiara (foto a sinistra, titolo e paragrafi a destra).",
    variants: [
      {
        key: "A",
        title: "Foto a tutta larghezza",
        idea: "Una foto del gruppo a pieno schermo con il titolo sopra, poi il testo su due colonne con una foto rotonda incastrata: apre come un reportage.",
        render: () => <NetFullBleed />,
      },
      {
        key: "B",
        title: "Cerchio di persone",
        idea: "Quattro foto rotonde che si sovrappongono come un gruppo che si stringe, titolo e testo centrati sotto, su fondo sabbia.",
        render: () => <NetCircles />,
      },
    ],
  },
];

/* ================================================================ Perché solo 100 posti */

const CONFRONTO_CENTO: { grandi: string; ambiziosa: React.ReactNode }[] = [
  {
    grandi: "Sei una tra mille in platea e il relatore lo vedi da lontano, magari sul maxischermo.",
    ambiziosa: (
      <>
        Siamo in 100: <strong>mi vedi da vicino</strong> e se alzi la mano ti rispondo io.
      </>
    ),
  },
  {
    grandi: "Conosci le due persone sedute accanto a te e il giorno dopo non ti ricordi nemmeno come si chiamano.",
    ambiziosa: (
      <>
        <strong>Conosci tutte</strong>: il sabato sera c'è lo speed date, un minuto a testa e arrivi alla domenica sapendo già chi c'è in sala.
      </>
    ),
  },
  {
    grandi: "Il networking è scambiarsi il profilo Instagram in coda per il caffè.",
    ambiziosa: (
      <>
        Il networking lo fai lavorando: la domenica <strong>passi ore con il tuo gruppo</strong> e con quelle persone ci resti in contatto anche dopo.
      </>
    ),
  },
  {
    grandi: "Torni a casa con tante pagine di appunti e nessuno che ti dica da dove partire.",
    ambiziosa: (
      <>
        La domenica costruite insieme <strong>la struttura di un progetto</strong> e il mio team passa tavolo per tavolo a correggerla, così poi sai come riportarla sulla tua attività.
      </>
    ),
  },
];

// Sfondo della sezione: 100 puntini, uno per posto. Quello d'oro è chi sta leggendo.
const TU_INDEX = 19; // seconda riga, ultima colonna: fuori dal titolo su desktop

function CentoPuntini() {
  return (
    <div
      className="pointer-events-none absolute inset-0 grid grid-cols-10 grid-rows-10 place-items-center px-3 py-6"
      aria-hidden
    >
      {Array.from({ length: 100 }, (_, i) =>
        i === TU_INDEX ? (
          <span key={i} className="relative flex items-center justify-center">
            <span className="absolute h-6 w-6 rounded-full bg-primary/25 motion-safe:animate-ping" />
            <span className="relative h-3.5 w-3.5 rounded-full bg-primary shadow-[0_0_0_4px_rgba(201,164,92,0.25)]" />
            <span className="absolute bottom-full mb-3 hidden whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.12em] text-primary shadow-md after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-[6px] after:border-transparent after:border-t-secondary after:content-[''] sm:block">
              Questa sei tu
            </span>
          </span>
        ) : (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-foreground/[0.09]" />
        ),
      )}
    </div>
  );
}

export function PercheCentoPosti() {
  return (
    <section className="relative overflow-hidden bg-card px-5 py-14 sm:py-20">
      <CentoPuntini />
      <div className="relative mx-auto max-w-6xl">
        <Appear className="mx-auto max-w-3xl text-center">
          <Eyebrow>Perché siamo così poche</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            I posti sono <span className={GOLD}>solo 100</span> e c'è un motivo ben preciso
          </h2>
          <p className={`mt-6 ${P_LIGHT}`}>
            Lo so, ci sono eventi da 500, 1.000 e anche 2.000 persone.<br />Sono belli, ci sono stata
            anche io, però per quello che vogliamo fare noi <strong>servono meno persone</strong>,
            non di più.
          </p>
        </Appear>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Appear className="h-full">
            <div className="h-full rounded-3xl bg-background p-7 ring-1 ring-foreground/10 sm:p-9">
              <p className="font-condensed text-sm uppercase tracking-[0.2em] text-foreground/60">
                Gli eventi da 1.000 persone
              </p>
              <ul className="mt-6 space-y-5">
                {CONFRONTO_CENTO.map((r) => (
                  <li key={r.grandi} className="flex gap-3">
                    <span
                      className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-foreground/30"
                      aria-hidden
                    />
                    <p className={`${P_LIGHT} !text-foreground/70`}>{r.grandi}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Appear>
          <Appear className="h-full">
            <div className="h-full rounded-3xl bg-secondary p-7 sm:p-9">
              <p className="font-condensed text-sm uppercase tracking-[0.2em] text-primary">
                Ambiziosa 2027 · 100 persone
              </p>
              <ul className="mt-6 space-y-5">
                {CONFRONTO_CENTO.map((r, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 font-semibold text-primary" aria-hidden>
                      ✓
                    </span>
                    <p className={P_DARK}>{r.ambiziosa}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Appear>
        </div>
        <Appear className="mx-auto mt-12 max-w-3xl text-center">
          <p className={P_LIGHT}>
            Potevamo prendere una sala più grande, però a quel punto il mio team la domenica non
            riuscirebbe a passare da ogni tavolo e io non riuscirei a conoscervi una per una.<br />
            <strong>Per questo quando arriviamo a 100 le iscrizioni si chiudono.</strong>
          </p>
        </Appear>
        <Appear className="mt-12">
          <BookCta />
        </Appear>
      </div>
    </section>
  );
}
