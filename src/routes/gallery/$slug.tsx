import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { gallery } from "@/lib/content";
import { localizeGalleryItem } from "@/lib/localized-content";
import { useLang } from "@/lib/i18n";
import { uiStrings } from "@/lib/ui-strings";

export const Route = createFileRoute("/gallery/$slug")({
  loader: ({ params }) => {
    const item = gallery.find((g) => g.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return { meta: [] };
    const item = localizeGalleryItem(loaderData, match.context.lang);
    return {
      meta: [
        { title: `${item.title} — Laura Dimayuga` },
        { name: "description", content: item.caption },
        { property: "og:title", content: `${item.title} — Laura Dimayuga` },
        { property: "og:image", content: item.src },
        { property: "og:description", content: item.caption },
      ],
    };
  },
  component: GalleryDetailPage,
});

function GalleryDetailPage() {
  const lang = useLang();
  const item = localizeGalleryItem(Route.useLoaderData(), lang);
  const t = uiStrings[lang].gallery;

  return (
    <div className="mx-auto max-w-3xl px-6 pt-24 pb-28">
      <Link
        to="/gallery"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {t.back}
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="text-sm text-sunset">{item.year}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {item.title}
        </h1>
      </header>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
        <img
          src={item.src}
          alt={item.alt}
          className="max-h-[32rem] w-full object-cover"
        />
      </div>

      {item.pdf && (
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={item.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-sunset/40 px-4 py-2 text-sm text-sunset transition-colors hover:bg-sunset/10"
          >
            {t.viewPdf}
          </a>
        </div>
      )}

      <div className="mt-10 space-y-5">
        {item.body.map((paragraph, i) => {
          const isHeading =
            /^\d+\.\s/.test(paragraph) ||
            [
              "References",
              "Referencias",
              "Conclusions",
              "Conclusiones",
              "Notes",
              "Notas",
              "Summary",
              "Resumen",
              "Abstract",
              "Bibliography",
              "Bibliografía",
            ].includes(paragraph);
          if (isHeading) {
            return (
              <h2
                key={i}
                className="!mt-12 font-display text-xl font-semibold text-foreground first:!mt-0"
              >
                {paragraph}
              </h2>
            );
          }
          const isQuote = paragraph.startsWith("@quote ");
          if (isQuote) {
            return (
              <blockquote
                key={i}
                className="border-sunset/60 border-l-[3px] py-0.5 pl-5 text-lg leading-relaxed text-foreground/80"
              >
                {paragraph.slice("@quote ".length)}
              </blockquote>
            );
          }
          return (
            <p key={i} className="text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          );
        })}
      </div>

      {item.pdf && (
        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
          <iframe
            src={`${item.pdf}#view=FitH`}
            title={item.title}
            loading="lazy"
            className="aspect-[16/9] w-full"
          />
        </div>
      )}

      {item.photos && item.photos.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {item.photos.map((photo, i) => (
            <div
              key={i}
              className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
