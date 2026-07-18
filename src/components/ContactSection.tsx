"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Appear, WordReveal } from "@/components/Appear";
import { RollingText } from "@/components/RollingText";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";

// Formspree endpoint — replace FORMSPREE_ID with your form ID from formspree.io.
// Submissions are forwarded to marufkhan.professional@gmail.com.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaygewnw";

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  { label: "GitHub", href: "https://github.com/Maruf-404", icon: <GitHubIcon className="size-5" /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maruf-khan-dev/", icon: <LinkedInIcon className="size-5" /> },
  { label: "Email", href: "mailto:marufkhan.professional@gmail.com", icon: <MailIcon className="size-5" /> },
  { label: "Phone", href: "tel:+916376784375", icon: <PhoneIcon className="size-5" /> },
];

// 40px square social button with vertical rolling icon swap on hover.
function SocialButton({ label, href, icon, delay }: { label: string; href: string; icon: ReactNode; delay: number }) {
  const ease = "transition-all duration-500 ease-[cubic-bezier(0.68,-0.05,0.32,1.05)]";
  return (
    <Appear delay={delay} blur={0}>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        aria-label={label}
        className="group relative flex size-10 items-center justify-center overflow-hidden rounded-[8px] bg-black-10 text-ink"
      >
        <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${ease} group-hover:top-[-20px]`}>
          {icon}
        </span>
        <span className={`absolute bottom-[-30px] left-1/2 -translate-x-1/2 ${ease} group-hover:bottom-1/2 group-hover:translate-y-1/2`}>
          {icon}
        </span>
      </a>
    </Appear>
  );
}

const inputClasses =
  "w-full rounded-[12px] border border-cream-30 bg-transparent px-3 text-[16px] font-normal leading-[1.2em] text-cream placeholder:text-cream-50 outline-none transition-[border-color] duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] focus:border-cream";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="flex w-full items-center justify-center py-20 tb:py-[100px] dt:py-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col items-start gap-10 px-5 tb:max-w-[900px] tb:flex-row tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        <div className="flex w-full flex-col items-start justify-start gap-[30px] tb:flex-1 tb:justify-between tb:gap-0 tb:self-stretch">
          <div className="flex w-full flex-col gap-[10px]">
            <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
              <WordReveal text="Let’s work together." />
            </h2>
            <p className="max-w-[460px] text-[18px] leading-[1.4em] tracking-[-0.04em] text-ink">
              <WordReveal text="Have a role, project, or idea in mind? Drop me a message and I'll get back to you soon." blur={6} stagger={0.02} />
            </p>
          </div>
          <div className="flex items-center gap-4">
            {SOCIALS.map((social, i) => (
              <SocialButton key={social.label} {...social} delay={i * 0.06} />
            ))}
          </div>
        </div>
        <Appear blur={0} className="w-full tb:max-w-[500px] tb:flex-1">
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5 rounded-[16px] bg-ink p-4">
            <label className="flex w-full flex-col gap-2">
              <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">Name</p>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className={`h-11 ${inputClasses}`}
              />
            </label>
            <label className="flex w-full flex-col gap-2">
              <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">Email</p>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className={`h-11 ${inputClasses}`}
              />
            </label>
            <label className="flex w-full flex-col gap-2">
              <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">Your Project</p>
              <textarea
                name="project"
                required
                placeholder="Tell us about your project"
                className={`min-h-[140px] resize-y py-3 ${inputClasses}`}
              />
            </label>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group/roll flex h-11 w-full cursor-pointer items-center justify-center rounded-[8px] bg-cream text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RollingText
                text={status === "submitting" ? "Sending…" : "Submit"}
                className="text-[16px] font-medium tracking-[-0.02em]"
              />
            </button>
            {status === "success" && (
              <p className="text-[14px] leading-[1.4em] tracking-[-0.02em] text-cream">
                Thanks! Your message has been sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-[14px] leading-[1.4em] tracking-[-0.02em] text-accent-pink">
                Something went wrong. Please email me directly at
                marufkhan.professional@gmail.com.
              </p>
            )}
          </form>
        </Appear>
      </div>
    </section>
  );
}
