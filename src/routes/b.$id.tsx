import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";

const BriefPage = React.lazy(() => import("@/components/brief/BriefPage"));

/** the client's website questionnaire — a public link, no sign-in */
export const Route = createFileRoute("/b/$id")({
  head: ({ params }) => ({
    meta: [
      { title: "שאלון אפיון לאתר" },
      { name: "description", content: "כמה שאלות קצרות כדי שנוכל לבנות לכם את האתר." },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:title", content: "שאלון אפיון לאתר" },
      { property: "og:description", content: "כמה שאלות קצרות, בערך 5 דקות." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://rimonz.lovable.app/b/${params.id}` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `https://rimonz.lovable.app/b/${params.id}` }],
  }),
  component: BriefRoute,
});

function BriefRoute() {
  const { id } = Route.useParams();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div style={{ minHeight: "100vh", background: "#ffffff" }} />;
  return (
    <React.Suspense fallback={<div style={{ minHeight: "100vh", background: "#ffffff" }} />}>
      <BriefPage id={id} />
    </React.Suspense>
  );
}
