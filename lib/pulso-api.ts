import { PULSO_SITE_URL } from "@/content/shared";
import saved from "./pulso-saved.json";

/** A day ("2026-01-02") and its value in pesos. */
export type DayValue = readonly [day: string, value: number];

export interface HeroData {
  year: number;
  /** Observed dollar rate of the year, oldest first. */
  dollar: readonly DayValue[];
  uf: DayValue;
  /** False when the API failed and these are the values saved in the repository. */
  live: boolean;
}

const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

/** In the first weeks of January there's no ridge yet, so the previous year stays. */
const MIN_DAYS = 20;

async function getJson(path: string): Promise<unknown> {
  const response = await fetch(`${PULSO_SITE_URL}/api/indicadores${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Pulso API ${path || "/"}: ${response.status}`);
  return response.json();
}

/** Checks one { fecha, valor } from the API. Throws if the shape changed. */
export function toDayValue(item: unknown): DayValue {
  const { fecha, valor } = (item ?? {}) as { fecha?: unknown; valor?: unknown };
  if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(fecha)) throw new Error("Pulso API: bad date");
  if (typeof valor !== "number" || !Number.isFinite(valor) || valor <= 0) throw new Error("Pulso API: bad value");
  return [fecha.slice(0, 10), valor];
}

async function getDollar(year: number): Promise<DayValue[]> {
  const { serie } = (await getJson(`/dolar/${year}`)) as { serie?: unknown };
  if (!Array.isArray(serie)) throw new Error("Pulso API: no series");
  return serie.map(toDayValue).sort(([a], [b]) => a.localeCompare(b));
}

async function getDollarYear(year: number): Promise<{ year: number; dollar: DayValue[] }> {
  // On January 1 the API can still reject the new year, so its failure isn't final.
  const current = await getDollar(year).catch(() => []);
  if (current.length >= MIN_DAYS) return { year, dollar: current };
  const previous = await getDollar(year - 1);
  if (previous.length < MIN_DAYS) throw new Error("Pulso API: series too short");
  return { year: year - 1, dollar: previous };
}

/** Data of the hero. If the API fails or is slow, the saved values: the page never breaks or shows a gap. */
export async function getHeroData(now = new Date()): Promise<HeroData> {
  const year = Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Santiago" }).format(now));
  try {
    const [series, today] = await Promise.all([getDollarYear(year), getJson("")]);
    return { ...series, uf: toDayValue((today as { uf?: unknown } | null)?.uf), live: true };
  } catch (error) {
    console.error("Pulso API unavailable, using the saved data.", error);
    return savedHeroData;
  }
}

export const savedHeroData: HeroData = {
  year: saved.year,
  dollar: saved.dollar.map(([day, value]) => [String(day), Number(value)] as const),
  uf: [String(saved.uf[0]), Number(saved.uf[1])],
  live: false,
};
