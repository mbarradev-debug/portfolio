import { TasklaneDiagram } from "@/components/home/tasklane-diagram";
import { LinkList } from "@/components/link-list";
import { getContent } from "@/content";

export async function Tasklane() {
  const { tasklane } = (await getContent()).home;
  return (
    <section>
      <div className="wide tasklane">
        <div className="text">
          <h3>{tasklane.title}</h3>
          <p className="muted">{tasklane.status}</p>
          {tasklane.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="tech muted">{tasklane.tech}</p>
          <LinkList links={tasklane.links} />
        </div>
        <TasklaneDiagram copy={tasklane.diagram} toggle={tasklane.toggle} result={tasklane.result} />
      </div>
    </section>
  );
}
