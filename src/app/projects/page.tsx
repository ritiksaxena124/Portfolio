"use client";

import { SELECTED_PROJECTS } from "@/data/portfolio";
import { Input } from "@ui-sdk/react/input";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface Repository {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
}

export default function ProjectsPage() {
  const [repos, setRepos] = useState<Repository[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/ritiksaxena124/repos?sort=pushed&per_page=40")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          const ownRepos = Array.isArray(data)
            ? data.filter((r: Repository) => !r.fork)
            : [];
          setRepos(ownRepos);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const topLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([lang]) => lang);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesLang =
        languageFilter === "all" ||
        (languageFilter === "other"
          ? !repo.language || !topLanguages.includes(repo.language)
          : repo.language === languageFilter);

      if (!matchesLang) return false;
      if (!normalizedQuery) return true;

      return (
        repo.name.toLowerCase().includes(normalizedQuery) ||
        (repo.description ?? "").toLowerCase().includes(normalizedQuery) ||
        (repo.language ?? "").toLowerCase().includes(normalizedQuery)
      );
    });
  }, [repos, query, languageFilter, topLanguages]);

  return (
    <main className="mx-auto max-w-4xl space-y-16 px-4 py-12 sm:px-6 md:py-20">
      <div className="space-y-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          Back to Home
        </Link>

        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          Projects &amp; Repositories
        </h1>
        <p className="max-w-[60ch] text-base leading-[1.7] text-muted-foreground">
          Selected engineering case studies followed by my public GitHub
          repositories.
        </p>
      </div>

      {/* Selected Case Studies */}
      <section aria-labelledby="case-studies-heading" className="space-y-4">
        <h2
          id="case-studies-heading"
          className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase"
        >
          Selected Case Studies
        </h2>
        <div className="divide-y divide-border border-t border-border">
          {SELECTED_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="grid gap-4 py-7 md:grid-cols-[190px_1fr] md:gap-10"
            >
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {project.name}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-subtle-foreground">
                  {project.technologies.join(" · ")}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                  >
                    GitHub
                    <ArrowUpRight
                      className="h-3 w-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                    >
                      Live
                      <ArrowUpRight
                        className="h-3 w-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>

              <div className="max-w-[64ch] space-y-2 text-sm leading-[1.7] text-muted-foreground">
                <p className="font-medium text-foreground">{project.tagline}</p>
                <p>{project.problem}</p>
                <p>
                  <span className="font-medium text-foreground">
                    Architecture:
                  </span>{" "}
                  {project.architecture}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All GitHub Repositories */}
      <section aria-labelledby="all-repos-heading" className="space-y-6">
        <h2
          id="all-repos-heading"
          className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase"
        >
          All GitHub Repositories
        </h2>

        <div className="flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              aria-label="Search repositories"
              placeholder="Filter by name or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-background pr-3 pl-9 text-base text-foreground placeholder:text-subtle-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/20 sm:text-sm"
            />
          </div>

          {topLanguages.length > 0 && (
            <SegmentedControl
              aria-label="Filter repositories by language"
              value={languageFilter}
              onValueChange={(value) => {
                if (value) setLanguageFilter(value);
              }}
              className="relative inline-flex w-fit flex-wrap items-center rounded-md border border-border bg-muted/60 p-0.5"
            >
              <SegmentedControlIndicator className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[4px] bg-card shadow-xs ring-1 ring-border" />
              <SegmentedControlItem
                value="all"
                className="relative z-10 cursor-pointer rounded-[4px] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground data-checked:text-foreground"
              >
                All
              </SegmentedControlItem>
              {topLanguages.map((lang) => (
                <SegmentedControlItem
                  key={lang}
                  value={lang}
                  className="relative z-10 cursor-pointer rounded-[4px] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground data-checked:text-foreground"
                >
                  {lang}
                </SegmentedControlItem>
              ))}
              <SegmentedControlItem
                value="other"
                className="relative z-10 cursor-pointer rounded-[4px] px-3 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground data-checked:text-foreground"
              >
                Other
              </SegmentedControlItem>
            </SegmentedControl>
          )}
        </div>

        {isLoading ? (
          <div className="divide-y divide-border">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-2 py-5">
                <div className="h-4 w-44 animate-pulse rounded bg-muted" />
                <div className="h-3.5 w-80 max-w-full animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        ) : filteredRepos.length > 0 ? (
          <div className="divide-y divide-border">
            {filteredRepos.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-baseline"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="text-base font-medium text-foreground">
                      {repo.name}
                    </h3>
                    {repo.language && (
                      <span className="font-mono text-xs text-subtle-foreground">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <p className="max-w-[60ch] text-sm text-muted-foreground">
                    {repo.description || "Repository source on GitHub."}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4 text-xs">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                  >
                    Source
                    <ArrowUpRight
                      className="h-3 w-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                    >
                      Live
                      <ArrowUpRight
                        className="h-3 w-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-8 text-sm text-muted-foreground">
            No matching repositories found.
          </p>
        )}
      </section>
    </main>
  );
}
