"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { SPRING_SOFT, EASE_PRECISE } from "@/lib/motion";
import PhoneFrame from "./PhoneFrame";
import type { ProjectWithAliases } from "@/lib/projects";

// Clickable floating phone with a light cursor-driven tilt + subtle scale on hover.
// Ported from Maruf portfolio ProjectPhone.jsx.
const MAX_TILT = 6; // degrees

interface ProjectPhoneProps {
  project: ProjectWithAliases;
  onOpen: (project: ProjectWithAliases) => void;
  eager?: boolean;
}

export default function ProjectPhone({ project, onOpen, eager = false }: ProjectPhoneProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]), SPRING_SOFT);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]), SPRING_SOFT);

  function handleMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function handleLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-label={`View case study: ${project.name}`}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={reduce ? undefined : { scale: 1.025 }}
      whileTap={reduce ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.3, ease: EASE_PRECISE }}
      className="group block w-full cursor-pointer rounded-[2rem] [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00e599]"
    >
      <PhoneFrame src={project.coverScreenshot} alt={`${project.name} app preview`} eager={eager} />
    </motion.button>
  );
}
