import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Receipt,
  UserRoundPen,
  Wine,
} from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CtaButton } from "@/components/landing/CtaButton";
import { richiediFattura } from "@/lib/ambiziosa-2027-fattura";

// Thank you dopo l'acquisto di un biglietto di Ambiziosa 2027 (tutti e 9 i checkout:
// Piuma, Spada e Armatura per community, lista d'attesa e clienti). Su Systeme è
// mostrata in iframe nello step "Sei in lista d'attesa! (copia)" del funnel
// "Ambiziosa Live 2027", in fondo alla fila dei checkout.

// Gruppo WhatsApp di chi ha il biglietto: finché è null il bottone dice "in arrivo".
const WHATSAPP_PARTECIPANTI_HREF: string | null = null;
const CONTATTO_EMAIL = "info@carlottasgarra.it";

const LUOGO = "Space4Business, Viale Brigata Bisagno 2/25, Genova";
const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LUOGO)}`;
const SPEED_DATE_MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Mentelocale Bistrot, Palazzo Ducale, Piazza Matteotti 5, Genova",
)}`;

const CALENDAR_TITLE = "Ambiziosa 2027 a Genova";
const CALENDAR_DETAILS =
  "Sabato 9:30-18 formazione, dalle 19:30 speed date al Mentelocale Bistrot di Palazzo Ducale. Domenica 9-16 laboratorio, poi aperitivo con il team. Porta il computer.";
