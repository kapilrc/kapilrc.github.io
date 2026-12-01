import { m, useReducedMotion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, GraduationCap } from 'lucide-react';
import { AWARDS, CERTIFICATIONS, EDUCATION } from '@/data';
import Section from '@/components/layout/section';

export default function Credentials() {
  const prefersReduced = useReducedMotion();

  return (
    <Section
      id="credentials"
      index="06"
      eyebrow="CREDENTIALS"
      title="Certifications, awards & education"
      lede="Continuous certification across agentic coding, AI fundamentals, cloud engineering, and modern full-stack web architecture."
    >
      <div className="space-y-10">
        {/* Certifications */}
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-line pb-2">
            <h3 className="eyebrow text-foreground">Certifications</h3>
            <span className="font-mono text-xs text-muted-foreground">
              {CERTIFICATIONS.length} listed
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <m.article
                key={cert.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={prefersReduced ? { opacity: 1, y: 0 } : undefined}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.24, delay: Math.min(idx * 0.03, 0.18), ease: 'easeOut' }
                }
                className="hairline flex items-start justify-between gap-4 rounded-[var(--radius)] bg-card/90 p-4 transition-colors hover:border-trace/70"
              >
                <div className="flex min-w-0 items-start gap-3">
                  {cert.logo ? (
                    <div className="hairline flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-paper p-1">
                      <img
                        src={cert.logo}
                        alt=""
                        aria-hidden="true"
                        width={28}
                        height={28}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <span className="hairline flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-background text-trace">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}

                  <div className="min-w-0">
                    <h4 className="font-display text-sm leading-snug font-semibold text-foreground sm:text-base">
                      {cert.title}
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs text-muted-foreground">
                      <span>{cert.issuer}</span>
                      {cert.date ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{cert.date}</span>
                        </>
                      ) : null}
                    </div>
                  </div>
                </div>

                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title} credential`}
                    className="hairline inline-flex shrink-0 items-center gap-1 rounded-sm bg-background px-2.5 py-1 font-mono text-xs text-trace transition-colors hover:border-signal hover:text-signal"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </m.article>
            ))}
          </div>
        </div>

        {/* Awards + Education */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Awards */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-2">
              <h3 className="eyebrow text-foreground">Awards &amp; recognition</h3>
              <span className="font-mono text-xs text-muted-foreground">
                {AWARDS.length} honors
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {AWARDS.map((award) => (
                <li
                  key={award}
                  className="hairline flex items-center gap-3 rounded-[var(--radius)] bg-card/90 px-4 py-3 text-sm font-medium text-foreground"
                >
                  <Award className="h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{award}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <div className="mb-4 border-b border-line pb-2">
              <h3 className="eyebrow text-foreground">Education</h3>
            </div>

            <div className="space-y-3">
              {EDUCATION.map((edu) => (
                <article
                  key={`${edu.degree}-${edu.institution}`}
                  className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="hairline mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-background text-signal">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-base leading-snug font-semibold text-foreground">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
                      <p className="mt-1 font-mono text-xs text-trace">{edu.location}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
