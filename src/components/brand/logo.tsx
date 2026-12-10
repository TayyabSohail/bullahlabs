import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import { siteConfig } from '@/config/site';
import { paths } from '@/constants/paths';

/**
 * Brand artwork from the Bullah Labs brand kit ("Logo files without
 * spacing/Bullah Labs_01.svg"), split into two files:
 *
 *   /brand/logo.svg       Primary Logo: charkha iconmark + "Bullah / Labs"
 *   /brand/logo-mark.svg  Iconmark only
 *
 * Both are the light treatment from the guideline (Deep Plum + Dusty Rose on
 * a light background). The charkha's light details are knocked out of the
 * artwork, so always place the logo on a light surface (Soft Blush or
 * white), never on Deep Plum: there the details would disappear.
 *
 * The name is drawn as paths, so translators and browser translate
 * extensions cannot rewrite it; the alt text carries it for assistive tech.
 */
const LOGO = { src: '/brand/logo.svg', width: 1757, height: 753 } as const;
const MARK = { src: '/brand/logo-mark.svg', width: 962, height: 753 } as const;

interface LogoMarkProps {
  className?: string;
  priority?: boolean;
}

/** The charkha iconmark on its own. */
export function LogoMark({ className, priority }: LogoMarkProps) {
  return (
    <Image
      src={MARK.src}
      width={MARK.width}
      height={MARK.height}
      alt=''
      aria-hidden='true'
      priority={priority}
      unoptimized
      draggable={false}
      className={cn('h-10 w-auto shrink-0 select-none', className)}
    />
  );
}

interface LogoProps {
  className?: string;
  /** Preload the logo; set in the header where it is above the fold. */
  priority?: boolean;
  /** Show only the iconmark, without "Bullah Labs". */
  compact?: boolean;
  /** Wraps in a link to the homepage unless false. */
  linked?: boolean;
}

export function Logo({
  className,
  compact,
  linked = true,
  priority,
}: LogoProps) {
  const art = compact ? MARK : LOGO;
  const content = (
    <span className={cn('group/logo inline-flex items-center', className)}>
      <Image
        src={art.src}
        width={art.width}
        height={art.height}
        alt={siteConfig.name}
        priority={priority}
        unoptimized
        draggable={false}
        className='h-11 w-auto shrink-0 select-none transition-transform duration-500 ease-out-expo group-hover/logo:-translate-y-0.5 sm:h-[3.25rem]'
      />
    </span>
  );

  if (!linked) return content;

  return (
    <Link
      href={paths.home}
      aria-label={`${siteConfig.name} home`}
      className='rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
    >
      {content}
    </Link>
  );
}
