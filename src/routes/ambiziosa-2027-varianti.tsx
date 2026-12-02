import { createFileRoute } from "@tanstack/react-router";
import type { VariantSection } from "@/components/ambiziosa-2027/kit";
import { GRUPPO_1 } from "@/components/ambiziosa-2027/varianti/gruppo-1";
import { GRUPPO_2 } from "@/components/ambiziosa-2027/varianti/gruppo-2";
import { GRUPPO_3 } from "@/components/ambiziosa-2027/varianti/gruppo-3";

/* Pagina di lavoro: per ogni sezione della sales page le alternative di design da scegliere,
   per staccarsi dalla pagina di Chiara Dosio. Solo in locale, non va pubblicata. */

export const Route = createFileRoute("/ambiziosa-2027-varianti")({
  head: () => ({
    meta: [{ title: "Ambiziosa 2027 · varianti di design" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: Varianti,
});

const SECTIONS: VariantSection[] = [...GRUPPO_1, ...GRUPPO_2, ...GRUPPO_3].sort((a, b) => a.n - b.n);

function Varianti() {
  return (
    <div className="theme-ambiziosa-2027 bg-background text-foreground">
      <style>{"[data-ph]{display:none!important}"}</style>
      <nav className="z-[60] border-b md:sticky md:top-0 border-border bg-[#282828] px-4 py-3 text-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2">
          <p className="font-condensed text-xs uppercase tracking-[0.2em] text-primary">Varianti di design</p>
          <div className="flex gap-1.5 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            {SECTIONS.map((s) => (
              <a
                key={s.n}
                href={`#sezione-${s.n}`}
                className="shrink-0 whitespace-nowrap rounded-full border border-ink/25 px-2.5 py-1 font-condensed text-[10px] uppercase tracking-[0.12em] text-ink/80 hover:border-primary hover:text-primary"
              >
                {s.n} {s.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
      {SECTIONS.map((s) => (
        <section key={s.n} id={`sezione-${s.n}`} className="scroll-mt-24 border-b-[6px] border-[#282828]">
          <div className="bg-[#1d1d1d] px-5 py-8 text-ink">
            <div className="mx-auto max-w-6xl">
              <p className="font-condensed text-xs uppercase tracking-[0.25em] text-primary">Sezione {s.n}</p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl">{s.name}</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/75 sm:text-base">
                <span className="font-semibold text-ink">Oggi è uguale a Chiara perché:</span> {s.chiara}
              </p>
            </div>
          </div>
          {s.variants.map((v) => (
            <div key={v.key}>
              <div className="border-y border-primary/40 bg-primary/15 px-5 py-4">
                <div className="mx-auto flex max-w-6xl flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <p className="shrink-0 font-condensed text-sm font-semibold uppercase tracking-[0.2em] text-foreground">
                    {s.n}
                    {v.key} · {v.title}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground/75">{v.idea}</p>
                </div>
              </div>
              {/* transform: i position fixed dentro la variante restano nel suo riquadro */}
              <div className="relative overflow-hidden [transform:translateZ(0)]">{v.render()}</div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
