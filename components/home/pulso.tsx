import Image from "next/image";
import { LinkList } from "@/components/link-list";
import { getContent } from "@/content";
import { PULSO_SCREENSHOTS } from "@/content/shared";

export async function Pulso() {
  const { projects, pulso } = (await getContent()).home;
  return (
    <section id={projects.id}>
      <div className="wide">
        <h2 className="section-title">{projects.heading}</h2>
        <div className="pair">
          <div>
            <h3>{pulso.title}</h3>
            <p className="muted">{pulso.status}</p>
          </div>
          <div>
            <p>{pulso.body}</p>
            <p className="tech muted">{pulso.tech}</p>
            <LinkList links={pulso.links} />
          </div>
        </div>
        <ol className="times" aria-label={pulso.timesLabel}>
          <li>
            <b>{pulso.before.value}</b>
            <span className="bar" />
            <span className="muted">{pulso.before.label}</span>
          </li>
          <li>
            <b>{pulso.after.value}</b>
            <span className="bar now" />
            <span className="muted">{pulso.after.label}</span>
          </li>
        </ol>
        <Image
          className="screenshot"
          {...PULSO_SCREENSHOTS.main}
          alt={pulso.screenshotAlt}
          // Under 820px it's cropped to 240px tall, so it's shown about 442px wide.
          sizes="(max-width: 820px) max(442px, 100vw), 1040px"
        />
      </div>
    </section>
  );
}
