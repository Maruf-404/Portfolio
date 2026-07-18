"use client";

import { useEffect, useRef } from "react";

const QUOTE =
  "From idea to launch. Clean, scalable digital products built to move fast, stay simple, and perform in real-world use, driven by clarity, structured systems, and intentional design.";

// 150vh scroll container with a sticky, viewport-filling inner: words light up
// from black-10 to ink one by one as the user scrolls through the section.
export function QuoteSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const words = QUOTE.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const litCount = Math.round(progress * wordsRef.current.length);
      wordsRef.current.forEach((el, i) => {
        el.classList.toggle("text-ink", i < litCount || i === 0);
        el.classList.toggle("text-black-10", i >= litCount && i !== 0);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="relative flex w-full flex-col items-center">
      <div
        ref={containerRef}
        className="relative flex h-[150vh] w-full max-w-[1180px] flex-col items-center px-5 tb:px-[30px] dt:px-0"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <div className="w-full max-w-[540px] text-center text-[24px] font-medium leading-[1.2em] tracking-[-0.02em] tb:max-w-[680px] tb:text-[30px] dt:max-w-[840px] dt:text-[36px]">
            {words.map((word, i) => (
              <span
                key={i}
                ref={(el) => {
                  if (el) wordsRef.current[i] = el;
                }}
                className={`mr-[0.25em] inline-block transition-colors duration-300 ease-linear ${
                  i === 0 ? "text-ink" : "text-black-10"
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
