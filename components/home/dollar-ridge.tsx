"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { RichText } from "@/components/rich-text";
import type { HomeContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import type { DayValue } from "@/lib/pulso-api";
import { ridgeX } from "@/lib/ridge";

type DollarRidgeProps = {
  locale: Locale;
  year: number;
  days: readonly DayValue[];
  /** Height of the ridge on each day, in % of the box. */
  heights: readonly number[];
  path: string;
  uf: DayValue;
  live: boolean;
  copy: HomeContent["ridge"];
  /** The decorative ridges behind. */
  children: ReactNode;
};

/** In English "$" would read as US dollars, so pesos carry their code. */
const formats = {
  es: { tag: "es-CL", pesos: "$" },
  en: { tag: "en-US", pesos: "CLP " },
} as const;

/** The year's dollar rate as a ridge. A range input moves the sun, so mouse, touch and keyboard all work. */
export function DollarRidge({ locale, year, days, heights, path, uf, live, copy, children }: DollarRidgeProps) {
  const last = days.length - 1;
  const [index, setIndex] = useState(last);
  const [ready, setReady] = useState(false);
  const frame = useRef(0);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);

  /** Moves the sun from a day to the latest one. */
  const play = useCallback(
    (from: number, duration: number) => {
      stop();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setIndex(last);
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        setIndex(Math.round(from + (last - from) * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [last, stop],
  );

  useEffect(() => {
    frame.current = requestAnimationFrame(() => {
      setReady(true);
      play(0, 2200);
    });
    return stop;
  }, [play, stop]);

  function followMouse(event: PointerEvent<HTMLInputElement>) {
    if (event.pointerType !== "mouse") return;
    stop();
    const box = event.currentTarget.getBoundingClientRect();
    const day = Math.round(((event.clientX - box.left) / box.width) * last);
    setIndex(Math.min(last, Math.max(0, day)));
  }

  const { tag, pesos } = formats[locale];
  const money = (value: number) =>
    `${pesos}${new Intl.NumberFormat(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)}`;
  const date = (day: string) =>
    new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", timeZone: "UTC" }).format(
      new Date(day),
    );
  const forYear = (text: string) => text.replace("{year}", String(year));

  const [day, value] = days[index];

  return (
    <>
      <div className="ridge" data-ready={ready || undefined}>
        {children}
        <span
          className="sun"
          style={{ "--x": ridgeX(index, last).toFixed(2), "--y": heights[index] } as CSSProperties}
        />
        <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path fill="var(--blue)" d={path} />
        </svg>
        <input
          type="range"
          min={0}
          max={last}
          value={index}
          aria-label={forYear(copy.sliderLabel)}
          aria-valuetext={`${money(value)}, ${date(day)}`}
          onChange={(event) => {
            stop();
            setIndex(Number(event.target.value));
          }}
          onPointerMove={followMouse}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") play(index, 700);
          }}
        />
      </div>
      <div className="reading">
        <div className="wide">
          <p>
            {copy.dollar}, {date(day)}: <b>{money(value)}</b>
          </p>
          <p>
            {live ? copy.uf : copy.ufOn.replace("{date}", date(uf[0]))}: <b>{money(uf[1])}</b>
          </p>
          <p>
            <RichText text={copy.note.map((part) => (typeof part === "string" ? forYear(part) : part))} />
          </p>
        </div>
      </div>
    </>
  );
}
