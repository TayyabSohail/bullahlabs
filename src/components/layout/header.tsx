'use client';

import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Logo } from '@/components/brand/logo';
import { LetsTalkButton } from '@/components/contact/lets-talk-button';
import { LocaleSwitcher } from '@/components/layout/locale-switcher';
import { MobileMenu } from '@/components/layout/mobile-menu';

import { cn } from '@/lib/utils';

import { primaryNav } from '@/constants/navigation';
import { paths } from '@/constants/paths';
import type { Dictionary } from '@/i18n/dictionaries/en';

interface HeaderProps {
  dict: Dictionary;
}

/** Full-width bar with a viewport-centred desktop navigation. */
export function Header({ dict }: HeaderProps) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // The mobile menu supplies Home and Contact itself so shared navigation
  // can stay focused on standalone sections. Desktop needs them alongside
  // the primary links.
  const items = [
    { label: dict.nav.home, href: paths.home },
    ...primaryNav(dict),
    { label: dict.nav.pricing, href: paths.pricing },
    { label: dict.nav.contact, href: paths.contact },
  ];

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12);
  });

  // The Conscious AI page has its own brand: a Midnight Navy bar carrying
  // the Conscious AI logo, which is drawn light-on-dark. Its sub-pages keep
  // the Bullah Labs bar.
  const conscious = pathname === paths.program;

  // Home only matches exactly, so it doesn't light up on every route.
  const isActive = (href: string) =>
    href === paths.home ? pathname === href : pathname.startsWith(href);

  return (
    <motion.header
      initial={false}
      className={cn(
        'fixed inset-x-0 top-0 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
        // The header is the stacking context for the menu overlay it renders,
        // so while the menu is open it has to sit above the cookie banner
        // (z-60) or the banner covers the menu's CTAs.
        conscious
          ? cn('border-white/10 bg-ink', mobileMenuOpen ? 'z-[70]' : 'z-50')
          : mobileMenuOpen
            ? 'z-[70] border-line bg-[hsl(var(--band-peach))]'
            : // The teams page opens on an ink band, where the ink mark and
              // links would vanish on a transparent bar. Every other page
              // opens on the hero sheet, which the bar sits on cleanly.
              scrolled || pathname.startsWith(paths.teams)
              ? 'z-50 border-ink/80 bg-[hsl(var(--band-peach))]'
              : 'z-50 border-transparent bg-transparent',
      )}
    >
      <div className='bl-container grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center sm:h-[5.5rem] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'>
        <Logo
          priority
          brand={conscious ? 'conscious' : 'bullah'}
          className='ml-1.5 sm:ml-3'
        />

        {/* The links, flags and CTA need the width of `xl` (1280px): in German
            the links alone run ~590px, so below that the hamburger takes
            over rather than letting the row collide. */}
        <nav
          aria-label={dict.nav.primary}
          className='hidden items-center gap-6 justify-self-center xl:flex'
        >
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                // Lenis animates section links; Next's own jump would fight it.
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative inline-flex items-center whitespace-nowrap font-mono text-xs tracking-[0.02em] transition-colors duration-200',
                  active
                    ? cn(
                        'font-semibold',
                        conscious ? 'text-white' : 'text-foreground',
                      )
                    : cn(
                        'font-medium',
                        conscious
                          ? 'text-white/70 hover:text-white'
                          : 'text-muted-foreground hover:text-foreground',
                      ),
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    'absolute -bottom-2 left-0 h-px bg-brand transition-[width] duration-300',
                    active ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className='flex shrink-0 items-center gap-3 justify-self-end'>
          {/* The CTA comes first and the language setting sits last, a
              rule apart. Community links live in the mobile menu and the
              footer, not the bar. */}
          {/* Shown at every width so phones get a CTA beside the hamburger,
              not only the icon. Opens the booking calendar in a modal; the
              Contact link in the nav is the way to the page and its form.
              Dropped on the contact page itself, where the calendar is
              already on screen. */}
          {!isActive(paths.contact) && (
            <LetsTalkButton
              className={cn(
                'bl-btn inline-flex h-10 items-center px-4 sm:px-5',
                // Golden Amber on the navy bar, as in the Conscious AI mockup.
                conscious ? 'bl-btn-primary' : 'bl-btn-ink',
              )}
            >
              {dict.nav.cta}
            </LetsTalkButton>
          )}
          <span
            aria-hidden
            className={cn(
              'hidden h-6 w-px xl:block',
              conscious ? 'bg-white/20' : 'bg-ink/15',
            )}
          />
          <LocaleSwitcher
            current={dict.locale}
            label={dict.nav.language}
            className={cn(
              'hidden sm:inline-flex',
              // Light-on-navy on the Conscious AI bar.
              conscious &&
                'border-white/25 bg-white/10 hover:border-white/50 data-[state=open]:border-white/60 data-[state=open]:bg-white/20 [&>svg]:text-white/70',
            )}
          />
          <MobileMenu dict={dict} onOpenChange={setMobileMenuOpen} />
        </div>
      </div>
    </motion.header>
  );
}
