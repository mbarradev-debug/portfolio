import { getContent } from "@/content";

/** Pulso's load time before and after, as two bars to scale. */
export async function LoadTimes() {
  const { timesLabel, before, after } = (await getContent()).home.pulso;
  return (
    <ol className="times" aria-label={timesLabel}>
      <li>
        <b>{before.value}</b>
        <span className="bar" />
        <span className="muted">{before.label}</span>
      </li>
      <li>
        <b>{after.value}</b>
        <span className="bar now" />
        <span className="muted">{after.label}</span>
      </li>
    </ol>
  );
}
