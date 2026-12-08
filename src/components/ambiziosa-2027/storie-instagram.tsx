import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Appear, GOLD, P_LIGHT, useReducedMotion } from "@/components/ambiziosa-2027/kit";

/* Storie Instagram al posto del video di presentazione (dal 08/12/2026): su /ambiziosa-2027 (live),
   /ambiziosa-2027-prova e /ambiziosa-2027-storie (solo la sezione).
   - Nella pagina: tre storie sovrapposte a ventaglio. Al passaggio del mouse il ventaglio si apre un po'
     e intorno gira un alone che invita a cliccare.
   - Al clic: la prima storia a schermo intero con l'audio già attivo. Clic a destra = avanti
     (la storia appena vista scivola in fondo al mazzo), clic a sinistra = indietro, in loop.
     Finito un video si passa da soli al successivo. X in alto (o Esc) per uscire.
   I video sono le 8 storie di Carlotta su Ambiziosa 2027 (scaricate da Andrea l'08/12/2026, in ordine:
   storia-1 "Ambiziosa 2027 è qui" ... storia-8 sconto clienti e lista d'attesa), in public/ambiziosa-2027-prova/.
   Nel ventaglio della pagina si vedono le prime tre; la prima gira muta con anteprima.mp4 (5 secondi, leggera). */

type Storia = { video: string; poster: string };
const STORIE: Storia[] = Array.from({ length: 8 }, (_, i) => ({
  video: `/ambiziosa-2027-prova/storia-${i + 1}.mp4`,
  poster: `/ambiziosa-2027-prova/storia-${i + 1}.jpg`,
}));
const ANTEPRIMA = "/ambiziosa-2027-prova/anteprima.mp4";
const N = STORIE.length;

// Posizione nel ventaglio della pagina: 0 davanti, 1 a destra dietro, 2 a sinistra dietro.
function stileVentaglio(pos: number, aperto: boolean): React.CSSProperties {
  if (pos === 0) return { transform: `translateY(${aperto ? -6 : 0}px)`, zIndex: 30 };
  const lato = pos === 1 ? 1 : -1;
  const x = aperto ? 46 : 26;
  const r = aperto ? 12 : 7;
  return {
    transform: `translateX(${lato * x}%) rotate(${lato * r}deg) scale(0.92)`,
    zIndex: pos === 1 ? 20 : 10,
  };
}

// Posizione nel mazzo a schermo intero: la storia attiva davanti, le altre dietro e più piccole.
function stileMazzo(pos: number): React.CSSProperties {
  const passi = [
    { x: 0, s: 1, o: 1 },
    { x: 18, s: 0.9, o: 0.55 },
    { x: 34, s: 0.8, o: 0.3 },
  ];
  // Dalla quarta in poi le storie stanno nascoste in fondo al mazzo.
  const nascosta = pos >= passi.length;
  const p = passi[Math.min(pos, passi.length - 1)] ?? passi[0]!;
  return {
    transform: `translateX(${p.x}%) scale(${p.s})`,
    opacity: nascosta ? 0 : p.o,
    zIndex: Math.max(1, 30 - pos * 10),
  };
}

