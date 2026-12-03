import type { Metadata } from 'next';
import AnimationsClient from '../components/AnimationsClient';
import { getAnimations } from '../lib/api';

export const metadata: Metadata = {
  title: 'Animations',
  description: "Watch my 2D animation projects, motion studies, and animated works.",
  alternates: {
    canonical: '/animations',
  },
  openGraph: {
    title: 'Animations | Rahma Dwin',
    description: "Watch my 2D animation projects, motion studies, and animated works.",
    url: '/animations',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Rahma Dwin Animations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Animations | Rahma Dwin',
    description: "Watch my 2D animation projects, motion studies, and animated works.",
    images: ['/og.png'],
  },
};

export default async function Animations() {
  const animations = await getAnimations(1, 1, 100);
  return <AnimationsClient initialAnimations={animations.data} />;
}
