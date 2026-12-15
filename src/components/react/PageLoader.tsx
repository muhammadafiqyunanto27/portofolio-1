import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";
import { portfolioData } from "@/data/portfolio";

interface PageLoaderProps {
  variant?: "curtain" | "bar";
}

const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function PageLoader({ variant = "curtain" }: PageLoaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsVisible(false);
      return;
    }

    if (variant === "bar") {
      const timer = window.setTimeout(() => setIsVisible(false), 550);
      return () => window.clearTimeout(timer);
    }

    document.body.style.overflow = "hidden";

    const controls = animate(0, 100, {
      duration: 0.95,
      ease: EASE_EDITORIAL,
      onUpdate(latest) {
        setProgress(Math.round(latest));
      },
      onComplete() {
        window.setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = "";
        }, 120);
      },
    });

    const safetyTimer = window.setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, 1800);

    return () => {
      controls.stop();
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, [shouldReduceMotion, variant]);

  if (shouldReduceMotion) {
    return null;
  }

  if (variant === "bar") {
    return (
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {isVisible ? (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-accent"
            />
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    );
  }

  const formattedProgress = String(progress).padStart(2, "0");

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {isVisible ? (
          <motion.div
            role="status"
            aria-label="Loading portfolio"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.72, ease: EASE_CURTAIN }}
            className={`fixed inset-0 z-[70] flex flex-col justify-between bg-primary px-5 py-7 text-bg sm:px-10 sm:py-9 ${
              progress >= 100 ? "pointer-events-none" : ""
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="flex items-center justify-between gap-4 text-[0.75rem] text-bg/70"
            >
              <span className="font-mono tracking-[0.06em]">
                {portfolioData.hero.editionLabel}
              </span>
              <span className="hidden sm:inline">{portfolioData.profile.location}</span>
            </motion.div>

            <div className="mx-auto flex w-full max-w-[460px] flex-col items-center text-center">
              <motion.svg
                width="36"
                height="36"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                className="mb-5 h-9 w-9"
              >
                <rect
                  width="32"
                  height="32"
                  rx="4"
                  fill="#20211E"
                  stroke="#A4A77B"
                  strokeWidth="1"
                />
                <path
                  d="M8.5 23.5V8.5H11.4L19.6 19.6V8.5H22.2V23.5H19.4L11.1 12.2V23.5H8.5Z"
                  fill="#F5F3EE"
                />
                <rect x="23.5" y="20.5" width="3" height="3" fill="#A4A77B" />
              </motion.svg>

              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                  className="font-serif text-[clamp(2rem,5vw,3.1rem)] font-normal leading-[1.05] tracking-[-0.02em] text-bg"
                >
                  {portfolioData.profile.firstName}{" "}
                  <span className="italic text-bg/90">
                    {portfolioData.profile.lastName}
                  </span>
                </motion.p>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-2 text-[0.8125rem] text-bg/65"
              >
                {portfolioData.profile.role}
              </motion.p>
            </div>

            <div className="mx-auto w-full max-w-[1200px]">
              <div className="mb-2.5 flex items-baseline justify-between gap-4 text-[0.75rem]">
                <span className="text-bg/60">Preparing editorial index</span>
                <span className="font-mono text-[0.8125rem] tabular-nums text-accent">
                  {formattedProgress}%
                </span>
              </div>
              <div className="h-px w-full overflow-hidden bg-bg/15">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-accent transition-[width] duration-75 ease-out"
                />
              </div>
            </div>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
