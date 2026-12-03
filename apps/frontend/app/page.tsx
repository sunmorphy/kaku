import type { Metadata } from 'next';
import HomeClient from './components/HomeClient';
import { getProfile } from './lib/api';

export const metadata: Metadata = {
  title: 'Rahma Dwin | 2D Artist & Animator',
  description: '2D Artist | Character Visdev',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Rahma Dwin | 2D Artist & Animator',
    description: '2D Artist | Character Visdev',
    url: '/',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Rahma Dwin Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahma Dwin | 2D Artist & Animator',
    description: '2D Artist | Character Visdev',
    images: ['/og.png'],
  },
};

export default async function Home() {
  const profile = await getProfile();
  return <HomeClient initialProfile={profile} />;
}
