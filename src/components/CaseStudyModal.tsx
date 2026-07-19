"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AndroidLogo,
  AppleLogo,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  X,
} from "@phosphor-icons/react";
import { EASE_PRECISE } from "@/lib/motion";
import PhoneFrame from "./PhoneFrame";
import type { ProjectWithAliases } from "@/lib/projects";

// Case-study lightbox — redesigned to match the site's cream/ink theme.
// Screenshots step through one at a time via prev/next arrows (no scrollbar);
// the onboarding/first screen (screenshots[0]) leads the gallery.
// Closes on Escape, backdrop click, or the close button. Arrow keys step the gallery.
// Locks body scroll while open; restores focus to the trigger on close.
export default function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectWithAliases | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(0);
  // Screens shown per gallery page — responsive: 2 on mobile, 4 from tablet up
  // (matches the `tb` 810px breakpoint) so phones never get cramped/clipped.
  const [perPage, setPerPage] = useState(4);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<Element | null>(null);

  // Client-only mount guard for the portal (SSR has no document.body).
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 810px)");
    const sync = () => setPerPage(mq.matches ? 4 : 2);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Gallery leads with the onboarding/first screen (screenshots[0]), in order.
  const gallery = project ? (project.screenshots || []).filter(Boolean) : [];
  const count = gallery.length;
  const pageCount = Math.max(1, Math.ceil(count / perPage));

  // Reset to the first page (onboarding leads) when a new project opens — derived
  // during render (React's recommended alternative to a reset effect).
  const lastProjectId = useRef<string | null>(null);
  if (project?.id !== lastProjectId.current) {
    lastProjectId.current = project?.id ?? null;
    if (page !== 0) setPage(0);
    if (dir !== 0) setDir(0);
  }

  // Keep the current page in range if perPage shrinks (e.g. resize to mobile).
  const safePage = Math.min(page, pageCount - 1);
  if (safePage !== page) setPage(safePage);

  const go = useCallback(
    (delta: number) => {
      if (pageCount < 2) return;
      setDir(delta);
      setPage((p) => (p + delta + pageCount) % pageCount);
    },
    [pageCount]
  );

  const pageItems = gallery.slice(safePage * perPage, safePage * perPage + perPage);

  useEffect(() => {
    if (!project) return;
    prevFocus.current = document.activeElement;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    // Lock page scroll. The site uses Lenis smooth scroll, which drives scrolling
    // itself — `overflow: hidden` on <body> alone doesn't stop it — so pause Lenis too.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    const id = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      cancelAnimationFrame(id);
      if (prevFocus.current instanceof HTMLElement) prevFocus.current.focus();
    };
  }, [project, onClose, go]);

  if (!mounted) return null;

  const slideVariants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d > 0 ? 40 : -40 }),
    center: reduce ? { opacity: 1 } : { opacity: 1, x: 0 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d > 0 ? -40 : 40 }),
  };

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_PRECISE }}
        >
          {/* backdrop — ink wash matching the site's dark-on-cream contrast */}
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* panel — cream surface, site theme */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-black-10 bg-cream shadow-[0_28px_80px_-24px_rgba(17,17,17,0.35)]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: EASE_PRECISE }}
          >
            {/* film-grain overlay to match the rest of the site */}
            <div className="noise-overlay z-0" aria-hidden="true" />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-cream/80 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>

            {/* data-lenis-prevent: Lenis hijacks wheel events even while stopped,
                which makes this nested scroller wheel-dead without it */}
            <div
              data-lenis-prevent
              className="themed-scrollbar relative z-10 flex min-h-0 flex-col overflow-y-auto p-5 sm:p-6 md:p-8"
            >
              {/* header */}
              {project.sector && (
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-50">
                  {project.sector}
                </span>
              )}
              <h2
                id="case-study-title"
                className="mt-2 text-[32px] font-semibold leading-[1.05em] tracking-[-0.02em] text-ink md:text-[40px]"
              >
                {project.name}
              </h2>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed tracking-[-0.02em] text-ink-50">
                {project.tagline}
              </p>

              {/* screenshot gallery — a row of phones per page (2 on mobile, 4 on
                  tablet+), arrow-paged so nothing gets cramped or clipped */}
              {count > 0 && (
                <div className="mt-6">
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    {/* prev arrow */}
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      disabled={pageCount < 2}
                      aria-label="Previous screens"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink transition-colors hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink"
                    >
                      <CaretLeft size={16} weight="bold" aria-hidden="true" />
                    </button>

                    {/* stage — one page (row of phones) at a time */}
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <AnimatePresence initial={false} custom={dir} mode="popLayout">
                        <motion.div
                          key={safePage}
                          custom={dir}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3, ease: EASE_PRECISE }}
                          className="flex justify-center gap-3 px-1.5 sm:gap-4"
                        >
                          {pageItems.map((src, i) => {
                            const n = safePage * perPage + i + 1;
                            return (
                              <div key={src} className="w-28 min-w-0 sm:w-33 sm:shrink-0">
                                <PhoneFrame
                                  src={src}
                                  alt={`${project.name} screenshot ${n} of ${count}`}
                                  eager
                                />
                              </div>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* next arrow */}
                    <button
                      type="button"
                      onClick={() => go(1)}
                      disabled={pageCount < 2}
                      aria-label="Next screens"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink transition-colors hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink"
                    >
                      <CaretRight size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>

                  {/* page indicators */}
                  {pageCount > 1 && (
                    <div className="mt-5 flex items-center justify-center gap-2">
                      {Array.from({ length: pageCount }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setDir(i > safePage ? 1 : -1);
                            setPage(i);
                          }}
                          aria-label={`Go to page ${i + 1}`}
                          aria-current={i === safePage}
                          className={
                            "h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink " +
                            (i === safePage ? "w-6 bg-ink" : "w-2 bg-ink/20 hover:bg-ink/40")
                          }
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* tech stack — theme-consistent pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-ink/15 bg-ink/4 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>

            </div>

            {/* CTAs — pinned footer below the scroll area so the buttons are
                always visible; each renders only when its URL is set
                (placeholder "#" links are omitted) */}
            {(project.appStoreUrl ||
              project.playStoreUrl ||
              (project.link && project.link !== "#")) && (
              <div className="relative z-10 shrink-0 border-t border-black-10 px-5 py-4 sm:px-6 md:px-8 md:py-5">
                <div className="flex flex-wrap items-center gap-3">
                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink bg-ink px-5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-cream hover:text-ink active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <AppleLogo size={18} weight="fill" aria-hidden="true" />
                      App Store
                    </a>
                  )}
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink bg-ink px-5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-cream hover:text-ink active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <AndroidLogo size={18} weight="fill" aria-hidden="true" />
                      Play Store
                    </a>
                  )}
                  {project.link && project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink bg-ink px-5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-cream hover:text-ink active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      Website <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
