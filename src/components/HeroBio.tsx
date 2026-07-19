"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Appear, WordReveal } from "@/components/Appear";
import { ArrowLink } from "@/components/ArrowButton";

// Scroll-scrubbed avatar flip: over the first viewport-height of scroll the
// portrait scales 0.5→1, rises 25%→0 and flips rotateY 0→180deg, swapping the
// grayscale front for the color back. Values verified live on the original.
function StickyAvatar() {
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let target = 0;
    let current = -1;
    let raf = 0;

    const readScroll = () => {
      // On mobile the sticky container is only one viewport tall, so the card
      // drifts off before a full-viewport-scroll flip can finish. Complete the
      // flip in ~1/3 of a screen there so it settles first. Desktop unchanged.
      const flipDistance =
        window.innerWidth < 810 ? window.innerHeight * 0.35 : window.innerHeight;
      target = Math.min(Math.max(window.scrollY / flipDistance, 0), 1);
    };

    const tick = () => {
      current = current < 0 ? target : current + (target - current) * 0.09;
      const p = Math.abs(target - current) < 0.0005 ? target : current;
      const shared = `translateY(${(25 * (1 - p)).toFixed(3)}%) scale(${(0.5 + 0.5 * p).toFixed(4)})`;
      if (frontRef.current) {
        frontRef.current.style.transform = `perspective(1200px) ${shared} rotateY(${(180 * p).toFixed(2)}deg)`;
      }
      if (backRef.current) {
        backRef.current.style.transform = `perspective(1200px) ${shared} rotateY(${(-180 + 180 * p).toFixed(2)}deg)`;
      }
      current = p;
      raf = requestAnimationFrame(tick);
    };

    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", readScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="absolute inset-x-0 top-0 flex h-screen justify-center dt:h-full">
      <div className="sticky top-0 flex h-screen items-end justify-center pb-[120px] dt:pb-5">
        <Appear>
          <div className="relative h-[205px] w-[180px] tb:h-[251px] tb:w-[220px] dt:h-[456px] dt:w-[400px]">
            <div
              ref={backRef}
              className="absolute inset-0 overflow-hidden rounded-[20px] backface-hidden"
            >
              <Image
                src="/images/avatar2.jpeg"
                alt="Portrait of Maruf Khan – color view"
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 810px) 220px, 180px"
                className="object-cover"
                priority
              />
            </div>
            <div
              ref={frontRef}
              className="absolute inset-0 overflow-hidden rounded-[20px] grayscale backface-hidden"
            >
              <Image
                src="/images/avatar1.jpeg"
                alt="Portrait of Maruf Khan – grayscale view"
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 810px) 220px, 180px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Appear>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative z-[1] flex h-screen w-full items-center justify-center overflow-x-clip"
    >
      <div className="relative flex h-full w-full max-w-[1180px] items-center px-5 tb:max-w-[900px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        <div className="relative flex w-full flex-1 flex-col justify-center">
          {/* star decoration — top-left */}
          <Appear className="absolute left-[-22px] top-[-44px] z-[1] size-[60px] tb:left-[-44px] tb:top-[-69px] tb:size-[124px] dt:left-[-16px] dt:top-[-60px] dt:size-[140px]">
            <Image src="/images/holo-star.png" alt="" width={2550} height={2550} className="size-full object-cover" />
          </Appear>
          {/* bolt decoration — bottom-right */}
          <Appear className="absolute bottom-[-48px] right-[-21px] z-[1] size-20 rotate-[16.5deg] tb:bottom-[-81px] tb:right-[-51px] tb:size-[140px] dt:bottom-[-80px] dt:right-[-16px] dt:size-40">
            <Image src="/images/holo-bolt.png" alt="" width={2550} height={2550} className="size-full object-cover" />
          </Appear>
          <h1 className="whitespace-pre-wrap text-center text-[46px] font-extrabold leading-[0.9em] tracking-[-0.02em] text-ink tb:text-[120px] dt:text-[174px]">
            <WordReveal text="SOFTWARE DEVELOPER" blur={2} />
          </h1>
        </div>
        {/* bottom text row */}
        <div className="absolute bottom-5 left-[30px] right-[30px] z-[1] flex items-end justify-between dt:left-0 dt:right-0">
          <a
            href="/Maruf_Khan_Resume.pdf"
            download
            className="inline-flex items-center gap-2 text-[13px] font-medium border border-ink rounded-full px-4 py-2 hover:bg-ink hover:text-cream transition-colors duration-300"
          >
            Download Resume
          </a>
          <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink">
            <WordReveal text="/BUILDING SINCE 2022" blur={6} />
          </p>
        </div>
      </div>
    </section>
  );
}

function BioSection() {
  return (
    <section
      id="bio-section"
      className="relative z-[1] flex w-full justify-center pt-[100px] dt:h-screen dt:items-end dt:pt-0"
    >
      <div className="flex w-full max-w-[1180px] flex-1 flex-col items-start gap-10 px-5 pb-0 tb:max-w-[900px] tb:flex-row tb:items-end tb:justify-between tb:px-[30px] dt:max-w-[1180px] dt:px-0 dt:pb-5">
        <div className="flex w-full flex-col gap-[100px] self-auto tb:w-auto tb:max-w-[300px] tb:flex-1 tb:gap-[260px] tb:self-stretch">
          <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
            <WordReveal text="Hey!" />
          </h2>
          <p className="whitespace-pre-wrap text-[22px] font-semibold leading-[1.4em] tracking-[-0.04em] text-ink">
            I&apos;m Maruf, a React Native &amp; MERN Stack developer based in
            India, building production mobile apps used by thousands.
          </p>
        </div>
        <div className="flex w-full flex-col items-start justify-end gap-5 tb:w-auto tb:max-w-[360px] tb:flex-1 tb:self-stretch">
          <Appear blur={6}>
            <div className="flex flex-col gap-5">
              <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink">
                React Native and MERN Stack developer with hands-on production
                experience building large-scale mobile apps used by thousands.
                Currently contracted via CNEL India to Kittyhawk (US) — a social
                networking platform for pilots.
              </p>
              <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink">
                Specialized in performance optimization, API efficiency, MobX
                state management, and cross-platform mobile development using
                React Native CLI.
              </p>
            </div>
          </Appear>
          <ArrowLink label="Get in Touch" href="#contact" />
        </div>
      </div>
    </section>
  );
}

// "Hero & Bio Sections" wrapper: the sticky avatar layer spans both sections on
// desktop (200vh) and only the hero elsewhere; sections render above it.
export function HeroBio() {
  return (
    <div className="relative w-full">
      <StickyAvatar />
      <HeroSection />
      <BioSection />
    </div>
  );
}
