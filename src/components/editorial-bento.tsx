import { ArrowUpRight } from "lucide-react";

export function EditorialBento() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-border shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-6px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.3),0_8px_24px_-6px_rgba(0,0,0,0.4)]">
      <div className="grid grid-cols-1 gap-px md:grid-cols-3">
        {/* Tile 1: Hero Architecture Tile (2 cols) */}
        <a
          href="https://github.com/ritiksaxena124/engineer-os"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between bg-card p-6 transition-colors duration-150 ease-[var(--ease-out)] hover:bg-muted/40 active:bg-muted/60 md:col-span-2"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                System Architecture · EngineerOS
              </p>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Prerequisite-gated engineering mastery
              </h3>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 rounded-md border border-border bg-background p-4">
            <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3">
              <div className="space-y-1 border-b border-border pb-3 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
                <span className="block text-[10px] text-subtle-foreground uppercase">
                  Graph
                </span>
                <span className="block font-medium text-foreground tabular-nums">
                  40 phases
                </span>
                <span className="block text-[11px] text-muted-foreground tabular-nums">
                  303 topics
                </span>
              </div>
              <div className="space-y-1 border-b border-border pb-3 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
                <span className="block text-[10px] text-subtle-foreground uppercase">
                  Engine
                </span>
                <span className="block font-medium text-foreground tabular-nums">
                  8 rungs
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  L0 &rarr; L7
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[10px] text-subtle-foreground uppercase">
                  Control Plane
                </span>
                <span className="block font-medium text-foreground">
                  NestJS + Prisma
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  Next.js 15 client
                </span>
              </div>
            </div>
          </div>
        </a>

        {/* Tile 2: Calm Stat Tile (1 col) */}
        <a
          href="https://github.com/meshery/meshery"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between bg-card p-6 transition-colors duration-150 ease-[var(--ease-out)] hover:bg-muted/40"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              Open Source
            </p>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 space-y-2">
            <p className="font-mono text-3xl font-semibold tracking-tight text-foreground tabular-nums">
              LFX &apos;23
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Mentor &amp; Mentee in the CNCF ecosystem on Meshery client-side
              WASM &amp; Rego policy evaluation.
            </p>
          </div>
        </a>

        {/* Tile 3: Statement Tile (1 col) */}
        <a
          href="https://github.com/layer5io"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between bg-card p-6 transition-colors duration-150 ease-[var(--ease-out)] hover:bg-muted/40"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              Design Foundation
            </p>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-lg font-semibold tracking-tight text-foreground">
              Layer5 &amp; Sistent
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Former Visual Designer shaping component systems before moving
              full-time into software engineering.
            </p>
          </div>
        </a>

        {/* Tile 4: Wide System Tile (2 cols) */}
        <a
          href="https://github.com/ritiksaxena124/lms-platform"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between bg-card p-6 transition-colors duration-150 ease-[var(--ease-out)] hover:bg-muted/40 active:bg-muted/60 md:col-span-2"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                Multi-Portal Platform · Hourloom
              </p>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Three portals, one modular monolith
              </h3>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 rounded-md border border-border bg-background p-4">
            <div className="flex flex-col gap-2 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 text-foreground">
                <span className="rounded border border-border bg-card px-2 py-1">
                  Teacher
                </span>
                <span className="rounded border border-border bg-card px-2 py-1">
                  Student
                </span>
                <span className="rounded border border-border bg-card px-2 py-1">
                  Ops
                </span>
              </div>
              <span className="text-subtle-foreground">&rarr;</span>
              <span className="rounded border border-border bg-card px-2.5 py-1 text-foreground">
                REST /api/v1 (NestJS)
              </span>
              <span className="text-subtle-foreground">&rarr;</span>
              <span className="rounded border border-border bg-card px-2.5 py-1 text-muted-foreground">
                PostgreSQL
              </span>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
