import Image from "next/image";
import { LinkList } from "@/components/link-list";
import { getContent } from "@/content";
import { EXTENSION_SCREENSHOT } from "@/content/shared";

export async function Extension() {
  const { extension } = (await getContent()).home;
  return (
    <section className="extension" aria-label={extension.label}>
      <div className="wide">
        <Image {...EXTENSION_SCREENSHOT} alt={extension.screenshotAlt} sizes="270px" />
        <div>
          <h3>{extension.title}</h3>
          <p className="figure">{extension.installs.value}</p>
          <p>{extension.installs.label}</p>
          <p>{extension.body}</p>
          <p className="tech">{extension.tech}</p>
          <LinkList links={extension.links} />
        </div>
      </div>
    </section>
  );
}
