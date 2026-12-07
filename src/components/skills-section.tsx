"use client";

import { SkillIcon } from "@/components/skill-icons";
import { SKILL_GROUPS } from "@/data/portfolio";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const CATEGORY_TABS = [
  { value: "all", label: "All" },
  { value: "Frontend & Product Engineering", label: "Frontend" },
  { value: "Backend & Systems", label: "Backend" },
  { value: "Data & Infrastructure", label: "Data & Infra" },
  { value: "AI & Agentic Systems", label: "AI & Agents" },
  { value: "Design", label: "Design" },
] as const;

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);

  const visibleGroups = useMemo(() => {
    if (activeCategory === "all") return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      className="border-t border-border pt-10 md:grid md:grid-cols-[190px_1fr] md:gap-10 md:pt-12"
    >
      <div className="mb-6 space-y-1 md:mb-0">
        <h2 className="text-sm font-medium text-foreground">What I work with</h2>
        <p className="text-xs text-muted-foreground">
          Filter by discipline
        </p>
      </div>

      <div className="space-y-6">
        {/* Interactive Category Filter */}
        <SegmentedControl
          aria-label="Filter skills by category"
          value={activeCategory}
          onValueChange={(value) => {
            if (value) setActiveCategory(value);
          }}
          className="relative inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-md border border-border bg-muted/60 p-0.5"
        >
          <SegmentedControlIndicator className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-[4px] bg-card shadow-xs ring-1 ring-border" />
          {CATEGORY_TABS.map((tab) => (
            <SegmentedControlItem
              key={tab.value}
              value={tab.value}
              className="relative z-10 cursor-pointer rounded-[4px] px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:text-foreground"
            >
              {tab.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>

        {/* Animated Skill Rows */}
        <motion.dl layout className="divide-y divide-border">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleGroups.map((group, groupIdx) => {
              const isDimmed =
                hoveredGroup !== null && hoveredGroup !== group.category;
              return (
                <motion.div
                  key={group.category}
                  layout="position"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: isDimmed ? 0.55 : 1,
                    y: 0,
                  }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{
                    duration: 0.22,
                    delay: groupIdx * 0.03,
                    ease: EASE_OUT,
                  }}
                  onMouseEnter={() => setHoveredGroup(group.category)}
                  onMouseLeave={() => setHoveredGroup(null)}
                  className="grid gap-3 py-5 transition-opacity duration-150 first:pt-0 last:pb-0 sm:grid-cols-[210px_1fr] sm:items-start"
                >
                  <dt className="pt-1 text-sm font-medium text-foreground">
                    {group.category}
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {group.items.map((skill, skillIdx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.2,
                          delay: Math.min(skillIdx * 0.025, 0.14),
                          ease: EASE_OUT,
                        }}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="group/chip inline-flex cursor-default items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-xs transition-[border-color,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:border-foreground/30 hover:bg-muted/45 hover:shadow-sm"
                      >
                        <span className="inline-flex transition-transform duration-200 ease-[var(--ease-out)] group-hover/chip:scale-115 group-hover/chip:-rotate-6">
                          <SkillIcon name={skill} />
                        </span>
                        <span>{skill}</span>
                      </motion.span>
                    ))}
                  </dd>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.dl>
      </div>
    </motion.section>
  );
}
