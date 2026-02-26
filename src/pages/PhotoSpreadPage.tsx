import { forwardRef } from "react";
import type { PhotoSpreadPageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type PhotoSpreadPageProps = {
  data: PhotoSpreadPageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const PhotoSpreadPage = forwardRef<HTMLDivElement, PhotoSpreadPageProps>(
  ({ data, pageNumber, side, issueLabel, issueDate }, ref) => {
    return (
      <div ref={ref} className="h-full w-full">
        <MagazinePageFrame
          side={side}
          pageNumber={pageNumber}
          label={issueLabel}
          date={issueDate}
          decorations={data.decorations}
        >
          <div className="grid h-full grid-rows-[auto_1fr] gap-4">
            <header>
              <p className="editorial-label text-sepia/90">Gallery</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight">{data.heading}</h2>
              {data.subheading && (
                <p className="mt-2 text-sm leading-6 text-soft">{data.subheading}</p>
              )}
            </header>

            <div className="grid min-h-0 grid-cols-1 gap-3 sm:grid-cols-6 sm:grid-rows-6">
              {data.photos.slice(0, 3).map((photo, index) => {
                const layout = data.layout ?? "collage_a";
                let layoutClass = "sm:col-span-3 sm:row-span-3";
                let imageClass = "h-full w-full object-cover";

                if (layout === "collage_a") {
                  layoutClass =
                    index === 0 ? "sm:col-span-6 sm:row-span-3" : "sm:col-span-3 sm:row-span-3";
                } else if (layout === "collage_b") {
                  layoutClass =
                    index === 0 ? "sm:col-span-4 sm:row-span-6" : "sm:col-span-2 sm:row-span-3";
                } else if (layout === "polaroid_strip") {
                  layoutClass = "sm:col-span-2 sm:row-span-6";
                  imageClass = "h-full w-full object-cover";
                }

                return (
                  <figure
                    key={`${photo.src}-${index}`}
                    className={[
                      layoutClass,
                      "relative grid min-h-[140px] grid-rows-[1fr_auto] gap-2 sm:min-h-0",
                      (data.layout ?? "collage_a") === "polaroid_strip"
                        ? "rotate-[-1deg] even:rotate-[1.2deg]"
                        : "",
                    ].join(" ")}
                  >
                    <div className="scrapbook-tape left-4 top-2" aria-hidden="true" />
                    <div className="scrapbook-tape right right-4 top-2" aria-hidden="true" />
                    <div
                      className={[
                        "magazine-photo-frame min-h-0 rounded-sm bg-[#ede1ce] p-2",
                        (data.layout ?? "collage_a") === "polaroid_strip" ? "pb-5" : "",
                      ].join(" ")}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption ?? `Photo ${index + 1}`}
                        className={imageClass}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="grid grid-cols-[auto_1fr] items-start gap-2 text-[11px] leading-4 text-soft">
                      <span className="pt-[1px] text-[10px] uppercase tracking-[0.16em] text-sepia/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{photo.caption ?? "Add a short caption here."}</span>
                    </figcaption>
                  </figure>
                );
              })}
              {data.photos.length < 3 && (
                <div className="magazine-photo-frame sm:col-span-6 flex items-center justify-center text-xs uppercase tracking-[0.16em] text-soft">
                  Add more photos in `magazine.ts`
                </div>
              )}
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

PhotoSpreadPage.displayName = "PhotoSpreadPage";
