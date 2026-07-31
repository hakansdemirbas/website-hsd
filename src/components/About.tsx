const skills = [
  "TypeScript",
  "React / Next.js",
  "Node.js",
  "Python",
  "SQL",
  "System Design",
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto grid max-w-5xl gap-12 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-indigo-400">
            About
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-400">
            Replace this paragraph with a short bio: your background, what
            you&apos;re focused on right now, and what kind of work excites
            you. Keep it to a few sentences.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-medium uppercase tracking-widest text-indigo-400">
            Skills
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
