'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Logo } from '@/components/brand/logo';
import { LetsTalkButton } from '@/components/contact/lets-talk-button';
import { LocaleSwitcher } from '@/components/layout/locale-switcher';
import { MobileMenu } from '@/components/layout/mobile-menu';

import { cn } from '@/lib/utils';

import { desktopNav } from '@/constants/navigation';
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
  const items = desktopNav(dict);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12);
  });

  // Conscious AI (and its teams page) has its own brand: a solid pale Mauve
  // bar carrying the Conscious AI logo, whose lettering is Midnight Navy (light
  // surfaces only), above the navy hero.
  const conscious = pathname.startsWith(paths.program);

  // Home only matches exactly, so it doesn't light up on every route.
  const isActive = (href: string) =>
    href === paths.home ? pathname === href : pathname.startsWith(href);

  const linkClass = (active: boolean) =>
    cn(
      'group relative inline-flex items-center whitespace-nowrap font-mono text-xs tracking-[0.02em] transition-colors duration-200',
      active
        ? 'font-semibold text-foreground'
        : 'font-medium text-muted-foreground hover:text-foreground',
    );

  const underline = (active: boolean) => (
    <span
      aria-hidden
      className={cn(
        'absolute -bottom-2 left-0 h-px bg-brand transition-[width] duration-300',
        active ? 'w-full' : 'w-0 group-hover:w-full',
      )}
    />
  );

  return (
    <motion.header
      initial={false}
      className={cn(
        'fixed inset-x-0 top-0 border-b transition-[background-color,border-color,backdrop-filter] duration-500',
        // The header is the stacking context for the menu overlay it renders,
        // so while the menu is open it has to sit above the cookie banner
        // (z-60) or the banner covers the menu's CTAs.
        conscious
          ? cn(
              'border-ink/10 bg-brand-soft',
              mobileMenuOpen ? 'z-[70]' : 'z-50',
            )
          : mobileMenuOpen
            ? 'z-[70] border-line bg-brand-soft'
            : // Always tinted, so the bar stands apart from the Off-White
              // page; the rule under it appears once the page is scrolled.
              scrolled
              ? 'z-50 border-ink/80 bg-brand-soft'
              : 'z-50 border-transparent bg-brand-soft',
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
            if ('items' in item) {
              const active = item.items.some((child) => isActive(child.href));
              return (
                // Not modal, like the language menu: a modal menu locks page
                // scroll, which shifts the layout under Lenis.
                <DropdownMenu.Root key={item.label} modal={false}>
                  <DropdownMenu.Trigger
                    className={cn('gap-1', linkClass(active))}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className='h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180'
                    />
                    {underline(active)}
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      sideOffset={18}
                      className='z-[60] min-w-[12rem] border border-ink/80 bg-surface p-1 shadow-[3px_3px_0_0_hsl(var(--ink)/0.9)] data-[state=open]:animate-in data-[state=open]:fade-in-0'
                    >
                      {item.items.map((child) => (
                        <DropdownMenu.Item key={child.href} asChild>
                          <Link
                            href={child.href}
                            aria-current={
                              isActive(child.href) ? 'page' : undefined
                            }
                            className={cn(
                              'block cursor-pointer px-3 py-2.5 font-mono text-xs outline-none transition-colors data-[highlighted]:bg-brand-soft',
                              isActive(child.href)
                                ? 'font-semibold text-ink'
                                : 'font-medium text-ink/75',
                            )}
                          >
                            {child.label}
                          </Link>
                        </DropdownMenu.Item>
                      ))}
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                // Lenis animates section links; Next's own jump would fight it.
                aria-current={active ? 'page' : undefined}
                className={linkClass(active)}
              >
                {item.label}
                {underline(active)}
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
                // Golden Amber, the Conscious AI action colour.
                conscious ? 'bl-btn-primary' : 'bl-btn-ink',
              )}
            >
              {dict.nav.cta}
            </LetsTalkButton>
          )}
          <span aria-hidden className='hidden h-6 w-px bg-ink/15 xl:block' />
          <LocaleSwitcher
            current={dict.locale}
            label={dict.nav.language}
            className='hidden sm:inline-flex'
          />
          <MobileMenu dict={dict} onOpenChange={setMobileMenuOpen} />
        </div>
      </div>
    </motion.header>
  );
}
