interface StructuredDataProps {
  data: object;
}

export default function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

export function createPersonSchema(sameAs: string[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rahma Dwin",
    "alternateName": ["Rahma Dwin", "Rahma Dwi Nanda", "Kaku"],
    "jobTitle": "2D Artist",
    "url": siteUrl,
    "mainEntityOfPage": siteUrl,
    ...(sameAs.length > 0 ? { "sameAs": sameAs } : {}),
    "description": "2D Artist | Character Visdev",
    "knowsAbout": ["2D Art", "Digital Art", "Traditional Art", "Artwork", "Animation", "Anime", "Sketch", "Illustration", "Painting"],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "2D Artist"
    }
  };
}

export const personSchema = createPersonSchema();

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Rahma Dwin Portfolio",
  "alternateName": ["Rahma Dwin", "Rahma", "Kaku", "Portfolio"],
  "url": siteUrl,
  "description": "2D Artist | Character Visdev",
  "author": {
    "@type": "Person",
    "name": "Rahma Dwin"
  }
};

export const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": "Rahma Dwin's Portfolio",
  "description": "A collection of Rahma's projects and artworks",
  "creator": {
    "@type": "Person",
    "name": "Rahma Dwin"
  }
};