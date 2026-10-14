export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/private/'], // Disallow API and private routes
    },
    sitemap: 'https://jsrcompliance.in/sitemap.xml',
  }
}
