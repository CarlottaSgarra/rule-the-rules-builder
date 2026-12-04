import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CtaButton } from "@/components/landing/CtaButton";
import {
  BoxFattura,
  CONTATTO_EMAIL,
  GOOGLE_CALENDAR_URL,
  MAPS_HREF,
  WHATSAPP_PARTECIPANTI_HREF,
} from "@/components/ambiziosa-2027/grazie-acquisto-kit";

// Variante "storie" della thank you di acquisto. Reference: thank you del percorso di
// gruppo a posti chiusi con invito a condividere (Story Boom): appartenenza al numero
// chiuso, informazioni importanti in punti, ripetizione delle azioni, invito a postare
// nelle storie con il tag. Pagina a lettera, una colonna sola.

const INSTAGRAM_HREF = "https://www.instagram.com/carlottasgarra.web/";

export const Route = createFileRoute("/grazie-acquisto-ambiziosa-2027-storie")({
  head: () => ({
    meta: [
      { title: "Sei dentro · Ambiziosa 2027" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: VarianteStorie,
});

function Punto({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_1fr] gap-5 border-t border-border py-6 first:border-t-0">
      <span className="font-display text-4xl leading-none text-[var(--gold-text)]">{n}</span>
      <div>
        <p className="font-display text-xl leading-snug text-foreground">{title}</p>
        <div className="mt-2 space-y-2 text-[15px] leading-relaxed text-foreground/80">{children}</div>
      </div>
    </li>
  );
}

// Anteprima di una storia Instagram, per far capire cosa postare.
function StoriaFinta() {
  return (
    <div className="relative mx-auto aspect-[9/16] w-44 overflow-hidden rounded-[22px] bg-[#282828] p-4 text-left text-[#f4f2ee] shadow-[0_25px_50px_-15px_rgba(0,0,0,0.5)] sm:w-52">
      <div className="flex gap-1">
        <span className="h-0.5 flex-1 rounded bg-[#f4f2ee]" />
        <span className="h-0.5 flex-1 rounded bg-[#f4f2ee]/30" />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="size-6 rounded-full" style={{ backgroundImage: "var(--gradient-gold)" }} />
        <span className="text-[11px] font-semibold">tu</span>
      </div>
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center">
        <p className="font-display text-3xl leading-none">Io ci sarò</p>
        <p className="mt-2 font-display text-xl leading-none text-[#c9a45c]">Ambiziosa 2027</p>
        <p className="mt-3 font-condensed text-[10px] uppercase tracking-[0.25em] text-[#f4f2ee]/70">
          Genova · 6-7 febbraio
        </p>
      </div>
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-md bg-[#f4f2ee] px-2.5 py-1 text-[10px] font-semibold text-[#282828]">
        @carlottasgarra.web
      </span>
    </div>
  );
}

function VarianteStorie() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <section className="px-5 pb-10 pt-16 sm:pt-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[var(--gold-text)]">
              Ambiziosa 2027 · Genova
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-6xl">
              Benvenuta tra le <span className="text-[var(--gold-text)]">100 di Ambiziosa 2027</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              <strong className="font-semibold text-foreground">Aspetta a chiudere questa pagina</strong>: qui sotto ci
              sono le cose che ti servono per arrivare a Genova tranquilla.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              Intanto complimenti, davvero. Ti sei presa due giorni per lavorare sulla tua attività,{" "}
              <strong className="font-semibold text-foreground">con me e con il mio team</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-14">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card/60 px-6 py-4 sm:px-10">
          <ol>
            <Punto n={1} title="Controlla l'email">
              <p>
                Ti arriva la conferma del biglietto.{" "}
                <strong className="font-semibold text-foreground">Se non la vedi, guarda in spam e promozioni.</strong>
              </p>
            </Punto>
            <Punto n={2} title="Tieni d'occhio WhatsApp">
              {WHATSAPP_PARTECIPANTI_HREF ? (
                <p>
                  <a
                    href={WHATSAPP_PARTECIPANTI_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-foreground underline underline-offset-2"
                  >
                    Entra adesso nel gruppo delle partecipanti
                  </a>
                  : lì ti presenti alle altre e ti scrivo le novità su Genova.
                </p>
              ) : (
                <p>
                  Ti mando via email il link del{" "}
                  <strong className="font-semibold text-foreground">gruppo delle partecipanti</strong>: lì ti presenti
                  alle altre e ti scrivo le novità su Genova.
                </p>
              )}
            </Punto>
            <Punto n={3} title="Segnati date e orari">
              <p>
                <strong className="font-semibold text-foreground">Sabato 6 febbraio dalle 9:30 alle 18</strong>, poi lo
                speed date dalle 19:30 al Mentelocale Bistrot di Palazzo Ducale.
              </p>
              <p>
                <strong className="font-semibold text-foreground">Domenica 7 febbraio dalle 9 alle 16</strong>, poi
                l'aperitivo con il team.
              </p>
              <p>
                Siamo da Space4Business, Viale Brigata Bisagno 2/25 (
                <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  mappa
                </a>
                ).{" "}
                <a
                  href={GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground underline underline-offset-2"
                >
                  Aggiungi al calendario
                </a>
              </p>
            </Punto>
            <Punto n={4} title="Porta il computer">
              <p>
                <strong className="font-semibold text-foreground">È obbligatorio</strong>: ti serve il sabato per il
                workbook e la domenica per tutto il laboratorio.
              </p>
            </Punto>
          </ol>
        </div>
      </section>

      <section className="bg-secondary px-5 py-16 text-secondary-foreground sm:py-20">
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="font-display text-3xl leading-tight sm:text-5xl">
              Dillo in giro: <span className="text-[#c9a45c]">ci sarai anche tu</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-secondary-foreground/80">
              Fai uno screenshot di questa pagina e{" "}
              <strong className="font-semibold text-secondary-foreground">mettilo nelle storie taggando
              @carlottasgarra.web</strong>.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-secondary-foreground/80">
              Così ti vedo, ti scrivo e magari trovi già qualcuna che viene a Genova come te.
            </p>
            <CtaButton
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noopener noreferrer"
              label="Apri il mio profilo Instagram"
              sub="@carlottasgarra.web"
              className="glow-sweep relative mt-7"
            />
          </Reveal>
          <Reveal delay={80}>
            <StoriaFinta />
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <BoxFattura />

          <div className="mt-12 rounded-3xl border border-dashed border-border px-6 py-6 text-[15px] leading-relaxed text-foreground/80 sm:px-8">
            <p className="font-display text-xl text-foreground">Ricapitolando</p>
            <p className="mt-2">
              Controlla l'email, aspetta il link del gruppo WhatsApp e porta il computer. Se poi non puoi più venire,
              puoi cambiare il nome sul biglietto. Per qualsiasi dubbio scrivici a{" "}
              <a href={`mailto:${CONTATTO_EMAIL}`} className="font-semibold text-foreground underline underline-offset-2">
                {CONTATTO_EMAIL}
              </a>
              .
            </p>
          </div>

          <p className="mt-12 font-display text-3xl text-foreground">Non vedo l'ora di conoscerti, Carlotta 🌷</p>
        </div>
      </section>

      <SiteFooter showRefundGuarantee={false} />
    </div>
  );
}
