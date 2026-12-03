import type { Metadata } from 'next';
import ArtworkClient from '../components/ArtworkClient';
import { getArtworks } from '../lib/api';

export const metadata: Metadata = {
  title: 'Artwork',
  description: "Explore my gallery of digital illustrations, character art, sketches, and paintings.",
  alternates: {
    canonical: '/artwork',
  },
  openGraph: {
    title: 'Artwork | Rahma Dwin',
    description: "Explore my gallery of digital illustrations, character art, sketches, and paintings.",
    url: '/artwork',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Rahma Dwin Artwork Gallery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artwork | Rahma Dwin',
    description: "Explore my gallery of digital illustrations, character art, sketches, and paintings.",
    images: ['/og.png'],
  },
};

export default async function Artwork() {
  const artworks = await getArtworks(1, 1, 100);
  return <ArtworkClient initialArtworks={artworks.data} />;
}
