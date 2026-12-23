import NextLink from "next/link";
import type { ComponentProps } from "react";

/** next/link for the site's own pages; a plain link for files, anchors and other sites. */
export function AppLink({ href, ...props }: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const isPage = href.startsWith("/") && !href.endsWith(".pdf");
  return isPage ? <NextLink href={href} {...props} /> : <a href={href} {...props} />;
}
