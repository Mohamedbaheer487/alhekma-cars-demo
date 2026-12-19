/* Al Hekma Car Rental (Nasr City) - demo content. English opens first.
   Photos: Al Hekma's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const FLEET = [
 { id: 'g', img: 'media/g0.jpg', cls: 'lux', ar: 'مرسيدس G-Class', en: 'Mercedes G-Class', seats: 5 },
 { id: 'rr', img: 'media/g1.jpg', cls: 'lux', ar: 'رينج روفر سبورت', en: 'Range Rover Sport', seats: 5 },
 { id: 'tank', img: 'media/g2.jpg', cls: 'suv', ar: 'تانك 300', en: 'Tank 300', seats: 5 },
 { id: 'suv2', img: 'media/g3.jpg', cls: 'suv', ar: 'SUV حديثة', en: 'Modern SUV', seats: 5 },
 { id: 'v', img: 'media/g4.jpg', cls: 'van', ar: 'مرسيدس V-Class', en: 'Mercedes V-Class', seats: 7 },
 { id: 'van2', img: 'media/g5.jpg', cls: 'van', ar: 'فان عائلي', en: 'Family van', seats: 7 },
 { id: 'tiggo', img: 'media/g6.jpg', cls: 'suv', ar: 'شيري تيجو', en: 'Chery Tiggo', seats: 5 }
];
const C = {
 key: 'cr', lang: 'en',
 name: { ar: 'الحكمة لإيجار السيارات', en: 'Al Hekma Car Rental' }, sub: { ar: 'إيجار سيارات · مدينة نصر', en: 'Car rental · Nasr City' },
 title: { ar: 'الحكمة لإيجار السيارات | مدينة نصر، القاهرة', en: 'Al Hekma Car Rental | Nasr City, Cairo' },
 phone: '01001750898', phoneShow: '010 0175 0898', wa: '201001750898',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D8%AD%D9%83%D9%85%D9%87+%D9%84%D8%A7%D9%8A%D8%AC%D8%A7%D8%B1+%D8%A7%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA+%D9%85%D8%AF%D9%8A%D9%86%D8%A9+%D9%86%D8%B5%D8%B1']],
 rating: '5.0', ratingTxt: { ar: '56 تقييمًا على جوجل', en: '56 Google reviews' },
 stats: [{ v: '5.0', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '24/7', ar: 'مفتوح', en: 'open' }, { v: '15+', ar: 'سنة مع زباين دايمين', en: 'years with loyal clients' }, { v: '+/-', ar: 'بسواق أو من غير', en: 'with or without driver' }],
 marquee: { ar: ['SUV فاخرة', 'فانات عائلية', 'بسواق', 'من غير سواق', 'توصيل المطار', 'أفراح ومناسبات', 'شركات', '24 ساعة'], en: ['Luxury SUVs', 'Family vans', 'With driver', 'Self-drive', 'Airport runs', 'Weddings & events', 'Corporate', 'Open 24/7'] },
 hero: { mode: 'cine', wide: 'suv-w', v: ['keys', 'interior', 'night'] },
 cats: [{ id: 'rent', ar: 'الإيجار', en: 'Rentals' }, { id: 'drv', ar: 'بسواق', en: 'With a driver' }],
 services: [
  { id: 'self', cat: 'rent', v: 'keys', ar: 'إيجار من غير سواق', en: 'Self-drive rental', dAr: 'استلم العربية نظيفة ومتفحوصة، بالرخصة والبطاقة، باليوم أو بالأسبوع.', dEn: 'Pick up a clean, checked car with your licence and ID, by the day or the week.', meta: [{ ar: 'باليوم أو بالأسبوع', en: 'Daily or weekly' }], incAr: ['عربية نظيفة', 'فحص قبل الاستلام', 'دعم 24 ساعة'], incEn: ['Clean car', 'Checked before handover', '24/7 support'] },
  { id: 'lux', cat: 'rent', v: 'suv', ar: 'SUV فاخرة', en: 'Luxury SUVs', dAr: 'مرسيدس G-Class ورينج روفر وعربيات فاخرة للمناسبات والضيوف المهمين.', dEn: 'Mercedes G-Class, Range Rover and more for occasions and VIP guests.', meta: [{ ar: 'بالحجز', en: 'Book ahead' }], incAr: ['عربية فاخرة', 'تسليم في مكانك', 'سواق لو حبيت'], incEn: ['Premium car', 'Delivered to you', 'Driver if you like'] },
  { id: 'month', cat: 'rent', v: 'city', ar: 'إيجار شهري', en: 'Monthly rental', dAr: 'عربية ليك طول الشهر، للشغل أو للعيلة أو للزوار من بره.', dEn: 'A car of your own for the month, for work, family or visitors from abroad.', meta: [{ ar: 'شهري', en: 'Monthly' }], incAr: ['صيانة علينا', 'تبديل لو حصل عطل', 'عقد واضح'], incEn: ['Maintenance on us', 'Swap if anything breaks', 'Clear contract'] },
  { id: 'driver', cat: 'drv', v: 'interior', ar: 'عربية بسواق', en: 'Car with a driver', dAr: 'سواق محترم يعرف القاهرة، لمشاويرك أو ضيوفك أو اجتماعاتك.', dEn: 'A respectful driver who knows Cairo, for your errands, guests or meetings.', meta: [{ ar: 'بالساعة أو باليوم', en: 'By the hour or day' }], incAr: ['سواق محترف', 'عربية نظيفة', 'التزام بالمواعيد'], incEn: ['Professional driver', 'Clean car', 'On time'] },
  { id: 'airport', cat: 'drv', v: 'highway', ar: 'توصيل واستقبال المطار', en: 'Airport transfers', dAr: 'استقبال من مطار القاهرة أو توصيل ليه، في أي ساعة.', dEn: 'Pick-up from or drop-off at Cairo Airport, at any hour.', meta: [{ ar: '24 ساعة', en: '24 hours' }], incAr: ['متابعة الرحلة', 'استقبال باليافطة', 'مكان للشنط'], incEn: ['Flight tracking', 'Meet with a name sign', 'Room for luggage'] },
  { id: 'event', cat: 'drv', v: 'couple', ar: 'أفراح ومناسبات', en: 'Weddings & events', dAr: 'عربيات فاخرة لزفة العروسة ونقل الضيوف يوم الفرح.', dEn: 'Luxury cars for the wedding entrance and guest transport on the big day.', meta: [{ ar: 'بالحجز المسبق', en: 'Book ahead' }], incAr: ['عربية العروسة', 'فانات للضيوف', 'سواقين بلبس رسمي'], incEn: ['Bridal car', 'Vans for guests', 'Drivers in formal wear'] }
 ],
 works: [
  { v: 'suv2', ar: 'على الطريق', en: 'On the road', sAr: 'راحة وأمان', sEn: 'Comfort and safety' },
  { v: 'keys', ar: 'الاستلام', en: 'Handover', sAr: 'في دقايق', sEn: 'In minutes' },
  { v: 'interior', ar: 'من جوه', en: 'Inside', sAr: 'نظيفة دايمًا', sEn: 'Always clean' },
  { v: 'night', ar: 'بالليل', en: 'By night', sAr: 'مفتوحين 24 ساعة', sEn: 'Open 24 hours' },
  { v: 'cairo', ar: 'القاهرة', en: 'Cairo', sAr: 'نعرف كل الطرق', sEn: 'We know every road' },
  { v: 'happy', ar: 'زباين مبسوطين', en: 'Happy clients', sAr: 'من 15 سنة', sEn: 'For 15 years' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'من أسطولنا', en: 'From our fleet' }, { img: 'media/g1.jpg' }, { img: 'media/g2.jpg' }, { img: 'media/g4.jpg', ar: 'فانات', en: 'Vans' }, { img: 'media/g3.jpg' }, { img: 'media/g6.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g7.jpg', ar: 'من جوه', en: 'Inside' }],
 why: [
  { ar: 'أمانة واحترام', en: 'Honest and respectful', dAr: 'زباينا بيقولوا: من أحسن الأماكن اللي اتعاملوا معاها، أمانة ونضافة وأحسن عربيات.', dEn: 'Clients say it: one of the best places they have dealt with, honest, clean, with the best cars.' },
  { ar: 'خدمة سريعة', en: 'Fast service', dAr: 'من أول رسالة لحد ما تستلم العربية، كل حاجة بتمشي بسرعة وسهولة.', dEn: 'From the first message to the keys in your hand, everything moves fast and smoothly.' },
  { ar: 'زباين من 15 سنة', en: 'Clients for 15 years', dAr: 'في زباين بيتعاملوا مع أستاذ أشرف من 15 سنة، وده بيقول كل حاجة.', dEn: 'Some clients have dealt with Mr Ashraf for 15 years. That says it all.' },
  { ar: 'مفتوحين 24 ساعة', en: 'Open 24 hours', dAr: 'في أي وقت بالليل أو النهار، تلاقي حد يرد عليك.', dEn: 'Day or night, there is always someone to answer.' }
 ],
 reviews: [
  { n: 'Mahmoud Nabil', native: true, en: 'One of the best places I\'ve dealt with: honest, respectful, clean, and with the best cars.', ar: 'من أحسن الأماكن اللي اتعاملت معاها: أمانة واحترام ونضافة وأحسن عربيات.' },
  { n: 'Fitsum Assefa', native: true, en: 'Thank you so much for the excellent and quick car rental service! The process was smooth, and the vehicle was perfect. I highly recommend your company!', ar: 'شكرًا جدًا على خدمة الإيجار الممتازة والسريعة! كل حاجة مشيت بسهولة والعربية كانت ممتازة. أنصح بيكم جدًا!' },
  { n: 'Adam Sewell', native: true, en: 'Ashraf is my go-to, been dealing with him for 15 years. Top guy, decent prices.', ar: 'أشرف هو اختياري الأول، بتعامل معاه من 15 سنة. راجل محترم وأسعار كويسة.' },
  { n: 'Amer H. Ahmed', native: true, en: 'Thank you for the fast service. A special thanks to the owner, Mr Ashraf, he is a really kind person.', ar: 'شكرًا على الخدمة السريعة، وشكر خاص لصاحب المكان أستاذ أشرف، إنسان محترم جدًا.' }
 ],
 visit: { addr: { ar: 'شارع حافظ رمضان، خلف الجامعة العمالية، مدينة نصر', en: 'Hafez Ramadan St, behind the Workers\' University, Nasr City, Cairo' }, hours: { ar: 'مفتوح 24 ساعة طول الأسبوع', en: 'Open 24 hours, 7 days' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0674248,31.3395924', q: '30.0674248,31.3395924' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What do you need?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم الاستلام', en: 'Pick-up day' },
   { k: 'days', type: 'number', min: 1, def: 1, ar: 'عدد الأيام', en: 'Number of days' },
   { k: 'car', type: 'select', ar: 'العربية', en: 'Car', opts: [{ v: 'any', ar: 'اقترحوا عليا', en: 'Suggest one' }, ...FLEET.map(f => ({ v: f.id, ar: f.ar, en: f.en }))] },
   { k: 'drv', type: 'select', ar: 'سواق', en: 'Driver', opts: [{ v: 'no', ar: 'من غير سواق', en: 'Self-drive' }, { v: 'yes', ar: 'بسواق', en: 'With driver' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'إيجار سيارات في مدينة نصر، 24 ساعة', navFeat: 'اختار عربيتك', navBook: 'احجز عربية',
   heroKick: 'إيجار سيارات · مدينة نصر', heroTitle: 'عربيتك جاهزة، <em>في أي ساعة.</em>', heroSub: 'SUV فاخرة وفانات عائلية وعربيات للشغل، بسواق أو من غير، ومفتوحين 24 ساعة. اختار العربية والأيام من موبايلك ونأكدلك على طول.',
   heroCta: 'اختار عربيتك', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'لكل مشوار <em>عربية.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'على الطريق', wkTitle: 'سواقة مريحة، <em>من أول كيلو.</em>',
   glKick: 'أسطولنا', glTitle: 'صور حقيقية <em>لعربياتنا.</em>',
   whyKick: 'ليه الحكمة', whyTitle: '5.0 من 56 زبون، <em>وزباين من 15 سنة.</em>',
   rvKick: 'آراء الزباين', rvTitle: '5.0 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'قولنا إمتى وفين، <em>والعربية توصلك.</em>', bkSub: 'ابعت الطلب ونأكدلك التوافر على واتساب.',
   st1: 'اختار العربية والأيام', st2: 'نأكد التوافر على واتساب', st3: 'استلم العربية وانطلق',
   fNotesPh: 'مكان الاستلام، رقم الرحلة لو مطار، أو أي طلب',
   viKick: 'العنوان', viTitle: 'في قلب <em>مدينة نصر.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة الحكمة لإيجار السيارات على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Car rental in Nasr City, 24 hours', navFeat: 'Pick your car', navBook: 'Book a car',
   heroKick: 'Car rental · Nasr City', heroTitle: 'Your car is ready, <em>any hour.</em>', heroSub: 'Luxury SUVs, family vans and everyday cars, with or without a driver, open 24 hours. Pick the car and the days on your phone and we confirm right away.',
   heroCta: 'Pick your car', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'The right car <em>for every trip.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'On the road', wkTitle: 'Easy driving, <em>from the first kilometre.</em>',
   glKick: 'Our fleet', glTitle: 'Real photos <em>of our cars.</em>',
   whyKick: 'Why Al Hekma', whyTitle: '5.0 from 56 clients, <em>some for 15 years.</em>',
   rvKick: 'Reviews', rvTitle: '5.0 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'Tell us when and where, <em>the car comes to you.</em>', bkSub: 'Send your request and we confirm availability on WhatsApp.',
   st1: 'Pick the car and days', st2: 'We confirm on WhatsApp', st3: 'Take the keys and go',
   fNotesPh: 'Pick-up place, flight number for airport runs, or any request',
   viKick: 'Address', viTitle: 'In the heart of <em>Nasr City.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Al Hekma Car Rental\'s Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'HK', start: 700, money: true,
  item: { ar: 'حجز', en: 'rental' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'confirmed', ar: 'مؤكد', en: 'Confirmed' }, { id: 'out', ar: 'مع الزبون', en: 'Out with client' }, { id: 'back', ar: 'رجعت', en: 'Returned' }],
  doneId: 'back', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'confirmed', 'out'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'عربيات بره دلوقتي' : 'Cars out now', I.filter(j => j.status === 'out').length]],
  sources: ['website', 'whatsapp', 'google', 'facebook', 'referral', 'walkin', 'repeat'],
  fields: [
   { k: 'car', type: 'select', ar: 'العربية', en: 'Car', card: true, opts: [{ v: 'any', ar: 'لسه', en: 'Not set' }, ...FLEET.map(f => ({ v: f.id, ar: f.ar, en: f.en }))] },
   { k: 'days', type: 'number', ar: 'الأيام', en: 'Days', card: true },
   { k: 'drv', type: 'select', ar: 'سواق', en: 'Driver', opts: [{ v: 'no', ar: 'من غير', en: 'Self-drive' }, { v: 'yes', ar: 'بسواق', en: 'With driver' }] },
   { k: 'where', ar: 'مكان الاستلام', en: 'Pick-up place' },
   { k: 'docs', type: 'select', ar: 'الأوراق', en: 'Licence & ID', opts: [{ v: 'no', ar: 'لسه', en: 'Not checked' }, { v: 'ok', ar: 'اتراجعت', en: 'Checked' }] },
   { k: 'km', ar: 'عداد الاستلام / التسليم', en: 'Odometer out / in' },
   { k: 'co', grp: 'cust', ar: 'شركة / ملاحظات', en: 'Company / notes' }
  ],
  blank: { car: 'any', days: 1, drv: 'no', docs: 'no', source: 'whatsapp' },
  custCol: 'co',
  line: (j, h) => h.fv(j, 'car') + ' · ' + (j.days || 1) + (h.lang === 'ar' ? ' يوم' : 'd') + (j.drv === 'yes' ? (h.lang === 'ar' ? ' · بسواق' : ' · driver') : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الحجز', en: 'Confirm', text: `أهلًا ${j.name}، حجزك في الحكمة لإيجار السيارات اتأكد: ${h.fv(j, 'car')} من ${h.fmtD(j.date)} لمدة ${j.days || 1} يوم. من فضلك جهز الرخصة والبطاقة.` },
   { ar: 'تذكير بالتسليم', en: 'Return reminder', text: `أهلًا ${j.name}، تذكير إن ميعاد تسليم العربية قرّب. لو حابب تمد الإيجار قولنا.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hi ${j.name}, your Al Hekma rental is confirmed: ${h.fv(j, 'car')} from ${h.fmtD(j.date)} for ${j.days || 1} day(s). Please bring your licence and ID.` },
   { ar: 'تذكير', en: 'Return reminder', text: `Hi ${j.name}, a reminder that your return time is close. Tell us if you would like to extend.` }
  ],
  follow: { days: 2, ar: 'شكر وطلب تقييم', en: 'Thanks + review', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, thank you for renting with Al Hekma. A quick Google review would mean a lot to us.` : `أهلًا ${j.name}، شكرًا إنك أجرت من الحكمة. تقييم صغير على جوجل هيفرق معانا جدًا.` },
  print: { ar: 'عقد الإيجار', en: 'Rental slip' },
  T: {
   ar: { newItem: '+ حجز جديد', v_board: 'الحجوزات', s_board: 'من الطلب لحد ما العربية ترجع', v_agenda: 'جدول العربيات', s_agenda: 'استلامات الأيام الجاية', bySvc: 'الأكثر طلبًا', d_info: 'الحجز' },
   en: { newItem: '+ New rental', v_board: 'Rentals', s_board: 'From request until the car is back', v_agenda: 'Fleet schedule', s_agenda: 'Upcoming pick-ups', d_info: 'Rental' }
  },
  seed: [
   { name: 'Khaled Mansour', phone: '01011223344', services: ['lux', 'event'], d: 0, time: '18:00', car: 'g', days: 1, drv: 'yes', where: 'Al Masa Hotel', docs: 'ok', status: 'confirmed', source: 'repeat', total: 9000, paid: 4000, notes: 'Wedding car' },
   { name: 'Fady Girgis', phone: '01122334455', services: ['self'], d: -2, car: 'tiggo', days: 5, drv: 'no', docs: 'ok', km: '41,250 / -', status: 'out', source: 'google', total: 7500, paid: 7500 },
   { name: 'Sara Wagdy', phone: '01233445566', services: ['airport'], d: 0, time: '03:30', car: 'v', days: 1, drv: 'yes', where: 'Cairo Airport T3, flight MS 778', status: 'confirmed', source: 'whatsapp', total: 1500, paid: 0 },
   { name: 'Ahmed Fathy', phone: '01544556677', services: ['month'], d: 1, car: 'suv2', days: 30, drv: 'no', docs: 'no', status: 'new', source: 'website', co: 'Petro Services Co.' },
   { name: 'Mark Owen', phone: '01066778899', services: ['driver'], d: 1, time: '09:00', car: 'rr', days: 3, drv: 'yes', where: 'Fairmont Heliopolis', status: 'new', source: 'website', co: 'Visiting consultant' },
   { name: 'Hany Shaker', phone: '01277889900', services: ['self'], d: 3, car: 'tank', days: 2, drv: 'no', status: 'confirmed', source: 'referral', total: 5000, paid: 2000 },
   { name: 'Mona Saleh', phone: '01188990011', services: ['self'], d: -6, car: 'tiggo', days: 3, drv: 'no', docs: 'ok', km: '40,100 / 40,780', status: 'back', source: 'repeat', total: 4500, paid: 4500 },
   { name: 'Tamer Ezz', phone: '01099001122', services: ['lux'], d: -4, car: 'rr', days: 2, drv: 'yes', status: 'back', source: 'google', total: 8000, paid: 8000 },
   { name: 'Nader Ali', phone: '01200112233', services: ['self'], d: 2, car: 'g', days: 1, status: 'cancel', source: 'website' }
  ]
 }
};
