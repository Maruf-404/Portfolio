import { Appear, WordReveal } from "@/components/Appear";
import { PillLink } from "@/components/PillLink";
import type { NavLink } from "@/types/content";

const QUICK_LINKS: NavLink[] = [
  { label: "Home", href: "#hero-section" },
  { label: "About Me", href: "#bio-section" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="relative flex w-full justify-center overflow-hidden bg-ink pb-[120px] pt-20 tb:pb-[180px] tb:pt-[100px] dt:pb-[200px] dt:pt-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col items-start gap-[60px] px-5 tb:px-[30px] dt:flex-row dt:items-end dt:justify-between dt:gap-0 dt:px-0">
        <h2 className="whitespace-pre-wrap text-[48px] font-semibold leading-[1em] tracking-[-0.02em] text-cream tb:text-[58px] dt:text-[68px]">
          <WordReveal text="Building apps" />
          {"\n"}
          <WordReveal text="that scale to thousands." />
        </h2>
        <div className="flex w-full flex-col justify-between gap-[60px] max-[809px]:gap-[60px] tb:flex-row tb:gap-0 dt:max-w-[720px] dt:flex-1">
          <div className="flex w-full flex-col gap-5 tb:max-w-[300px] tb:flex-1">
            <h4 className="text-[24px] font-medium leading-[1.2em] text-cream dt:text-[26px]">
              <WordReveal text="/Quick links" />
            </h4>
            <div className="flex w-full flex-wrap gap-[10px]">
              {QUICK_LINKS.map((link, i) => (
                <Appear key={link.label} delay={i * 0.05} blur={0}>
                  <PillLink label={link.label} href={link.href} />
                </Appear>
              ))}
            </div>
          </div>
          <div className="flex w-full flex-col gap-5 tb:max-w-[300px] tb:flex-1">
            <h4 className="text-[24px] font-medium leading-[1.2em] text-cream dt:text-[26px]">
              <WordReveal text="/Contact" />
            </h4>
            <Appear blur={0}>
              <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-cream">
                <a href="mailto:marufkhan.professional@gmail.com" target="_blank" rel="noopener" className="hover:underline">
                  marufkhan.professional@gmail.com
                </a>
              </p>
            </Appear>
          </div>
        </div>
      </div>
      {/* Giant MAJD watermark — fit-text via svg foreignObject, cropped by footer overflow */}
      <Appear
        blur={0}
        className="absolute bottom-[-90px] left-1/2 z-[1] w-[94%] max-w-[1200px] -translate-x-1/2 tb:bottom-[-110px] dt:bottom-[-140px]"
      >
        <svg viewBox="0 0 1200 375" className="block w-full">
          <foreignObject width="100%" height="100%">
            <p className="text-center font-bold leading-[0.9em] tracking-[-0.02em] text-cream-10 [font-size:330px]">
              MARUF
            </p>
          </foreignObject>
        </svg>
      </Appear>
    </footer>
  );
}
