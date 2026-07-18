import Image from "next/image";
import { Appear, WordReveal } from "@/components/Appear";
import { ArrowLink } from "@/components/ArrowButton";
import type { BlogPost } from "@/types/content";

const POSTS: BlogPost[] = [
  {
    date: "May 5, 2025",
    title: "Building Trust Through Clear Design",
    description: "How thoughtful visual choices create a stronger sense of reliability for modern brands.",
    image: "/images/blog-1.png",
    href: "#",
  },
  {
    date: "Jun 16, 2025",
    title: "The Role of Art Direction in Branding",
    description: "Why visual direction helps brands create emotion and a distinct point of view.",
    image: "/images/blog-2.png",
    href: "#",
  },
  {
    date: "Jun 16, 2025",
    title: "How Creative Teams Build Brand Systems",
    description: "A look at the workflows that keep branding consistent across every touchpoint.",
    image: "/images/blog-3.png",
    href: "#",
  },
];

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={post.href}
      className="group relative flex h-[460px] w-full flex-col justify-end gap-4 overflow-hidden rounded-[20px] p-5"
    >
      <Image
        src={post.image}
        alt={post.title}
        fill
        sizes="(min-width: 1280px) 382px, (min-width: 810px) 412px, 100vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:scale-[1.04]"
      />
      {/* bottom gradient overlay */}
      <div className="absolute inset-x-0 bottom-0 h-[70%] rounded-b-[20px] bg-gradient-to-b from-[rgba(84,84,84,0)] to-black" />
      <div className="relative flex w-full flex-col gap-[10px] overflow-hidden">
        <div className="flex w-full flex-col gap-[5px]">
          <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">{post.date}</p>
          <h3 className="text-balance text-[28px] font-medium leading-[1.2em] tracking-[-0.02em] text-cream tb:text-[30px] dt:text-[32px]">
            {post.title}
          </h3>
        </div>
        <p className="text-[16px] leading-[1.4em] tracking-[-0.04em] text-cream">
          {post.description}
        </p>
      </div>
    </a>
  );
}

function AllPostsCard() {
  return (
    <div className="flex min-h-[460px] w-full flex-col items-start justify-between rounded-[16px] bg-ink p-6">
      <p className="w-full text-[40px] leading-[1.2em] tracking-[-0.02em] text-cream tb:text-[42px] dt:text-[44px]">
        <WordReveal text="See how we shape brands with clarity and craft— explore our blog" stagger={0.03} />
      </p>
      <ArrowLink label="View All Work" href="#" variant="cream" />
    </div>
  );
}

export function ThoughtsSection() {
  return (
    <section className="flex w-full items-center justify-center pt-20 tb:pt-[100px] dt:pt-[120px]">
      <div className="flex w-full max-w-[1180px] flex-col gap-10 px-5 tb:max-w-[900px] tb:gap-[60px] tb:px-[30px] dt:max-w-[1180px] dt:px-0">
        <h2 className="text-[46px] font-semibold leading-[1em] tracking-[-0.02em] text-ink tb:text-[62px] dt:text-[76px]">
          <WordReveal text="Thoughts" />
        </h2>
        <div className="grid w-full grid-cols-1 gap-4 tb:grid-cols-2 dt:grid-cols-3">
          {/* Cards 1 & 2 — visible at all breakpoints */}
          {POSTS.slice(0, 2).map((post, i) => (
            <Appear key={post.title} delay={i * 0.08} blur={0}>
              <BlogCard post={post} />
            </Appear>
          ))}
          {/* Card 3 — tablet only (hidden on phone & desktop) */}
          <Appear delay={0.16} blur={0} className="hidden tb:block dt:hidden">
            <BlogCard post={POSTS[2]} />
          </Appear>
          <Appear delay={0.16} blur={0}>
            <AllPostsCard />
          </Appear>
        </div>
      </div>
    </section>
  );
}
