import { forwardRef } from "react";
import type { FeatureArticlePageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type FeatureArticlePageProps = {
  data: FeatureArticlePageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const FeatureArticlePage = forwardRef<HTMLDivElement, FeatureArticlePageProps>(
  ({ data, pageNumber, side, issueLabel, issueDate }, ref) => {
    const paragraphs = data.body.split("\n\n");
    const withImage = Boolean(data.image);

    return (
      <div ref={ref} className="h-full w-full">
        <MagazinePageFrame
          side={side}
          pageNumber={pageNumber}
          label={issueLabel}
          date={issueDate}
          decorations={data.decorations}
        >
          <article className="grid h-full grid-rows-[auto_1fr] gap-4">
            <header>
              {data.kicker && <p className="editorial-label text-sepia/90">{data.kicker}</p>}
              <h2 className="mt-2 font-serif text-3xl leading-tight text-ink">
                {data.heading}
              </h2>
              {data.subheading && (
                <p className="mt-2 max-w-[40ch] text-sm leading-6 text-soft">
                  {data.subheading}
                </p>
              )}
            </header>

            <div
              className={[
                "grid min-h-0 gap-4",
                withImage ? "grid-cols-1" : "grid-cols-1",
              ].join(" ")}
            >
              <div
                className={[
                  "min-h-0 min-w-0 columns-1 gap-4 text-[13px] leading-6 text-ink/90",
                  withImage ? "" : "md:columns-2",
                ].join(" ")}
              >
                {paragraphs.map((paragraph, index) => (
                  <p
                    key={`${index}-${paragraph.slice(0, 12)}`}
                    className={`mb-3 break-inside-avoid ${index === 0 ? "dropcap" : ""}`}
                  >
                    {paragraph}
                  </p>
                ))}
                {!withImage && paragraphs.length > 1 && (
                  <aside className="pull-quote mb-4 break-inside-avoid">
                    Birthday years age beautifully when they are built from small kindnesses,
                    shared meals, and a few perfectly unplanned moments.
                  </aside>
                )}
              </div>

              {withImage && data.image && (
                <figure className="flex min-h-0 min-w-0 flex-col gap-2">
                  <div className="pull-quote mb-1">
                    Birthday years age beautifully when they are built from small kindnesses,
                    shared meals, and a few perfectly unplanned moments.
                  </div>
                  <div className="relative">
                    <div className="scrapbook-tape left-4 top-2" aria-hidden="true" />
                    <div className="scrapbook-tape right right-4 top-2" aria-hidden="true" />
                    <div className="magazine-photo-frame h-full min-h-[220px] rounded-sm bg-[#ebdfcb] p-2">
                      <img
                        src={data.image}
                        alt={data.heading}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                  {data.caption && (
                    <figcaption className="border-t page-rule pt-2 text-[11px] leading-5 text-soft">
                      {data.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </article>
        </MagazinePageFrame>
      </div>
    );
  },
);

FeatureArticlePage.displayName = "FeatureArticlePage";
