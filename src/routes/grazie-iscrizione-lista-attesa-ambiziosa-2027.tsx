import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, CheckCircle2, ClipboardList, Instagram, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CtaButton } from "@/components/landing/CtaButton";
import whatsappScreenshot1Img from "@/assets/whatsapp-screenshot-1.png";
import whatsappScreenshot2Img from "@/assets/whatsapp-screenshot-2.png";
import profiloIgCarlottaImg from "@/assets/profilo-ig-carlotta.png";

// Pagina dopo l'iscrizione alla lista d'attesa di Ambiziosa 2027: stessa
// struttura della thank you di Rule The Rules, con la grafica di Ambiziosa 2027.

// Da inserire quando arriva: link del questionario Google Form. Finché è null il
// bottone dice "in arrivo".
const WHATSAPP_GROUP_HREF: string | null = "https://chat.whatsapp.com/BzHnjsnaB2pEoqt53jcN9b?mode=gi_t";
const QUESTIONNAIRE_HREF: string | null = "https://docs.google.com/forms/d/e/1FAIpQLSeoHK0qoW0dJvhwhPaj8nN8Ec3L82x5MQv2LM8YzdHPzV4TkQ/viewform";
const INSTAGRAM_HREF = "https://www.instagram.com/carlottasgarra.web/";

// Passaparola (standard di tutte le thank you di iscrizione, dal 04/12/2026): i due
// pulsanti condividono solo il link della lista d'attesa tracciato, il messaggio lo
// scrive chi lo manda (Andrea, 04/12/2026).
const SHARE_OPTIN_URL = "https://ambiziosa.carlottasgarra.it/iscriviti-lista-attesa-ambiziosa-2027";
const shareLink = (source: string) =>
  `${SHARE_OPTIN_URL}?utm_source=${source}&utm_medium=referral&utm_campaign=passaparola`;
const WHATSAPP_SHARE_HREF = `https://wa.me/?text=${encodeURIComponent(shareLink("whatsapp"))}`;
const TELEGRAM_SHARE_HREF = `https://t.me/share/url?url=${encodeURIComponent(shareLink("telegram"))}`;

// Apertura delle vendite per chi è in lista: evento di un giorno intero il 6 dicembre 2026.
const CALENDAR_TITLE = "Ambiziosa 2027 early ticket: aprono le vendite per chi è in lista d'attesa";
const CALENDAR_DETAILS =
  "Oggi aprono le vendite di Ambiziosa 2027 per chi è in lista d'attesa. La mattina del 6 dicembre ti invierò un'email con il link per prenotare il tuo biglietto.";
