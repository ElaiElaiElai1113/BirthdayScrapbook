import { useMemo } from "react";
import { Flipbook } from "./components/Flipbook";
import { RoughNote } from "./components/RoughNote";
import {
  MAGAZINE_ISSUE,
  magazinePages,
  type MagazinePage,
} from "./content/magazine";
import { ClosingPage } from "./pages/ClosingPage";
import { CoverPage } from "./pages/CoverPage";
import { EditorsLetterPage } from "./pages/EditorsLetterPage";
import { FeatureArticlePage } from "./pages/FeatureArticlePage";
import { AlbumGalleryPage } from "./pages/AlbumGalleryPage";
import { PhotoSpreadPage } from "./pages/PhotoSpreadPage";
import { QuotePage } from "./pages/QuotePage";
import { TimelinePage } from "./pages/TimelinePage";

function renderMagazinePage(page: MagazinePage, index: number) {
  const pageNumber = index + 1;
  const side = pageNumber % 2 === 0 ? "left" : "right";
  const commonIssueProps = {
    issueLabel: MAGAZINE_ISSUE.label,
    issueDate: MAGAZINE_ISSUE.date,
  } as const;

  switch (page.type) {
    case "cover":
      return (
        <CoverPage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          issueDate={MAGAZINE_ISSUE.date}
        />
      );
    case "editors_letter":
      return (
        <EditorsLetterPage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    case "feature":
      return (
        <FeatureArticlePage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    case "photo_spread":
      return (
        <PhotoSpreadPage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    case "album_gallery":
      return (
        <AlbumGalleryPage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    case "quote":
      return (
        <QuotePage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
        />
      );
    case "timeline":
      return (
        <TimelinePage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    case "closing":
      return (
        <ClosingPage
          key={`page-${index}`}
          data={page}
          pageNumber={pageNumber}
          side={side}
          {...commonIssueProps}
        />
      );
    default:
      return null;
  }
}

function getPageLabel(page: MagazinePage, fallbackIndex: number) {
  switch (page.type) {
    case "cover":
      return page.title;
    case "editors_letter":
      return page.heading;
    case "feature":
      return page.heading;
    case "photo_spread":
      return page.heading;
    case "album_gallery":
      return page.heading;
    case "quote":
      return page.attribution ?? `Quote ${fallbackIndex + 1}`;
    case "timeline":
      return page.heading;
    case "closing":
      return page.heading;
    default:
      return `Page ${fallbackIndex + 1}`;
  }
}

export default function App() {
  const renderedPages = useMemo(
    () => magazinePages.map((page, index) => renderMagazinePage(page, index)),
    [],
  );
  const pageLabels = useMemo(
    () => magazinePages.map((page, index) => getPageLabel(page, index)),
    [],
  );

  return (
    <main className="min-h-screen px-4 py-6 text-ink sm:px-6 sm:py-8">
      <section className="mx-auto mb-6 max-w-6xl animate-fade-lift">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="text-center lg:text-left">
            <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-full border border-sepia/15 bg-[#f8f1e6]/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-soft">
              <span className="inline-block h-2 w-2 rounded-full bg-roseclay/80" />
              {MAGAZINE_ISSUE.label}
              <span className="inline-block h-2 w-2 rounded-full bg-olivewash/80" />
            </div>
            <h1 className="mt-2 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Birthday Magazine
            </h1>
            <div className="mt-2 text-sm text-soft">
              <RoughNote type="underline" color="#8b6a47" strokeWidth={1.2}>
                Warm nostalgic scrapbook edition
              </RoughNote>
            </div>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-soft">
              {MAGAZINE_ISSUE.dedication} A small keepsake issue made for flipping slowly,
              revisiting often, and sharing with the people who made the year meaningful.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-[11px] uppercase tracking-[0.16em] text-sepia/80">
              Warm nostalgic scrapbook style • flip, swipe, and revisit memories
            </p>
          </div>

          <aside className="rounded-2xl border border-sepia/15 bg-[#f8f1e6]/80 p-4 shadow-[0_12px_26px_rgba(62,43,25,0.06)]">
            <p className="editorial-label text-sepia/90">Reader Notes</p>
            <ol className="mt-2 space-y-2 text-sm leading-6 text-ink/90">
              <li className="grid grid-cols-[18px_1fr] gap-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-sepia/80">01</span>
                <span>Swipe, tap, or use the arrows to turn each page.</span>
              </li>
              <li className="grid grid-cols-[18px_1fr] gap-2">
                <span className="text-[10px] uppercase tracking-[0.16em] text-sepia/80">02</span>
                <span>Use Page Index and Settings for a smoother reading experience.</span>
              </li>
            </ol>
            <div className="mt-3 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.16em] text-soft">
              <span className="rounded-full border border-sepia/10 bg-white/40 px-2 py-1">
                {magazinePages.length} pages
              </span>
              <span className="rounded-full border border-sepia/10 bg-white/40 px-2 py-1">
                Swipe enabled
              </span>
              <span className="rounded-full border border-sepia/10 bg-white/40 px-2 py-1">
                Sound optional
              </span>
            </div>
          </aside>
        </div>
      </section>

      <Flipbook pages={renderedPages} pageLabels={pageLabels} />
    </main>
  );
}
