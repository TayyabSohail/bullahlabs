import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import { siteConfig } from '@/config/site';
import { paths } from '@/constants/paths';

/**
 * Bullah Labs Primary Logo, copied unchanged from the revised brand kit
 * ("Logo files without spacing/Bullah Labs_01.svg"): Deep Plum + Burgundy,
 * the light treatment. The charkha's light details are knocked out of the
 * artwork, so always place the logo on a light surface (Off-White or
 * white), never on Deep Plum: there the details would disappear.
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

/**
 * Conscious AI Primary Logo, copied unchanged from the revised Conscious AI
 * kit ("Conscious AI Design Kit/Conscious AI_01.svg"). Its lettering is
 * Midnight Navy, so it is drawn for light surfaces: only place it on Soft
 * Ivory or white, never on navy. The kit has no dark-background or
 * icon-only file.
 */
const CONSCIOUS_LOGO = {
  src: '/brand/conscious-ai/logo.svg',
  width: 1829,
  height: 437,
  alt: 'Conscious AI by Bullah Labs',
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
  /** Which brand's logo to show. Both need a light surface. */
  brand?: 'bullah' | 'conscious';
}

export function Logo({
  className,
  compact,
  linked = true,
  priority,
  brand = 'bullah',
}: LogoProps) {
  const conscious = brand === 'conscious';
  const art = conscious ? CONSCIOUS_LOGO : compact ? MARK : LOGO;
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
