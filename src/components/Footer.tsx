export default function Footer() {
  return (
    <footer className="border-t border-violet-500/20 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Alex Rivera. Built with Next.js.</p>
        <p className="text-violet-400/80">
          Available for freelance and full-time opportunities.
        </p>
      </div>
    </footer>
  );
}
