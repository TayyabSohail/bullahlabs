'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { CommunityLinks } from '@/components/layout/community-links';
import { LocaleSwitcher } from '@/components/layout/locale-switcher';

import { cn } from '@/lib/utils';

import { primaryNav } from '@/constants/navigation';
import { paths } from '@/constants/paths';
import type { Dictionary } from '@/i18n/dictionaries/en';

const ease = [0.16, 1, 0.3, 1] as const;

interface MobileMenuProps {
  dict: Dictionary;
  onOpenChange?: (open: boolean) => void;
  /**
   * Wrapper classes. The header hides the trigger from `lg` up, where the
   * full nav fits; the contact page, which has no other nav, passes an
   * empty string so the hamburger is the menu at every width.
   */
  className?: string;
}

export function MobileMenu({
  dict,
  onOpenChange,
  className = 'xl:hidden',
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    onOpenChange?.(open);
  }, [onOpenChange, open]);

  useEffect(() => {
    document.documentElement.classList.toggle('lenis-stopped', open);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.classList.remove('lenis-stopped');
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = [
    { label: dict.nav.home, href: paths.home },
    ...primaryNav(dict),
    { label: dict.nav.pricing, href: paths.pricing },
    { label: dict.nav.contact, href: paths.contact },
  ];

  return (
    <div className={className}>
      <button
        type='button'
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-label={open ? dict.nav.menuClose : dict.nav.menuOpen}
        aria-expanded={open}
        className='relative z-[70] flex h-10 w-10 items-center justify-center border border-ink/20 bg-[hsl(var(--band-peach))] shadow-sm'
      >
        {open ? <X className='h-4 w-4' /> : <Menu className='h-4 w-4' />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key='menu'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            // Keep this solid so the menu is a calm, uninterrupted surface
            // over the page content.
            className='fixed inset-0 z-[65] flex h-[100dvh] flex-col bg-[hsl(var(--band-peach))]'
            data-lenis-prevent
          >
            <div className='h-20 shrink-0 border-b border-line/10 sm:h-[5.5rem]' />

            <nav
              aria-label='Mobile'
              className='bl-container flex min-h-0 flex-1 flex-col overflow-y-auto pb-4 pt-4'
            >
              {links.map((item, index) => {
                const active =
                  item.href === paths.home
                    ? pathname === item.href
                    : pathname.startsWith(item.href);
                return (
                  <div
                    key={item.href}
                    className='overflow-hidden border-b py-1'
                  >
                    <motion.div
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%' }}
                      transition={{
                        duration: 0.7,
                        ease,
                        delay: 0.05 + index * 0.06,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-baseline gap-4 py-3',
                          active ? 'text-brand-text' : 'text-foreground',
                        )}
                      >
                        <span
                          className={cn(
                            'bl-display text-display-md uppercase',
                            active && 'underline underline-offset-[6px]',
                          )}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.35 }}
              className='bl-container flex shrink-0 items-center justify-between border-t border-line/10 py-5'
            >
              <span className='font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground'>
                {dict.nav.community}
              </span>
              <CommunityLinks dict={dict} />
            </motion.div>

            {/* The header only shows the language switcher from `sm` up, so
                on phones this is the one place to change language. */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.4 }}
              className='bl-container flex shrink-0 items-center justify-between border-t border-line/10 py-5 sm:hidden'
            >
              <span className='font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground'>
                {dict.nav.language}
              </span>
              <LocaleSwitcher current={dict.locale} label={dict.nav.language} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
