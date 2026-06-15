import FadeIn from "@/components/FadeIn";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-violet-950/40 to-zinc-950 px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-violet-400">
            Portfolio
          </p>
        </FadeIn>
        <FadeIn delay={100}>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Building thoughtful{" "}
            <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">
              digital experiences
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            I&apos;m a front-end developer focused on clean interfaces, accessible
            design, and fast web apps. Explore my work below or get in touch.
          </p>
        </FadeIn>
        <FadeIn delay={300}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500 hover:shadow-violet-500/40"
            >
              View projects
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-violet-500/40 px-6 py-3 text-sm font-semibold text-violet-200 transition-colors hover:border-violet-400 hover:bg-violet-500/10"
            >
              Contact me
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
