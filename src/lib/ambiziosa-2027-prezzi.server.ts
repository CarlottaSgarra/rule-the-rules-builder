/* SOLO SERVER. Prezzi riservati di Ambiziosa 2027: gruppi, sconti, link di checkout,
   ricerca del contatto su Systeme e token firmato per il link ?accesso=...
   Questo file viene importato solo dentro gli handler di ambiziosa-2027-accesso.ts,
   così i prezzi scontati e i link non finiscono mai nel codice della pagina pubblica. */
import { createHmac, timingSafeEqual } from "node:crypto";

export type Gruppo = "lista" | "clienti";
type Biglietto = "standard" | "vip" | "premium";

// Prezzo pieno dei biglietti (quello barrato sulla pagina pubblica). Nuovi prezzi del 14/12/2026 (Andrea):
// Piuma pieno 297, Spada pieno 367, Armatura invariata 857.
const PIENO: Record<Biglietto, number> = { standard: 297, vip: 367, premium: 857 };

// Prezzo pubblico di gennaio (fino al 31 gennaio 2027): è la base degli sconti di lista e clienti (Andrea, 1/01/2027).
const EARLY: Record<Biglietto, number> = { standard: 227, vip: 297, premium: 771 };

// Tag su Systeme per ogni gruppo, letti dall'account di Carlotta e confermati da Andrea il 02/12/2026
// (si confrontano senza maiuscole). Conta come cliente chiunque abbia comprato qualcosa.
const TAG_GRUPPO: Record<Gruppo, string[]> = {
  lista: ["AMBIZIOSA - LISTA ATTESA OPTIN"],
  clienti: [
    // Partecipanti di Ambiziosa 2026
    "AMBIZIOSA STANDARD",
    "AMBIZIOSA VIP",
    // Acquisti dei prodotti di Carlotta
    "RTR26 - PURCHASE STANDARD",
    "RTR26 - PURCHASE VIP",
    "RTR26 - PURCHASE UPSELL 2",
    "The Roadmap 2026 ACQUISTO",
    "The Roadmap 2026 ACQUISTO VIP",
    "The Roadmap VIP UPSELL STORYGOLD",
    "The Content Playbook PURCHASE",
    "Identity Code PURCHASE",
    "STORY GOLD Acquisto",
    "Story Gold AI ED. ACQUISTO",
    "Clients Attraction UPSELL",
    "CALL 1:1 UPSELL",
    "Lady Offer UPSELL",
    "LCK ACQUISTO",
    "STGLD + LCK ORDER BUMP",
    "Legacy (Authentica + Masterclass + LOffer Acquisto + LCK Optin)",
  ],
};

// Gruppi che si possono sbloccare scrivendo l'email nel popup della pagina: solo la lista d'attesa.
const SBLOCCABILI_DA_EMAIL: Gruppo[] = ["lista"];

// Sconti (Andrea, 14/12/2026): base di calcolo = prezzo pubblico di gennaio, arrotondato all'euro per eccesso.
// Lista d'attesa: -20% (Piuma 182 €, Spada 238 €). Clienti e partecipanti 2026: -50% (Piuma 114 €, Spada 149 €).
// L'Armatura resta invariata: 657 € per tutti e due i gruppi (deciso da Andrea il 04/12/2026).
const SCONTO: Record<Gruppo, number> = { lista: 0.2, clienti: 0.5 };
const ARMATURA_RISERVATA = 657;
function prezzoScontato(g: Gruppo, b: Biglietto): number {
  if (b === "premium") return ARMATURA_RISERVATA;
  return Math.ceil(Math.round(EARLY[b] * (1 - SCONTO[g]) * 100) / 100);
}

// Link di checkout scontati per gruppo e biglietto (Systeme, funnel "Ambiziosa Live 2027", 04/12/2026).
const BASE_CHECKOUT = "https://ambiziosa.carlottasgarra.it";
const CHECKOUT: Record<Gruppo, Record<Biglietto, string>> = {
  lista: {
    standard: `${BASE_CHECKOUT}/checkout-piuma-lista-ambiziosa-2027`,
    vip: `${BASE_CHECKOUT}/checkout-spada-lista-ambiziosa-2027`,
    premium: `${BASE_CHECKOUT}/checkout-armatura-lista-ambiziosa-2027`,
  },
  clienti: {
    standard: `${BASE_CHECKOUT}/checkout-piuma-clienti-ambiziosa-2027`,
    vip: `${BASE_CHECKOUT}/checkout-spada-clienti-ambiziosa-2027`,
    premium: `${BASE_CHECKOUT}/checkout-armatura-clienti-ambiziosa-2027`,
  },
};

