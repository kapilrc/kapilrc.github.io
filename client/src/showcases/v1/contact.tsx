import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data';
import { useToast } from '@/hooks/use-toast';
import Section from '@/components/layout/section';

export default function Contact() {
  const prefersReduced = useReducedMotion();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast({
        title: 'Email copied to clipboard',
        description: PROFILE.email,
      });
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      toast({
        title: 'Copy unavailable',
        description: `Reach out directly at ${PROFILE.email}`,
      });
    }
  };

  return (
    <Section
      id="contact"
      index="07"
      eyebrow="CONTACT"
      title="Let's architect your next platform"
      lede="Whether you are scaling a micro-frontend platform, modernizing full-stack delivery, or introducing spec-driven agentic engineering workflows — let's talk."
    >
      <m.div
        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
        animate={prefersReduced ? { opacity: 1, y: 0 } : undefined}
        whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={prefersReduced ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' }}
        className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-6 sm:p-8"
      >
        {/* Availability callout */}
        {PROFILE.availability ? (
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
            <div className="max-w-2xl">
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-ok uppercase">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
                <span>Availability</span>
              </div>
              <p className="font-display text-lg leading-snug font-medium text-foreground sm:text-xl">
                {PROFILE.availability}
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {PROFILE.location}
            </span>
          </div>
        ) : null}

        {/* Direct email + quick actions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Email plate */}
          <div className="hairline flex flex-col justify-between rounded-sm bg-background/80 p-5 lg:col-span-6">
            <div>
              <span className="eyebrow text-signal">Direct email</span>
              <p className="mt-2 break-all font-mono text-base font-medium text-foreground sm:text-lg">
                {PROFILE.email}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Best channel for principal architecture roles, technical advisory, and consulting
                inquiries.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius)] bg-signal px-4 text-sm font-semibold text-signal-foreground transition-colors hover:bg-signal/90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="hairline inline-flex h-10 items-center justify-center gap-2 rounded-[var(--radius)] bg-card px-4 font-mono text-xs font-medium text-foreground transition-colors hover:border-trace hover:text-trace"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-ok" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Profiles & résumé */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hairline group flex flex-col justify-between rounded-sm bg-background/80 p-4 transition-colors hover:border-trace"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="h-4 w-4 text-trace" aria-hidden="true" />
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-signal"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <span className="eyebrow block text-[11px] text-muted-foreground">Network</span>
                <span className="mt-1 block font-display text-base font-semibold text-foreground">
                  LinkedIn
                </span>
              </div>
            </a>

            {PROFILE.github ? (
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline group flex flex-col justify-between rounded-sm bg-background/80 p-4 transition-colors hover:border-trace"
              >
                <div className="flex items-center justify-between">
                  <Github className="h-4 w-4 text-trace" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-signal"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <span className="eyebrow block text-[11px] text-muted-foreground">Code</span>
                  <span className="mt-1 block font-display text-base font-semibold text-foreground">
                    GitHub
                  </span>
                </div>
              </a>
            ) : null}

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hairline group flex flex-col justify-between rounded-sm bg-background/80 p-4 transition-colors hover:border-signal sm:col-span-2"
            >
              <div className="flex items-center justify-between">
                <FileText className="h-4 w-4 text-signal" aria-hidden="true" />
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-signal"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="eyebrow block text-[11px] text-muted-foreground">
                    Curriculum Vitae (PDF)
                  </span>
                  <span className="mt-1 block font-display text-base font-semibold text-foreground">
                    Download résumé
                  </span>
                </div>
                <span className="break-all font-mono text-xs text-muted-foreground">
                  {PROFILE.resumeUrl.split('/').pop()}
                </span>
              </div>
            </a>
          </div>
        </div>
      </m.div>
    </Section>
  );
}
