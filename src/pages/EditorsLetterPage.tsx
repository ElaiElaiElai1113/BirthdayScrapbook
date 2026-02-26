import { forwardRef } from "react";
import type { EditorsLetterPageData } from "../content/magazine";
import { MagazinePageFrame } from "../components/MagazinePageFrame";

type EditorsLetterPageProps = {
  data: EditorsLetterPageData;
  pageNumber: number;
  side: "left" | "right";
  issueLabel: string;
  issueDate: string;
};

export const EditorsLetterPage = forwardRef<HTMLDivElement, EditorsLetterPageProps>(
  ({ data, pageNumber, side, issueLabel, issueDate }, ref) => {
    const paragraphs = data.body.split("\n\n");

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
            <div>
              <p className="editorial-label text-sepia/90">From the desk</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight">{data.heading}</h2>
            </div>

            <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative space-y-3">
                <div className="scrapbook-tape left-5 top-1" aria-hidden="true" />
                <div className="scrapbook-tape right right-5 top-1" aria-hidden="true" />
                <div className="magazine-photo-frame aspect-[4/5] rounded-sm bg-[#e9ddca] p-2">
                  {data.portrait ? (
                    <img
                      src={data.portrait}
                      alt="Editorial portrait"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.16em] text-soft">
                      Add portrait
                    </div>
                  )}
                </div>
                <div className="border-t page-rule pt-2">
                  {data.signature && (
                    <p className="font-serif text-lg italic text-ink/90">{data.signature}</p>
                  )}
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-soft">
                    Personal note • Birthday issue
                  </p>
                </div>
              </div>

              <div className="flex min-h-0 flex-col justify-between border-l page-rule pl-4">
                <div className="space-y-3 overflow-hidden text-[13px] leading-6 text-ink/90">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={`${index}-${paragraph.slice(0, 16)}`}
                      className={index === 0 ? "dropcap" : ""}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MagazinePageFrame>
      </div>
    );
  },
);

EditorsLetterPage.displayName = "EditorsLetterPage";
