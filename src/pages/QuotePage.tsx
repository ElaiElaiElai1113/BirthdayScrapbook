import { forwardRef } from "react";
import type { QuotePageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";
import { RoughNote } from "../components/RoughNote";

type QuotePageProps = {
  data: QuotePageData;
  pageNumber: number;
  side: "left" | "right";
};

export const QuotePage = forwardRef<HTMLDivElement, QuotePageProps>(
  ({ data, pageNumber, side }, ref) => {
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
          <div className="relative flex h-full items-end overflow-hidden">
            {data.backgroundImage && (
              <>
                <img
                  src={data.backgroundImage}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-black/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-black/10" />
              </>
            )}
            <div className="relative z-10 w-full p-6 text-white sm:p-8">
              <span className="quote-mark-bg" aria-hidden="true">
                ”
              </span>
              <p className="editorial-label text-white/80">Keepsake Quote</p>
              <blockquote className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
                “{data.quote}”
              </blockquote>
              {data.attribution && (
                <p className="mt-5 flex items-center gap-2 border-t border-white/20 pt-3 text-xs uppercase tracking-[0.16em] text-white/80">
                  <span className="h-px w-6 bg-white/40" />
                  <RoughNote type="underline" color="rgba(255,255,255,0.75)" strokeWidth={1.2}>
                    {data.attribution}
                  </RoughNote>
                </p>
              )}
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

QuotePage.displayName = "QuotePage";
