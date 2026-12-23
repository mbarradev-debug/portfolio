import { getContent } from "@/content";

export async function Experience() {
  const { experience } = (await getContent()).home;
  return (
    <section id={experience.id}>
      {/* Former anchor of this section: old links keep working. */}
      <span id="trayectoria" />
      <div className="wide">
        <h2 className="section-title">{experience.heading}</h2>
        <ol className="timeline">
          {experience.jobs.map((job) => (
            <li key={job.company}>
              <p className="period muted">
                {job.period[0]}
                <br />
                {job.period[1]}
              </p>
              <div>
                <h3>{job.company}</h3>
                <p className="muted">{job.role}</p>
                {job.work.map(({ title, body }) => (
                  <div key={body}>
                    {title && <h4>{title}</h4>}
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
