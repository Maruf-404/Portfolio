import { cn } from "@/lib/utils";
import { RollingText } from "@/components/RollingText";

interface PillLinkProps {
  label: string;
  href: string;
  className?: string;
}

// Cream pill button with rolling-text hover (nav links, footer quick links).
// 16px/500, letter-spacing -0.02em, padding 8x16, radius 8px.
export function PillLink({ label, href, className }: PillLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "group/roll block w-min rounded-[8px] bg-cream px-4 py-2 text-ink",
        className
      )}
    >
      <RollingText text={label} className="text-[16px] font-medium tracking-[-0.02em]" />
    </a>
  );
}
