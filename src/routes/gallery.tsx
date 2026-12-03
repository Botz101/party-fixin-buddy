import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Phone, X, ChevronLeft, ChevronRight } from "lucide-react";

import logoHeader from "@/assets/logo-header-transparent.png";
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { getUploadedGallery } from '@/lib/gallery.functions';
import { GalleryUpload } from '@/components/GalleryUpload';
import type { GalleryPhoto } from '@/lib/gallery-content';

import {
  galleryCategories,
  galleryPhotos,
} from "@/lib/gallery-content";

const uploadedGalleryOptions = queryOptions({ queryKey: ['uploaded-gallery'], queryFn: () => getUploadedGallery() });

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(uploadedGalleryOptions),
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search['category'] === "string" ? search['category'] : undefined,
    admin: search['admin'] !== undefined ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Photo Gallery | Peter's Party Fixins Rentals in Stamford, CT" },
      {
        name: "description",
        content:
          "Browse real photos of tents, tables and chairs, tableware, dance floors and setups from Peter's Party Fixins events across Stamford and Fairfield County.",
      },
      { property: "og:title", content: "Photo Gallery | Peter's Party Fixins" },
      {
        property: "og:description",
        content:
          "Real rental photos by category: tents, tables and chairs, tableware, dance floors, delivery and setup.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data: uploaded } = useSuspenseQuery(uploadedGalleryOptions);
  const allPhotos: GalleryPhoto[] = [...galleryPhotos, ...uploaded.photos.flatMap(photo => {
    const category = galleryCategories.find(cat => cat === photo.category);
    return category ? [{ src: photo.image_url, alt: photo.caption || `${category} rental photo`, caption: photo.caption, category }] : [];
  })];
  const { category, admin } = Route.useSearch();
  const initial =
    category && (galleryCategories as string[]).includes(category)
      ? category
      : "All";
  const [activeCategory, setActiveCategory] = useState<string>(initial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveCategory(initial);
    setLightboxIndex(null);
  }, [initial]);

  const photos =
    activeCategory === "All"
      ? allPhotos
      : allPhotos.filter((p) => p.category === activeCategory);

  const close = useCallback(() => setLightboxIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setLightboxIndex((i) =>
        i === null ? i : (i + delta + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, close, step]);

  const active = lightboxIndex === null ? null : photos[lightboxIndex];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-navy">
            <img
              src={logoHeader}
              alt="Peter's Party Fixins"
              className="h-12 w-auto sm:h-14"
            />
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Home
            </Link>
            <a
              href="/#booking"
              className="hidden text-sm font-medium text-foreground/80 transition-colors hover:text-primary sm:inline"
            >
              Check Dates
            </a>
            <a
              href="tel:2033593922"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-serif text-4xl font-bold text-navy sm:text-5xl">
            Photo Gallery
          </h1>
          <p className="mt-4 text-lg text-foreground/70">
            Real setups from parties, weddings, and backyard gatherings we've
            outfitted around Stamford and Fairfield County.
          </p>
        </div>

        {admin && <GalleryUpload />}
        {admin && uploaded.error && <p role="alert" className="mt-4 text-center text-destructive">{uploaded.error}</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {["All", ...galleryCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIndex(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(i);
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-primary">
                  {photo.category}
                </p>
                <p className="mt-1 whitespace-pre-line text-sm text-foreground/80">
                  {photo.caption}
                </p>
                {photo.sizeColumns && (
                  <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-foreground/70">
                    {photo.sizeColumns.map((col) => (
                      <div key={col.label}>
                        <span className="font-semibold text-primary">{col.label}</span>
                        <ul className="mt-1 space-y-0.5">
                          {col.sizes.map((size) => (
                            <li key={size}>{size}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                {photo.link && (
                  <a
                    href={photo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 inline-block text-sm font-medium text-primary underline-offset-2 hover:underline"
                  >
                    Click Here For LINENS
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-background/90 p-2 text-foreground transition-colors hover:bg-background"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-4 rounded-full bg-background/90 p-2 text-foreground transition-colors hover:bg-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-4 top-1/2 rounded-full bg-background/90 p-2 text-foreground transition-colors hover:bg-background"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <figure
            className="max-h-full w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-primary-foreground/90">
              {active.caption}
              {active.sizeColumns && (
                <div className="mt-2 flex justify-center gap-6 text-xs">
                  {active.sizeColumns.map((col) => (
                    <div key={col.label}>
                      <span className="font-semibold">{col.label}</span>
                      <ul className="mt-1 space-y-0.5">
                        {col.sizes.map((size) => (
                          <li key={size}>{size}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
