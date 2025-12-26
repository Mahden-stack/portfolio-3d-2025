import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'], 
  variable: '--font-space'
})

// 1. Configuration du Viewport (Mobile Friendly)
export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

// 2. Les Métadonnées complètes
export const metadata: Metadata = {
  metadataBase: new URL('https://haidaramahamane.com'), // REMPLACE PAR TON VRAI DOMAINE QUAND TU L'AURAS
  title: {
    default: 'Haidara Mahamane | Architecte Web & Développeur Laravel',
    template: '%s | Haidara Mahamane'
  },
  description: 'Portfolio de Haidara Mahamane, Architecte Web basé à Bamako. Expert en développement Laravel, Next.js, 3D Web (R3F) et solutions IA.',
  keywords: [
    'Haidara Mahamane', 
    'Développeur Web Mali', 
    'Architecte Web Bamako', 
    'Laravel Expert', 
    'Next.js Developer', 
    'React Three Fiber', 
    'Portfolio 3D', 
    'Fullstack Developer'
  ],
  authors: [{ name: 'Haidara Mahamane' }],
  creator: 'Haidara Mahamane',
  publisher: 'Haidara Mahamane',
  
  // 3. Open Graph (Pour LinkedIn, Facebook, WhatsApp)
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://haidaramahamane.com',
    title: 'Haidara Mahamane | Architecte Web & Innovation',
    description: 'Découvrez mes projets en architecture web complexe, Laravel et 3D immersive.',
    siteName: 'Portfolio Haidara Mahamane',
    images: [
      {
        url: '/og-image.jpg', // Il faudra créer une image de capture d'écran de ton site
        width: 1200,
        height: 630,
        alt: 'Portfolio 3D Haidara Mahamane',
      },
    ],
  },
  
  // 4. Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Haidara Mahamane | Architecte Web',
    description: 'Expertise Laravel, Next.js et IA.',
    images: ['/og-image.jpg'],
  },

  // 5. Icônes
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${spaceGrotesk.className} antialiased bg-black`}>
        {/* On injecte les données structurées JSON-LD pour Google */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Haidara Mahamane',
              jobTitle: 'Architecte Web & Développeur Fullstack',
              url: 'https://haidaramahamane.com',
              sameAs: [
                'https://github.com/Mahden-stack',
                'https://linkedin.com/in/haidara-mahamane',
                // Ajoute tes autres réseaux ici
              ],
              knowsAbout: ['Laravel', 'React', 'Next.js', 'Three.js', 'Artificial Intelligence', 'Software Architecture'],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bamako',
                addressCountry: 'Mali'
              }
            }),
          }}
        />
        <Navigation />
        {children}
      </body>
    </html>
  )
}