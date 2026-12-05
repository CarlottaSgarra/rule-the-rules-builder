import { Receipt } from "lucide-react";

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
  "Sabato 9:30-18 formazione, dalle 19:30 speed date al Mentelocale Bistrot di Palazzo Ducale. Domenica 9-16 laboratorio. Porta il computer.";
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

// Il bottone apre l'email già pronta a info@carlottasgarra.it: la persona compila i dati
// nel suo programma di posta e la manda (decisione di Andrea, 05/12/2026).
const FATTURA_MAILTO = `mailto:${CONTATTO_EMAIL}?subject=${encodeURIComponent(
  "Fattura biglietto Ambiziosa 2027",
)}&body=${encodeURIComponent(
  [
    "Ciao! Mi serve la fattura per il biglietto di Ambiziosa 2027. Ecco i miei dati:",
    "",
    "Email usata per l'acquisto: ",
    "Nome e cognome o ragione sociale: ",
    "Codice fiscale: ",
    "Partita IVA (se ce l'hai): ",
    "Indirizzo: ",
    "CAP: ",
    "Città: ",
    "Provincia: ",
    "Codice SDI o PEC (se ce l'hai): ",
    "",
    "Grazie!",
  ].join("\n"),
)}`;

export function BoxFattura() {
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
            <strong className="font-semibold text-foreground">clicca qui sotto e mandaci i tuoi dati</strong>:
            ti si apre l'email già pronta, devi solo compilarla e inviarla. Se non ti serve, salta pure
            questo riquadro.
          </p>
        </div>
      </div>
      <a
        href={FATTURA_MAILTO}
        className="mt-6 inline-flex w-full items-center justify-center rounded-xl border border-foreground/80 px-5 py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.04em] text-foreground transition hover:bg-foreground hover:text-background sm:w-auto"
      >
        Sì, voglio la fattura
      </a>
      <p className="mt-3 text-sm text-foreground/60">
        Se non ti si apre niente, scrivici a{" "}
        <a href={`mailto:${CONTATTO_EMAIL}`} className="underline underline-offset-2">
          {CONTATTO_EMAIL}
        </a>{" "}
        con i dati di fatturazione.
      </p>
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

