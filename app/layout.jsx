import './globals.css';
import { person } from '@/lib/data';

const title = 'Epparla Hruthik | AI/ML Engineer | Generative AI & Machine Learning';
const description = 'Epparla Hruthik is an AI/ML Engineer at Codeon Technologies Private Limited with 2+ years of experience in Machine Learning, Generative AI, RAG, Python and scalable AI-powered applications.';

export const metadata = {
  metadataBase: new URL(person.site),
  title, description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: person.site, siteName: 'Epparla Hruthik', type: 'website', images: [{ url: '/hruthik.jpg', width: 800, height: 800, alt: 'Epparla Hruthik' }] },
  twitter: { card: 'summary', title, description, images: ['/hruthik.jpg'] },
};
export const viewport = { themeColor: '#060a14', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: person.name, jobTitle: person.role,
  worksFor: { '@type': 'Organization', name: person.company }, url: person.site, email: person.email,
  telephone: person.phone, image: `${person.site}/hruthik.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Tirupati', addressRegion: 'Andhra Pradesh', addressCountry: 'IN' },
  sameAs: [person.linkedin, person.github],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sree Vidyanikethan Engineering College' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
