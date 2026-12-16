'use client'
import { useState, type FormEvent } from 'react'
import { copy } from '@/content/copy'
import { wa, type Lang } from '@/content/site'

export function EnquiryForm({ lang }: { lang: Lang }) {
  const t = copy[lang].contact
  const [link, setLink] = useState('')

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const lines = ['name', 'where', 'service', 'details'].map((key, i) => `${t.labels[i]}: ${String(f.get(key)).trim()}`)
    const url = wa([t.hello, ...lines].join('\n'))
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>{t.name}<input name="name" autoComplete="name" required maxLength={80} /></label>
      <label>{t.where}<select name="where">{t.places.map((p) => <option key={p}>{p}</option>)}</select></label>
      <label>{t.service}
        <select name="service" required defaultValue="">
          <option value="" disabled>{t.choose}</option>
          {copy[lang].groups.map((g) => (
            <optgroup key={g.id} label={g.name}>{g.services.map((s) => <option key={s.id}>{s.name}</option>)}</optgroup>
          ))}
          <option>{t.other}</option>
        </select>
      </label>
      <label>{t.details}<textarea name="details" rows={5} required maxLength={1200} /></label>
      <button className="btn">{t.submit}</button>
      <p role="status">{link && <>{t.done} <a href={link} target="_blank" rel="noopener">{t.doneLink}</a>.</>}</p>
    </form>
  )
}
