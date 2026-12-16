import type { Lang } from './site'

type Service = { id: string; name: string; text: string; send: string }
type Group = { id: string; name: string; intro: string; services: Service[] }

const en = {
  nav: { home: 'Home', services: 'Services', jobs: 'Job seekers', contact: 'Contact' },
  menu: 'Menu',
  skip: 'Skip to content',
  message: 'Message us on WhatsApp',
  hero: {
    title: 'Staff, visas and travel across Oman and Nigeria',
    text: 'Diamond Arrow recruits workers, handles visas, clears goods through customs and cleans buildings. Our head office is in Muscat.',
    secondary: 'See all services',
    map: 'Map of Africa and Arabia with an arrow from Nigeria to our head office in Muscat, Oman',
    nigeria: 'Nigeria',
    muscat: 'Muscat',
    head: 'Head office',
  },
  need: { title: 'What do you need?' },
  servicesPage: {
    title: 'Services',
    text: 'Find what you need, then send us the details listed under it. We can answer faster when we have them.',
    send: 'What to send us',
    ask: 'Ask about this',
    waText: (s: string) => `Hello Diamond Arrow, I would like to ask about: ${s}.`,
  },
  groups: [
    {
      id: 'hire', name: 'Hire people', intro: 'For households, contractors and companies.',
      services: [
        { id: 'housemaid', name: 'Housemaid recruitment', text: 'We recruit domestic workers for families in Oman.', send: 'Size of the household, the main duties, and when you need someone to start.' },
        { id: 'labour', name: 'Labour recruitment', text: 'We recruit general and skilled workers for sites, workshops and facilities.', send: 'Trades, number of workers, work location and start date.' },
        { id: 'direct', name: 'Direct employment', text: 'We find the candidate and you employ them directly, on your own contract.', send: 'Job title, duties, salary range and the experience you expect.' },
      ],
    },
    {
      id: 'visas', name: 'Get a visa', intro: 'For people who want to invest in Oman.',
      services: [
        { id: 'investor', name: 'Investor visa services', text: 'We help investors prepare and submit their visa application.', send: 'Your nationality, the type of business and whether the company is already registered.' },
      ],
    },
    {
      id: 'travel', name: 'Travel or move goods', intro: 'For passengers, importers and exporters.',
      services: [
        { id: 'travel-agency', name: 'Travel agency', text: 'We arrange travel for individuals, families and groups of workers.', send: 'Travel dates, departure and arrival cities, and number of passengers.' },
        { id: 'customs', name: 'Customs clearance', text: 'We handle the paperwork that gets your shipment through customs.', send: 'What you are shipping, where from, the port or airport, and the invoice and packing list if you have them.' },
      ],
    },
    {
      id: 'cleaning', name: 'Keep a building clean', intro: 'For owners, tenants and property managers.',
      services: [
        { id: 'building-cleaning', name: 'General building cleaning', text: 'We clean homes, offices and whole buildings.', send: 'Type of building, approximate size, location and how often you need cleaning.' },
      ],
    },
  ] as Group[],
  countries: {
    title: 'Visit or call us',
    oman: 'Oman head office',
    nigeria: 'Nigeria',
    nigeriaText: 'Customers in Nigeria can reach the Muscat team on WhatsApp.',
    directions: 'Open in Google Maps',
    call: 'Call',
    whatsapp: 'WhatsApp',
    cr: 'Commercial registration',
  },
  jobsBand: {
    title: 'Looking for work in Oman?',
    text: 'Read what a recruitment office may and may not ask of you before you accept a job.',
    link: 'Read the guide for job seekers',
  },
  jobs: {
    title: 'Before you accept a job in Oman',
    text: 'These rules for recruitment offices in Oman apply from 1 January 2027, under Ministerial Decision 390/2026.',
    rules: [
      { name: 'You do not pay to get the job', text: 'A recruitment office may not charge a worker any fee for recruitment or employment. If someone asks you for one, stop and check who they are.' },
      { name: 'You get a written offer before you travel', text: 'The employer must sign it. It should state your duties, wages, working hours, rest, leave and accommodation. Read it, and keep a copy.' },
      { name: 'Your passport is yours', text: 'Nobody may hold your passport or official documents unless you agree in writing.' },
      { name: 'The office must be licensed', text: 'Ask for its Ministry of Labour licence number. In Nigeria, recruiters who send workers abroad need an international placement licence from the Federal Ministry of Labour and Employment.' },
    ],
    note: 'This is a summary, not legal advice. Check the current rules with the ministry before you decide.',
    sources: 'Read more',
    s1: 'Oman Observer on the new recruitment rules',
    s2: 'Nigeria’s Federal Ministry of Labour on recruiter licences',
    applyTitle: 'Tell us about your experience',
    applyText: 'Send your name, trade, years of experience and the country you live in. Please do not send passport copies in your first message.',
    applyWa: 'Hello Diamond Arrow, I am looking for work in Oman.\nName:\nTrade:\nYears of experience:\nCountry I live in:',
  },
  contact: {
    title: 'Contact',
    text: 'Fill this in and WhatsApp opens with your message ready. Nothing is sent until you press send there.',
    name: 'Your name', where: 'Where are you?', places: ['Oman', 'Nigeria', 'Another country'],
    service: 'What do you need?', choose: 'Choose a service', other: 'Something else',
    details: 'Details', submit: 'Open in WhatsApp',
    done: 'WhatsApp should now be open with your message. If it did not open,', doneLink: 'open it here',
    hello: 'Hello Diamond Arrow,', labels: ['Name', 'Location', 'Service', 'Details'],
  },
  licence: { oman: 'Ministry of Labour licence, Oman', nigeria: 'Recruiter’s licence, Nigeria' },
  meta: {
    home: 'Diamond Arrow | Recruitment, visas and travel in Oman and Nigeria',
    desc: 'Housemaid and labour recruitment, investor visas, travel, customs clearance and building cleaning. Head office in South Mabela, Muscat, Oman.',
    servicesDesc: 'Recruitment, visa, travel, customs clearance and building cleaning services from Diamond Arrow in Muscat.',
    jobsDesc: 'What a recruitment office in Oman may and may not ask of you, and how to send your details to Diamond Arrow.',
    contactDesc: 'Phone, WhatsApp and office address for Diamond Arrow in South Mabela, Muscat, Oman.',
  },
}

