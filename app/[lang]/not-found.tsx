import type { Metadata } from "next";
import { AppLink } from "@/components/app-link";
import { getContent } from "@/content";

export async function generateMetadata(): Promise<Metadata> {
  const { notFound } = await getContent();
  return { title: notFound.metaTitle, robots: { index: false } };
}

export default async function NotFound() {
  const { notFound } = await getContent();
  return (
    <div className="wide message">
      <h1>{notFound.heading}</h1>
      <p>{notFound.body}</p>
      <div className="actions">
        <AppLink className="button" href={notFound.back.href}>
          {notFound.back.label}
        </AppLink>
      </div>
    </div>
  );
}
