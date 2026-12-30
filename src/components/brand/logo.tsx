import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import { siteConfig } from '@/config/site';
import { paths } from '@/constants/paths';

/**
 * Bullah Labs Primary Logo, copied unchanged from the revised brand kit
 * ("Logo files without spacing/Bullah Labs_01.svg"): Deep Plum + Burgundy,
 * the light treatment. The charkha's light details are knocked out of the
 * artwork, so this file only works on a light surface (Off-White).
 *
 * On Deep Plum use LOGO_DARK, the guide's Alt Primary Logo: the same
 * artwork with its Deep Plum shapes filled Off-White (Burgundy unchanged),
 * exactly as the "Logo variation" and "Logo background" pages show it. Pick
 * the version with the `surface` prop; never put one on the other's surface.
 *
 * /brand/logo-mark.svg (iconmark only) is not a kit file: it is the charkha
 * taken unchanged from logo.svg (shapes and colours as delivered), made with
 * the user's approval because the kit has no icon-only file. It only feeds
 * the favicon script.
 *
 * The name is drawn as paths, so translators and browser translate
 * extensions cannot rewrite it; the alt text carries it for assistive tech.
 */
const LOGO = { src: '/brand/logo.svg', width: 1757, height: 753 } as const;
const LOGO_DARK = { ...LOGO, src: '/brand/logo-dark.svg' } as const;

/**
 * Conscious AI Primary Logo, copied unchanged from the revised Conscious AI
 * kit ("Conscious AI Design Kit/Conscious AI_01.svg"). Its lettering is
 * Midnight Navy, so it is drawn for light surfaces. On navy use
 * CONSCIOUS_LOGO_DARK, the guide's Alt Primary Logo: the same artwork with
 * its navy shapes filled Soft Ivory (Mauve and Amber unchanged).
 */
const CONSCIOUS_LOGO = {
  src: '/brand/conscious-ai/logo.svg',
  width: 1829,
  height: 437,
  alt: 'Conscious AI by Bullah Labs',
} as const;
const CONSCIOUS_LOGO_DARK = {
  ...CONSCIOUS_LOGO,
  src: '/brand/conscious-ai/logo-dark.svg',
} as const;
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
  /** Which brand's logo to show. */
  brand?: 'bullah' | 'conscious';
  /**
   * The surface the logo sits on: 'light' (Off-White, the default) or
   * 'dark' (Deep Plum or Midnight Navy), which picks the Alt logo.
   */
  surface?: 'light' | 'dark';
}

export function Logo({
  className,
  compact,
  linked = true,
  priority,
  brand = 'bullah',
  surface = 'light',
}: LogoProps) {
  const conscious = brand === 'conscious';
  const dark = surface === 'dark';
  const art = conscious
    ? dark
      ? CONSCIOUS_LOGO_DARK
      : CONSCIOUS_LOGO
    : compact
      ? MARK
      : dark
        ? LOGO_DARK
        : LOGO;
  const content = (
    <span className={cn('group/logo inline-flex items-center', className)}>
      <Image
        src={art.src}
        width={art.width}
        height={art.height}
        alt={conscious ? CONSCIOUS_LOGO.alt : siteConfig.name}
        priority={priority}
        unoptimized
        draggable={false}
        className={cn(
          'w-auto shrink-0 select-none transition-transform duration-500 ease-out-expo group-hover/logo:-translate-y-0.5',
          // The Conscious AI lockup is wide (4.2:1), so it runs shorter to
          // keep the header row from crowding.
          conscious ? 'h-8 sm:h-10' : 'h-11 sm:h-[3.25rem]',
        )}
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
