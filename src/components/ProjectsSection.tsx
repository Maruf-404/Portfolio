"use client";

import { useState } from "react";
import { WordReveal } from "@/components/Appear";
import ProjectPhone from "@/components/ProjectPhone";
import CaseStudyModal from "@/components/CaseStudyModal";
import { PROJECTS } from "@/lib/projects";
import type { ProjectWithAliases } from "@/lib/projects";

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectWithAliases | null>(null);

  return (
    <>
      <section id="projects" className="w-full overflow-hidden pt-20 tb:pt-[100px] dt:pt-[120px]">
        {/* Heading — constrained to section max-width */}
        <div className="mx-auto flex w-full max-w-[1180px] flex-col px-5 tb:max-w-[900px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
          <h2 className="w-full max-w-[320px] whitespace-pre-wrap text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:max-w-[460px] tb:text-[62px] dt:text-[76px]">
            <WordReveal text="Projects" />
          </h2>
        </div>

        {/* Phone grid — 2-up on mobile/tablet, single centered row of 4 on desktop */}
        <div className="mt-10 overflow-hidden tb:mt-[60px]">
          <div className="mx-auto grid max-w-105 grid-cols-2 justify-items-center gap-x-6 gap-y-10 px-5 tb:max-w-140 tb:gap-x-8 dt:flex dt:max-w-[1180px] dt:justify-center dt:gap-8 dt:px-0">
            {PROJECTS.map((project, i) => (
              <div
                key={project.id}
                className="w-full max-w-52.5 dt:w-52.5 dt:shrink-0"
              >
                <ProjectPhone
                  project={project}
                  onOpen={setActiveProject}
                  eager={i < 2}
                />
                <div className="mt-4 flex flex-col gap-[3px]">
                  <h3 className="text-[22px] font-medium leading-[1.2em] tracking-[-0.02em] text-ink">
                    {project.name}
                  </h3>
                  <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-ink-50">
                    {project.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}
