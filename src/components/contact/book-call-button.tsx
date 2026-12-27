'use client';

import { getCalApi } from '@calcom/embed-react';
import { CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';

import { hex } from '@/styles/colors';

import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

import { PosthogEventKeys } from '@/constants/posthog-events';

/** One namespace for every modal trigger, so the iframe is shared. */
const NAMESPACE = 'bullahlabs-book';

/** The modal is shared, so every button on the page shares one listener. */
let bookingListenerAdded = false;

/** Deep Plum on the light calendar, a light Burgundy tint on the dark one, so selected
 *  dates and buttons always read clearly. Cal.com needs hex values. */
const BRAND_LIGHT = hex('ink');
const BRAND_DARK = hex('brand-2');

interface BookCallButtonProps {
  /** Bare Cal.com handle, "username" or "username/event". */
  calHandle: string;
  children: ReactNode;
  className?: string;
  /** Hide the calendar glyph, e.g. where the label is long. */
  hideIcon?: boolean;
  /** Runs before the modal opens, e.g. to close a menu underneath it. */
  onOpen?: () => void;
}

/**
 * Opens Cal.com as a modal over the current page.
 *
 * Every "book a call" surface on the site must go through this or through
 * the inline `CalEmbed`: never link out to cal.com. Leaving the site to book
 * loses the visitor, and the embed already covers both cases.
 */
export function BookCallButton({
  calHandle,
  children,
  className,
  hideIcon,
  onOpen,
}: BookCallButtonProps) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      if (cancelled) return;
      cal('ui', {
        layout: 'month_view',
        theme: 'light',
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          light: { 'cal-brand': BRAND_LIGHT },
          dark: { 'cal-brand': BRAND_DARK },
        },
      });
      // Fetch the booking page early so the modal opens without a blank wait.
      cal('preload', { calLink: calHandle });
      if (!bookingListenerAdded) {
        bookingListenerAdded = true;
        cal('on', {
          action: 'bookingSuccessfulV2',
          callback: () =>
            track(PosthogEventKeys.CALL_BOOKED, { surface: 'modal' }),
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [calHandle]);

  const open = async () => {
    onOpen?.();
    track(PosthogEventKeys.BOOK_CALL_CLICKED);
    const cal = await getCalApi({ namespace: NAMESPACE });
    cal('modal', {
      calLink: calHandle,
      config: { layout: 'month_view' },
    });
  };

  return (
    <button
      type='button'
      data-cta='book-call'
      onClick={open}
      className={cn('inline-flex items-center gap-2', className)}
    >
      {!hideIcon && <CalendarDays className='h-4 w-4' aria-hidden='true' />}
      {children}
    </button>
  );
}
