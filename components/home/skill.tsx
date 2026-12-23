import { LinkList } from "@/components/link-list";
import { getContent } from "@/content";

/** linear-issue-to-pr, a skill for AI agents. */
export async function Skill() {
  const { skill } = (await getContent()).home;
  return (
    <section>
      <div className="wide pair">
        <div>
          <h3>{skill.title}</h3>
          <p className="muted">{skill.status}</p>
        </div>
        <div>
          <p>{skill.body}</p>
          <ol className="steps">
            {skill.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <LinkList links={skill.links} />
        </div>
      </div>
    </section>
  );
}
