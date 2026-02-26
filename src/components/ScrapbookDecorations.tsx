import type { ScrapbookDecoration } from "../content/magazine";

type Props = {
  items?: ScrapbookDecoration[];
};

const positionMap: Record<ScrapbookDecoration["position"], string> = {
  "top-left": "left-3 top-10",
  "top-right": "right-3 top-10",
  "bottom-left": "bottom-7 left-3",
  "bottom-right": "bottom-7 right-3",
  "center-left": "left-2 top-1/2 -translate-y-1/2",
  "center-right": "right-2 top-1/2 -translate-y-1/2",
};

const toneMap = {
  sepia: "border-sepia/20 bg-[#f2e7d5] text-sepia",
  rose: "border-roseclay/25 bg-[#f4e3db] text-[#8a5f4f]",
  olive: "border-olivewash/25 bg-[#e9eee5] text-[#5f6c58]",
} as const;

export function ScrapbookDecorations({ items }: Props) {
  if (!items?.length) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      {items.map((item, index) => {
        const rotate = item.rotateDeg ?? (index % 2 === 0 ? -4 : 5);
        const tone = toneMap[item.tone ?? "sepia"];
        const common = [
          "absolute rounded-sm border px-2 py-1 text-[10px] uppercase tracking-[0.16em] shadow-sm",
          positionMap[item.position],
          tone,
        ].join(" ");

        if (item.kind === "stamp") {
          return (
            <span
              key={`${item.text}-${index}`}
              className={`${common} border-dashed bg-transparent font-medium`}
              style={{ transform: `rotate(${rotate}deg)` }}
            >
              {item.text}
            </span>
          );
        }

        return (
          <span
            key={`${item.text}-${index}`}
            className={`${common} bg-opacity-95`}
            style={{ transform: `rotate(${rotate}deg)` }}
          >
            {item.text}
          </span>
        );
      })}
    </div>
  );
}
