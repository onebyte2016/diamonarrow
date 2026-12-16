import Link from 'next/link'
import { copy } from '@/content/copy'
import { path, wa, type Lang } from '@/content/site'
import { EnquiryForm } from './enquiry-form'
import { GemMap } from './gem-map'
import { Office } from './office'

type P = { lang: Lang }

export function HomePage({ lang }: P) {
  const t = copy[lang]
  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.text}</p>
          <p className="actions">
            <a className="btn" href={wa()}>{t.message}</a>
            <Link href={path(lang, 'services')}>{t.hero.secondary}</Link>
          </p>
        </div>
        <GemMap t={t.hero} />
      </section>

      <section className="need wrap">
        <h2>{t.need.title}</h2>
        {t.groups.map((g) => (
          <div className="need-row" key={g.id}>
            <h3>{g.name}</h3>
            <ul>
              {g.services.map((s) => <li key={s.id}><Link href={`${path(lang, 'services')}#${s.id}`}>{s.name}</Link></li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="jobs-band">
        <div className="wrap">
          <h2>{t.jobsBand.title}</h2>
          <div>
            <p>{t.jobsBand.text}</p>
            <p><Link href={path(lang, 'job-seekers')}>{t.jobsBand.link}</Link></p>
          </div>
        </div>
      </section>

      <Office lang={lang} />
    </>
  )
}

export function ServicesPage({ lang }: P) {
  const t = copy[lang], s = t.servicesPage
  return (
    <>
      <div className="page-head wrap"><h1>{s.title}</h1><p className="lead">{s.text}</p></div>
      {t.groups.map((g) => (
        <section className="group wrap" key={g.id} id={g.id}>
          <div className="group-head"><h2>{g.name}</h2><p>{g.intro}</p></div>
          <div>
            {g.services.map((x) => (
              <article className="service" id={x.id} key={x.id}>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <div className="send"><h4>{s.send}</h4><p>{x.send}</p></div>
                <a className="ask" href={wa(s.waText(x.name))} aria-label={`${s.ask}: ${x.name}`}>{s.ask}</a>
              </article>
            ))}
          </div>
        </section>
      ))}
      <Office lang={lang} />
    </>
  )
}

export function JobsPage({ lang }: P) {
  const t = copy[lang].jobs
  return (
    <>
      <div className="page-head wrap"><h1>{t.title}</h1><p className="lead">{t.text}</p></div>
      <section className="wrap rules">
        {t.rules.map((r) => <div key={r.name}><h2>{r.name}</h2><p>{r.text}</p></div>)}
      </section>
      <div className="wrap note">
        <p>{t.note}</p>
        <p>{t.sources}</p>
        <ul>
          <li><a href="https://www.omanobserver.om/article/1197591/oman/labour/oman-introduces-two-year-domestic-worker-recruitment-guarantee">{t.s1}</a></li>
          <li><a href="https://labour.gov.ng/recruiters-licence/">{t.s2}</a></li>
        </ul>
      </div>
      <section className="jobs-band">
        <div className="wrap">
          <h2>{t.applyTitle}</h2>
          <div><p>{t.applyText}</p><a className="btn" href={wa(t.applyWa)}>{copy[lang].message}</a></div>
        </div>
      </section>
    </>
  )
}

export function ContactPage({ lang }: P) {
  const t = copy[lang].contact
  return (
    <>
      <div className="contact wrap">
        <div className="page-head"><h1>{t.title}</h1><p className="lead">{t.text}</p></div>
        <EnquiryForm lang={lang} />
      </div>
      <Office lang={lang} />
    </>
  )
}
