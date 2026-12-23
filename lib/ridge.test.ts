import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { savedHeroData } from "./pulso-api";
import { ridgeHeights, ridgePath, ridgeX } from "./ridge";

describe("ridge", () => {
  it("draws the approved ridge from the same data", () => {
    const reference = readFileSync(join(process.cwd(), "references/v1/index.html"), "utf8");
    const data = JSON.parse(/D=(\[\[.*?\]\])/.exec(reference)![1]) as [string, number][];
    const approved = /id="cerro"[^>]* d="([^"]+)"/.exec(reference)![1];
    const numbers = (path: string) => path.match(/-?[\d.]+/g)!.map(Number);

    const drawn = numbers(ridgePath(ridgeHeights(data.map(([, value]) => value))));
    const expected = numbers(approved);
    expect(drawn).toHaveLength(expected.length);
    drawn.forEach((n, i) => expect(Math.abs(n - expected[i])).toBeLessThan(0.2));
  });

  it("keeps every height inside the box, also with a flat series", () => {
    for (const values of [savedHeroData.dollar.map(([, value]) => value), Array(30).fill(900)]) {
      for (const height of ridgeHeights(values)) {
        expect(height).toBeGreaterThanOrEqual(0.12);
        expect(height).toBeLessThanOrEqual(0.64001);
      }
      expect(ridgePath(ridgeHeights(values))).not.toMatch(/NaN|Infinity/);
    }
  });

  it("puts the first and last day at the ends of the data", () => {
    expect(ridgeX(0, 245)).toBe(4);
    expect(ridgeX(245, 245)).toBe(90);
  });
});