const GOOGLE_CALENDAR_URL = (() => {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: CALENDAR_TITLE,
    dates: "20270206T093000/20270207T160000",
    ctz: "Europe/Rome",
    details: CALENDAR_DETAILS,
    location: LUOGO,
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
})();
const ICS_HREF = `data:text/calendar;charset=utf-8,${encodeURIComponent(
  [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ambiziosa 2027//IT",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:ambiziosa-2027-evento@carlottasgarra.it",
    "DTSTAMP:20261204T000000Z",
    "DTSTART;TZID=Europe/Rome:20270206T093000",
    "DTEND;TZID=Europe/Rome:20270207T160000",
    `SUMMARY:${CALENDAR_TITLE}`,
    `DESCRIPTION:${CALENDAR_DETAILS}`,
    `LOCATION:${LUOGO.replace(/,/g, "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n"),
)}`;

export const Route = createFileRoute("/grazie-acquisto-ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Ci vediamo a Genova · Ambiziosa 2027" },
      {
        name: "description",
        content: "Il tuo biglietto per Ambiziosa 2027 è confermato. Ecco tutte le info per Genova.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: GrazieAcquistoAmbiziosa,
});

/* ---------------------------------------------------------------- Pezzi */

function StepBox({
  visual,
  icon,
  title,
  sub,
  children,
  cta,
}: {
  visual: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  sub?: string;
  children: React.ReactNode;
  cta?: React.ReactNode;
}) {
  return (
    <div className="group grid overflow-hidden rounded-3xl border border-border bg-card/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-20px_rgba(0,0,0,0.35)] sm:grid-cols-[2fr_3fr]">
      <div className="relative flex min-h-56 items-center justify-center border-b-2 border-dashed border-border p-6 sm:border-b-0 sm:border-r-2">
        {visual}
        <span
          className="absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-full text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
        >
          {icon}
        </span>
      </div>
      <div className="p-6 text-left sm:p-8">
        <p className="font-display text-2xl leading-tight text-foreground">{title}</p>
        {sub ? (
          <p className="mt-2 font-condensed text-xs uppercase tracking-[0.2em] text-muted-foreground">{sub}</p>
        ) : null}
        <div className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/80">{children}</div>
        {cta}
      </div>
    </div>
  );
}

function PendingButton({ label, sub }: { label: string; sub: string }) {
  return (
    <span className="mt-5 inline-flex w-full max-w-xl cursor-not-allowed flex-col items-center rounded-xl border border-dashed border-foreground/30 px-4 py-3 text-center text-foreground/60 sm:px-6 sm:py-5">
      <span className="font-condensed text-sm font-bold uppercase tracking-[0.04em] sm:text-base">{label}</span>
      <span className="mt-1 text-[9px] font-medium sm:text-sm">{sub}</span>
    </span>
  );
}

function CalendarSheet() {
  return (
    <div className="w-44 overflow-hidden rounded-2xl bg-background text-center shadow-lg transition-transform duration-300 group-hover:-rotate-2">
      <div className="bg-secondary py-2 font-condensed text-sm uppercase tracking-[0.3em] text-secondary-foreground">
        Febbraio 2027
      </div>
      <p className="py-3 font-display text-6xl leading-none text-foreground">6·7</p>
      <p className="pb-4 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--gold-text)]">Genova</p>
    </div>
  );
}

function ChatBubbles() {
  return (
    <div className="w-52 space-y-2.5 transition-transform duration-300 group-hover:-rotate-2">
      <div className="w-4/5 rounded-2xl rounded-bl-sm bg-background px-4 py-3 text-left text-sm text-foreground shadow-lg">
        Ciao a tutte! Io arrivo venerdì sera 👋
      </div>
      <div className="ml-auto w-4/5 rounded-2xl rounded-br-sm bg-[#d9fdd3] px-4 py-3 text-left text-sm text-[#1f2c34] shadow-lg">
        Anche io! Ci prendiamo un caffè?
      </div>
    </div>
  );
}

function InfoCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card/60 p-6 text-left sm:p-7">
      <div className="flex items-center gap-3">
        <span
          className="flex size-10 flex-none items-center justify-center rounded-full text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-gold)" }}
        >
          {icon}
        </span>
        <p className="font-display text-xl leading-tight text-foreground">{title}</p>
      </div>
      <div className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/80">{children}</div>
    </div>
  );
}

/* ---------------------------------------------------------------- Fattura */

type Campi = {
  email: string;
  intestatario: string;
  partitaIva: string;
  codiceFiscale: string;
  indirizzo: string;
  cap: string;
  citta: string;
  provincia: string;
  sdiPec: string;
};
const VUOTO: Campi = {
  email: "",
  intestatario: "",
  partitaIva: "",
  codiceFiscale: "",
  indirizzo: "",
  cap: "",
  citta: "",
  provincia: "",
  sdiPec: "",
};

function Campo({
  label,
  name,
  value,
  onChange,
  required,
  type = "text",
  className = "",
  placeholder,
}: {
  label: string;
  name: keyof Campi;
  value: string;
  onChange: (n: keyof Campi, v: string) => void;
  required?: boolean;
  type?: string;
  className?: string;
  placeholder?: string;
}) {
  return (
    <label className={`block text-left ${className}`}>
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? "" : <span className="font-normal text-muted-foreground"> (se ce l'hai)</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-[15px] text-foreground outline-none transition focus:border-[var(--gold-text)] focus:ring-2 focus:ring-[var(--gold-text)]/20"
      />
    </label>
  );
}

function BoxFattura() {
  const [aperto, setAperto] = useState(false);
  const [campi, setCampi] = useState<Campi>(VUOTO);
  const [stato, setStato] = useState<"idle" | "invio" | "ok" | "errore">("idle");
  const set = (n: keyof Campi, v: string) => setCampi((c) => ({ ...c, [n]: v }));

  async function invia(e: React.FormEvent) {
    e.preventDefault();
    setStato("invio");
    try {
      const r = await richiediFattura({ data: campi });
      setStato(r.ok ? "ok" : "errore");
    } catch {
      setStato("errore");
    }
  }

  return (
    <div id="fattura" className="rounded-3xl border border-border bg-card/60 p-6 text-left sm:p-8">
      <div className="flex items-start gap-4">
        <span
          className="flex size-12 flex-none items-center justify-center rounded-full text-primary-foreground"
          style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
        >
          <Receipt className="size-6" />
        </span>
        <div>
          <p className="font-display text-2xl leading-tight text-foreground">Ti serve la fattura?</p>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">
            Se la vuoi intestata a te o alla tua attività,{" "}
            <strong className="font-semibold text-foreground">lasciami qui i dati di fatturazione</strong> e ci pensiamo
            noi. Se non ti serve, salta pure questo riquadro.
          </p>
        </div>
      </div>

      {stato === "ok" ? (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-background px-5 py-4 text-[15px] leading-relaxed text-foreground">
          <CheckCircle2 className="mt-0.5 size-5 flex-none text-[var(--gold-text)]" />
          <p>
            <strong className="font-semibold">Fatto, abbiamo ricevuto i tuoi dati.</strong> La fattura ti arriva via
            email. Se devi correggere qualcosa scrivici a{" "}
            <a href={`mailto:${CONTATTO_EMAIL}`} className="underline underline-offset-2">
              {CONTATTO_EMAIL}
            </a>
            .
          </p>
        </div>
      ) : !aperto ? (
        <button
          type="button"
          onClick={() => setAperto(true)}
          className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-foreground/80 px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.04em] text-foreground transition hover:bg-foreground hover:text-background sm:w-auto"
        >
          Sì, voglio la fattura
        </button>
      ) : (
        <form onSubmit={invia} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Campo
            label="Email che hai usato per l'acquisto"
            name="email"
            type="email"
            value={campi.email}
            onChange={set}
            required
            className="sm:col-span-2"
          />
          <Campo
            label="Nome e cognome o ragione sociale"
            name="intestatario"
            value={campi.intestatario}
            onChange={set}
            required
            className="sm:col-span-2"
          />
          <Campo label="Codice fiscale" name="codiceFiscale" value={campi.codiceFiscale} onChange={set} required />
          <Campo label="Partita IVA" name="partitaIva" value={campi.partitaIva} onChange={set} />
          <Campo
            label="Indirizzo"
            name="indirizzo"
            value={campi.indirizzo}
            onChange={set}
            required
            placeholder="Via e numero civico"
            className="sm:col-span-2"
          />
          <Campo label="CAP" name="cap" value={campi.cap} onChange={set} required />
          <Campo label="Città" name="citta" value={campi.citta} onChange={set} required />
          <Campo label="Provincia" name="provincia" value={campi.provincia} onChange={set} placeholder="Es. GE" />
          <Campo label="Codice SDI o PEC" name="sdiPec" value={campi.sdiPec} onChange={set} />
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={stato === "invio"}
              className="inline-flex w-full items-center justify-center rounded-xl px-5 py-4 font-condensed text-sm font-bold uppercase tracking-[0.04em] transition hover:-translate-y-0.5 disabled:opacity-60 sm:text-base"
              style={{
                backgroundImage: "var(--gradient-gold)",
                boxShadow: "var(--shadow-gold)",
                color: "var(--primary-foreground)",
              }}
            >
              {stato === "invio" ? "Invio in corso..." : "Invia i dati per la fattura"}
            </button>
            {stato === "errore" ? (
              <p className="mt-3 text-sm text-red-700">
                Qualcosa non è andato. Riprova tra un attimo oppure mandaci i dati a{" "}
                <a href={`mailto:${CONTATTO_EMAIL}`} className="underline underline-offset-2">
                  {CONTATTO_EMAIL}
                </a>
                .
              </p>
            ) : null}
          </div>
        </form>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- Pagina */

function GrazieAcquistoAmbiziosa() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <div className="bg-secondary px-4 py-3 text-center font-condensed text-xs uppercase tracking-[0.2em] text-secondary-foreground sm:text-sm">
        Leggi qui sotto: ci sono tutte le info per Genova
      </div>

      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span
              className="mx-auto flex size-14 items-center justify-center rounded-full text-primary-foreground"
              style={{ backgroundImage: "var(--gradient-gold)", boxShadow: "var(--shadow-gold)" }}
            >
              <CheckCircle2 className="size-7" />
            </span>
            <h1 className="mt-6 font-display text-4xl leading-tight text-foreground sm:text-6xl">
              Ci sei!{" "}
              <span className="text-[var(--gold-text)]">Ci vediamo a Genova il 6 e 7 febbraio</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              <Mail className="mb-0.5 mr-1.5 inline size-4 align-text-bottom" /> Il pagamento è andato a buon fine e{" "}
              <strong className="font-semibold text-foreground">ti arriva anche un'email di conferma</strong> (occhio
              allo spam, sai com'è).
            </p>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-foreground/80">
              Sono davvero felice che tu abbia deciso di esserci.{" "}
              <strong className="font-semibold text-foreground">Qui sotto trovi tutto quello che ti serve</strong>, ci
              metti due minuti.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="text-center font-display text-3xl leading-tight text-foreground sm:text-4xl">
              Tre cose da fare <span className="text-[var(--gold-text)]">adesso</span>
            </h2>
          </Reveal>

          <div className="mt-10 space-y-6">
            <Reveal delay={40}>
              <StepBox
                visual={<CalendarSheet />}
                icon={<CalendarPlus className="size-6" />}
                title="Blocca le date in calendario"
                sub="Sabato 6 e domenica 7 febbraio 2027 · Genova"
                cta={
                  <>
                    <CtaButton
                      href={GOOGLE_CALENDAR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Aggiungi al calendario"
                      sub="Google Calendar"
                      className="glow-sweep relative mt-5"
                    />
                    <a
                      href={ICS_HREF}
                      download="ambiziosa-2027-genova.ics"
                      className="mt-4 inline-block text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
                    >
                      Usi Apple Calendar o Outlook? Scarica il file con le date
                    </a>
                  </>
                }
              >
                <p>
                  <strong className="font-semibold text-foreground">Segnati il weekend adesso</strong>, così non ti
                  ritrovi altri impegni proprio quei giorni.
                </p>
              </StepBox>
            </Reveal>

            <Reveal delay={80}>
              <StepBox
                visual={<ChatBubbles />}
                icon={<MessageCircle className="size-6" />}
                title="Entra nel gruppo WhatsApp delle partecipanti"
                cta={
                  WHATSAPP_PARTECIPANTI_HREF ? (
                    <CtaButton
                      href={WHATSAPP_PARTECIPANTI_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Entra nel gruppo WhatsApp"
                      sub="Solo per chi ha il biglietto"
                      className="glow-sweep relative mt-5"
                    />
                  ) : (
                    <PendingButton label="Entra nel gruppo WhatsApp" sub="Il link ti arriva via email" />
                  )
                }
              >
                <p>
                  È il gruppo di chi ha il biglietto: lì{" "}
                  <strong className="font-semibold text-foreground">ti presenti alle altre prima dell'evento</strong>{" "}
                  e ti scrivo tutte le novità su Genova.
                </p>
              </StepBox>
            </Reveal>

            <Reveal delay={120}>
              <BoxFattura />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-card/40 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="text-center font-display text-3xl leading-tight text-foreground sm:text-4xl">
              Tutte le info <span className="text-[var(--gold-text)]">per Genova</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal delay={40}>
              <InfoCard icon={<MapPin className="size-5" />} title="Dove">
                <p>
                  Da <strong className="font-semibold text-foreground">Space4Business</strong>, in Viale Brigata Bisagno
                  2/25 a Genova.
                </p>
                <p>
                  Sei in pieno centro e la stazione più comoda è{" "}
                  <strong className="font-semibold text-foreground">Genova Brignole</strong>. Se arrivi a Piazza
                  Principe, fai una sola fermata di treno fino a Brignole.
                </p>
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-foreground underline underline-offset-2"
                >
                  Apri su Google Maps
                </a>
              </InfoCard>
            </Reveal>

            <Reveal delay={80}>
              <InfoCard icon={<Clock className="size-5" />} title="Orari">
                <p>
                  <strong className="font-semibold text-foreground">Sabato dalle 9:30 alle 18</strong>: la giornata di
                  formazione con me, Sharon, Vito, Matteo e Andrea.
                </p>
                <p>
                  <strong className="font-semibold text-foreground">Domenica dalle 9 alle 16</strong>: il laboratorio
                  in gruppo, poi l'aperitivo con il team.
                </p>
              </InfoCard>
            </Reveal>

            <Reveal delay={120}>
              <InfoCard icon={<Wine className="size-5" />} title="Lo speed date del sabato sera">
                <p>
                  Dalle <strong className="font-semibold text-foreground">19:30</strong> al{" "}
                  <strong className="font-semibold text-foreground">Mentelocale Bistrot di Palazzo Ducale</strong>, in
                  Piazza Matteotti 5. Sono 15 minuti a piedi dalla sala.
                </p>
                <a
                  href={SPEED_DATE_MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-foreground underline underline-offset-2"
                >
                  Apri su Google Maps
                </a>
              </InfoCard>
            </Reveal>

            <Reveal delay={160}>
              <InfoCard icon={<Laptop className="size-5" />} title="Cosa portare">
                <p>
                  <strong className="font-semibold text-foreground">Il computer, che è obbligatorio.</strong>
                </p>
                <p>
                  Ti serve il sabato per prendere appunti sul workbook e la domenica per tutto il laboratorio. Il resto
                  te lo diamo noi.
                </p>
              </InfoCard>
            </Reveal>

            <Reveal delay={200}>
              <InfoCard icon={<UserRoundPen className="size-5" />} title="Se poi non puoi più venire">
                <p>
                  Puoi <strong className="font-semibold text-foreground">cambiare il nome sul biglietto</strong> e
                  mandare al tuo posto un'altra persona. Basta scriverci.
                </p>
              </InfoCard>
            </Reveal>

            <Reveal delay={240}>
              <InfoCard icon={<Mail className="size-5" />} title="Per qualsiasi dubbio">
                <p>
                  Scrivici a{" "}
                  <a
                    href={`mailto:${CONTATTO_EMAIL}`}
                    className="font-semibold text-foreground underline underline-offset-2"
                  >
                    {CONTATTO_EMAIL}
                  </a>{" "}
                  e ti rispondiamo noi.
                </p>
              </InfoCard>
            </Reveal>
          </div>

          <p className="mt-14 text-center font-display text-3xl text-foreground">Ci vediamo a Genova, Carlotta 🌷</p>
        </div>
      </section>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
