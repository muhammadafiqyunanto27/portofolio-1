import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { HeroContent, PersonalProfile } from "@/types/portfolio";

interface HeroShowcaseProps {
  hero: HeroContent;
  profile: PersonalProfile;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroShowcase({ hero, profile }: HeroShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:items-center md:gap-x-8 lg:gap-x-12">
        <div className="md:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] text-secondary-text"
          >
            <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
            <span aria-hidden="true" className="text-border">
              &middot;
            </span>
            <span>{profile.availability}</span>
          </motion.div>

          <h1 className="font-serif text-[clamp(2.65rem,5.7vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.025em] text-primary">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_EDITORIAL }}
              className="block"
            >
              {profile.firstName}
            </motion.span>
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_EDITORIAL }}
              className="block italic text-primary/90"
            >
              {profile.lastName}
            </motion.span>
          </h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
            className="mt-5 max-w-[46ch] sm:mt-6 lg:ml-10"
          >
            <p className="text-[0.875rem] font-medium text-primary">
              {profile.role}
            </p>
            <p className="mt-0.5 text-[0.78rem] text-accent-text">
              {hero.specialty}
            </p>
            <p className="mt-3 text-[0.94rem] leading-[1.65] text-secondary-text sm:text-[0.97rem]">
              {hero.intro}
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE_EDITORIAL }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:ml-10"
          >
            <motion.a
              href={hero.primaryCta.href}
              whileHover={shouldReduceMotion ? undefined : { y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 bg-primary px-5 py-2.5 text-[0.8125rem] font-medium tracking-[0.02em] text-bg transition-colors duration-300 hover:bg-accent hover:text-primary"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <a
              href={hero.secondaryCta.href}
              className="editorial-link group inline-flex min-h-[40px] items-center gap-1.5 text-[0.8125rem] font-medium tracking-[0.01em] text-primary"
            >
              <span>{hero.secondaryCta.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.dl
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EASE_EDITORIAL }}
            className="mt-8 grid grid-cols-3 gap-4 bg-surface px-4 py-3.5 sm:px-5 lg:ml-10 lg:max-w-[46ch]"
          >
            {hero.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="text-[0.7rem] text-secondary-text">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 truncate text-[0.8rem] font-medium text-primary sm:text-[0.84rem]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="md:col-span-5 lg:col-span-5">
          <div className="relative mx-auto max-w-[360px] md:ml-auto md:mr-0 md:max-w-[410px] md:pb-8 lg:pb-10">
            <motion.figure
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.1, ease: EASE_EDITORIAL }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                <img
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  width={hero.portrait.width}
                  height={hero.portrait.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className={`h-full w-full object-cover ${
                    hero.portrait.objectPosition ?? "object-top"
                  }`}
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-[0.75rem] text-secondary-text">
                <span>{hero.portrait.caption}</span>
                <span className="font-mono text-[0.7rem] text-accent-text">
                  00
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-4 hidden w-[165px] bg-bg p-1.5 md:absolute md:-left-10 md:bottom-0 md:mt-0 md:block lg:-left-12 lg:w-[190px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                <img
                  src={hero.supportingImage.src}
                  alt={hero.supportingImage.alt}
                  width={hero.supportingImage.width}
                  height={hero.supportingImage.height}
                  loading="eager"
                  decoding="async"
                  className={`h-full w-full object-cover ${
                    hero.supportingImage.objectPosition ?? "object-center"
                  }`}
                />
              </div>
              <figcaption className="mt-1.5 text-[0.68rem] text-secondary-text">
                {hero.supportingImage.caption}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
