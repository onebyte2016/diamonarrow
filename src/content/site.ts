// Company details. Change them here and every page updates.
export const site = {
  url: 'https://diamondarrowglobal.com',
  name: { en: 'Diamond Arrow', ar: 'السهم الماسي' },
  legalName: {
    en: 'Diamond Arrow Trading and Contracting Company',
    ar: 'شركة السهم الماسي للتجارة والمقاولات',
  },
  crNumber: '1406976',

  // The first number receives the enquiry form and all "Message us" buttons.
  phones: [
    { label: { en: 'Lovely Best', ar: 'لايفلي بست' }, display: '+968 7851 8984', digits: '96878518984' },
    { label: { en: 'Office', ar: 'المكتب' }, display: '+968 9584 1339', digits: '96895841339' },
  ],

  address: {
    en: 'South Mabela, behind Old Nesto, Muscat, Oman',
    ar: 'المعبيلة الجنوبية، خلف نستو القديم، مسقط، عُمان',
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nesto+South+Mabela+Muscat',

  // Leave empty until you have the details. Anything filled in appears on the site by itself.
  email: '',
  nigeria: { address: { en: '', ar: '' }, phoneDisplay: '', phoneDigits: '' },
  licences: { oman: '', nigeria: '' },
}

export type Lang = 'en' | 'ar'

export const wa = (text?: string) =>
  `https://wa.me/${site.phones[0].digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const path = (lang: Lang, page = '') => `${lang === 'ar' ? '/ar' : ''}/${page ? `${page}/` : ''}`
