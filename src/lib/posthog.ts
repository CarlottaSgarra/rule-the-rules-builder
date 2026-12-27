import posthog, { type CaptureResult } from "posthog-js";

const API_KEY = import.meta.env.VITE_PUBLIC_POSTHOG_KEY as string | undefined;
const API_HOST =
  (import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined) ?? "https://eu.i.posthog.com";

let initialized = false;

// Le mappe di calore contano ogni variante dell'indirizzo (?accesso=, utm, #biglietti) come
// una pagina diversa, e il piano gratuito accetta solo indirizzi esatti. Qui i clic finiscono
// tutti sull'indirizzo pulito. Gli altri eventi non cambiano: utm e parametri restano lì.
export function pulisciUrlHeatmap(event: CaptureResult | null): CaptureResult | null {
  const dati = event?.properties?.["$heatmap_data"] as Record<string, unknown[]> | undefined;
  if (!event || event.event !== "$$heatmap" || !dati) return event;
  const uniti: Record<string, unknown[]> = {};
  for (const [url, punti] of Object.entries(dati)) {
    const pulito = url.replace(/[?#].*$/, "");
    uniti[pulito] = [...(uniti[pulito] ?? []), ...punti];
  }
  return { ...event, properties: { ...event.properties, $heatmap_data: uniti } };
}

// Client-only: PostHog has no server-side rendering support and must never
// run during SSR. We manage pageviews manually so SPA navigations (which
// don't trigger a full page load) are tracked as real pageviews too.
export function initPosthog() {
  if (initialized || typeof window === "undefined" || !API_KEY) return;
  posthog.init(API_KEY, {
    api_host: API_HOST,
    person_profiles: "identified_only",
    capture_pageview: false,
    before_send: pulisciUrlHeatmap,
  });
  initialized = true;
}

export function capturePageview(url: string) {
  if (!initialized) return;
  posthog.capture("$pageview", { $current_url: url });
}