const GOOGLE_CALENDAR_URL = (() => {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: CALENDAR_TITLE,
    dates: "20261206/20261207",
    details: CALENDAR_DETAILS,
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
    "UID:ambiziosa-2027-apertura-vendite@carlottasgarra.it",
    "DTSTAMP:20261102T000000Z",
    "DTSTART;VALUE=DATE:20261206",
    "DTEND;VALUE=DATE:20261207",
    `SUMMARY:${CALENDAR_TITLE}`,
    `DESCRIPTION:${CALENDAR_DETAILS}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n"),
)}`;

export const Route = createFileRoute("/grazie-iscrizione-lista-attesa-ambiziosa-2027")({
  head: () => ({
    meta: [
      { title: "Sei in lista · Ambiziosa 2027" },
      {
        name: "description",
        content: "La tua iscrizione alla lista d'attesa di Ambiziosa 2027 è confermata. Ecco cosa fare adesso.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYouAmbiziosa,
});

/* ---------------------------------------------------------------- Box */

// Un passo da fare: a sinistra un'immagine, a destra testo e bottone, come
// nei box della thank you di Rule The Rules.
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
  cta: React.ReactNode;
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

// Bottone di un link che non c'è ancora: stesso aspetto, ma spento.
function PendingButton({ label }: { label: string }) {
  return (
    <span className="mt-5 inline-flex w-full max-w-xl cursor-not-allowed flex-col items-center rounded-xl border border-dashed border-foreground/30 px-4 py-3 text-center text-foreground/60 sm:px-6 sm:py-5">
      <span className="font-condensed text-sm font-bold uppercase tracking-[0.04em] sm:text-base">{label}</span>
      <span className="mt-1 text-[9px] font-medium sm:text-sm">Link in arrivo</span>
    </span>
  );
}

/* ---------------------------------------------------------------- Passaparola */

// Icone ufficiali (Simple Icons), bianche sui pulsanti nei colori delle due app.
function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 flex-none" style={{ fill: "#FFFFFF" }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 flex-none" style={{ fill: "#FFFFFF" }}>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

// Riquadro piccolo a contorno subito sotto il messaggio di ringraziamento in alto:
// non è un passo in più e i pulsanti sono più piccoli e meno accesi dei bottoni oro.
function ShareBox() {
  const btn =
    "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.04em] text-white transition hover:brightness-95 sm:w-auto";
  return (
    <div className="mx-auto mt-8 max-w-xl rounded-3xl border border-border px-5 py-6 text-center sm:px-8">
      <p className="font-display text-xl leading-snug text-foreground sm:text-2xl">
        Conosci un'imprenditrice o una professionista a cui potrebbe interessare?
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">
        Perché non gli invii il link dell'evento e venite insieme?
      </p>
      <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
        <a href={WHATSAPP_SHARE_HREF} target="_blank" rel="noopener noreferrer" className={btn} style={{ backgroundColor: "#25D366" }}>
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a href={TELEGRAM_SHARE_HREF} target="_blank" rel="noopener noreferrer" className={btn} style={{ backgroundColor: "#229ED9" }}>
          <TelegramIcon />
          Telegram
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Immagini dei box */

function CalendarSheet() {
  return (
    <div className="w-40 overflow-hidden rounded-2xl bg-background text-center shadow-lg transition-transform duration-300 group-hover:-rotate-2">
      <div className="bg-secondary py-2 font-condensed text-sm uppercase tracking-[0.3em] text-secondary-foreground">
        Dicembre
      </div>
      <p className="py-3 font-display text-7xl leading-none text-foreground">6</p>
      <p className="pb-4 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--gold-text)]">
        Vendite early ticket
      </p>
    </div>
  );
}

function WhatsAppScreens() {
  return (
    <div className="relative w-full max-w-[220px]">
      <img
        src={whatsappScreenshot1Img}
        alt="Screenshot di una conversazione nel gruppo WhatsApp"
        loading="lazy"
        className="w-4/5 rounded-lg border-2 border-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.45)]"
        style={{ transform: "rotate(-5deg)" }}
      />
      <img
        src={whatsappScreenshot2Img}
        alt="Screenshot di un'altra conversazione nel gruppo WhatsApp"
        loading="lazy"
        className="absolute bottom-0 right-0 w-4/5 rounded-lg border-2 border-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.45)]"
        style={{ transform: "rotate(5deg)" }}
      />
    </div>
  );
}

function QuestionnaireSheet() {
  return (
    <div className="w-48 rounded-2xl bg-background p-4 shadow-lg transition-transform duration-300 group-hover:-rotate-2">
      <p className="font-display text-lg leading-tight text-foreground">Ambiziosa 2027</p>
      <p className="mt-1 font-condensed text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Questionario
      </p>
      <div className="mt-3 space-y-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`size-3.5 rounded-full border-2 ${i === 1 ? "border-primary bg-primary" : "border-foreground/30"}`} />
            <span className="h-2 flex-1 rounded-full bg-foreground/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Pagina */

function ThankYouAmbiziosa() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <div className="bg-secondary px-4 py-3 text-center font-condensed text-xs uppercase tracking-[0.2em] text-secondary-foreground sm:text-sm">
        Leggi qui sotto: ci sono quattro cose da fare adesso e ci metti pochi minuti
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
              Sei in lista!{" "}
              <span className="text-[var(--gold-text)]">Il 6 dicembre aprono le vendite per chi è in lista d'attesa</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              <Mail className="mb-0.5 mr-1.5 inline size-4 align-text-bottom" /> Ti ho appena mandato
              un'email di conferma:{" "}
              <strong className="font-semibold text-foreground">vai a controllarla adesso</strong>{" "}
              (occhio anche allo spam, sai com'è).
            </p>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-foreground/80">
              Il 7 dicembre si aprono le vendite ufficiali per chi non è in lista, ma{" "}
              <strong className="font-semibold text-foreground">
                tu potrai già acquistare il biglietto dal 6 dicembre con l'early ticket
              </strong>{" "}
              e a un prezzo esclusivo. Ti ricordo che i posti sono solo 100 e probabilmente finiranno
              velocemente.
            </p>
          </Reveal>
          <Reveal delay={60}>
            <ShareBox />
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-20 sm:pb-28">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="text-center font-display text-3xl leading-tight text-foreground sm:text-4xl">
              Quattro cose da fare <span className="text-[var(--gold-text)]">adesso</span>
            </h2>
          </Reveal>

          <div className="mt-10 space-y-6">
            <Reveal delay={40}>
              <StepBox
                visual={<CalendarSheet />}
                icon={<CalendarPlus className="size-6" />}
                title="Segna la data in calendario"
                sub="6 dicembre 2026 · vendite early ticket di Ambiziosa 2027"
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
                      download="ambiziosa-2027-apertura-vendite.ics"
                      className="mt-4 inline-block text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
                    >
                      Usi Apple Calendar o Outlook? Scarica il file con la data
                    </a>
                  </>
                }
              >
                <p>
                  <strong className="font-semibold text-foreground">Salvati la data adesso</strong>: la mattina
                  del 6 dicembre ti arriva l'email con il link per prenotare il tuo biglietto.
                </p>
              </StepBox>
            </Reveal>

            <Reveal delay={80}>
              <StepBox
                visual={<WhatsAppScreens />}
                icon={<MessageCircle className="size-6" />}
                title="Entra nel gruppo WhatsApp di Ambiziosa 2027"
                cta={
                  WHATSAPP_GROUP_HREF ? (
                    <CtaButton
                      href={WHATSAPP_GROUP_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Entra nel gruppo WhatsApp"
                      sub="Gratis, puoi uscire quando vuoi"
                      className="glow-sweep relative mt-5"
                    />
                  ) : (
                    <PendingButton label="Entra nel gruppo WhatsApp" />
                  )
                }
              >
                <p>
                  Nel gruppo{" "}
                  <strong className="font-semibold text-foreground">ti scrivo le novità su Ambiziosa 2027</strong>.
                </p>
              </StepBox>
            </Reveal>

            <Reveal delay={120}>
              <StepBox
                visual={<QuestionnaireSheet />}
                icon={<ClipboardList className="size-6" />}
                title="Dimmi a che punto sei"
                cta={
                  QUESTIONNAIRE_HREF ? (
                    <CtaButton
                      href={QUESTIONNAIRE_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Rispondi alle domande"
                      sub="Google Form"
                      className="glow-sweep relative mt-5"
                    />
                  ) : (
                    <PendingButton label="Rispondi alle domande" />
                  )
                }
              >
                <p>
                  Rispondi a qualche domanda sul tuo business:{" "}
                  <strong className="font-semibold text-foreground">mi aiuta a conoscerti meglio</strong>. Ci
                  metti pochi minuti.
                </p>
              </StepBox>
            </Reveal>

            <Reveal delay={160}>
              <StepBox
                visual={
                  <img
                    src={profiloIgCarlottaImg}
                    alt="Profilo Instagram di Carlotta Sgarra"
                    loading="lazy"
                    className="max-h-56 w-full rounded-lg object-contain shadow-lg transition-transform duration-300 group-hover:-rotate-2"
                  />
                }
                icon={<Instagram className="size-6" />}
                title="Seguimi su Instagram"
                cta={
                  <CtaButton
                    href={INSTAGRAM_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Seguimi su Instagram"
                    sub="@carlottasgarra.web"
                    className="glow-sweep relative mt-5"
                  />
                }
              >
                <p>
                  Nelle prossime settimane racconto Ambiziosa 2027 sul mio profilo:{" "}
                  <strong className="font-semibold text-foreground">seguimi lì</strong>.
                </p>
              </StepBox>
            </Reveal>
          </div>

          <p className="mt-14 text-center font-display text-3xl text-foreground">Carlotta 🌷</p>
        </div>
      </section>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
