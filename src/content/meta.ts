import type { Metadata } from 'next'
import { copy } from './copy'
import { path, site, type Lang } from './site'

export function meta(lang: Lang, page = ''): Metadata {
  const t = copy[lang]
  const [title, description] = ({
    '': [t.meta.home, t.meta.desc],
    services: [`${t.nav.services} | ${site.name[lang]}`, t.meta.servicesDesc],
    'job-seekers': [`${t.jobs.title} | ${site.name[lang]}`, t.meta.jobsDesc],
    contact: [`${t.contact.title} | ${site.name[lang]}`, t.meta.contactDesc],
  } as Record<string, string[]>)[page]
  return {
    metadataBase: new URL(site.url), title, description,
    icons: { icon: '/icon.svg' },
    alternates: { canonical: path(lang, page), languages: { en: path('en', page), ar: path('ar', page), 'x-default': path('en', page) } },
    openGraph: { title, description, url: path(lang, page), siteName: site.name.en, locale: lang === 'ar' ? 'ar_OM' : 'en', type: 'website', images: [{ url: '/share.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  }
}
