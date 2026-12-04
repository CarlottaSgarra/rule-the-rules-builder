import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Link corti di Ambiziosa 2027: /ambiziosa-2027/lista e /ambiziosa-2027/clienti portano alla pagina
// su Systeme con il codice dei prezzi riservati del gruppo (le altre voci dell'indirizzo, come gli utm, restano).
const PAGINA_AMBIZIOSA = "https://ambiziosa.carlottasgarra.it/iscriviti-ambiziosa-2027";
async function linkCortoAmbiziosa(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const m = url.pathname.match(/^\/ambiziosa-2027\/(lista|clienti)\/?$/);
  if (!m) return null;
  const { codiceCorto } = await import("./lib/ambiziosa-2027-prezzi.server");
  const token = codiceCorto(m[1] as "lista" | "clienti");
  const dest = new URL(PAGINA_AMBIZIOSA);
  url.searchParams.forEach((v, k) => dest.searchParams.set(k, v));
  if (token) dest.searchParams.set("accesso", token);
  dest.hash = "biglietti";
  return new Response(null, {
    status: 302,
    headers: { location: dest.toString(), "cache-control": "no-store" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const corto = await linkCortoAmbiziosa(request);
      if (corto) return corto;
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
