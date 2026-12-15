import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface SelectedWorksGridProps {
  projects: Project[];
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  onCursorEnter: () => void;
  onCursorLeave: () => void;
}

function ProjectCard({
  project,
  index,
  onCursorEnter,
  onCursorLeave,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: EASE_EDITORIAL,
      }}
      className={project.layoutClass}
    >
      <a
        href={`/work/${project.slug}`}
        onMouseEnter={onCursorEnter}
        onMouseLeave={onCursorLeave}
        className="group block focus-visible:outline-none md:cursor-none"
      >
        <div
          className={`relative w-full overflow-hidden bg-bg ${project.aspectClass}`}
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { y: parallaxY }}
            className="h-[108%] w-full -translate-y-[4%]"
          >
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={project.thumbnailWidth}
              height={project.thumbnailHeight}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                project.thumbnailPosition ?? "object-center"
              }`}
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/10"
          />
        </div>

        <div className="mt-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-[1.35rem] font-normal leading-[1.18] tracking-[-0.01em] text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-text sm:text-[1.5rem]">
              {project.title}
            </h3>
            <span className="shrink-0 font-mono text-[0.74rem] text-secondary-text">
              {project.year}
            </span>
          </div>

          <div className="mt-1 flex items-center justify-between gap-3 text-[0.8125rem] text-secondary-text">
            <span>
              <span className="mr-2 font-mono text-[0.72rem] text-accent-text">
                {project.index}
              </span>
              {project.category}
            </span>

            <span className="inline-flex items-center gap-1 text-[0.75rem] text-primary/70 transition-all duration-300 group-hover:text-primary">
              <span className="hidden sm:inline">View</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </a>
    </motion.article>
  );
}

export function SelectedWorksGrid({ projects }: SelectedWorksGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [cursorVisible, setCursorVisible] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 380, damping: 30, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 380, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX + 14);
      cursorY.set(event.clientY + 14);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [cursorX, cursorY]);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((project) => project.category))),
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div
          role="tablist"
          aria-label="Filter selected works by category"
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mb-10"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[36px] py-1.5 text-[0.8125rem] transition-colors ${
                  isActive
                    ? "font-medium text-primary"
                    : "text-secondary-text hover:text-primary"
                }`}
              >
                <span>{category}</span>
                {isActive ? (
                  <motion.span
                    layoutId="works-filter-underline"
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={
                  activeCategory === "All"
                    ? project
                    : { ...project, layoutClass: "md:col-span-1 lg:col-span-6 lg:mt-0" }
                }
                index={index}
                onCursorEnter={() => setCursorVisible(true)}
                onCursorLeave={() => setCursorVisible(false)}
              />
            ))}
          </AnimatePresence>
        </div>

        {canHover && !shouldReduceMotion ? (
          <motion.div
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: cursorVisible ? 1 : 0,
              scale: cursorVisible ? 1 : 0.85,
            }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden items-center gap-1.5 bg-primary px-3 py-1.5 text-[0.72rem] font-medium tracking-[0.03em] text-bg md:inline-flex"
          >
            <span>View Case</span>
            <ArrowUpRight className="h-3 w-3 text-accent" />
          </motion.div>
        ) : null}
      </div>
    </MotionConfig>
  );
}