export type Copy = typeof en

const ar: Copy = {
  nav: { home: 'الرئيسية', services: 'خدماتنا', jobs: 'الباحثون عن عمل', contact: 'اتصل بنا' },
  menu: 'القائمة',
  skip: 'انتقل إلى المحتوى',
  message: 'راسلنا عبر واتساب',
  hero: {
    title: 'عمالة وتأشيرات وسفر بين عُمان ونيجيريا',
    text: 'تستقدم شركة السهم الماسي العمالة، وتنجز معاملات التأشيرات والتخليص الجمركي، وتقدم خدمات تنظيف المباني. مكتبنا الرئيسي في مسقط.',
    secondary: 'جميع الخدمات',
    map: 'خريطة لأفريقيا والجزيرة العربية يمتد فيها سهم من نيجيريا إلى مكتبنا الرئيسي في مسقط، عُمان',
    nigeria: 'نيجيريا', muscat: 'مسقط', head: 'المكتب الرئيسي',
  },
  need: { title: 'ماذا تحتاج؟' },
  servicesPage: {
    title: 'خدماتنا',
    text: 'اختر الخدمة التي تحتاجها، ثم أرسل لنا التفاصيل المذكورة تحتها لنتمكن من الرد عليك بشكل أسرع.',
    send: 'ما الذي ترسله لنا',
    ask: 'استفسر عن هذه الخدمة',
    waText: (s) => `مرحبًا السهم الماسي، أود الاستفسار عن: ${s}.`,
  },
  groups: [
    {
      id: 'hire', name: 'توظيف العمالة', intro: 'للأسر والمقاولين والشركات.',
      services: [
        { id: 'housemaid', name: 'استقدام العمالة المنزلية', text: 'نستقدم عمال المنازل للأسر في عُمان.', send: 'عدد أفراد الأسرة، والمهام الأساسية، وموعد البدء المطلوب.' },
        { id: 'labour', name: 'استقدام الأيدي العاملة', text: 'نستقدم العمال العاديين والمهرة للمواقع والورش والمنشآت.', send: 'المهن المطلوبة، وعدد العمال، وموقع العمل، وتاريخ البدء.' },
        { id: 'direct', name: 'التوظيف المباشر', text: 'نجد لك المرشح المناسب، وتوظفه أنت مباشرة بعقدك الخاص.', send: 'المسمى الوظيفي، والمهام، ونطاق الراتب، والخبرة المطلوبة.' },
      ],
    },
    {
      id: 'visas', name: 'الحصول على تأشيرة', intro: 'لمن يرغب في الاستثمار في عُمان.',
      services: [
        { id: 'investor', name: 'خدمات تأشيرة المستثمر', text: 'نساعد المستثمرين على إعداد طلب التأشيرة وتقديمه.', send: 'جنسيتك، ونوع النشاط التجاري، وهل الشركة مسجلة بالفعل.' },
      ],
    },
    {
      id: 'travel', name: 'السفر ونقل البضائع', intro: 'للمسافرين والمستوردين والمصدّرين.',
      services: [
        { id: 'travel-agency', name: 'وكالة السفر', text: 'ننظم السفر للأفراد والعائلات ومجموعات العمال.', send: 'تواريخ السفر، ومدينتا المغادرة والوصول، وعدد المسافرين.' },
        { id: 'customs', name: 'التخليص الجمركي', text: 'ننجز المستندات اللازمة لتخليص شحنتك من الجمارك.', send: 'نوع البضاعة، وبلد الشحن، والميناء أو المطار، والفاتورة وقائمة التعبئة إن وجدتا.' },
      ],
    },
    {
      id: 'cleaning', name: 'تنظيف المباني', intro: 'للملاك والمستأجرين ومديري العقارات.',
      services: [
        { id: 'building-cleaning', name: 'التنظيف العام للمباني', text: 'ننظف المنازل والمكاتب والمباني الكاملة.', send: 'نوع المبنى، ومساحته التقريبية، وموقعه، وعدد مرات التنظيف المطلوبة.' },
      ],
    },
  ],
  countries: {
    title: 'زرنا أو اتصل بنا', oman: 'المكتب الرئيسي في عُمان', nigeria: 'نيجيريا',
    nigeriaText: 'يمكن للعملاء في نيجيريا التواصل مع فريق مسقط عبر واتساب.',
    directions: 'افتح في خرائط جوجل', call: 'اتصال', whatsapp: 'واتساب', cr: 'رقم السجل التجاري',
  },
  jobsBand: {
    title: 'هل تبحث عن عمل في عُمان؟',
    text: 'تعرّف على ما يحق لمكتب الاستقدام أن يطلبه منك وما لا يحق له، قبل أن تقبل أي وظيفة.',
    link: 'اقرأ دليل الباحثين عن عمل',
  },
  jobs: {
    title: 'قبل أن تقبل وظيفة في عُمان',
    text: 'تسري هذه القواعد على مكاتب الاستقدام في عُمان اعتبارًا من 1 يناير 2027 بموجب القرار الوزاري رقم 390/2026.',
    rules: [
      { name: 'لا تدفع مقابل الحصول على الوظيفة', text: 'لا يجوز لمكتب الاستقدام أن يتقاضى من العامل أي رسوم مقابل الاستقدام أو التشغيل. إذا طلب منك أحد ذلك، فتوقف وتحقق من هويته.' },
      { name: 'تستلم عرضًا مكتوبًا قبل السفر', text: 'يجب أن يوقعه صاحب العمل، وأن يوضح المهام والأجر وساعات العمل والراحة والإجازات والسكن. اقرأه واحتفظ بنسخة منه.' },
      { name: 'جواز سفرك ملك لك', text: 'لا يجوز لأحد الاحتفاظ بجواز سفرك أو وثائقك الرسمية إلا بموافقتك الكتابية.' },
      { name: 'يجب أن يكون المكتب مرخصًا', text: 'اطلب رقم ترخيصه من وزارة العمل. وفي نيجيريا، يحتاج من يرسل العمال إلى الخارج إلى ترخيص توظيف دولي من الوزارة الاتحادية للعمل والتوظيف.' },
    ],
    note: 'هذا ملخص وليس استشارة قانونية. تحقق من القواعد السارية لدى الوزارة قبل اتخاذ قرارك.',
    sources: 'للمزيد',
    s1: 'صحيفة عُمان أوبزرفر عن قواعد الاستقدام الجديدة (بالإنجليزية)',
    s2: 'الوزارة الاتحادية للعمل في نيجيريا عن تراخيص التوظيف (بالإنجليزية)',
    applyTitle: 'أخبرنا عن خبرتك',
    applyText: 'أرسل اسمك ومهنتك وسنوات خبرتك وبلد إقامتك. يرجى عدم إرسال صورة جواز السفر في رسالتك الأولى.',
    applyWa: 'مرحبًا السهم الماسي، أبحث عن عمل في عُمان.\nالاسم:\nالمهنة:\nسنوات الخبرة:\nبلد الإقامة:',
  },
  contact: {
    title: 'اتصل بنا',
    text: 'املأ النموذج وسيفتح واتساب برسالتك جاهزة. لن يُرسل أي شيء حتى تضغط على زر الإرسال هناك.',
    name: 'الاسم', where: 'أين أنت؟', places: ['عُمان', 'نيجيريا', 'بلد آخر'],
    service: 'ماذا تحتاج؟', choose: 'اختر خدمة', other: 'شيء آخر',
    details: 'التفاصيل', submit: 'افتح في واتساب',
    done: 'من المفترض أن يكون واتساب قد فُتح برسالتك. إذا لم يُفتح،', doneLink: 'افتحه من هنا',
    hello: 'مرحبًا السهم الماسي،', labels: ['الاسم', 'الموقع', 'الخدمة', 'التفاصيل'],
  },
  licence: { oman: 'ترخيص وزارة العمل، عُمان', nigeria: 'ترخيص التوظيف، نيجيريا' },
  meta: {
    home: 'السهم الماسي | استقدام وتأشيرات وسفر في عُمان ونيجيريا',
    desc: 'استقدام العمالة المنزلية والأيدي العاملة، وتأشيرات المستثمرين، والسفر، والتخليص الجمركي، وتنظيف المباني. المكتب الرئيسي في المعبيلة الجنوبية، مسقط.',
    servicesDesc: 'خدمات الاستقدام والتأشيرات والسفر والتخليص الجمركي وتنظيف المباني من السهم الماسي في مسقط.',
    jobsDesc: 'ما يحق لمكتب الاستقدام في عُمان أن يطلبه منك وما لا يحق له، وكيف ترسل بياناتك إلى السهم الماسي.',
    contactDesc: 'الهاتف وواتساب وعنوان مكتب السهم الماسي في المعبيلة الجنوبية، مسقط، عُمان.',
  },
}

export const copy: Record<Lang, Copy> = { en, ar }
