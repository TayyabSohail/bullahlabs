'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowRight, BellRing, Check, Loader2, X } from 'lucide-react';
import Link from 'next/link';
import { useAction } from 'next-safe-action/hooks';
import { useEffect, useId, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { joinCourseList } from '@/actions/course-signup';

import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';

import { track } from '@/lib/analytics';
import { getCampaign } from '@/lib/campaign';
import {
  hasJoinedCourseWaitlist,
  markCourseWaitlistJoined,
} from '@/lib/course-waitlist-cookie';
import { cn } from '@/lib/utils';

import { paths } from '@/constants/paths';
import { PosthogEventKeys } from '@/constants/posthog-events';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { createCourseEmailSchema } from '@/schema/course-signup';

interface CourseSignupProps {
  dict: Dictionary;
  /** Which page the form is on, stored with the signup. */
  source: string;
  /** `panel` is the full card with heading; `inline` is just the field. */
  variant?: 'panel' | 'inline';
  /** For the inline field: the surface it sits on. */
  tone?: 'light' | 'dark';
  /** Button label, when the surrounding copy asks for a different verb. */
  submitLabel?: string;
  /** Panel heading overrides, for a page that frames the sign-up its own way. */
  kicker?: string;
  title?: string;
  body?: string;
  /** Hide the "training for a team" link under the panel. */
  teamLink?: boolean;
  /** Hide the privacy line under the field (the footer links the policy). */
  consent?: boolean;
  className?: string;
}

/**
 * "Tell me when the modules open": one email field. The address goes to
 * `course_signups` and the inbox; the thank-you opens as a small modal over
 * the page and the form stays put, cleared, underneath.
 */
export function CourseSignup({
  dict,
  source,
  variant = 'panel',
  tone = 'light',
  submitLabel,
  kicker,
  title,
  body,
  teamLink = true,
  consent = true,
  className,
}: CourseSignupProps) {
  const t = dict.program.signup;
  // The server checks the address with English messages; this copy of the
  // check reads in the visitor's language, so a bad address is caught here.
  const emailSchema = useMemo(
    () => createCourseEmailSchema(t.errors),
    [t.errors],
  );
  const id = useId();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState<null | { alreadyOnList: boolean }>(null);
  const [error, setError] = useState<string | null>(null);
  const [alreadyJoined, setAlreadyJoined] = useState(false);

  useEffect(() => {
    setAlreadyJoined(hasJoinedCourseWaitlist());
  }, []);

  const { execute, isExecuting } = useAction(joinCourseList, {
    onSuccess: ({ data, input }) => {
      track(PosthogEventKeys.COURSE_SIGNUP, {
        source,
        campaign: input.utmCampaign,
        already_on_list: Boolean(data?.alreadyOnList),
      });
      markCourseWaitlistJoined();
      setAlreadyJoined(true);
      setDone({ alreadyOnList: Boolean(data?.alreadyOnList) });
      setEmail('');
    },
    onError: ({ error: actionError }) => {
      const fieldError = actionError.validationErrors?.fieldErrors?.email?.[0];
      const message = fieldError ?? actionError.serverError ?? t.errorGeneric;
      setError(message);
      if (!fieldError) toast.error(message);
    },
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const checked = emailSchema.safeParse(email);
    if (!checked.success) {
      setError(checked.error.issues[0]?.message ?? t.errors.emailInvalid);
      return;
    }
    const form = new FormData(event.currentTarget);
    execute({
      email: checked.data,
      locale: dict.locale,
      source,
      // The landing URL's utm_campaign, remembered across pages.
      utmCampaign: getCampaign(),
      trap: String(form.get('trap') ?? ''),
    });
  };

  const inline = variant === 'inline';
  // The panel is always ink; the inline field follows its surface.
  const dark = !inline || tone === 'dark';

  // Built from the dialog parts rather than DialogContent so the backdrop can
  // stay light: DialogContent bakes in a near-black overlay.
  const confirmation = (
    <Dialog
      open={done !== null}
      onOpenChange={(open) => {
        if (!open) setDone(null);
      }}
    >
      <DialogPortal>
        <DialogOverlay className='bg-ink/25 backdrop-blur-[2px]' />
        <DialogPrimitive.Content className='bl-card fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 px-7 pb-8 pt-9 text-center shadow-[4px_4px_0_0_hsl(var(--brand))] duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:px-9'>
          <span className='mx-auto flex h-12 w-12 items-center justify-center bg-brand text-brand-foreground'>
            <Check className='h-6 w-6' strokeWidth={2.5} />
          </span>
          <DialogTitle className='bl-display mt-6 text-2xl leading-tight tracking-[-0.01em] text-ink'>
            {done?.alreadyOnList ? t.alreadyTitle : t.doneTitle}
          </DialogTitle>
          <DialogDescription className='mt-3 text-[15px] leading-relaxed text-muted-foreground'>
            {t.doneBody}
          </DialogDescription>
          <DialogClose className='absolute right-4 top-4 p-1 text-ink/50 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60'>
            <X className='h-4 w-4' />
            <span className='sr-only'>{t.doneClose}</span>
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );

  const field = alreadyJoined ? (
    <p
      role='status'
      className={cn(
        'flex min-h-12 items-center justify-center border px-4 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.14em]',
        dark
          ? 'border-brand/60 bg-brand/10 text-brand-2'
          : 'border-brand/60 bg-brand-soft/40 text-brand-text',
      )}
    >
      {t.alreadyTitle}
    </p>
  ) : (
    <form onSubmit={onSubmit} noValidate className='w-full'>
      <label htmlFor={`${id}-email`} className='sr-only'>
        {t.email}
      </label>
      <div className='flex flex-col gap-2 sm:flex-row sm:items-stretch'>
        <input
          id={`${id}-email`}
          type='email'
          name='email'
          autoComplete='email'
          inputMode='email'
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? `${id}-error` : consent ? `${id}-consent` : undefined
          }
          className={cn(
            // The min-height keeps the field full size when the row is
            // stacked (phones, the popup), where a flex-1 basis would
            // otherwise squeeze it down to its text height.
            'h-12 min-h-12 w-full min-w-0 shrink-0 border px-4 text-[15px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/60 sm:w-auto sm:flex-1',
            dark
              ? 'border-white/20 bg-[hsl(var(--ink-2))] text-white placeholder:text-white/40'
              : 'border-line bg-surface text-ink placeholder:text-muted-foreground',
            error && 'border-destructive',
          )}
        />
        {/* Honeypot */}
        <input
          type='text'
          name='trap'
          tabIndex={-1}
          autoComplete='off'
          aria-hidden='true'
          className='absolute -left-[9999px] h-0 w-0 opacity-0'
        />
        <button
          type='submit'
          disabled={isExecuting}
          className={cn(
            'bl-btn inline-flex h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] disabled:opacity-60 sm:w-auto',
            dark
              ? 'border border-white/20 bg-surface text-ink hover:bg-brand-soft'
              : 'bl-btn-primary',
          )}
        >
          {isExecuting ? (
            <Loader2 className='h-4 w-4 animate-spin' />
          ) : (
            <BellRing className='h-4 w-4' />
          )}
          {submitLabel ?? t.submit}
        </button>
      </div>
      {error ? (
        <p id={`${id}-error`} className='mt-2 text-xs text-destructive'>
          {error}
        </p>
      ) : consent ? (
        <p
          id={`${id}-consent`}
          className={cn(
            'mt-2.5 text-xs leading-relaxed',
            dark ? 'text-white/55' : 'text-muted-foreground',
          )}
        >
          {t.consentBefore}{' '}
          <Link
            href={paths.legal.privacy}
            className={cn(
              'underline underline-offset-2',
              dark ? 'hover:text-white' : 'hover:text-ink',
            )}
          >
            {t.consentLink}
          </Link>
          {t.consentAfter}
        </p>
      ) : null}
    </form>
  );

  if (inline) {
    return (
      <div className={className}>
        {field}
        {confirmation}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bl-card bl-card-ink relative p-6 text-white sm:p-8',
        className,
      )}
    >
      <div className='relative'>
        <p className='bl-kicker text-white/60'>{kicker ?? t.kicker}</p>
        <h3 className='bl-display mt-4 text-2xl text-white sm:text-3xl'>
          {title ?? t.title}
        </h3>
        <p className='mt-3 max-w-md text-sm leading-relaxed text-white/65'>
          {body ?? t.body}
        </p>
        <div className='mt-6'>{field}</div>
        {teamLink && (
          <Link
            href={paths.contact}
            className='bl-action mt-5 text-brand-2 hover:text-white'
          >
            {t.teamLink}
            <ArrowRight className='h-3.5 w-3.5' />
          </Link>
        )}
      </div>
      {confirmation}
    </div>
  );
}
