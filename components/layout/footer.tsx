import { MAIN_ID } from "@/components/layout/main-id";
import { getContent } from "@/content";

/** Blue bar at the end of a page. The home page adds a personal note. */
export async function Footer({ note }: { note?: string }) {
  const { closing } = (await getContent()).home;
  return (
    <footer className="footer">
      <div className="wide">
        {note && <p>{note}</p>}
        <p>
          {closing.copyright.replace("{year}", String(new Date().getFullYear()))}{" "}
          <a href={`#${MAIN_ID}`}>{closing.backToTop}</a>
        </p>
      </div>
    </footer>
  );
}
