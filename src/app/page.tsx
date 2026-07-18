import { ContactSection } from "@/components/ContactSection";
import { HeroBio } from "@/components/HeroBio";
import { LenisProvider } from "@/components/LenisProvider";
import { Navigation } from "@/components/Navigation";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { SiteFooter } from "@/components/SiteFooter";

// Currently disabled sections — re-enable by importing and rendering them:
//   import { TestimonialsSection } from "@/components/TestimonialsSection";
//   import { ThoughtsSection } from "@/components/ThoughtsSection";
//   import { QuoteSection } from "@/components/QuoteSection";

export default function Home() {
  return (
    <div className="relative w-full">
      <LenisProvider />
      <Navigation />
      <main className="w-full">
        <HeroBio />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      {/* full-page film grain, above content (matches original's page-length overlay) */}
      <div className="noise-overlay z-[50]" aria-hidden />
    </div>
  );
}
