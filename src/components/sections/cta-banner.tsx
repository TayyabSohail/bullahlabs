import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Reveal } from '@/components/motion/reveal';
import { TextReveal } from '@/components/motion/text-reveal';

import { paths } from '@/constants/paths';
import type { Dictionary } from '@/i18n/dictionaries/en';

interface CtaBannerProps {
  dict: Dictionary;
  kicker?: string;
  title?: string;
  accentWords?: number[];
  body?: string;
  /**
   * Replaces the contact button, for a closing block that asks for
   * something other than a conversation (e.g. an email field).
   */
  children?: React.ReactNode;
}

/** Closing call to action: an ink panel with one large button. */
export function CtaBanner({
  dict,
  kicker,
  title,
  accentWords,
  body,
  children,
}: CtaBannerProps) {
  const t = dict.cta;

  return (
    <section data-section='cta-banner' className='bl-container pb-6 pt-10'>
      <div className='bl-card bl-card-ink relative px-5 py-12 sm:px-12 sm:py-16 lg:py-20'>
        <div className='relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16'>
          <div>
            <Reveal>
              <p className='bl-kicker text-white/60'>{kicker ?? t.kicker}</p>
            </Reveal>
            <TextReveal
              as='h2'
              text={title ?? t.title}
              accentWords={accentWords ?? [...t.accent]}
              className='bl-display mt-4 text-display-lg text-white [&_.bl-accent]:text-brand-2'
            />
          </div>
          <div>
            <Reveal delay={0.3}>
              <p className='max-w-xl text-base leading-relaxed text-white/65 sm:text-lg'>
                {body ?? t.body}
              </p>
            </Reveal>
            <Reveal
              delay={0.4}
              className='mt-6 flex flex-wrap items-center gap-3'
            >
              {children ?? (
                <Link
                  href={paths.contact}
                  className='bl-btn bl-btn-primary inline-flex h-12 items-center gap-3 px-6'
                >
                  {t.button}
                  <ArrowUpRight className='h-4 w-4' aria-hidden='true' />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
