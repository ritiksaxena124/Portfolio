"use client";

import { AmbientThreads } from "@/components/ambient-threads";
import { ContactDialog } from "@/components/contact-dialog";
import { EditorialBento } from "@/components/editorial-bento";
import { SkillsSection } from "@/components/skills-section";
import { EXPERIENCE, OPEN_SOURCE } from "@/data/portfolio";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const GITHUB_AVATAR = "https://avatars.githubusercontent.com/u/51539117?v=4";
const EMAIL = "ritiksaxena124@gmail.com";

export default function HomePage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  }

  return (
    <div className="relative overflow-x-clip">
      <AmbientThreads />
      <main className="mx-auto max-w-4xl space-y-20 px-4 py-12 sm:px-6 sm:py-16 md:space-y-24 md:py-20">
      {/* ---------------- HERO ---------------- */}
      <section className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="flex items-center gap-3.5"
        >
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-card shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08),0_8px_20px_-4px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_10px_-2px_rgba(0,0,0,0.45)] sm:h-16 sm:w-16"
          >
            <Image
              src={GITHUB_AVATAR}
              alt="Ritik Saxena"
              width={64}
              height={64}
              priority
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="space-y-0.5">
            <p className="text-base font-semibold tracking-tight text-foreground">
              Ritik Saxena
            </p>
            <p className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase sm:text-xs">
              Software Engineer &middot; Product Builder
            </p>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT }}
          className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl md:text-[3.25rem] md:leading-[1.1]"
        >
          I build software, systems, and products that solve real problems.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
          className="max-w-[64ch] text-base leading-[1.7] text-muted-foreground sm:text-[1.0625rem]"
        >
          I&apos;m a software engineer working across full-stack development,
          backend architecture, and AI-powered applications. I enjoy turning
          complex ideas into practical products — from system design and
          engineering to the details of the user experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: EASE_OUT }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm"
        >
          <a
            href="https://github.com/ritiksaxena124"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-9 items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
          >
            GitHub
            <ArrowUpRight
              className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/ritiksaxena/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-9 items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
          >
            LinkedIn
            <ArrowUpRight
              className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </a>
          <a
            href="mailto:ritiksaxena124@gmail.com"
            className="inline-flex min-h-9 items-center font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
          >
            Email
          </a>
        </motion.div>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="scroll-mt-20 border-t border-border pt-10 md:grid md:grid-cols-[190px_1fr] md:gap-10 md:pt-12"
      >
        <h2 className="mb-4 text-sm font-medium text-foreground md:mb-0">
          A little about me.
        </h2>
        <div className="max-w-[64ch] space-y-4 text-base leading-[1.7] text-muted-foreground">
          <p>
            My path into software engineering started in visual design. Working
            on interfaces and design systems at Layer5 taught me how layout,
            hierarchy, and small interaction details shape whether a tool feels
            clear or frustrating — a perspective I carry into every backend API
            and frontend component I write today.
          </p>
          <p>
            At Meetri Infotech and in my independent projects, I work across
            the full stack: designing relational schemas in PostgreSQL, building
            modular services in Node.js and NestJS, and shipping responsive
            interfaces in React and Next.js.
          </p>
          <p>
            Lately, I spend much of my time exploring AI-driven workflows —
            tool calling, multi-agent orchestration, and structured evaluation —
            with a focus on making software dependable, maintainable, and
            genuinely useful.
          </p>
        </div>
      </motion.section>

      {/* ---------------- EXPERIENCE ---------------- */}
      <motion.section
        id="experience"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="scroll-mt-20 border-t border-border pt-10 md:grid md:grid-cols-[190px_1fr] md:gap-10 md:pt-12"
      >
        <h2 className="mb-6 text-sm font-medium text-foreground md:mb-0">
          Experience
        </h2>
        <div className="divide-y divide-border">
          {EXPERIENCE.map((item) => (
            <article
              key={`${item.organization}-${item.role}`}
              className="py-5 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-subtle-foreground tabular-nums">
                  {item.period}
                </span>
              </div>
              <p className="mt-2.5 max-w-[64ch] text-sm leading-[1.7] text-muted-foreground">
                {item.description}
              </p>
              <p className="mt-2 font-mono text-xs text-subtle-foreground">
                {item.technologies.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      {/* ---------------- SELECTED PROJECTS (Compact + All Projects Button) ---------------- */}
      <motion.section
        id="projects"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="scroll-mt-20 space-y-8 border-t border-border pt-10 md:pt-12"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <h2 className="text-sm font-medium text-foreground">
              Selected Projects
            </h2>
            <p className="text-sm text-muted-foreground">
              Highlights across systems architecture, full-stack platforms, and
              open-source work.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex h-9 w-fit items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground shadow-xs transition-all duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            All Projects
            <ArrowRight
              className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </Link>
        </div>

        <EditorialBento />
      </motion.section>

      {/* ---------------- OPEN SOURCE & COMMUNITY ---------------- */}
      <motion.section
        id="open-source"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="scroll-mt-20 border-t border-border pt-10 md:grid md:grid-cols-[190px_1fr] md:gap-10 md:pt-12"
      >
        <h2 className="mb-6 text-sm font-medium text-foreground md:mb-0">
          Open Source &amp; Community
        </h2>
        <div className="divide-y divide-border">
          {OPEN_SOURCE.map((item) => (
            <article
              key={item.organization}
              className="py-5 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.organization}
                  </h3>
                  <p className="font-mono text-xs text-subtle-foreground">
                    {item.role}
                  </p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
                >
                  Repository
                  <ArrowUpRight
                    className="h-3 w-3 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
              <p className="mt-2.5 max-w-[64ch] text-sm leading-[1.7] text-muted-foreground">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      {/* ---------------- TECHNICAL INTERESTS ---------------- */}
      <SkillsSection />

      {/* ---------------- CONTACT ---------------- */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="scroll-mt-20 border-t border-border pt-10 md:grid md:grid-cols-[190px_1fr] md:gap-10 md:pt-12"
      >
        <h2 className="mb-4 text-sm font-medium text-foreground md:mb-0">
          Contact
        </h2>
        <div className="max-w-[60ch] space-y-5">
          <p className="text-xl font-semibold tracking-tight text-foreground">
            Have something interesting to build?
          </p>
          <p className="text-sm leading-[1.7] text-muted-foreground sm:text-base">
            I&apos;m always interested in thoughtful engineering conversations,
            challenging product problems, and opportunities to build useful
            things.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href={`mailto:${EMAIL}`}
              className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-[transform,color,background-color] duration-150 ease-[var(--ease-out)] hover:bg-muted hover:text-foreground active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3 w-3 text-primary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <a
              href="https://www.linkedin.com/in/ritiksaxena/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
            >
              LinkedIn
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="https://github.com/ritiksaxena124"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-foreground"
            >
              GitHub
              <ArrowUpRight
                className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <ContactDialog />
          </div>
        </div>
      </motion.section>
    </main>
    </div>
  );
}
