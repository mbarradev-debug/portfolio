import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getHeroData, savedHeroData } from "./pulso-api";

const NOW = new Date("2027-06-15T12:00:00Z");
const series = (year: number, days: number) => ({
  serie: Array.from({ length: days }, (_, i) => ({
    fecha: new Date(Date.UTC(year, 0, 2 + i)).toISOString(),
    valor: 900 + i,
  })),
});
const today = { uf: { fecha: "2027-06-15T00:00:00.000Z", valor: 42000.5 } };

/** Answers each path of the API; a missing one is a 400. */
function api(answers: Record<string, unknown>) {
  const fetchMock = vi.fn(async (input: string | URL | Request) => {
    const path = String(input).split("/api/indicadores")[1];
    return path in answers ? Response.json(answers[path]) : Response.json({ error: "x" }, { status: 400 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("getHeroData", () => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reads the year's dollar rate and today's UF", async () => {
    api({ "": today, "/dolar/2027": series(2027, 110) });
    const data = await getHeroData(NOW);
    expect(data).toMatchObject({ year: 2027, live: true, uf: ["2027-06-15", 42000.5] });
    expect(data.dollar).toHaveLength(110);
    expect(data.dollar[0]).toEqual(["2027-01-02", 900]);
  });

  it.each([
    ["has few days", { "/dolar/2027": series(2027, 3) }],
    ["isn't accepted yet", {}],
  ])("keeps the previous year when the new one %s", async (_case, answers) => {
    api({ "": today, "/dolar/2026": series(2026, 245), ...answers });
    expect(await getHeroData(new Date("2027-01-05T12:00:00Z"))).toMatchObject({ year: 2026, live: true });
  });

  it("uses the year of Santiago, not of UTC", async () => {
    const fetchMock = api({ "": today, "/dolar/2026": series(2026, 245) });
    await getHeroData(new Date("2027-01-01T01:00:00Z"));
    expect(fetchMock.mock.calls.map(([url]) => String(url)).some((url) => url.endsWith("/2027"))).toBe(false);
  });

  it.each([
    ["is down", () => Promise.reject(new TypeError("fetch failed"))],
    ["answers with an error", async () => new Response("", { status: 500 })],
    ["answers something else", async () => Response.json({ serie: [{ fecha: null, valor: "n/a" }] })],
    ["answers no JSON", async () => new Response("<html>")],
    ["answers null", async () => Response.json(null)],
  ])("shows the saved data when the API %s", async (_case, answer) => {
    vi.stubGlobal("fetch", vi.fn(answer));
    expect(await getHeroData(NOW)).toBe(savedHeroData);
  });

  it("shows the saved data when the API is slow", async () => {
    // Never answers: only the timeout signal can end the request.
    vi.spyOn(AbortSignal, "timeout").mockImplementation(() => AbortSignal.abort(new DOMException("slow", "TimeoutError")));
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, { signal }: RequestInit) => new Promise((_, reject) => {
        if (signal!.aborted) reject(signal!.reason);
        signal!.addEventListener("abort", () => reject(signal!.reason));
      })),
    );
    expect(await getHeroData(NOW)).toBe(savedHeroData);
  });

  it("has saved data for a whole ridge, with its date", () => {
    expect(savedHeroData.live).toBe(false);
    expect(savedHeroData.dollar.length).toBeGreaterThan(200);
    expect(savedHeroData.uf[0]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
