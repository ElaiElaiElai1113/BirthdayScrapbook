import { forwardRef } from "react";
import type { CoverPageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";
import { RoughNote } from "../components/RoughNote";

type CoverPageProps = {
  data: CoverPageData;
  pageNumber: number;
  side: "left" | "right";
  issueDate: string;
};

export const CoverPage = forwardRef<HTMLDivElement, CoverPageProps>(
  ({ data, pageNumber, side, issueDate }, ref) => {
    return (
      <div ref={ref} className="h-full w-full">
        <MagazinePageFrame
          side={side}
          pageNumber={pageNumber}
          showPageNumber={false}
          className="p-0"
          padded={false}
          decorations={data.decorations}
        >
          <div className="relative grid h-full grid-rows-[58%_42%]">
            <div className="magazine-photo-frame h-full w-full border-x-0 border-t-0">
              <img
                src={data.coverImage}
                alt={data.title}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-white/5" />
              <div className="absolute inset-[10px] border border-white/25" />
              <div className="absolute left-4 top-4 rounded-full border border-white/35 bg-black/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                {data.issueLabel ?? "Special Edition"}
              </div>
              <div className="absolute left-4 right-4 top-16 rounded-md border border-white/20 bg-black/12 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white/90 backdrop-blur-[1px]">
                Birthday keepsake issue
              </div>
            </div>

            <div className="flex h-full flex-col px-5 py-4 sm:px-6">
              <div>
                <p className="editorial-label text-sepia/90">{issueDate}</p>
                {data.coverNameplate && (
                  <div className="mt-2 inline-flex items-center rounded-full border border-sepia/20 bg-[#f7efe1] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sepia shadow-sm">
                    <RoughNote type="box" color="#b7826d" strokeWidth={1.2}>
                      {data.coverNameplate}
                    </RoughNote>
                  </div>
                )}
                <h1 className="mt-2 font-serif text-[2rem] leading-[0.95] tracking-tight text-ink sm:text-[2.4rem]">
                  {data.title}
                </h1>
                {data.subtitle && (
                  <p className="mt-2 max-w-[28ch] text-sm leading-6 text-soft">
                    {data.subtitle}
                  </p>
                )}
              </div>

              <ul className="mt-4 space-y-2 border-t page-rule pt-3">
                {data.headlines.map((headline, index) => (
                  <li
                    key={headline}
                    className="grid grid-cols-[18px_1fr] items-start gap-2 text-[12px] leading-5 text-ink"
                  >
                    <span className="pt-[2px] text-[10px] uppercase tracking-[0.16em] text-sepia/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{headline}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto h-10" aria-hidden="true" />

              <div className="mt-1 flex items-center justify-between border-t page-rule pt-2 text-[10px] uppercase tracking-[0.16em] text-soft">
                <span>Celebration Edition</span>
                <span>Scrapbook Journal</span>
              </div>
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

CoverPage.displayName = "CoverPage";
