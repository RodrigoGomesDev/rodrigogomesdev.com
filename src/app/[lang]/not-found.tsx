import { getContent } from "@/content";
import { NotFoundView } from "@/components/not-found-view";

/** A page under a language that does not exist, such as a project slug that is not there. */
export default function NotFound() {
  return <NotFoundView pt={getContent("pt").notFound} en={getContent("en").notFound} />;
}
