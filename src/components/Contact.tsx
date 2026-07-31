export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 px-6 py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4">
        <h2 className="text-sm font-medium uppercase tracking-widest text-indigo-400">
          Contact
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-zinc-400">
          Interested in working together, or just want to say hello? Reach out
          — replace this email with your own.
        </p>
        <a
          href="mailto:you@example.com"
          className="rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
        >
          you@example.com
        </a>
      </div>
    </section>
  );
}
