import { motion } from "motion/react";
import { PageIndexPopover } from "./PageIndexPopover";
import { SettingsPopover } from "./SettingsPopover";

type ControlsProps = {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  showHint: boolean;
  onToggleHint: () => void;
  currentLabel: string;
  pageLabels: string[];
  onJumpTo: (pageIndex: number) => void;
};

export function Controls({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  soundEnabled,
  onToggleSound,
  showHint,
  onToggleHint,
  currentLabel,
  pageLabels,
  onJumpTo,
}: ControlsProps) {
  const buttonClass =
    "rounded-full border border-sepia/20 bg-paper/95 px-4 py-2 text-sm font-medium text-ink shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#fbf6ee] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sepia/30";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
      className="flex w-full max-w-5xl flex-wrap items-center justify-center gap-2 px-4 text-sm"
    >
      <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} type="button" className={buttonClass} onClick={onPrev}>
        Prev
      </motion.button>
      <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} type="button" className={buttonClass} onClick={onNext}>
        Next
      </motion.button>
      <motion.button
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        className={[
          buttonClass,
          soundEnabled
            ? "border-sepia/30 bg-[#f8f0e5] text-sepia"
            : "",
        ].join(" ")}
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        title={soundEnabled ? "Mute page flip sound" : "Enable page flip sound"}
      >
        {soundEnabled ? "Mute" : "Enable sound"}
      </motion.button>
      <PageIndexPopover labels={pageLabels} currentPage={currentPage} onJumpTo={onJumpTo} />
      <SettingsPopover
        soundEnabled={soundEnabled}
        onSoundChange={onToggleSound}
        showHint={showHint}
        onHintChange={onToggleHint}
      />
      <div className="ml-1 rounded-full border border-sepia/15 bg-[#f7efe3] px-3 py-2 text-xs uppercase tracking-[0.16em] text-soft">
        Page {Math.min(currentPage + 1, totalPages)} / {totalPages}
      </div>
      <div className="w-full basis-full text-center text-xs leading-5 text-soft sm:mt-1">
        <span className="rounded-full border border-sepia/10 bg-[#f8f2e8]/70 px-3 py-1">
          {currentLabel}
        </span>
      </div>
    </motion.div>
  );
}
