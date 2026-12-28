import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/* Quiz "Ambiziosa fa per te?" della sales page di Ambiziosa 2027.
   Contatti e risposte vanno al modulo Systeme "Modulo Quiz - Ambiziosa fa per te?"
   (funnel "Ambiziosa Live 2027", creato il 28/12/2026). La regola del modulo mette la tag
   "AMBIZIOSA - QUIZ" e avvisa Carlotta via email.
   L'invio passa dal server perché Systeme risponde 200 anche quando rifiuta i dati:
   in quel caso rimanda la pagina con il modulo, e qui si riconosce. */

const MODULO = "https://systeme.io/embedded/48177135/subscription";

const risposta = z.string().trim().min(1).max(200);

const schema = z.object({
  first_name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  phone_number: z
    .string()
    .trim()
    .regex(/^\+\d{8,15}$/),
  amb_quiz_1_lavoro: risposta,
  amb_quiz_2_clienti: risposta,
  amb_quiz_3_frase: risposta,
  amb_quiz_4_scoperta: risposta,
  amb_quiz_5_obiettivo: risposta,
  amb_quiz_6_freno: risposta,
  amb_quiz_finale: risposta,
});

export type InvioQuiz = z.infer<typeof schema>;

export const inviaQuiz = createServerFn({ method: "POST" })
  .validator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    try {
      const res = await fetch(MODULO, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
        redirect: "manual",
      });
      const html = res.status < 300 ? await res.text() : "";
      // Email o numero non validi (es. dominio inesistente): Systeme rimanda il modulo, spesso senza dire perché.
      if (html.includes('name="amb_quiz_finale"')) return { ok: false as const, dati: true };
      // Quando registra il contatto risponde con un reindirizzamento.
      if (res.status < 300 || res.status >= 400) throw new Error(`modulo ${res.status}`);
      return { ok: true as const };
    } catch (err) {
      console.error("[Ambiziosa 2027] Invio del quiz fallito:", err);
      return { ok: false as const, dati: false };
    }
  });
