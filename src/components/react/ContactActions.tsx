import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

interface ContactActionsProps {
  email: string;
  mailtoSubject: string;
  primaryCtaLabel: string;
}

export function ContactActions({
  email,
  mailtoSubject,
  primaryCtaLabel,
}: ContactActionsProps) {
  const [copied, setCopied] = useState(false);

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    mailtoSubject
  )}`;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <motion.a
            href={mailtoHref}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="group inline-flex min-h-[42px] items-center justify-center gap-2 bg-accent px-5 py-2.5 text-[0.8125rem] font-medium tracking-[0.02em] text-primary transition-colors duration-300 hover:bg-bg hover:text-primary"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{primaryCtaLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>

          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-bg/25 px-4 py-2.5 text-[0.8125rem] font-medium tracking-[0.01em] text-bg transition-colors duration-300 hover:border-bg"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </motion.button>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="mt-2.5 min-h-[1.25rem]"
        >
          <AnimatePresence>
            {copied ? (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-xs text-accent"
              >
                {email} copied to clipboard.
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
