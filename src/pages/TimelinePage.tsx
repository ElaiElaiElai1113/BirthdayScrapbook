import { forwardRef } from "react";
import type { TimelinePageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type TimelinePageProps = {
  data: TimelinePageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const TimelinePage = forwardRef<HTMLDivElement, TimelinePageProps>(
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
              <p className="editorial-label text-sepia/90">Archive</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight">{data.heading}</h2>
            </header>

            <ol className="relative ml-3 space-y-4 border-l page-rule pl-4">
              {data.items.map((item) => (
                <li key={`${item.yearOrLabel}-${item.text.slice(0, 18)}`} className="relative">
                  <span className="absolute -left-[1.45rem] top-1.5 h-3 w-3 rounded-full border border-sepia/25 bg-[#f8f1e6]" />
                  <p className="editorial-label text-sepia/85">{item.yearOrLabel}</p>
                  <p className="mt-1 text-sm leading-6 text-ink/90">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

TimelinePage.displayName = "TimelinePage";
