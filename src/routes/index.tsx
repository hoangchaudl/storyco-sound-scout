import { createFileRoute } from "@tanstack/react-router";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Audio Terms 101 | StoryCo Audio Academy" },
      {
        name: "description",
        content:
          "A practical guide to music, sound effects, and audio production language for storytellers and producers.",
      },
      { property: "og:title", content: "Audio Terms 101 | StoryCo Audio Academy" },
      {
        property: "og:description",
        content:
          "A practical guide to music, sound effects, and audio production language for storytellers and producers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-dvh bg-background">
      <iframe
        className="block h-dvh w-full border-0"
        src="/audio-terms-101.html"
        title="Audio Terms 101 | StoryCo Audio Academy"
      />
    </main>
  );
}
