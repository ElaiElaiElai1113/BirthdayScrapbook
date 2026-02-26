import { useEffect, useRef, type ReactNode } from "react";
import { annotate } from "rough-notation";
import type { RoughAnnotation } from "rough-notation/lib/model";

type RoughNoteProps = {
  children: ReactNode;
  type?: "underline" | "box" | "circle" | "highlight";
  color?: string;
  strokeWidth?: number;
  multiline?: boolean;
  iterations?: number;
  className?: string;
  animate?: boolean;
};

export function RoughNote({
  children,
  type = "underline",
  color = "#8b6a47",
  strokeWidth = 1.5,
  multiline = true,
  iterations = 2,
  className,
  animate = true,
}: RoughNoteProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    let note: RoughAnnotation | null = annotate(ref.current, {
      type,
      color,
      strokeWidth,
      multiline,
      iterations,
      animate,
      padding: 2,
      animationDuration: 700,
    });

    note.show();

    return () => {
      note?.remove();
      note = null;
    };
  }, [animate, color, iterations, multiline, strokeWidth, type]);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
