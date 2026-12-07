import Link from "next/link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>
          Ritik Saxena &middot;{" "}
          <span className="font-mono tabular-nums">{year}</span>
        </p>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5">
          <a
            href="https://github.com/ritiksaxena124"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ritiksaxena/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ritiksaxena124@gmail.com"
            className="transition-colors duration-150 hover:text-foreground"
          >
            Email
          </a>
          <Link
            href="#top"
            className="transition-colors duration-150 hover:text-foreground"
          >
            Back to top &uarr;
          </Link>
        </nav>
      </div>
    </footer>
  );
}
