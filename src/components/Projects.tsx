import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          Projects
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-white/25"
            >
              <h3 className="font-semibold text-zinc-50 group-hover:text-indigo-300">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