export function StorieInstagram() {
  const ridotto = useReducedMotion();
  const [sopra, setSopra] = useState(false);
  const [aperto, setAperto] = useState(false);
  const [attuale, setAttuale] = useState(0);
  const [progresso, setProgresso] = useState(0);
  const [senzaAudio, setSenzaAudio] = useState(false);
  const [montato, setMontato] = useState(false);
  const video = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => setMontato(true), []);

  // Fa partire la storia i (con l'audio) e ferma le altre. Va chiamata dentro il clic,
  // così il browser lascia partire l'audio.
  const avvia = useCallback((i: number) => {
    video.current.forEach((v, k) => {
      if (v && k !== i) {
        v.pause();
        v.currentTime = 0;
      }
    });
    const v = video.current[i];
    setAttuale(i);
    setProgresso(0);
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.play()
      .then(() => setSenzaAudio(false))
      .catch(() => {
        // Se il browser blocca l'audio, parte muto e compare il bottone per attivarlo.
        v.muted = true;
        setSenzaAudio(true);
        v.play().catch(() => {});
      });
  }, []);

  const apri = () => {
    setAperto(true);
    avvia(0);
  };
  const chiudi = useCallback(() => {
    setAperto(false);
    video.current.forEach((v) => v?.pause());
  }, []);
  const avanti = useCallback(() => avvia((attuale + 1) % N), [attuale, avvia]);
  const indietro = useCallback(() => avvia((attuale - 1 + N) % N), [attuale, avvia]);

  // Tastiera e blocco dello scorrimento della pagina mentre le storie sono aperte.
  useEffect(() => {
    if (!aperto) return;
    const tasto = (e: KeyboardEvent) => {
      if (e.key === "Escape") chiudi();
      if (e.key === "ArrowRight") avanti();
      if (e.key === "ArrowLeft") indietro();
    };
    window.addEventListener("keydown", tasto);
    const prima = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tasto);
      document.body.style.overflow = prima;
    };
  }, [aperto, chiudi, avanti, indietro]);

  // Barra di avanzamento della storia attiva.
  useEffect(() => {
    if (!aperto) return;
    let id = 0;
    const giro = () => {
      const v = video.current[attuale];
      if (v && v.duration) setProgresso(v.currentTime / v.duration);
      id = requestAnimationFrame(giro);
    };
    id = requestAnimationFrame(giro);
    return () => cancelAnimationFrame(id);
  }, [aperto, attuale]);

  const visore = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Storie di Carlotta"
      aria-hidden={!aperto}
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#111] transition-opacity duration-300 ${
        aperto ? "opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={chiudi}
        aria-label="Chiudi le storie"
        className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
      >
        <X className="h-6 w-6" aria-hidden />
      </button>

      <div className="relative aspect-[9/16] h-[min(92dvh,calc(100vw*16/9))] max-w-full sm:-translate-x-[7%]">
        {STORIE.map((s, i) => {
          const pos = (i - attuale + N) % N;
          return (
            <div
              key={s.video}
              className="absolute inset-0 overflow-hidden rounded-none bg-neutral-900 shadow-2xl sm:rounded-2xl"
              style={{
                ...stileMazzo(pos),
                transformOrigin: "left center",
                transition: ridotto ? "none" : "transform 450ms cubic-bezier(.2,.8,.2,1), opacity 450ms",
              }}
            >
              <video
                ref={(el) => {
                  video.current[i] = el;
                }}
                src={s.video}
                poster={s.poster}
                playsInline
                preload="metadata"
                onEnded={() => i === attuale && avanti()}
                className="h-full w-full object-cover"
              />
            </div>
          );
        })}

        {/* Barre di avanzamento, come su Instagram */}
        <div className="absolute inset-x-3 top-3 z-40 flex gap-1.5">
          {STORIE.map((s, i) => (
            <div key={s.video} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              <div
                className="h-full bg-white"
                style={{ width: `${i < attuale ? 100 : i === attuale ? progresso * 100 : 0}%` }}
              />
            </div>
          ))}
        </div>

        {/* Zone di tocco: sinistra indietro, destra avanti */}
        <button
          type="button"
          onClick={indietro}
          aria-label="Storia precedente"
          className="absolute inset-y-0 left-0 z-30 w-1/3 cursor-pointer focus:outline-none"
        />
        <button
          type="button"
          onClick={avanti}
          aria-label="Storia successiva"
          className="absolute inset-y-0 right-0 z-30 w-2/3 cursor-pointer focus:outline-none"
        />

        {/* Frecce fuori dalle storie (da tablet in su; sul telefono si tocca la storia) */}
        <button
          type="button"
          onClick={indietro}
          aria-label="Storia precedente"
          className="absolute left-0 top-1/2 z-40 hidden h-12 w-12 -translate-x-[calc(100%+1.5rem)] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 sm:flex"
        >
          <ChevronLeft className="h-7 w-7" aria-hidden />
        </button>
        <button
          type="button"
          onClick={avanti}
          aria-label="Storia successiva"
          className="absolute left-[134%] top-1/2 z-40 hidden h-12 w-12 -translate-y-1/2 translate-x-6 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30 sm:flex"
        >
          <ChevronRight className="h-7 w-7" aria-hidden />
        </button>

        {senzaAudio && (
          <button
            type="button"
            onClick={() => {
              const v = video.current[attuale];
              if (v) v.muted = false;
              setSenzaAudio(false);
            }}
            className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-white px-5 py-2.5 font-condensed text-sm uppercase tracking-[0.14em] text-black shadow-lg"
          >
            Attiva l'audio
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section className="bg-background px-5 pt-14 sm:pt-20">
      <style>{`
        @keyframes storie-alone {
          0% { transform: scale(0.96); opacity: .75; }
          70% { transform: scale(1.12); opacity: 0; }
          100% { transform: scale(1.12); opacity: 0; }
        }
        @keyframes storie-giro { to { transform: rotate(360deg); } }
      `}</style>
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Appear className="text-center md:text-left">
          <h2 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Prima di tutto, <span className={GOLD}>guarda queste storie</span>.
          </h2>
          <p className={`mt-4 ${P_LIGHT}`}>
            {/* Su desktop le storie stanno a fianco del testo, su telefono sotto. */}
            Perché dovresti partecipare ad <strong>Ambiziosa 2027</strong>? Te lo spiego nelle storie
            che trovi <span className="md:hidden">qui sotto</span>
            <span className="hidden md:inline">qui a fianco</span>. <strong>Guardale, mi raccomando.</strong>
          </p>
        </Appear>

        <Appear className="flex flex-col items-center">
          <button
            type="button"
            onClick={apri}
            onMouseEnter={() => setSopra(true)}
            onMouseLeave={() => setSopra(false)}
            onFocus={() => setSopra(true)}
            onBlur={() => setSopra(false)}
            aria-label="Guarda le storie di Carlotta"
            className="relative h-[22rem] w-[12.5rem] cursor-pointer rounded-[1.4rem] focus:outline-none sm:h-[26rem] sm:w-[14.6rem]"
          >
            {/* Alone che pulsa e cornice oro che gira: fa capire che si può cliccare */}
            {!ridotto && (
              <>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-3 rounded-[1.9rem] border-2 border-primary"
                  style={{ animation: "storie-alone 2.2s ease-out infinite" }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-[5px] z-0 overflow-hidden rounded-[1.7rem]"
                >
                  <span
                    className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0 60%, var(--primary) 75%, #fff6dc 82%, var(--primary) 89%, transparent 100%)",
                      animation: "storie-giro 3.2s linear infinite",
                    }}
                  />
                </span>
              </>
            )}
            {STORIE.slice(0, 3).map((s, i) => (
              <span
                key={s.video}
                className="absolute inset-0 block overflow-hidden rounded-[1.4rem] border-[3px] border-background bg-secondary shadow-2xl"
                style={{
                  ...stileVentaglio(i, sopra),
                  transformOrigin: "bottom center",
                  transition: ridotto ? "none" : "transform 400ms cubic-bezier(.2,.8,.2,1)",
                }}
              >
                {i === 0 && montato && !ridotto ? (
                  <video
                    src={ANTEPRIMA}
                    poster={s.poster}
                    muted
                    autoPlay
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img src={s.poster} alt="" loading="lazy" className="h-full w-full object-cover" />
                )}
                {i === 0 && (
                  <span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-5 pt-16">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg">
                      <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 text-black" fill="currentColor" aria-hidden>
                        <path d="M8 5.5v13l11-6.5z" />
                      </svg>
                    </span>
                    <span className="font-condensed text-xs uppercase tracking-[0.18em] text-white">
                      Tocca per guardarle
                    </span>
                  </span>
                )}
              </span>
            ))}
          </button>
        </Appear>
      </div>
      {montato && createPortal(visore, document.body)}
    </section>
  );
}
