import { MetadataRoute } from 'next'
import { SHOW } from '@/lib/trust'

export default function sitemap(): MetadataRoute.Sitemap {
  const about: MetadataRoute.Sitemap = SHOW.about
    ? [{ url: 'https://sharptable.com.ng/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 }]
    : []
  return [
    ...about,
    {
      url: 'https://sharptable.com.ng',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://sharptable.com.ng/pricing',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://sharptable.com.ng/features',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://sharptable.com.ng/for-hotels',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://sharptable.com.ng/faq',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://sharptable.com.ng/partnership',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]
}
