import {
  Button as AriaButton,
  Dialog,
  DialogTrigger,
  Popover,
  Switch,
} from "react-aria-components";

type SettingsPopoverProps = {
  soundEnabled: boolean;
  onSoundChange: () => void;
  showHint: boolean;
  onHintChange: () => void;
};

export function SettingsPopover({
  soundEnabled,
  onSoundChange,
  showHint,
  onHintChange,
}: SettingsPopoverProps) {
  return (
    <DialogTrigger>
      <AriaButton className="rounded-full border border-sepia/20 bg-paper/95 px-4 py-2 text-sm font-medium text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-[#fbf6ee] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sepia/30">
        Settings
      </AriaButton>
      <Popover
        placement="top"
        offset={10}
        className="rounded-2xl border border-sepia/15 bg-[#f8f1e6]/95 p-3 shadow-xl backdrop-blur data-[entering]:animate-fade-lift"
      >
        <Dialog className="w-[280px] outline-none">
          <div className="mb-3 border-b page-rule pb-2">
            <p className="editorial-label text-sepia/90">Reader Settings</p>
            <p className="mt-1 text-xs text-soft">
              Tweak the flipbook experience while keeping it browser-safe.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <Switch
              isSelected={soundEnabled}
              onChange={onSoundChange}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-sepia/10 bg-white/35 px-3 py-2 text-ink outline-none focus-visible:ring-2 focus-visible:ring-sepia/30"
            >
              {({ isSelected }) => (
                <>
                  <div>
                    <p className="text-sm font-medium">Page flip sound</p>
                    <p className="text-xs text-soft">
                      {isSelected ? "Soft page-turn audio is on" : "Muted"}
                    </p>
                  </div>
                  <span
                    className={[
                      "relative h-6 w-10 rounded-full border transition",
                      isSelected
                        ? "border-sepia/25 bg-sepia/25"
                        : "border-black/10 bg-black/5",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition",
                        isSelected ? "left-5" : "left-0.5",
                      ].join(" ")}
                    />
                  </span>
                </>
              )}
            </Switch>

            <Switch
              isSelected={showHint}
              onChange={onHintChange}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-sepia/10 bg-white/35 px-3 py-2 text-ink outline-none focus-visible:ring-2 focus-visible:ring-sepia/30"
            >
              {({ isSelected }) => (
                <>
                  <div>
                    <p className="text-sm font-medium">Flip hint overlay</p>
                    <p className="text-xs text-soft">
                      Show the tap/swipe hint again
                    </p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.16em] text-sepia/80">
                    {isSelected ? "On" : "Off"}
                  </span>
                </>
              )}
            </Switch>
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}
