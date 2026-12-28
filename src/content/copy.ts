import type { Lang } from './site'
import type { IconName } from '@/components/icons'

type Service = { id: string; name: string; text: string; send: string }
type Group = { id: string; icon: IconName; name: string; intro: string; services: Service[] }

const en = {
  nav: { home: 'Home', services: 'Services', jobs: 'Job seekers', contact: 'Contact' },
  menu: 'Menu',
  skip: 'Skip to content',
  message: 'Message us on WhatsApp',
  hero: {
    title: 'Staff, visas and travel across different countries',
    text: 'Diamond Arrow recruits workers, handles visas, arranges travel, clears goods through customs and cleans buildings. Our head office is in Muscat.',
    secondary: 'See all services',
    map: 'Map of Africa and Arabia with an arrow from Nigeria to our head office in Muscat, Oman',
    nigeria: 'Nigeria',
    muscat: 'Muscat',
    head: 'Head office',
  },
  need: { title: 'What do you need?' },
  servicesPage: {
    title: 'Services',
    text: 'Pick a service and message us about it. Under each one you can see which details to send, so we can answer faster.',
    send: 'What to send us',
    ask: 'Ask about this', jump: 'Service groups',
    waText: (s: string) => `Hello Diamond Arrow, I would like to ask about: ${s}.`,
  },
  groups: [
    {
      id: 'household', icon: 'house', name: 'Household staff', intro: 'Recruited for families in Oman, from many nationalities.',
      services: [
        { id: 'housemaid', name: 'Housemaids and nannies', text: 'We recruit housemaids and nannies to look after your home and children.', send: 'Size of the household, ages of any children, the main duties and when you need someone to start.' },
        { id: 'cooks-drivers', name: 'Cooks and family drivers', text: 'We recruit home cooks and drivers for families.', send: 'The role, the cooking or driving you need, any licence requirements and the start date.' },
      ],
    },
    {
      id: 'manpower', icon: 'people', name: 'Manpower supply', intro: 'Workers for companies, hotels, restaurants and construction.',
      services: [
        { id: 'manpower-supply', name: 'Manpower supply', text: 'We provide cleaners and other workers for companies, hotels, restaurants and construction projects.', send: 'Type of work, number of workers, how long you need them and the site location.' },
        { id: 'labour', name: 'Recruitment from overseas', text: 'We work with recruitment agencies abroad to find skilled and unskilled workers and bring them to Oman.', send: 'Trades, number of workers, work location and start date.' },
        { id: 'direct', name: 'Direct employment', text: 'We find the candidate and you employ them directly, on your own contract.', send: 'Job title, duties, salary range and the experience you expect.' },
        { id: 'replacement', name: 'Worker replacement', text: 'If a worker leaves or is not suitable, we arrange a replacement under the terms of your contract and the law.', send: 'Your contract details, the worker’s name and what happened.' },
        { id: 'follow-up', name: 'Follow-up and complaints', text: 'If a problem comes up after a worker starts, tell us and we follow it up with you and the worker.', send: 'Your name, the worker’s name, the start date and what the problem is.' },
      ],
    },
    {
      id: 'visas', icon: 'passport', name: 'Visas and paperwork', intro: 'The permits and documents that come with hiring and travel.',
      services: [
        { id: 'work-visa', name: 'Work visas and labour clearances', text: 'We prepare and follow up applications for employment visas and work permits.', send: 'Number of workers, their nationalities and professions, and your company details.' },
        { id: 'contracts', name: 'Employment contracts', text: 'We prepare employment contracts, coordinate them between employer and worker, and keep the applicant’s records in order.', send: 'Job title, salary, working hours and contract length.' },
        { id: 'arrival', name: 'Medical checks, tickets and arrival', text: 'We arrange medical examinations and flight tickets, and meet workers when they arrive.', send: 'Workers’ names, where they are travelling from and the expected arrival date.' },
        { id: 'visa-applications', name: 'Visa applications', text: 'We help you prepare visa applications for visits, business and other travel.', send: 'Where you are going, your nationality, travel dates and the purpose of the trip.' },
        { id: 'investor', name: 'Investor visa services', text: 'We help investors prepare and submit their visa application.', send: 'Your nationality, the type of business and whether the company is already registered.' },
      ],
    },
    {
      id: 'travel', icon: 'plane', name: 'Travel and tourism', intro: 'For individuals, families and groups.',
      services: [
        { id: 'air-tickets', name: 'Air tickets worldwide', text: 'We compare fares, reserve your seats and issue your tickets to destinations around the world.', send: 'Departure and arrival cities, travel dates and number of passengers.' },
        { id: 'ticket-changes', name: 'Ticket changes and refunds', text: 'We help you change your travel dates, cancel a ticket or request a refund, under the airline’s fare rules.', send: 'Booking reference, passenger names, airline and the change you need. For a new date, tell us which dates suit you.' },
        { id: 'travel-advice', name: 'Baggage and travel requirements', text: 'We explain the airline’s baggage allowance and the documents you need before you fly.', send: 'Airline, route, travel dates, your nationality and any extra or special baggage.' },
        { id: 'hotels', name: 'Hotel reservations', text: 'We book hotels to suit your budget and plans.', send: 'City, dates, number of guests and your budget.' },
        { id: 'holidays', name: 'Holiday packages', text: 'Flights, hotel and activities arranged together in one package.', send: 'Where you would like to go, dates, number of travellers and budget.' },
        { id: 'insurance', name: 'Travel insurance', text: 'We arrange insurance cover for your trip.', send: 'Destination, travel dates and the ages of the travellers.' },
        { id: 'transfers', name: 'Airport transfers', text: 'We arrange transport between the airport and your hotel, home or workplace.', send: 'Flight number, arrival time, pick-up and drop-off addresses and number of passengers.' },
        { id: 'tours', name: 'Tours and excursions', text: 'Day trips and sightseeing tours.', send: 'Where you would like to go, the date and the number of people.' },
      ],
    },
    {
      id: 'customs', icon: 'container', name: 'Customs clearance', intro: 'For importers and exporters.',
      services: [
        { id: 'customs-clearance', name: 'Customs clearance', text: 'We handle the paperwork that gets your shipment through customs.', send: 'What you are shipping, where from, the port or airport, and the invoice and packing list if you have them.' },
      ],
    },
    {
      id: 'cleaning', icon: 'broom', name: 'Cleaning', intro: 'For homes, offices and whole buildings.',
      services: [
        { id: 'building-cleaning', name: 'Cleaning services', text: 'We clean homes, offices and whole buildings, once or on a schedule.', send: 'Type of building, approximate size, location and how often you need cleaning.' },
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
    desc: 'Housemaid and manpower recruitment, work visas, air tickets, hotels, holiday packages, customs clearance and cleaning. Head office in South Mabela, Muscat, Oman.',
    servicesDesc: 'Recruitment, manpower supply, visas, travel and tourism, customs clearance and cleaning services from Diamond Arrow in Muscat.',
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
    title: 'عمالة وتأشيرات وسفر بين مختلف الدول',
    text: 'تستقدم شركة السهم الماسي العمالة، وتنجز معاملات التأشيرات، وتنظم السفر، وتقدم خدمات التخليص الجمركي والتنظيف. مكتبنا الرئيسي في مسقط.',
    secondary: 'جميع الخدمات',
    map: 'خريطة لأفريقيا والجزيرة العربية يمتد فيها سهم من نيجيريا إلى مكتبنا الرئيسي في مسقط، عُمان',
    nigeria: 'نيجيريا', muscat: 'مسقط', head: 'المكتب الرئيسي',
  },
  need: { title: 'ماذا تحتاج؟' },
  servicesPage: {
    title: 'خدماتنا',
    text: 'اختر الخدمة وراسلنا بشأنها. ستجد تحت كل خدمة التفاصيل التي ترسلها لنا لنتمكن من الرد بشكل أسرع.',
    send: 'ما الذي ترسله لنا',
    ask: 'استفسر عن هذه الخدمة', jump: 'مجموعات الخدمات',
    waText: (s) => `مرحبًا السهم الماسي، أود الاستفسار عن: ${s}.`,
  },
  groups: [
    {
      id: 'household', icon: 'house', name: 'العمالة المنزلية', intro: 'نستقدمها للأسر في عُمان من مختلف الجنسيات.',
      services: [
        { id: 'housemaid', name: 'العاملات المنزليات والمربيات', text: 'نستقدم العاملات المنزليات والمربيات لرعاية منزلك وأطفالك.', send: 'عدد أفراد الأسرة، وأعمار الأطفال إن وجدوا، والمهام الأساسية، وموعد البدء المطلوب.' },
        { id: 'cooks-drivers', name: 'الطباخون والسائقون المنزليون', text: 'نستقدم الطباخين والسائقين للأسر.', send: 'الوظيفة المطلوبة، ونوع الطبخ أو القيادة، ومتطلبات رخصة القيادة إن وجدت، وموعد البدء.' },
      ],
    },
    {
      id: 'manpower', icon: 'people', name: 'توفير القوى العاملة', intro: 'عمالة للشركات والفنادق والمطاعم ومشاريع البناء.',
      services: [
        { id: 'manpower-supply', name: 'توفير القوى العاملة', text: 'نوفر عمال التنظيف وغيرهم من العمالة للشركات والفنادق والمطاعم ومشاريع البناء.', send: 'نوع العمل، وعدد العمال، والمدة المطلوبة، وموقع العمل.' },
        { id: 'labour', name: 'الاستقدام من الخارج', text: 'نتعاون مع مكاتب التوظيف في الخارج لاستقدام العمالة الماهرة وغير الماهرة إلى عُمان.', send: 'المهن المطلوبة، وعدد العمال، وموقع العمل، وتاريخ البدء.' },
        { id: 'direct', name: 'التوظيف المباشر', text: 'نجد لك المرشح المناسب، وتوظفه أنت مباشرة بعقدك الخاص.', send: 'المسمى الوظيفي، والمهام، ونطاق الراتب، والخبرة المطلوبة.' },
        { id: 'replacement', name: 'استبدال العمالة', text: 'إذا غادر العامل أو لم يكن مناسبًا، نوفر بديلًا وفق شروط عقدك والمتطلبات القانونية.', send: 'تفاصيل العقد، واسم العامل، وما حدث.' },
        { id: 'follow-up', name: 'المتابعة والشكاوى', text: 'إذا ظهرت مشكلة بعد بدء العامل عمله، فأخبرنا وسنتابعها معك ومع العامل.', send: 'اسمك، واسم العامل، وتاريخ بدء العمل، ووصف المشكلة.' },
      ],
    },
    {
      id: 'visas', icon: 'passport', name: 'التأشيرات والمعاملات', intro: 'التصاريح والمستندات المطلوبة للتوظيف والسفر.',
      services: [
        { id: 'work-visa', name: 'تأشيرات العمل وتصاريح العمل', text: 'نقدم طلبات تأشيرات العمل وتصاريح العمل ونتابعها.', send: 'عدد العمال، وجنسياتهم ومهنهم، وبيانات شركتك.' },
        { id: 'contracts', name: 'عقود العمل', text: 'نعدّ عقود العمل وننسقها بين صاحب العمل والعامل، ونحفظ سجلات المتقدمين بشكل منظم.', send: 'المسمى الوظيفي، والراتب، وساعات العمل، ومدة العقد.' },
        { id: 'arrival', name: 'الفحص الطبي والتذاكر والاستقبال', text: 'ننسق الفحوصات الطبية ونحجز تذاكر السفر ونستقبل العمال عند وصولهم.', send: 'أسماء العمال، والبلد الذي يسافرون منه، وموعد الوصول المتوقع.' },
        { id: 'visa-applications', name: 'طلبات التأشيرات', text: 'نساعدك في إعداد طلبات تأشيرات الزيارة والأعمال وغيرها من أنواع السفر.', send: 'وجهة السفر، وجنسيتك، وتواريخ السفر، والغرض من الرحلة.' },
        { id: 'investor', name: 'خدمات تأشيرة المستثمر', text: 'نساعد المستثمرين على إعداد طلب التأشيرة وتقديمه.', send: 'جنسيتك، ونوع النشاط التجاري، وهل الشركة مسجلة بالفعل.' },
      ],
    },
    {
      id: 'travel', icon: 'plane', name: 'السفر والسياحة', intro: 'للأفراد والعائلات والمجموعات.',
      services: [
        { id: 'air-tickets', name: 'تذاكر الطيران لجميع أنحاء العالم', text: 'نقارن أسعار الرحلات ونحجز مقاعدك ونصدر تذاكرك إلى وجهات حول العالم.', send: 'مدينتا المغادرة والوصول، وتواريخ السفر، وعدد المسافرين.' },
        { id: 'ticket-changes', name: 'تعديل التذاكر واسترداد قيمتها', text: 'نساعدك في تغيير مواعيد السفر أو إلغاء التذكرة أو طلب استرداد قيمتها، وفق شروط شركة الطيران.', send: 'رقم الحجز، وأسماء المسافرين، وشركة الطيران، والتعديل المطلوب. ولتغيير الموعد، اذكر التواريخ المناسبة لك.' },
        { id: 'travel-advice', name: 'الأمتعة ومتطلبات السفر', text: 'نوضح لك وزن الأمتعة المسموح به لدى شركة الطيران والمستندات المطلوبة قبل السفر.', send: 'شركة الطيران، ومسار الرحلة، وتواريخ السفر، وجنسيتك، وأي أمتعة إضافية أو خاصة.' },
        { id: 'hotels', name: 'حجوزات الفنادق', text: 'نحجز الفنادق بما يناسب ميزانيتك وخططك.', send: 'المدينة، والتواريخ، وعدد النزلاء، والميزانية.' },
        { id: 'holidays', name: 'الباقات السياحية', text: 'الطيران والفندق والأنشطة مرتبة معًا في باقة واحدة.', send: 'الوجهة المفضلة، والتواريخ، وعدد المسافرين، والميزانية.' },
        { id: 'insurance', name: 'تأمين السفر', text: 'نرتب تغطية تأمينية لرحلتك.', send: 'الوجهة، وتواريخ السفر، وأعمار المسافرين.' },
        { id: 'transfers', name: 'خدمات النقل من وإلى المطار', text: 'ننظم النقل بين المطار وفندقك أو منزلك أو مكان عملك.', send: 'رقم الرحلة، وموعد الوصول، وعنواني الاستلام والتوصيل، وعدد الركاب.' },
        { id: 'tours', name: 'الرحلات السياحية والجولات', text: 'رحلات يومية وجولات لمشاهدة المعالم.', send: 'الوجهة المفضلة، والتاريخ، وعدد الأشخاص.' },
      ],
    },
    {
      id: 'customs', icon: 'container', name: 'التخليص الجمركي', intro: 'للمستوردين والمصدّرين.',
      services: [
        { id: 'customs-clearance', name: 'التخليص الجمركي', text: 'ننجز المستندات اللازمة لتخليص شحنتك من الجمارك.', send: 'نوع البضاعة، وبلد الشحن، والميناء أو المطار، والفاتورة وقائمة التعبئة إن وجدتا.' },
      ],
    },
    {
      id: 'cleaning', icon: 'broom', name: 'خدمات التنظيف', intro: 'للمنازل والمكاتب والمباني الكاملة.',
      services: [
        { id: 'building-cleaning', name: 'خدمات التنظيف', text: 'ننظف المنازل والمكاتب والمباني الكاملة، مرة واحدة أو بشكل دوري.', send: 'نوع المبنى، ومساحته التقريبية، وموقعه، وعدد مرات التنظيف المطلوبة.' },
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
    desc: 'استقدام العمالة المنزلية وتوفير القوى العاملة، وتأشيرات العمل، وتذاكر الطيران، والفنادق، والباقات السياحية، والتخليص الجمركي، والتنظيف. المكتب الرئيسي في المعبيلة الجنوبية، مسقط.',
    servicesDesc: 'خدمات الاستقدام وتوفير القوى العاملة والتأشيرات والسفر والسياحة والتخليص الجمركي والتنظيف من السهم الماسي في مسقط.',
    jobsDesc: 'ما يحق لمكتب الاستقدام في عُمان أن يطلبه منك وما لا يحق له، وكيف ترسل بياناتك إلى السهم الماسي.',
    contactDesc: 'الهاتف وواتساب وعنوان مكتب السهم الماسي في المعبيلة الجنوبية، مسقط، عُمان.',
  },
}

export const copy: Record<Lang, Copy> = { en, ar }
