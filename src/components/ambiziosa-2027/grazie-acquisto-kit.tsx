import { useState } from "react";
import { CheckCircle2, Receipt } from "lucide-react";
import { richiediFattura } from "@/lib/ambiziosa-2027-fattura";

// Pezzi comuni alle thank you di acquisto di Ambiziosa 2027 (pagina principale e varianti).

// Gruppo WhatsApp di chi ha il biglietto (link dato da Andrea il 04/12/2026).
export const WHATSAPP_PARTECIPANTI_HREF: string | null = "https://chat.whatsapp.com/G6W0iXzYs73BQHfUCjMbts";
export const CONTATTO_EMAIL = "info@carlottasgarra.it";

export const LUOGO = "Space4Business, Viale Brigata Bisagno 2/25, Genova";
export const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LUOGO)}`;
export const SPEED_DATE_MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Mentelocale Bistrot, Palazzo Ducale, Piazza Matteotti 5, Genova",
)}`;

export const CALENDAR_TITLE = "Ambiziosa 2027 a Genova";
export const CALENDAR_DETAILS =
  "Sabato 9:30-18 formazione, dalle 19:30 speed date al Mentelocale Bistrot di Palazzo Ducale. Domenica 9-16 laboratorio, poi aperitivo con il team. Porta il computer.";
export const GOOGLE_CALENDAR_URL = (() => {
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
export const ICS_HREF = `data:text/calendar;charset=utf-8,${encodeURIComponent(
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

export function BoxFattura() {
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

export function PendingButton({ label, sub }: { label: string; sub: string }) {
  return (
    <span className="mt-5 inline-flex w-full max-w-xl cursor-not-allowed flex-col items-center rounded-xl border border-dashed border-foreground/30 px-4 py-3 text-center text-foreground/60 sm:px-6 sm:py-5">
      <span className="font-condensed text-sm font-bold uppercase tracking-[0.04em] sm:text-base">{label}</span>
      <span className="mt-1 text-[9px] font-medium sm:text-sm">{sub}</span>
    </span>
  );
}

