import { type MetadataRoute } from 'next'

import { loadCaseStudies } from '@/lib/mdx'
import { siteUrl } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const caseStudies = await loadCaseStudies()
  const paths = [
    '/',
    '/about',
    '/contact',
    '/privacy-policy',
    '/process',
    '/products',
    '/work',
    ...caseStudies.map(({ href }) => href),
  ]

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }))
}
