import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import HTMLFlipBook from "react-pageflip";
import pageFlipSound from "../assets/sounds/page-flip.mp3";
import { Controls } from "./Controls";

type FlipEvent = {
  data: number;
};

type FlipbookHandle = {
  pageFlip: () => {
    flipNext: () => void;
    flipPrev: () => void;
    flip?: (page: number) => void;
    turnToPage?: (page: number) => void;
  };
};

type FlipbookProps = {
  pages: ReactNode[];
  pageLabels: string[];
};

export function Flipbook({ pages, pageLabels }: FlipbookProps) {
  const flipbookRef = useRef<FlipbookHandle | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const audio = new Audio(pageFlipSound);
    audio.preload = "auto";
    audio.volume = 0.25;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key.toLowerCase() === "m") {
        event.preventDefault();
        void toggleSound();
      } else if (event.key.toLowerCase() === "h") {
        event.preventDefault();
        toggleHint();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [soundEnabled, showHint]);

  const totalPages = pages.length;

  const soundButtonLabel = useMemo(
    () => (soundEnabled ? "Mute" : "Enable sound"),
    [soundEnabled],
  );

  const markInteraction = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
    if (showHint) {
      setShowHint(false);
    }
  };

  const playFlip = async () => {
    if (!soundEnabled || !audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
    } catch {
      // Placeholder audio may be empty and autoplay policies may block until user gesture.
    }
  };

  const handleFlip = (event: FlipEvent) => {
    setCurrentPage(event.data ?? 0);
    setShowHint(false);
    void playFlip();
  };

  const goNext = () => {
    markInteraction();
    flipbookRef.current?.pageFlip().flipNext();
  };

  const goPrev = () => {
    markInteraction();
    flipbookRef.current?.pageFlip().flipPrev();
  };

  const toggleSound = async () => {
    markInteraction();
    const next = !soundEnabled;
    setSoundEnabled(next);

    if (next && audioRef.current) {
      try {
        audioRef.current.muted = false;
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Keep enabled state so future flips after gesture can try again.
      }
    }
  };

  const toggleHint = () => {
    setShowHint((prev) => !prev);
  };

  const jumpTo = (pageIndex: number) => {
    markInteraction();
    const api = flipbookRef.current?.pageFlip();
    if (!api) return;
    if (typeof api.flip === "function") {
      api.flip(pageIndex);
      return;
    }
    if (typeof api.turnToPage === "function") {
      api.turnToPage(pageIndex);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4">
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="scrapbook-stage book-spotlight relative w-full rounded-[1.6rem] p-3 shadow-[0_20px_60px_rgba(45,32,21,0.12)] backdrop-blur-sm sm:p-4"
        onPointerDownCapture={markInteraction}
      >
        <div className="scrapbook-tape left-6 top-4" aria-hidden="true" />
        <div className="scrapbook-tape right right-6 top-4" aria-hidden="true" />

        <div className="relative flex min-h-[420px] items-center justify-center">
          <AnimatePresence>
            {showHint && (
              <motion.div
                key="flip-hint"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center p-4"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-full border border-sepia/15 bg-[#f8f2e8]/95 px-4 py-2 text-xs uppercase tracking-[0.16em] text-soft shadow-sm"
                >
                  Tap / Swipe / Click to flip
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <HTMLFlipBook
            ref={flipbookRef as never}
            style={{}}
            width={460}
            height={650}
            size="stretch"
            minWidth={280}
            maxWidth={480}
            minHeight={390}
            maxHeight={680}
            maxShadowOpacity={0.28}
            startZIndex={0}
            autoSize={true}
            drawShadow
            showCover
            mobileScrollSupport
            clickEventForward
            flippingTime={700}
            useMouseEvents
            swipeDistance={30}
            showPageCorners
            disableFlipByClick={false}
            usePortrait
            startPage={0}
            onFlip={handleFlip as never}
            className="birthday-flipbook animate-fade-lift"
          >
            {pages}
          </HTMLFlipBook>
        </div>
      </motion.div>

      <Controls
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={goPrev}
        onNext={goNext}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        showHint={showHint}
        onToggleHint={toggleHint}
        currentLabel={pageLabels[currentPage] ?? `Page ${currentPage + 1}`}
        pageLabels={pageLabels}
        onJumpTo={jumpTo}
      />

      <div className="w-full max-w-5xl px-4">
        <div className="h-1.5 overflow-hidden rounded-full border border-sepia/10 bg-[#f4ecde]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-roseclay/65 via-sepia/70 to-olivewash/65"
            animate={{ width: `${Math.max(4, ((currentPage + 1) / Math.max(totalPages, 1)) * 100)}%` }}
            transition={{ type: "spring", stiffness: 180, damping: 24 }}
          />
        </div>
      </div>

      {!soundEnabled && (
        <p className="px-4 text-center text-xs leading-5 text-soft">
          Sound is off by default to respect browser autoplay rules. Use “{soundButtonLabel}”
          after your first tap/click for a subtle page-turn effect.
        </p>
      )}
    </div>
  );
}
