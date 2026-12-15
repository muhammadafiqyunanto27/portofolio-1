import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-40 bg-bg transition-colors duration-300 ${
          isScrolled ? "border-b border-border/80" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="flex h-14 items-center justify-between gap-6 sm:h-16">
            <a
              href="/"
              className="group inline-flex items-center gap-2.5 text-primary transition-opacity hover:opacity-80"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-105"
              >
                <rect width="32" height="32" rx="4" fill="#20211E" />
                <path
                  d="M8.5 23.5V8.5H11.4L19.6 19.6V8.5H22.2V23.5H19.4L11.1 12.2V23.5H8.5Z"
                  fill="#F5F3EE"
                />
                <rect x="23.5" y="20.5" width="3" height="3" fill="#A4A77B" />
              </svg>
              <span className="font-serif text-[1.15rem] tracking-[-0.01em] sm:text-[1.22rem]">
                {portfolioData.profile.name}
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 md:flex"
            >
              <ul className="flex items-center gap-6">
                {portfolioData.navigation.links.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="editorial-link inline-flex min-h-[36px] items-center text-[0.8125rem] tracking-[0.01em] text-secondary-text transition-colors hover:text-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <motion.a
                href={portfolioData.navigation.cta.href}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex min-h-[36px] items-center justify-center border border-primary bg-primary px-4 py-2 text-[0.8125rem] font-medium tracking-[0.02em] text-bg transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-primary"
              >
                {portfolioData.navigation.cta.label}
              </motion.a>
            </nav>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-border text-primary transition-colors hover:border-primary md:hidden"
            >
              {isOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-bg px-5 pb-8 pt-3 md:hidden"
            >
              <div className="flex h-14 items-center justify-between pb-3">
                <a
                  href="/"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2.5 font-serif text-[1.15rem] tracking-[-0.01em] text-primary"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect width="32" height="32" rx="4" fill="#20211E" />
                    <path
                      d="M8.5 23.5V8.5H11.4L19.6 19.6V8.5H22.2V23.5H19.4L11.1 12.2V23.5H8.5Z"
                      fill="#F5F3EE"
                    />
                    <rect x="23.5" y="20.5" width="3" height="3" fill="#A4A77B" />
                  </svg>
                  <span>{portfolioData.profile.name}</span>
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    closeMenu();
                    toggleButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-border text-primary transition-colors hover:border-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation links" className="my-auto py-6">
                <ul className="space-y-1.5">
                  {portfolioData.navigation.links.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.03 * idx,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="flex min-h-[46px] items-baseline justify-between py-2 font-serif text-3xl tracking-[-0.02em] text-primary transition-colors hover:text-accent-text"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-secondary-text">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7">
                  <a
                    href={portfolioData.navigation.cta.href}
                    onClick={closeMenu}
                    className="inline-flex min-h-[42px] w-full items-center justify-center bg-primary px-5 py-2.5 text-[0.8125rem] font-medium tracking-[0.02em] text-bg transition-colors hover:bg-accent hover:text-primary"
                  >
                    {portfolioData.navigation.cta.label}
                  </a>
                </div>
              </nav>

              <div className="flex flex-col gap-2 pt-5 text-xs text-secondary-text">
                <p>{portfolioData.profile.location}</p>
                <div className="flex flex-wrap gap-5">
                  {portfolioData.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target={social.platform === "email" ? undefined : "_blank"}
                      rel={
                        social.platform === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="editorial-link py-1 text-primary"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
