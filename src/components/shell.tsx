import type { ReactNode } from 'react'
import Link from 'next/link'
import { copy } from '@/content/copy'
import { path, site, wa, type Lang } from '@/content/site'
import { Logo } from './logo'
import { LanguageLink, Nav } from './nav'

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = copy[lang]
  const { oman, nigeria } = site.licences
  const company = {
    '@context': 'https://schema.org', '@type': 'ProfessionalService',
    name: site.legalName.en, alternateName: site.legalName.ar, url: site.url,
    telephone: site.phones.map((p) => p.display), areaServed: ['OM', 'NG'],
    address: { '@type': 'PostalAddress', streetAddress: 'South Mabela, behind Old Nesto', addressLocality: 'Muscat', addressCountry: 'OM' },
  }
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
        <a className="skip" href="#main">{t.skip}</a>
        <header className="header wrap">
          <Link className="brand" href={path(lang)}>
            <Logo />
            <span>{site.name[lang]}</span>
          </Link>
          <Nav lang={lang} labels={t.nav} menu={t.menu} />
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap footer-in">
            <div>
              <p className="footer-name">{site.legalName[lang]}</p>
              <p>{site.address[lang]}</p>
              <p>{t.countries.cr} <bdi>{site.crNumber}</bdi></p>
              {oman && <p>{t.licence.oman} <bdi>{oman}</bdi></p>}
              {nigeria && <p>{t.licence.nigeria} <bdi>{nigeria}</bdi></p>}
            </div>
            <ul>
              {(['services', 'jobs', 'contact'] as const).map((k) => (
                <li key={k}><Link href={path(lang, k === 'jobs' ? 'job-seekers' : k)}>{t.nav[k]}</Link></li>
              ))}
              <li><LanguageLink lang={lang} /></li>
            </ul>
            <ul>
              {site.phones.map((p) => <li key={p.digits}><a href={`tel:+${p.digits}`}><bdi dir="ltr">{p.display}</bdi></a></li>)}
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              <li><a href={wa()}>{t.message}</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  )
}
