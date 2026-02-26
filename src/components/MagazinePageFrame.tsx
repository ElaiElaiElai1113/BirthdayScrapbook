import type { ReactNode } from "react";
import type { ScrapbookDecoration } from "../content/magazine";
import { ScrapbookDecorations } from "./ScrapbookDecorations";

type MagazinePageFrameProps = {
  children: ReactNode;
  side: "left" | "right";
  pageNumber?: number;
  label?: string;
  date?: string;
  showPageNumber?: boolean;
  className?: string;
  padded?: boolean;
  decorations?: ScrapbookDecoration[];
};

export function MagazinePageFrame({
  children,
  side,
  pageNumber,
  label,
  date,
  showPageNumber = true,
  className = "",
  padded = true,
  decorations,
}: MagazinePageFrameProps) {
  const hasHeader = Boolean(label || date);
  const hasBottomDecorations = Boolean(
    decorations?.some(
      (item) => item.position === "bottom-left" || item.position === "bottom-right",
    ),
  );

  return (
    <div
      className={[
        "magazine-paper relative flex h-full w-full flex-col overflow-hidden border border-black/10 text-ink shadow-scrapbook",
        padded ? "p-5 sm:p-6" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l border-t border-sepia/10" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b border-r border-sepia/10" />
      <ScrapbookDecorations items={decorations} />

      {hasHeader && (
        <header className="mb-4 flex items-center justify-between gap-4 border-b page-rule pb-2 text-[11px] text-soft">
          <span className="editorial-label text-sepia/90">{label}</span>
          <span className="text-[10px] uppercase tracking-[0.14em]">{date}</span>
        </header>
      )}

      <div
        className={[
          "min-h-0 flex-1",
          showPageNumber ? "pb-7" : "",
          hasBottomDecorations ? "pb-14" : "",
        ].join(" ")}
      >
        {children}
      </div>

      {showPageNumber && typeof pageNumber === "number" && (
        <div
          className={[
            "absolute bottom-3 text-[11px] font-medium text-soft",
            side === "left" ? "left-4" : "right-4",
          ].join(" ")}
          aria-hidden="true"
        >
          {pageNumber}
        </div>
      )}
    </div>
  );
}
