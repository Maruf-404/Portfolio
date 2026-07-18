"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PillLink } from "@/components/PillLink";
import type { NavLink } from "@/types/content";

const LINKS: NavLink[] = [
  { label: "About Me", href: "#bio-section" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Fixed black pill nav, top-center. Hovering the "..." button expands the pill
// downward into a panel of cream pill links; clicking the ✕ closes it.
export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed left-5 right-5 top-[30px] z-10 flex justify-center max-[809px]:left-5 max-[809px]:right-5">
      <nav
        className="w-[320px] overflow-hidden rounded-[20px] bg-ink max-[809px]:w-full"
        aria-label="Main"
      >
        <div className={cn("flex flex-col px-4 pt-3", open ? "pb-5" : "pb-3")}>
          <div className="flex w-full items-center justify-between">
            <p className="text-[22px] font-semibold leading-[1.4em] tracking-[-0.04em] text-cream">
              <a href="#hero-section">Maruf</a>
            </p>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onMouseEnter={() => setOpen(true)}
              onClick={() => setOpen(!open)}
              className="relative flex h-9 w-11 items-center justify-center rounded-[8px] bg-cream transition-colors hover:bg-white"
            >
              {/* three dots that morph into an X */}
              <span
                className={cn(
                  "absolute size-1 rounded-full bg-ink transition-all duration-300",
                  open
                    ? "h-[18px] w-[2px] rotate-45 rounded-[371px]"
                    : "-translate-x-[7px]"
                )}
              />
              <span
                className={cn(
                  "absolute size-1 rounded-full bg-ink transition-all duration-300",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute size-1 rounded-full bg-ink transition-all duration-300",
                  open
                    ? "h-[18px] w-[2px] -rotate-45 rounded-[371px]"
                    : "translate-x-[7px]"
                )}
              />
            </button>
          </div>
          {/* expanding links panel */}
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)]",
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <ul className="flex flex-col gap-[10px] pt-5">
                {LINKS.map((link) => (
                  <li key={link.label}>
                    <PillLink
                      label={link.label}
                      href={link.href}
                      className={cn(!open && "pointer-events-none")}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
