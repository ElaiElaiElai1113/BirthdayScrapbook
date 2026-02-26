import {
  Button as AriaButton,
  Dialog,
  DialogTrigger,
  Popover,
} from "react-aria-components";

type PageIndexPopoverProps = {
  labels: string[];
  currentPage: number;
  onJumpTo: (pageIndex: number) => void;
};

export function PageIndexPopover({
  labels,
  currentPage,
  onJumpTo,
}: PageIndexPopoverProps) {
  return (
    <DialogTrigger>
      <AriaButton className="rounded-full border border-sepia/20 bg-paper/95 px-4 py-2 text-sm font-medium text-ink shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#fbf6ee] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sepia/30">
        Page Index
      </AriaButton>
      <Popover
        placement="top"
        offset={10}
        className="rounded-2xl border border-sepia/15 bg-[#f8f1e6]/95 p-3 shadow-xl backdrop-blur"
      >
        <Dialog className="w-[320px] outline-none">
          <div className="mb-3 border-b page-rule pb-2">
            <p className="editorial-label text-sepia/90">Issue Index</p>
            <p className="mt-1 text-xs text-soft">
              Jump to any spread. Keyboard: Left/Right arrows.
            </p>
          </div>
          <div className="max-h-72 space-y-1 overflow-auto pr-1 magazine-scroll">
            {labels.map((label, index) => {
              const active = index === currentPage;
              return (
                <button
                  key={`${label}-${index}`}
                  type="button"
                  onClick={() => onJumpTo(index)}
                  className={[
                    "flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition",
                    active
                      ? "border-sepia/25 bg-[#f2e7d7]"
                      : "border-transparent bg-white/25 hover:border-sepia/10 hover:bg-white/40",
                  ].join(" ")}
                >
                  <span className="pr-3 text-sm text-ink">{label}</span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}
