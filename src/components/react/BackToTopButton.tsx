import { MotionConfig, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.button
        type="button"
        onClick={handleBackToTop}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="group inline-flex min-h-[36px] items-center gap-1.5 text-[0.8125rem] text-secondary-text transition-colors hover:text-primary"
      >
        <span>Back to top</span>
        <ArrowUp
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </motion.button>
    </MotionConfig>
  );
}
