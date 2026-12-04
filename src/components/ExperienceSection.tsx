"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { WordReveal, Appear } from "@/components/Appear";

const EXPERIENCE = [
  {
    company: "Kittyhawk",
    role: "Software Developer — React Native",
    period: "Dec 2025 – Present",
    location: "Remote · US",
    points: [
      "Own the home feed and ship features across a React Native app serving 30,000+ users; built Orville, the AI assistant inside the app; cut API latency by 60% and resolved 500+ production bugs.",
      "Built offline caching with AsyncStorage and MMKV for low-connectivity use, while working across chat and the Next.js web platform.",
      "Handled native releases through Xcode and Gradle to the App Store and Play Store, turning Figma designs into pixel-perfect iOS and Android screens.",
    ],
  },
  {
    company: "CNEL India",
    role: "Software Developer",
    period: "July 2024 – Dec 2025",
    location: "Jaipur, India",
    points: [
      "Designed, developed, and deployed multiple Android & iOS apps independently, managing the full development lifecycle from feature building to production release on both stores.",
      "Built a Node.js-based trading software backend, contributing to server-side architecture, API development, and financial data integration.",
    ],
  },
  {
    company: "SkySeps",
    role: "Frontend Developer Intern",
    period: "Oct 2023 – Dec 2023",
    location: "Remote",
    points: [
      "Built reusable React component library with API integrations, improving code efficiency by 20% through performance optimizations.",
    ],
  },
];

export function ExperienceSection() {
  const reduce = useReducedMotion();

  // Track which dots are "activated" (line has passed them)
  const [activeCount, setActiveCount] = useState(reduce ? EXPERIENCE.length : 0);

  const containerRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scroll progress: 0 when timeline top hits viewport center, 1 when bottom hits center
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Growing line height as a percentage of the timeline container
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Activate dots as the growing line passes each one
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reduce) return;
    const container = containerRef.current;
    if (!container) return;
    const totalH = container.scrollHeight;
    let count = 0;
    dotRefs.current.forEach((dot) => {
      if (!dot) return;
      // dot position relative to container top, as fraction
      const dotFraction = (dot.offsetTop + 7) / totalH; // +7 = dot center offset
      if (progress >= dotFraction) count++;
    });
    setActiveCount(count);
  });

  return (
    <section id="experience" className="flex w-full items-center justify-center pt-20 tb:pt-[100px] dt:pt-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col gap-10 px-5 tb:max-w-[900px] tb:gap-[60px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        {/* Heading */}
        <div className="flex flex-col gap-3">
          <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
            <WordReveal text="Experience" />
          </h2>
          <Appear delay={0.2} blur={6}>
            <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink-50">
              Where I&apos;ve worked and what I&apos;ve built
            </p>
          </Appear>
        </div>

        {/* Timeline */}
        <div
          ref={containerRef}
          className="relative ml-6 pl-[42px] tb:ml-6 tb:pl-[42px]"
        >
          {/* Base line starts below the first dot (dot top 6px + 14px height) */}
          <div className="pointer-events-none absolute bottom-0 left-[-1px] top-5 w-[2px] bg-black-10">
            {/* Growing ink overlay on the base line */}
            <motion.div
              className="w-full origin-top bg-ink"
              style={{ height: reduce ? "100%" : lineHeight }}
            />
          </div>

          {EXPERIENCE.map((exp, i) => {
            const isActive = i < activeCount;
            return (
              <div key={exp.company} className="relative min-h-[50vh] pb-16 last:pb-0">
                {/* Dot */}
                <div
                  ref={(el) => { dotRefs.current[i] = el; }}
                  className="absolute left-[-49px] top-[6px] size-[14px] rounded-full border-2 transition-colors duration-500 tb:left-[-49px]"
                  style={{
                    background: isActive ? "var(--ink)" : "var(--cream)",
                    borderColor: isActive ? "var(--ink)" : "var(--black-10)",
                  }}
                />

                {/* Entry content */}
                <Appear delay={i * 0.1} blur={0}>
                  {/* Company + role */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[28px] font-extrabold leading-[1em] tracking-[-0.02em] text-ink tb:text-[36px]">
                      {exp.company}
                    </h3>
                    <p className="text-[16px] leading-[1.4em] tracking-[-0.02em] text-ink-50">
                      {exp.role}
                    </p>
                  </div>

                  {/* Period + location pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full border border-black-10 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-50">
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-black-10 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-50">
                      {exp.location}
                    </span>
                  </div>

                  {/* Bullet points */}
                  <ul className="mt-5 flex flex-col gap-3">
                    {exp.points.map((point, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-[15px] leading-[1.6em] tracking-[-0.01em] text-ink opacity-70"
                      >
                        <span className="mt-[2px] shrink-0 select-none text-ink-50">—</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </Appear>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
