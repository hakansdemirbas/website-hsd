export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.25),transparent_60%)]"
      />
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6">
        <p className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          Software Engineer
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
          Building thoughtful, well-crafted software.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-zinc-400">
          Hi, I&apos;m Your Name. I design and build products end to end, from
          architecture to interface. This is a starting point for my portfolio
          — replace this text with your own story.
        </p>
        <div className="flex gap-4 pt-2">
          <a
            href="#projects"
            className="rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
