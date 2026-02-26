import { forwardRef } from "react";
import type { ClosingPageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type ClosingPageProps = {
  data: ClosingPageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const ClosingPage = forwardRef<HTMLDivElement, ClosingPageProps>(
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
          <div className="grid h-full place-items-center text-center">
            <div className="relative max-w-[32ch]">
              <div className="scrapbook-tape left-4 -top-2" aria-hidden="true" />
              <div className="scrapbook-tape right right-4 -top-2" aria-hidden="true" />
              <div className="rounded-sm border border-sepia/15 bg-[#f8f1e6]/85 px-5 py-8 shadow-[0_10px_20px_rgba(64,44,24,0.06)]">
                <p className="editorial-label text-sepia/90">Closing Note</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight">{data.heading}</h2>
                <p className="mt-4 text-sm leading-7 text-ink/90">{data.body}</p>
                {data.footerNote && (
                  <p className="mt-8 border-t page-rule pt-3 text-[11px] leading-5 text-soft">
                    {data.footerNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

ClosingPage.displayName = "ClosingPage";
