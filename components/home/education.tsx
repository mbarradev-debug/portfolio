import { getContent } from "@/content";

export async function Education() {
  const { education } = (await getContent()).home;
  return (
    <section>
      <div className="wide">
        <h2 className="section-title">{education.heading}</h2>
        <div className="pair">
          <p className="muted">{education.date}</p>
          <div>
            <h3>{education.school}</h3>
            <p>{education.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
