import { OG_SIZE, renderConsciousOgCard } from '@/lib/og/card';

export const alt = 'Conscious AI - Use AI on your terms.';
export const size = OG_SIZE;
export const contentType = 'image/png';

/** Share card for the Conscious AI program, in the Conscious AI theme. */
export default function ConsciousAiOpenGraphImage() {
  return renderConsciousOgCard({
    kicker: 'Conscious AI',
    title: 'Use AI on your terms.',
    accent: [2, 3, 4],
    body: 'Free, practical lessons on when AI helps, which tool fits, and what it really costs.',
    aside: { kind: 'receipt' },
  });
}
