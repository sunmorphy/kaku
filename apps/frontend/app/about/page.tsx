import type { Metadata } from 'next';
import AboutClient from '../components/AboutClient';
import { getProfile } from '../lib/api';

export const metadata: Metadata = {
  title: 'About',
  description: "About my background, experience, and journey as a 2D artist and animator.",
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About | Rahma Dwin',
    description: "About my background, experience, and journey as a 2D artist and animator.",
    url: '/about',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'About Rahma Dwin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Rahma Dwin',
    description: "About my background, experience, and journey as a 2D artist and animator.",
    images: ['/og.png'],
  },
};

export default async function About() {
  const profile = await getProfile();
  return <AboutClient initialProfile={profile} />;
}
