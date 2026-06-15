import FadeIn from "@/components/FadeIn";

const projects = [
  {
    title: "Taskflow",
    description:
      "A minimalist task manager with drag-and-drop boards and real-time sync.",
    tags: ["React", "TypeScript", "Firebase"],
  },
  {
    title: "Brewfinder",
    description:
      "Coffee shop discovery app with maps, reviews, and personalized recommendations.",
    tags: ["Next.js", "Tailwind", "Mapbox"],
  },
  {
    title: "Studio Ledger",
    description:
      "Freelance invoicing dashboard with expense tracking and client portals.",
    tags: ["Node.js", "PostgreSQL", "Stripe"],
  },
  {
    title: "Pulse Health",
    description:
      "Wellness tracker with habit streaks, mood logging, and weekly insights.",
    tags: ["React Native", "GraphQL", "AWS"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Selected projects
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              A few recent builds that highlight my approach to design, performance,
              and developer experience.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <FadeIn key={project.title} delay={index * 100}>
              <article className="h-full rounded-2xl border border-violet-500/20 bg-zinc-900/60 p-6 shadow-lg shadow-violet-950/50 transition-all hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-violet-900/40">
                <h3 className="text-xl font-semibold text-violet-100">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
