"use client";

import { ThemeSwitcher } from "@/components/theme-switcher";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#open-source", label: "Open Source" },
  { href: "/#contact", label: "Contact" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="text-sm font-semibold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Ritik Saxena
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-5">
            {NAV_LINKS.map((item) => {
              const isProjectsRoute =
                pathname === "/projects" && item.label === "Projects";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isProjectsRoute ? "page" : undefined}
                  className={
                    isProjectsRoute
                      ? "relative py-1 text-sm font-medium text-foreground"
                      : "group relative py-1 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  }
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-foreground transition-transform duration-200 ease-[var(--ease-out)] ${
                      isProjectsRoute
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <ThemeSwitcher />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeSwitcher />

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-muted active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <div className="relative flex h-3.5 w-4 flex-col items-center justify-center">
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: 45, y: 0 }
                    : { rotate: 0, y: -3.5 }
                }
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="absolute h-[1.5px] w-4 rounded-full bg-current"
              />
              <motion.span
                animate={
                  menuOpen
                    ? { opacity: 0, scaleX: 0.4 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.14, ease: EASE_OUT }}
                className="absolute h-[1.5px] w-4 rounded-full bg-current"
              />
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: -45, y: 0 }
                    : { rotate: 0, y: 3.5 }
                }
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="absolute h-[1.5px] w-4 rounded-full bg-current"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <ul className="mx-auto flex max-w-4xl flex-col divide-y divide-border px-4 py-2 sm:px-6">
              {NAV_LINKS.map((item, idx) => {
                const isProjectsRoute =
                  pathname === "/projects" && item.label === "Projects";
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: idx * 0.025,
                      ease: EASE_OUT,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isProjectsRoute ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between text-sm transition-colors duration-150 active:opacity-70 ${
                        isProjectsRoute
                          ? "font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-subtle-foreground tabular-nums">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
