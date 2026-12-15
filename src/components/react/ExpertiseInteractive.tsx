import { useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { Aperture, Compass, Layers, LayoutGrid, Plus, Minus } from "lucide-react";
import type { ExpertiseItem } from "@/types/portfolio";

interface ExpertiseInteractiveProps {
  items: ExpertiseItem[];
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function DisciplineIcon({ icon }: { icon: ExpertiseItem["icon"] }) {
  switch (icon) {
    case "compass":
      return <Compass className="h-4 w-4 text-accent-text" aria-hidden="true" />;
    case "layout":
      return <LayoutGrid className="h-4 w-4 text-accent-text" aria-hidden="true" />;
    case "aperture":
      return <Aperture className="h-4 w-4 text-accent-text" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-4 w-4 text-accent-text" aria-hidden="true" />;
  }
}

export function ExpertiseInteractive({ items }: ExpertiseInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState<string>(items[0]?.index ?? "01");
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-2">
        {items.map((item) => {
          const isActive = activeIndex === item.index;
          return (
            <div
              key={item.index}
              onMouseEnter={() => setActiveIndex(item.index)}
              className={`transition-colors duration-300 ${
                isActive ? "bg-bg" : "bg-transparent hover:bg-bg/60"
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(item.index)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
              >
                <div className="flex items-baseline gap-3.5 sm:gap-5">
                  <span className="font-mono text-[0.75rem] text-accent-text">
                    {item.index}
                  </span>
                  <span className="font-serif text-[1.3rem] font-normal leading-[1.2] tracking-[-0.01em] text-primary sm:text-[1.5rem]">
                    {item.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <DisciplineIcon icon={item.icon} />
                  {isActive ? (
                    <Minus className="h-4 w-4 text-primary" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4 text-secondary-text" aria-hidden="true" />
                  )}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 pt-0.5 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                      <p className="max-w-[54ch] text-[0.9rem] leading-[1.65] text-secondary-text">
                        {item.summary}
                      </p>
                      <p className="mt-3 text-[0.78rem] font-medium text-primary/80">
                        {item.capabilities.join(" / ")}
                      </p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </MotionConfig>
  );
}
