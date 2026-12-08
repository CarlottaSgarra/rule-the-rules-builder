import { createFileRoute } from "@tanstack/react-router";
import { StorieInstagram } from "@/components/ambiziosa-2027/storie-instagram";

/* PROVA (dal 08/12/2026): solo la sezione delle storie Instagram, per controllarla da sola.
   La stessa sezione è anche in /ambiziosa-2027-prova, subito sotto l'hero. */

export const Route = createFileRoute("/ambiziosa-2027-storie")({
  head: () => ({
    meta: [
      { title: "PROVA · Storie · Ambiziosa 2027" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PaginaStorie,
});

function PaginaStorie() {
  return (
    <div className="theme-ambiziosa-2027 flex min-h-dvh flex-col justify-center bg-background pb-14 text-foreground sm:pb-20">
      <StorieInstagram />
    </div>
  );
}
