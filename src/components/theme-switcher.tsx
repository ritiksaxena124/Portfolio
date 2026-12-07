"use client";

import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const THEMES = [
  { value: "light", label: "Light mode", Icon: Sun },
  { value: "dark", label: "Dark mode", Icon: Moon },
] as const;

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const lastClickRef = useRef<{ x: number; y: number } | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const currentTheme = mounted && resolvedTheme === "dark" ? "dark" : "light";

  async function handleThemeChange(nextTheme: string | null) {
    if (!nextTheme || nextTheme === currentTheme) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransition =
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransition || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    const rect = containerRef.current?.getBoundingClientRect();
    const x =
      lastClickRef.current?.x ??
      (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y =
      lastClickRef.current?.y ??
      (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);
    lastClickRef.current = null;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        setTheme(nextTheme);
      });
    });

    try {
      await transition.ready;
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 480,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      // View transition may be interrupted if toggled rapidly
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        lastClickRef.current = { x: e.clientX, y: e.clientY };
      }}
    >
      <SegmentedControl
        aria-label="Color theme"
        value={currentTheme}
        onValueChange={handleThemeChange}
        className="relative inline-flex items-center rounded-md border border-border bg-muted/60 p-0.5"
      >
        <SegmentedControlIndicator className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[4px] bg-card shadow-xs ring-1 ring-border" />
        {THEMES.map(({ value, label, Icon }) => (
          <Tooltip key={value}>
            <TooltipTrigger
              render={
                <SegmentedControlItem
                  value={value}
                  aria-label={label}
                  className="relative z-10 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[4px] text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </SegmentedControlItem>
              }
            />
            <TooltipContent
              side="bottom"
              className="z-50 rounded-md border border-border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-sm"
            >
              {label}
            </TooltipContent>
          </Tooltip>
        ))}
      </SegmentedControl>
    </div>
  );
}
