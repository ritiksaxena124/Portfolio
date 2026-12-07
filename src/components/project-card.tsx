"use client";

import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import { Code2, ExternalLink, Github, Star, Terminal } from "lucide-react";

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  stargazers_count: number;
  language: string | null;
}

export function ProjectCard({
  repo,
  showLiveLink = true,
}: {
  repo: Repository;
  showLiveLink?: boolean;
}) {
  const formattedName = repo.name.replace(/[-_]/g, " ");

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-accent-secondary/[0.05] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="relative space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-muted/70 text-primary transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-105">
            <Terminal className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-muted-foreground tabular-nums">
            <Star
              className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
              aria-hidden="true"
            />
            <span>{repo.stargazers_count}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="truncate text-lg font-semibold tracking-tight text-card-foreground transition-colors duration-150 group-hover:text-primary">
            {formattedName}
          </h3>
          <p className="line-clamp-2 min-h-[2.625rem] text-sm leading-relaxed text-muted-foreground">
            {repo.description || "Project source and documentation on GitHub."}
          </p>
        </div>
      </div>

      <div className="relative mt-6 flex items-center justify-between border-t border-border/70 pt-4">
        {repo.language ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground/85">
            <Code2 className="h-3 w-3 text-primary" aria-hidden="true" />
            {repo.language}
          </span>
        ) : (
          <span className="text-xs font-medium text-muted-foreground">
            Repository
          </span>
        )}

        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${formattedName} on GitHub`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              }
            />
            <TooltipContent className="z-50 rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md">
              Source on GitHub
            </TooltipContent>
          </Tooltip>

          {showLiveLink && repo.homepage && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${formattedName} live site`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                }
              />
              <TooltipContent className="z-50 rounded-md border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground shadow-md">
                Live preview
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </article>
  );
}
