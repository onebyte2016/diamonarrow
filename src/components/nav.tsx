'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { Copy } from '@/content/copy'
import { path, type Lang } from '@/content/site'

// Switches language and stays on the same page.
export function LanguageLink({ lang }: { lang: Lang }) {
  const now = usePathname()
  const other = lang === 'ar' ? now.replace(/^\/ar(?=\/|$)/, '') || '/' : `/ar${now}`
  return lang === 'ar'
    ? <a href={other} lang="en" hrefLang="en">English</a>
    : <a href={other} lang="ar" hrefLang="ar">العربية</a>
}

export function Nav({ lang, labels, menu }: { lang: Lang; labels: Copy['nav']; menu: string }) {
  const now = usePathname()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [now])
  const items = [['services', labels.services], ['job-seekers', labels.jobs], ['contact', labels.contact]]
  return (
    <>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{menu}</button>
      <nav id="nav" className={open ? 'nav open' : 'nav'}>
        {items.map(([slug, label]) => {
          const href = path(lang, slug)
          return <Link key={slug} href={href} aria-current={now.replace(/\/?$/, '/') === href ? 'page' : undefined}>{label}</Link>
        })}
        <LanguageLink lang={lang} />
      </nav>
    </>
  )
}
