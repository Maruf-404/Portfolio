import { Appear, WordReveal } from "@/components/Appear";

const SKILLS = [
  { name: "React Native", icon: "react" },
  { name: "Android Studio", icon: "androidstudio" },
  { name: "React", icon: "react" },
  { name: "Redux", icon: "redux" },
  { name: "JavaScript", icon: "js" },
  { name: "HTML5", icon: "html" },
  { name: "CSS3", icon: "css" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Material UI", icon: "materialui" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express", icon: "express" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Firebase", icon: "firebase" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Postman", icon: "postman" },
  { name: "Vite", icon: "vite" },
  { name: "AWS", icon: "aws" },
];

export function SkillsSection() {
  return (
    <section id="skills" className="flex w-full items-center justify-center pt-20 tb:pt-[100px] dt:pt-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col gap-10 px-5 tb:max-w-[900px] tb:gap-[60px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        <div className="flex flex-col gap-3">
          <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
            <WordReveal text="Skills" />
          </h2>
          <Appear delay={0.2} blur={6}>
            <p className="text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink-50">
              Technologies I work with in production
            </p>
          </Appear>
        </div>
        <div className="grid grid-cols-3 gap-4 tb:grid-cols-4 dt:grid-cols-6">
          {SKILLS.map((skill, i) => (
            <Appear key={skill.name} delay={i * 0.04} blur={0}>
              <div className="flex flex-col items-center gap-3 rounded-[16px] border border-black-10 p-5 transition-colors duration-300 hover:bg-black-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://skillicons.dev/icons?i=${skill.icon}&theme=light`}
                  alt={skill.name}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="size-10"
                />
                <p className="text-center text-[14px] font-medium leading-[1.2em] text-ink">
                  {skill.name}
                </p>
              </div>
            </Appear>
          ))}
        </div>
      </div>
    </section>
  );
}
