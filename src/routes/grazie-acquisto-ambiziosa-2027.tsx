import { createFileRoute } from "@tanstack/react-router";
import {
  BedDouble,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  UserRoundPen,
  Wine,
} from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CtaButton } from "@/components/landing/CtaButton";
import {
  BoxFattura,
  CONTATTO_EMAIL,
  GOOGLE_CALENDAR_URL,
  ICS_HREF,
  MAPS_HREF,
  PendingButton,
  SPEED_DATE_MAPS_HREF,
  WHATSAPP_PARTECIPANTI_HREF,
} from "@/components/ambiziosa-2027/grazie-acquisto-kit";

// Thank you dopo l'acquisto di un biglietto di Ambiziosa 2027 (tutti e 9 i checkout:
// Piuma, Spada e Armatura per community, lista d'attesa e clienti). Su Systeme è
// mostrata in iframe nello step "Sei in lista d'attesa! (copia)" del funnel
// "Ambiziosa Live 2027", in fondo alla fila dei checkout.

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

            <Reveal delay={60}>
              <InfoCard icon={<BedDouble className="size-5" />} title="Dove dormire">
                <p>
                  Ci sono tre hotel in centro con il{" "}
                  <strong className="font-semibold text-foreground">prezzo riservato a chi viene ad Ambiziosa</strong>,
                  da 70€ a notte con la colazione inclusa.
                </p>
                <a
                  href="https://ambiziosa.carlottasgarra.it/hotel-convenzionati-ambiziosa-2027"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-5 font-condensed text-sm font-bold uppercase tracking-[0.04em] text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-gold)" }}
                >
                  Guarda gli hotel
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
                  in gruppo.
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
