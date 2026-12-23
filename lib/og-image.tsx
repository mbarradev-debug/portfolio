import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { distantLayers } from "@/components/home/distant-ridges";
import { savedHeroData } from "@/lib/pulso-api";
import { ridgeHeights, ridgePath, ridgeX } from "@/lib/ridge";

/** Share image (1200×630) with the light palette, the font and the ridge of the site. */

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Light values of styles/tokens.css: ImageResponse can't read CSS variables.
const colors = {
  paper: "#f3e6cf",
  ink: "#1d2835",
  muted: "#4d545e",
  sun: "#d8392b",
  blue: "#21446a",
  soft: "#7b91a8",
  ridges: ["#a4b1bd", "#7b91a8", "#45678b"],
};

const MARGIN = 80;
const RIDGE_HEIGHT = 290;
const SUN = 64;

// TTF copies of the site's fonts (ImageResponse can't read woff2); used only at build time.
const fontFile = (weight: 400 | 500) => readFile(join(process.cwd(), `app/fonts/zen-kaku-gothic-new-${weight}-og.ttf`));

type OgCardProps = { title: string; subtitle: string; children: ReactNode };

export async function renderOgImage({ title, subtitle, children }: OgCardProps) {
  const [regular, medium] = await Promise.all([fontFile(400), fontFile(500)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          paddingTop: 76,
          background: colors.paper,
          color: colors.ink,
          fontFamily: "Kaku",
        }}
      >
        <div style={{ padding: `0 ${MARGIN}px`, fontSize: 92, fontWeight: 500, lineHeight: 1.18 }}>{title}</div>
        <div style={{ padding: `0 ${MARGIN}px`, fontSize: 60, color: colors.muted, lineHeight: 1.25 }}>{subtitle}</div>
        {children}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Kaku", data: regular, weight: 400, style: "normal" },
        { name: "Kaku", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}

/** The hero's ridge, drawn from the data saved in the repository. */
export function OgRidge() {
  const heights = ridgeHeights(savedHeroData.dollar.map(([, value]) => value));
  const last = heights.length - 1;
  const box = { position: "absolute", left: 0, bottom: 0 } as const;
  const size = { width: ogSize.width, height: RIDGE_HEIGHT, viewBox: "0 0 1000 300", preserveAspectRatio: "none" };
  return (
    <div style={{ ...box, display: "flex", width: ogSize.width, height: RIDGE_HEIGHT }}>
      <svg {...size} style={box}>
        {distantLayers.map(({ id, d }, i) => (
          <path key={id} d={d} fill={colors.ridges[i]} fillOpacity={0.55} />
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: (ridgeX(last, last) / 100) * ogSize.width - SUN / 2,
          bottom: heights[last] * RIDGE_HEIGHT - SUN * 0.14,
          width: SUN,
          height: SUN,
          borderRadius: SUN / 2,
          background: colors.sun,
        }}
      />
      <svg {...size} style={box}>
        <path d={ridgePath(heights)} fill={colors.blue} />
      </svg>
    </div>
  );
}

type OgTimesProps = { before: string; after: string };

/** Pulso's load times, as on its case page. */
export function OgTimes({ before, after }: OgTimesProps) {
  const full = ogSize.width - MARGIN * 2;
  const rows = [
    { value: before, width: full, color: colors.soft },
    { value: after, width: full * 0.0121, color: colors.sun },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26, position: "absolute", left: MARGIN, bottom: 72 }}>
      {rows.map(({ value, width, color }) => (
        <div key={value} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 46, fontWeight: 500 }}>{value}</div>
          <div style={{ width, height: 14, borderRadius: 7, background: color }} />
        </div>
      ))}
    </div>
  );
}
