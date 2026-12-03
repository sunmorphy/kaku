import type { Metadata } from 'next';
import PortfolioClient from '../components/PortfolioClient';
import { getProjects } from '../lib/api';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: "Browse my portfolio featuring 2D art, illustration, and design projects.",
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio | Rahma Dwin',
    description: "Browse my portfolio featuring 2D art, illustration, and design projects.",
    url: '/portfolio',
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
    title: 'Portfolio | Rahma Dwin',
    description: "Browse my portfolio featuring 2D art, illustration, and design projects.",
    images: ['/og.png'],
  },
};

export default async function Portfolio() {
  const projects = await getProjects(1, 1, 100);
  return <PortfolioClient initialProjects={projects.data} />;
}
