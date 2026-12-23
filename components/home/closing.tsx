import { AppLink } from "@/components/app-link";
import { ClosingRidge } from "@/components/home/closing-ridge";
import { Footer } from "@/components/layout/footer";
import { getContent } from "@/content";
import { EMAIL } from "@/content/shared";

/** Contact and end of the home page. */
export async function Closing() {
  const { closing } = (await getContent()).home;
  return (
    <section id={closing.id} className="closing">
      <div className="wide">
        <h2>{closing.heading}</h2>
        <a className="email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <p className="lead">{closing.lead}</p>
        <div className="actions">
          {closing.links.map((link, i) => (
            <AppLink key={link.href} href={link.href} className={i === 0 ? "button" : undefined}>
              {link.label}
            </AppLink>
          ))}
        </div>
      </div>
      <ClosingRidge />
      <Footer note={closing.hobbies} />
    </section>
  );
}
