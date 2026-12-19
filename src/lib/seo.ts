import { type Metadata } from 'next'

export const siteName = 'Punto Med S.A.M.'
export const siteUrl = new URL('https://www.puntomed.com')

export function pageMetadata(
  path: `/${string}`,
  pageTitle: string,
  description: string,
): Metadata {
  const title = `${pageTitle} | Punto Med`
  const url = new URL(path, siteUrl)
  const image = new URL('/opengraph.png', siteUrl)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName,
      url,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: 'Punto Med home appliances',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
