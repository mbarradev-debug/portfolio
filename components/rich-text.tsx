import { Fragment } from "react";
import { AppLink } from "@/components/app-link";
import type { RichText as RichTextData } from "@/content/types";

/** Text from the dictionaries that can have links inside. */
export function RichText({ text }: { text: RichTextData }) {
  return text.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <AppLink key={i} href={part.href}>
        {part.text}
      </AppLink>
    ),
  );
}
