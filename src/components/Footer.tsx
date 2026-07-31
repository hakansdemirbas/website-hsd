export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>&copy; {year} Your Name. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="transition-colors hover:text-zinc-200">
            GitHub
          </a>
          <a href="#" className="transition-colors hover:text-zinc-200">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
