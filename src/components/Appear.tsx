"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAppear } from "@/hooks/useAppear";

interface AppearProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds */
  delay?: number;
  /** Initial blur amount in px (Framer uses 10 for blocks, 2-6 for text) */
  blur?: number;
}

// Block-level Framer appear effect: fade + rise 10px + blur, once on viewport entry.
export function Appear({ children, className, delay = 0, blur = 10 }: AppearProps) {
  const { ref, shown } = useAppear<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn(shown ? "appear-done" : "appear-init", className)}
      style={{ "--appear-delay": `${delay}s`, "--appear-blur": `${blur}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}

interface WordRevealProps {
  text: string;
  className?: string;
  /** Blur of each word before reveal */
  blur?: number;
  /** Per-word stagger in seconds */
  stagger?: number;
}

// Per-word blur/rise reveal used on all the big headings. Words are wrapped in
// inline-block spans; the separating spaces stay outside so word gaps render.
export function WordReveal({ text, className, blur = 10, stagger = 0.06 }: WordRevealProps) {
  const { ref, shown } = useAppear<HTMLSpanElement>();
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => {
        const style = {
          "--appear-delay": `${i * stagger}s`,
          "--appear-blur": `${blur}px`,
        } as CSSProperties;
        return (
          <span key={i}>
            <span className={cn("inline-block", shown ? "appear-done" : "appear-init")} style={style}>
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </span>
  );
}
