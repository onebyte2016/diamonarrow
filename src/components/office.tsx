import { copy } from '@/content/copy'
import { site, wa, type Lang } from '@/content/site'

export function Office({ lang }: { lang: Lang }) {
  const t = copy[lang].countries
  const ng = site.nigeria
  return (
    <section className="office">
      <div className="wrap">
        <h2>{t.title}</h2>
        <div className="office-grid">
          <div>
            <h3>{t.oman}</h3>
            <p>{site.address[lang]}</p>
            <p><a href={site.mapUrl} target="_blank" rel="noopener">{t.directions}</a></p>
          </div>
          <ul className="phones">
            <li>
              <span>{t.whatsapp}</span>
              <bdi dir="ltr" className="number">{site.whatsapp.display}</bdi>
              <span className="phone-links"><a href={wa()}>{copy[lang].message}</a></span>
            </li>
            {site.phones.map((p) => (
              <li key={p.digits}>
                <span>{p.label[lang]}</span>
                <bdi dir="ltr" className="number">{p.display}</bdi>
                <span className="phone-links">
                  <a href={`tel:+${p.digits}`} aria-label={`${t.call} ${p.display}`}>{t.call}</a>
                </span>
              </li>
            ))}
          </ul>
          <div>
            <h3>{t.nigeria}</h3>
            {ng.address[lang] && <p>{ng.address[lang]}</p>}
            {ng.phoneDigits
              ? <p><a href={`tel:+${ng.phoneDigits}`}><bdi dir="ltr">{ng.phoneDisplay}</bdi></a></p>
              : <><p>{t.nigeriaText}</p><p><a href={wa()}>{copy[lang].message}</a></p></>}
          </div>
        </div>
      </div>
    </section>
  )
}
