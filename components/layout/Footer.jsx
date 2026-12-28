export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="mx-auto max-w-[1160px] px-[clamp(20px,5vw,56px)] py-8">
        <p className="text-meta">
          Tushar Salampuria · 2026 · Built with Next.js ·{" "}
          <a
            href="https://github.com/t-s-8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ember underline underline-offset-4 hover:text-ember-2 transition-colors duration-[160ms]"
          >
            GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
