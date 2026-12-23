import { AppLink } from "@/components/app-link";
import type { LinkText } from "@/content";

/** Row of text links under a project. */
export function LinkList({ links }: { links: readonly LinkText[] }) {
  return (
    <p className="links">
      {links.map((link) => (
        <AppLink key={link.href} href={link.href}>
          {link.label}
        </AppLink>
      ))}
    </p>
  );
}
