import FadeIn from "@/components/FadeIn";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-widest text-violet-400">
              About
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
              Hi, I&apos;m Alex
            </h1>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-8 space-y-6 text-lg leading-8 text-zinc-400">
              <p>
                I&apos;m a front-end developer with a background in design. I love
                turning complex problems into simple, beautiful interfaces that
                people enjoy using every day.
              </p>
              <p>
                Over the past five years I&apos;ve worked with startups and
                agencies to ship marketing sites, SaaS dashboards, and mobile-first
                web apps. I care deeply about performance, accessibility, and
                maintainable code.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring coffee
                shops, sketching UI ideas, or contributing to open-source projects.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <Link
              href="/#contact"
              className="mt-10 inline-block rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500"
            >
              Work with me
            </Link>
          </FadeIn>
        </div>
      </main>
      <Footer />
    </>
  );
}
