import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface RollingTextProps {
  text: string;
  className?: string;
  /** Line height in px — the roll distance (Framer: 19.2px for 16px/1.2em text) */
  distance?: number;
}

// Framer rolling-text: every letter carries a text-shadow copy one line-height
// below; a hover on the nearest `group/roll` ancestor rolls the letters up.
export function RollingText({ text, className, distance = 19.2 }: RollingTextProps) {
  return (
    <span
      className={cn("rolling-text", className)}
      style={{ "--roll-distance": `${distance}px`, lineHeight: `${distance}px` } as CSSProperties}
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <span key={i} aria-hidden style={{ "--roll-index": i } as CSSProperties}>
          {char}
        </span>
      ))}
    </span>
  );
}
