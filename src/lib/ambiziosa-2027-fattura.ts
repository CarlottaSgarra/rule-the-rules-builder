import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/* Riquadro "Ti serve la fattura?" della thank you di acquisto di Ambiziosa 2027.
   I dati di fatturazione finiscono nella scheda del contatto su Systeme (campi già
   esistenti nell'account di Carlotta) e il contatto riceve il tag
   "AMBIZIOSA 2027 - RICHIESTA FATTURA" (id 2339621, creato il 04/12/2026):
   chi fa le fatture filtra i contatti con quel tag. */

const TAG_RICHIESTA_FATTURA = 2339621;

const schema = z.object({
  email: z.string().trim().email().max(200),
  intestatario: z.string().trim().min(2).max(200),
  partitaIva: z.string().trim().max(30).optional().default(""),
  codiceFiscale: z.string().trim().min(11).max(20),
  indirizzo: z.string().trim().min(3).max(200),
  cap: z.string().trim().min(4).max(10),
  citta: z.string().trim().min(2).max(100),
  provincia: z.string().trim().max(50).optional().default(""),
  sdiPec: z.string().trim().max(200).optional().default(""),
});

export type RichiestaFattura = z.infer<typeof schema>;

const BASE = "https://api.systeme.io/api";

export const richiediFattura = createServerFn({ method: "POST" })
  .validator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const key = process.env["SYSTEME_API_KEY"];
    if (!key) {
      if (process.env["NODE_ENV"] !== "production") {
        console.log("[Ambiziosa 2027] Richiesta fattura (anteprima locale, non inviata)");
        return { ok: true as const };
      }
      return { ok: false as const };
    }
    const h = { "X-API-Key": key, Accept: "application/json" };
    const email = data.email.toLowerCase();
    const fields = [
      { slug: "company_name", value: data.intestatario },
      { slug: "p_iva", value: data.partitaIva },
      { slug: "codice_fiscale", value: data.codiceFiscale.toUpperCase() },
      { slug: "street_address", value: data.indirizzo },
      { slug: "postcode", value: data.cap },
      { slug: "city", value: data.citta },
      { slug: "state", value: data.provincia },
      { slug: "codice_sdi", value: data.sdiPec },
    ].filter((f) => f.value !== "");

    try {
      const cerca = await fetch(`${BASE}/contacts?email=${encodeURIComponent(email)}`, { headers: h });
      if (!cerca.ok) throw new Error(`ricerca ${cerca.status}`);
      const trovati = (await cerca.json()) as { items?: { id: number; email?: string }[] };
      let id = trovati.items?.find((c) => c.email?.toLowerCase() === email)?.id;

      if (id) {
        const up = await fetch(`${BASE}/contacts/${id}`, {
          method: "PATCH",
          headers: { ...h, "Content-Type": "application/merge-patch+json" },
          body: JSON.stringify({ fields }),
        });
        if (!up.ok) throw new Error(`aggiornamento ${up.status}`);
      } else {
        const nuovo = await fetch(`${BASE}/contacts`, {
          method: "POST",
          headers: { ...h, "Content-Type": "application/json" },
          body: JSON.stringify({ email, fields }),
        });
        if (!nuovo.ok) throw new Error(`creazione ${nuovo.status}`);
        id = ((await nuovo.json()) as { id: number }).id;
      }

      const tag = await fetch(`${BASE}/contacts/${id}/tags`, {
        method: "POST",
        headers: { ...h, "Content-Type": "application/json" },
        body: JSON.stringify({ tagId: TAG_RICHIESTA_FATTURA }),
      });
      // 422 = il contatto ha già il tag: va bene lo stesso.
      if (!tag.ok && tag.status !== 422) throw new Error(`tag ${tag.status}`);
      return { ok: true as const };
    } catch (err) {
      console.error("[Ambiziosa 2027] Richiesta fattura fallita:", err);
      return { ok: false as const };
    }
  });
