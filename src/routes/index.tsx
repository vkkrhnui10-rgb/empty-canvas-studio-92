import { createFileRoute } from "@tanstack/react-router";

import FocusApp from "@/components/focus/FocusApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FOCUS" },
      {
        name: "description",
        content: "מערכת ההפעלה של העסק — פרויקטים, משימות, אחסון, כספים ופוקוס.",
      },
      { name: "theme-color", content: "#0B1424" },
      { property: "og:title", content: "FOCUS" },
      {
        property: "og:description",
        content: "מערכת ההפעלה של העסק — פרויקטים, משימות, אחסון, כספים ופוקוס.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://rimonz.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://rimonz.lovable.app/" }],
  }),
  component: FocusApp,
});
