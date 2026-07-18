"use client";

import Image from "next/image";
import { WordReveal } from "@/components/Appear";
import { useAppear } from "@/hooks/useAppear";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/content";

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Templyo completely changed how I approach building sites in Framer. The templates are not just beautiful, they’re actually structured in a way that makes scaling so much easier.",
    authorName: "Yakoub Kashmiri",
    authorRole: "Marketing Director",
    authorImage: "/images/author-1.jpg",
    logoImage: "/images/logo-1.png",
  },
  {
    quote:
      "I’ve tried dozens of Framer templates, but Templyo stands out. Everything feels intentional, from the layout to the smallest interactions.",
    authorName: "Daniel K.",
    authorRole: "Indie Maker",
    authorImage: "/images/author-2.jpg",
    logoImage: "/images/logo-2.png",
  },
  {
    quote:
      "Templyo saved me weeks of work. I was able to launch my landing page in a day, and it still looks fully custom.",
    authorName: "Mark M.",
    authorRole: "Startup Founder",
    authorImage: "/images/author-3.jpg",
    logoImage: "/images/logo-3.png",
  },
  {
    quote:
      "The quality is insane. Clean structure, smooth animations, and super easy to customize. It feels like a premium product from start to finish.",
    authorName: "Omar H.",
    authorRole: "Frontend Developer",
    authorImage: "/images/author-4.jpg",
    logoImage: "/images/logo-4.png",
  },
];

// 3D flip card: renders logo-side (back) until it enters the viewport, then
// flips to the quote side; hovering flips it back to the logo.
function FlipCard({ testimonial, delay }: { testimonial: Testimonial; delay: number }) {
  const { ref, shown } = useAppear<HTMLDivElement>(0.35);

  return (
    <div
      ref={ref}
      className="group relative h-[340px] w-full [perspective:1200px]"
      style={{ transitionDelay: `${delay}s` }}
    >
      {/* Front face — quote + author */}
      <div
        className={cn(
          "absolute inset-0 z-[1] flex flex-col justify-between rounded-[20px] bg-ink p-5 backface-hidden",
          "transition-transform duration-700 ease-[cubic-bezier(0.3,0.9,0.4,1)]",
          shown
            ? "[transform:perspective(1200px)_rotateY(0deg)] group-hover:[transform:perspective(1200px)_rotateY(-180deg)]"
            : "[transform:perspective(1200px)_rotateY(-180deg)]"
        )}
        style={{ transitionDelay: `${delay}s` }}
      >
        <p className="w-full whitespace-pre-wrap text-[18px] leading-[1.4em] tracking-[-0.04em] text-cream">
          {testimonial.quote}
        </p>
        <div className="flex w-full items-center gap-2">
          <div className="relative size-[50px] overflow-hidden rounded-full">
            <Image
              src={testimonial.authorImage}
              alt={testimonial.authorName}
              fill
              sizes="50px"
              className="object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start">
            <p className="whitespace-pre text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">
              {testimonial.authorName}
            </p>
            <p className="whitespace-pre text-[16px] font-light leading-[1.4em] tracking-[-0.04em] text-cream">
              {testimonial.authorRole}
            </p>
          </div>
        </div>
      </div>
      {/* Back face — logo */}
      <div
        className={cn(
          "absolute inset-0 z-[1] flex items-center justify-center rounded-[20px] bg-ink backface-hidden",
          "transition-transform duration-700 ease-[cubic-bezier(0.3,0.9,0.4,1)]",
          shown
            ? "[transform:perspective(1200px)_rotateY(180deg)] group-hover:[transform:perspective(1200px)_rotateY(0deg)]"
            : "[transform:perspective(1200px)_rotateY(0deg)]"
        )}
        style={{ transitionDelay: `${delay}s` }}
      >
        <div className="relative size-[60px]">
          <Image
            src={testimonial.logoImage}
            alt=""
            fill
            sizes="60px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="flex w-full items-center justify-center pt-20 tb:pt-[100px] dt:pt-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col gap-10 px-5 tb:max-w-[900px] tb:gap-[60px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
          <WordReveal text="Testimonials" />
        </h2>
        <div className="grid w-full grid-cols-1 gap-4 tb:grid-cols-2 dt:grid-cols-4">
          {TESTIMONIALS.map((testimonial, i) => (
            <FlipCard key={testimonial.authorName} testimonial={testimonial} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