// Il link resta valido fino alla fine dell'evento.
const SCADENZA = Date.parse("2027-02-08T00:00:00+01:00");

// Contatti finti per l'anteprima locale, usati solo quando manca SYSTEME_API_KEY e non siamo in produzione.
const MOCK: Record<string, Gruppo> = {
  "test-lista@esempio.it": "lista",
};

const isProd = process.env["NODE_ENV"] === "production";

function segreto(): string | null {
  const s = process.env["AMBIZIOSA_ACCESSO_SECRET"];
  if (s && s.length >= 32) return s;
  return isProd ? null : "solo-anteprima-locale-non-usare-in-produzione-0000";
}

/* ------------------------------------------------------------ Systeme */

export async function gruppoDaEmail(email: string): Promise<Gruppo | null> {
  const key = process.env["SYSTEME_API_KEY"];
  const e = email.trim().toLowerCase();
  if (!key) return isProd ? null : (MOCK[e] ?? null);

  // API pubblica di Systeme: GET /api/contacts?email=... con l'header X-API-Key.
  const url = `https://api.systeme.io/api/contacts?email=${encodeURIComponent(e)}`;
  const res = await fetch(url, { headers: { "X-API-Key": key, Accept: "application/json" } });
  if (!res.ok) throw new Error(`Systeme ${res.status}`);
  const data = (await res.json()) as {
    items?: { email?: string; tags?: { name?: string }[] }[];
  };
  const contatto = data.items?.find((c) => c.email?.toLowerCase() === e);
  if (!contatto) return null;
  const tags = new Set((contatto.tags ?? []).map((t) => (t.name ?? "").trim().toLowerCase()));
  // Dal 05/12/2026 (Carlotta) l'email sblocca solo i prezzi della lista d'attesa: lo sconto delle
  // clienti si dà solo con il link personale (?accesso=... o checkout "clienti"), mai dal popup.
  return SBLOCCABILI_DA_EMAIL.find((g) => TAG_GRUPPO[g].some((t) => tags.has(t.toLowerCase()))) ?? null;
}

/* ------------------------------------------------------------ Token firmato */

const b64 = (s: string | Buffer) => Buffer.from(s).toString("base64url");

function firma(payload: string, s: string) {
  return createHmac("sha256", s).update(payload).digest("base64url");
}

export function creaToken(g: Gruppo): string | null {
  const s = segreto();
  if (!s) return null;
  const payload = b64(JSON.stringify({ g, exp: SCADENZA }));
  return `${payload}.${firma(payload, s)}`;
}

// Codice corto per gruppo (8 caratteri), da usare nei link sul dominio di Systeme:
// ambiziosa.carlottasgarra.it/iscriviti-ambiziosa-2027?accesso=XXXXXXXX
// È derivato dal segreto, quindi non si indovina; vale fino alla stessa SCADENZA del token.
export function codiceCorto(g: Gruppo): string | null {
  const s = segreto();
  if (!s) return null;
  return firma(`corto:${g}`, s).replace(/[-_]/g, "").slice(0, 8);
}

export function leggiToken(token: string): Gruppo | null {
  const s = segreto();
  if (!s) return null;
  if (!token.includes(".")) {
    if (Date.now() > SCADENZA) return null;
    return (["lista", "clienti"] as const).find((g) => codiceCorto(g) === token) ?? null;
  }
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const atteso = Buffer.from(firma(payload, s));
  const ricevuto = Buffer.from(sig);
  if (atteso.length !== ricevuto.length || !timingSafeEqual(atteso, ricevuto)) return null;
  try {
    const { g, exp } = JSON.parse(Buffer.from(payload, "base64url").toString()) as {
      g?: string;
      exp?: number;
    };
    if (typeof exp !== "number" || Date.now() > exp) return null;
    return g === "lista" || g === "clienti" ? g : null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------ Prezzi per la pagina */

export type PrezziRiservati = {
  gruppo: Gruppo;
  biglietti: Record<Biglietto, { prezzo: string; pieno: string; href: string }>;
};

// "157,60 €" con i centesimi, "297 €" senza quando il prezzo è intero.
const euro = (n: number) =>
  `${Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ",")} €`;

export function prezziPer(g: Gruppo): PrezziRiservati {
  const riga = (b: Biglietto) => ({
    prezzo: euro(prezzoScontato(g, b)),
    pieno: euro(PIENO[b]),
    href: CHECKOUT[g][b],
  });
  return { gruppo: g, biglietti: { standard: riga("standard"), vip: riga("vip"), premium: riga("premium") } };
}
