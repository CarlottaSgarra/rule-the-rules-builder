import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/* Popup "prezzi riservati" di /ambiziosa-2027.
   - cercaAccesso: dall'email al link ?accesso=... (il controllo su Systeme avviene sul server).
   - prezziDaAccesso: dal token ai prezzi e ai link di checkout del gruppo.
   La logica e i prezzi stanno in ambiziosa-2027-prezzi.server.ts, importato solo qui dentro
   gli handler: nel codice della pagina arriva solo la chiamata al server. */

export const cercaAccesso = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({ email: z.string().trim().email().max(200) }).parse(data))
  .handler(async ({ data }) => {
    const { gruppoDaEmail, creaToken } = await import("./ambiziosa-2027-prezzi.server");
    try {
      const g = await gruppoDaEmail(data.email);
      const token = g ? creaToken(g) : null;
      // Stessa risposta se l'email non c'è o non ha un tag riservato.
      return token ? { ok: true as const, accesso: token } : { ok: false as const };
    } catch (err) {
      console.error("[Ambiziosa 2027] Ricerca prezzi riservati fallita:", err);
      return { ok: false as const, errore: true as const };
    }
  });

export const prezziDaAccesso = createServerFn({ method: "GET" })
  .validator((data: unknown) => z.object({ accesso: z.string().max(400) }).parse(data))
  .handler(async ({ data }) => {
    const { leggiToken, prezziPer } = await import("./ambiziosa-2027-prezzi.server");
    const g = leggiToken(data.accesso);
    return g ? prezziPer(g) : null;
  });
