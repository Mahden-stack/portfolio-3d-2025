import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/', // Si jamais tu as des dossiers privés
    },
    sitemap: 'https://haidaramahamane.com/sitemap.xml', // Remplace par ton vrai domaine
  }
}