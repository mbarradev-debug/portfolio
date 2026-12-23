"use client";

import { useState } from "react";
import type { HomeContent, OnOff } from "@/content/types";

type TasklaneDiagramProps = {
  copy: HomeContent["tasklane"]["diagram"];
  toggle: OnOff;
  result: OnOff;
};

/** Map of Tasklane's services, with a button that shows what happens when authentication goes down. */
export function TasklaneDiagram({ copy, toggle, result }: TasklaneDiagramProps) {
  const [state, setState] = useState<keyof OnOff>("on");

  return (
    <div className="system" data-state={state}>
      <svg viewBox="0 0 366 296" role="img" aria-label={copy.label}>
        <defs>
          <pattern id="static" width="60" height="60" patternUnits="userSpaceOnUse">
            <filter id="static-noise" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency=".55 .9" numOctaves="2" stitchTiles="stitch" />
              <feColorMatrix values="0 0 0 0 .5 0 0 0 0 .52 0 0 0 0 .56 0 0 0 3 -1.2" />
            </filter>
            <rect width="60" height="60" filter="url(#static-noise)" />
          </pattern>
        </defs>
        <path className="auth-line" d="M28 56V122" />
        <path d="M28 28H214V122M28 178V252M214 178V252" />
        <circle cx="28" cy="28" r="28" />
        <circle className="auth" cx="28" cy="150" r="28" />
        <circle className="noise" cx="28" cy="150" r="28" />
        <circle cx="214" cy="150" r="28" />
        <circle className="database" cx="28" cy="270" r="18" />
        <circle className="database" cx="214" cy="270" r="18" />
        <Label x={68} y={52} name={copy.ui} tech="Next.js" />
        <Label x={68} y={147} name={copy.auth} tech={copy.authTech[state]} techClass="auth-tech" />
        <Label x={254} y={147} name={copy.tasks} tech="NestJS" />
        <Label x={58} y={267} name={copy.usersDb} tech="PostgreSQL" />
        <Label x={244} y={267} name={copy.tasksDb} tech="PostgreSQL" />
      </svg>
      <button type="button" className="button" onClick={() => setState(state === "on" ? "off" : "on")}>
        {toggle[state]}
      </button>
      <p aria-live="polite">{result[state]}</p>
    </div>
  );
}

type LabelProps = { x: number; y: number; name: string; tech: string; techClass?: string };

function Label({ x, y, name, tech, techClass = "" }: LabelProps) {
  return (
    <>
      <text className="name" x={x} y={y}>
        {name}
      </text>
      <text className={`muted ${techClass}`} x={x} y={y + 19}>
        {tech}
      </text>
    </>
  );
}
