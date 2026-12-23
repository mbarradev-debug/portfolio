import { ToolIcon } from "@/components/tool-icon";
import { getContent } from "@/content";
import type { Tool } from "@/content/types";

export async function Tools() {
  const { tools } = (await getContent()).home;
  return (
    <section id={tools.id}>
      {/* Former anchor of this section: old links keep working. */}
      <span id="stack" />
      <div className="wide">
        <h2 className="section-title">{tools.heading}</h2>
        <dl className="tools">
          <dt className="muted">{tools.base.label}</dt>
          <dd>
            <ToolList items={tools.base.items} className="tool-list base" />
          </dd>
          {tools.groups.map((group) => (
            <ToolGroup key={group.label} {...group} />
          ))}
        </dl>
      </div>
    </section>
  );
}

function ToolGroup({ label, items }: { label: string; items: readonly Tool[] }) {
  return (
    <>
      <dt className="muted">{label}</dt>
      <dd>
        <ToolList items={items} className="tool-list" />
      </dd>
    </>
  );
}

function ToolList({ items, className }: { items: readonly Tool[]; className: string }) {
  return (
    <ul className={className}>
      {items.map(({ icon, label }) => (
        <li key={icon}>
          <ToolIcon name={icon} />
          {label}
        </li>
      ))}
    </ul>
  );
}
