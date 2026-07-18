import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/icons";

interface ArrowButtonProps {
  /** ink = dark border/arrow on cream bg; cream = light border/arrow on dark bg */
  variant?: "ink" | "cream";
  className?: string;
}

// 28px bordered arrow button (Framer "Arrow Button"): 1px border, radius 8px,
// a circular fill grows from the bottom-left corner on hover while the arrow
// rolls out through the top-right and its counterpart rolls in from bottom-left.
// Hover is driven by a `group/roll` ancestor (shared with the label's rolling text).
export function ArrowButton({ variant = "ink", className }: ArrowButtonProps) {
  const isInk = variant === "ink";
  const ease = "transition-all duration-500 ease-[cubic-bezier(0.68,-0.05,0.32,1.05)]";
  return (
    <span
      className={cn(
        "relative flex size-7 items-center justify-center overflow-hidden rounded-[8px] border",
        isInk ? "border-ink" : "border-cream",
        className
      )}
    >
      {/* hover fill */}
      <span
        className={cn(
          "absolute -bottom-1 -left-1 z-0 size-px rounded-full group-hover/roll:size-[35px]",
          ease,
          isInk ? "bg-ink" : "bg-cream"
        )}
      />
      {/* default arrow — exits top-right on hover */}
      <ArrowRightIcon
        className={cn(
          "absolute left-1/2 top-1/2 z-[1] size-5 -translate-x-1/2 -translate-y-1/2 -rotate-45",
          "group-hover/roll:left-[calc(100%+17px)] group-hover/roll:top-[-17px]",
          ease,
          isInk ? "text-ink" : "text-cream"
        )}
      />
      {/* counterpart arrow — waits bottom-left, slides to center on hover */}
      <ArrowRightIcon
        className={cn(
          "absolute left-[-17px] top-[calc(100%+17px)] z-[1] size-5 -translate-x-1/2 -translate-y-1/2 -rotate-45",
          "group-hover/roll:left-1/2 group-hover/roll:top-1/2",
          ease,
          isInk ? "text-cream" : "text-ink"
        )}
      />
    </span>
  );
}

interface ArrowLinkProps {
  label: string;
  href: string;
  variant?: "ink" | "cream";
  className?: string;
  external?: boolean;
}

// "Get Started ↗" / "View All Work ↗" pattern: 18px label + ArrowButton, gap 10px.
export function ArrowLink({ label, href, variant = "ink", className, external }: ArrowLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={cn(
        "group/roll flex w-min items-center gap-[10px] whitespace-pre text-[18px] font-normal leading-[1.4em] tracking-[-0.04em]",
        variant === "ink" ? "text-ink" : "text-cream",
        className
      )}
    >
      {label}
      <ArrowButton variant={variant} />
    </a>
  );
}
