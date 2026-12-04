/* Тексты сайта на двух языках: uk — украинский, en — английский.
   Фото — бесплатные снимки Unsplash (id фото). */
window.IMG = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?w=' + (w || 900) + '&q=78&auto=format'; };

window.I18N = {
  uk: {
    'nav.services': 'Послуги', 'nav.devices': 'Апарати', 'nav.prices': 'Ціни',
    'nav.team': 'Майстри', 'nav.contacts': 'Контакти',
    'cta.book': 'Записатися', 'cta.services': 'Усі послуги', 'cta.more': 'Детальніше',
    'from': 'від', 'uah': 'грн',

    'hero.eyebrow': 'Салон краси · Київ',
    'hero.title': 'Краса, що звучить <em>тихо</em>',
    'hero.sub': 'Манікюр, брови, косметологія та SPA в одному просторі. Без поспіху — лише ви та ваш час.',
    'hero.note': 'Total beauty — від нігтів до сяйва шкіри',
    'hero.scroll': 'Гортайте',

    'about.label': 'Про салон',
    'about.title': 'Простір, де про вас <em>піклуються</em> з першої хвилини',
    'about.text1': 'Oretty — салон повного циклу: нігті, брови, волосся, доглядова й апаратна косметологія та SPA під одним дахом. Не потрібно шукати різних майстрів по місту.',
    'about.text2': 'Цінуємо ваш час: кілька майстрів можуть працювати одночасно — манікюр, педикюр і догляд за обличчям за один візит.',
    'about.f1n': '7', 'about.f1': 'напрямів краси',
    'about.f2n': '9', 'about.f2': 'сучасних апаратів',
    'about.f3n': '4', 'about.f3': 'руки — працюємо в парі',
    'about.f4n': '6', 'about.f4': 'днів на тиждень',

    'services.label': 'Послуги',
    'services.title': 'Сім напрямів. <em>Один</em> стандарт.',
    'services.hint': 'Гортайте — послуги їдуть убік, як розвороти журналу',
    'services.hintM': 'Гортайте картки вбік →',
    services: [
      { key: 'nails', name: 'Нігтьовий сервіс', img: '1612887390768-fb02affea7a6', from: 450,
        text: 'Манікюр і педикюр у різних техніках, покриття, що тримається до чотирьох тижнів, догляд за руками й стопами.',
        tags: ['Апаратний', 'Комбінований', 'Японський', 'Чоловічий', 'Дитячий', 'Подологія'] },
      { key: 'brows', name: 'Брови, вії та макіяж', img: '1718720410649-7524fcb0f0a5', from: 300,
        text: 'Архітектура та ламінування брів, ламінування й фарбування вій, денний, вечірній і весільний макіяж.',
        tags: ['Корекція', 'Ламінування', 'Фарбування', 'Весільний макіяж'] },
      { key: 'hair', name: 'Волосся', img: '1560869713-7d0a29430803', from: 600,
        text: 'Стрижки, укладки та фарбування будь-якої складності. Професійний догляд, що повертає волоссю силу й блиск.',
        tags: ['Стрижка', 'Укладка', 'Фарбування', 'Догляд'] },
      { key: 'face', name: 'Естетична косметологія', img: '1761718210089-ba3bb5ccb54f', from: 1000,
        text: 'Чистки, пілінги та доглядові програми на професійній косметиці. Шкіра — чиста, рівна і зволожена.',
        tags: ['Чистка обличчя', 'Пілінги', 'Карбокситерапія', 'Масаж обличчя'] },
      { key: 'inject', name: 'Ін’єкційна косметологія', img: '1552693673-1bf958298935', from: 2200,
        text: 'Біоревіталізація, мезотерапія, плазмоліфтинг і контурна пластика. Делікатно, з натуральним результатом.',
        tags: ['Біоревіталізація', 'Мезотерапія', 'Плазмоліфтинг', 'Контурна пластика'] },
      { key: 'device', name: 'Апаратна косметологія', img: '1782159981479-5e90597f284a', from: 900,
        text: 'Ліфтинг, омолодження та корекція фігури на дев’яти сучасних апаратах — для обличчя і тіла.',
        tags: ['SMAS-ліфтинг', 'RF-ліфтинг', 'Лазер', 'Фотоомолодження'] },
      { key: 'spa', name: 'SPA та масаж', img: '1639162906614-0603b0ae95fd', from: 1100,
        text: 'Релакс, лімфодренаж, спортивний і краніосакральний масаж, обгортання. Година, щоб видихнути.',
        tags: ['Релакс', 'Лімфодренаж', 'Обгортання', 'Краніосакральний'] }
    ],

    'devices.label': 'Апаратна косметологія',
    'devices.title': 'Дев’ять апаратів — <em>одна</em> мета: ваша шкіра',
    'devices.face': 'Обличчя', 'devices.body': 'Тіло',
    devices: [
      { name: 'Ultraformer', type: 'SMAS-ліфтинг · HIFU', zones: ['face', 'body'], text: 'Сфокусований ультразвук підтягує шкіру на глибині, де працює хірург, — без розрізів і довгої реабілітації.' },
      { name: 'Morpheus 8', type: 'Мікроголковий RF', zones: ['face'], text: 'Мікроголки з радіочастотою запускають вироблення колагену: шкіра щільнішає, пори й рубчики стають менш помітними.' },
      { name: 'LaseMD', type: 'Лазерне омолодження', zones: ['face'], text: 'Делікатний лазер вирівнює тон і текстуру, освітлює пігментацію. Мінімальний період відновлення.' },
      { name: 'Lumecca', type: 'Фотоомолодження', zones: ['face'], text: 'Інтенсивне світло прибирає судинну сіточку та пігментні плями — обличчя виглядає свіжим і рівним.' },
      { name: 'Aquapure', type: 'Багатоетапний догляд', zones: ['face'], text: 'Вакуумний гідропілінг, електропорація, мікроструми та кріо-термоліфтинг в одній процедурі.' },
      { name: 'OXYJET', type: 'Киснева мезотерапія', zones: ['face'], text: 'Безін’єкційне введення сироваток під тиском кисню. Миттєве сяйво — ідеально перед подією.' },
      { name: 'DuoLift', type: 'Ультразвук + RF', zones: ['face', 'body'], text: 'Поєднання двох технологій для ліфтингу контурів обличчя й тіла та покращення пружності шкіри.' },
      { name: 'Stratosphere', type: 'Апаратний масаж', zones: ['face', 'body'], text: 'Механічна компресія та мікровібрація: лімфодренаж, легкість у тілі та чіткіший силует.' },
      { name: 'ROBOLEX PLUS', type: 'RF · вакуум · EMS · лазер', zones: ['body', 'face'], text: 'Комплексна корекція фігури: RF-ліфтинг, ударно-імпульсний вакуум, міостимуляція і холодний лазер.' }
    ],

    'prices.label': 'Ціни',
    'prices.title': 'Прайс без <em>сюрпризів</em>',
    'prices.note': 'Вказана мінімальна вартість. Точну ціну майстер назве після консультації.',
    prices: [
      { tab: 'Нігті', items: [['Манікюр класичний', 450], ['Манікюр з покриттям гель-лак', 750], ['Педикюр з покриттям', 950], ['Нарощування нігтів', 1200], ['Чоловічий манікюр', 500], ['Дитячий манікюр', 300], ['SPA-догляд для рук', 400]] },
      { tab: 'Брови та макіяж', items: [['Корекція брів', 350], ['Фарбування брів', 300], ['Ламінування брів', 750], ['Ламінування вій', 850], ['Денний макіяж', 1200], ['Весільний макіяж', 2500]] },
      { tab: 'Волосся', items: [['Жіноча стрижка', 800], ['Укладка', 600], ['Фарбування в один тон', 1800], ['Складне фарбування', 3500], ['Відновлювальний догляд', 900]] },
      { tab: 'Обличчя', items: [['Комбінована чистка обличчя', 1400], ['Пілінг', 1100], ['Карбокситерапія', 1200], ['Іспанський масаж обличчя', 1000], ['Біоревіталізація', 3500], ['Мезотерапія', 2200], ['Плазмоліфтинг', 2500], ['Контурна пластика', 6500]] },
      { tab: 'Апарати', items: [['Ultraformer — SMAS-ліфтинг', 9000], ['Morpheus 8', 7500], ['LaseMD', 4500], ['Lumecca', 3500], ['Aquapure', 1800], ['OXYJET', 1600], ['DuoLift', 2500], ['Stratosphere', 900], ['ROBOLEX PLUS', 1200]] },
      { tab: 'SPA', items: [['Релакс-масаж, 60 хв', 1100], ['Спортивний масаж', 1200], ['Лімфодренажний масаж', 1300], ['Краніосакральна терапія', 1500], ['Обгортання', 1400]] }
    ],

    'team.label': 'Майстри',
    'team.title': 'Руки, яким <em>довіряють</em>',
    'team.demo': 'Демонстраційні дані — тут будуть справжні майстри салону',
    team: [
      { role: 'Майстер манікюру', name: 'Ім’я майстра', exp: 'Апаратний і японський манікюр', img: '1632345031435-8727f6897d53' },
      { role: 'Бровист і лешмейкер', name: 'Ім’я майстра', exp: 'Архітектура брів, ламінування', img: '1772236617396-2f8460293c07' },
      { role: 'Перукар-колорист', name: 'Ім’я майстра', exp: 'Складне фарбування, стрижки', img: '1580618672591-eb180b1a973f' },
      { role: 'Лікар-косметолог', name: 'Ім’я майстра', exp: 'Ін’єкції та апаратні методики', img: '1782159981439-b99dfb84f4b8' }
    ],

    'reviews.label': 'Відгуки',
    'reviews.title': 'Що кажуть <em>гості</em>',
    'reviews.demo': 'Приклади відгуків для демонстрації',
    reviews: [
      { text: 'Зробила манікюр і чистку обличчя за один візит — поки працювали з руками, косметолог уже готувала шкіру. Вийшла через дві години як після відпустки.', who: 'Приклад відгуку · манікюр + догляд' },
      { text: 'Нарешті брови, які не треба домальовувати. Майстер пояснила кожен крок і підібрала форму під моє обличчя.', who: 'Приклад відгуку · брови' },
      { text: 'Після курсу на Ultraformer овал став чіткішим — без болю і без тижня вдома. Окреме дякую за чай і тишу.', who: 'Приклад відгуку · апаратна косметологія' }
    ],

    'gift.label': 'Подарунковий сертифікат',
    'gift.title': 'Подаруйте <em>час</em> для себе',
    'gift.text': 'Сертифікат на суму або конкретну процедуру. Діє 6 місяців, оформлюємо за 10 хвилин — у салоні або в месенджері.',
    'gift.pick': 'Оберіть суму',
    'gift.btn': 'Замовити сертифікат',
    'gift.card': 'Подарунковий сертифікат',

    'brands.label': 'Працюємо на професійній косметиці',

    'faq.label': 'Питання',
    'faq.title': 'Часті <em>питання</em>',
    faq: [
      ['Чи можна зробити кілька процедур за один візит?', 'Так. Ми плануємо візит так, щоб кілька майстрів працювали одночасно: наприклад, манікюр, педикюр і догляд за обличчям — приблизно за дві години.'],
      ['Чи потрібна консультація перед ін’єкціями та апаратами?', 'Так, перед першою процедурою лікар-косметолог проводить консультацію: оцінює стан шкіри, протипоказання і підбирає програму.'],
      ['Як перенести або скасувати запис?', 'Напишіть нам у Telegram чи Viber або зателефонуйте щонайменше за 12 годин — переносимо без жодних штрафів.'],
      ['Яка стерилізація інструментів?', 'Металеві інструменти проходять повний цикл: дезінфекція, очищення та стерилізація в сухожарі. Пакет відкриваємо при вас.'],
      ['Чи є паркування?', 'Так, поруч із салоном є міська парковка. Точну адресу та схему проїзду надішлемо після запису.']
    ],

    'book.label': 'Запис',
    'book.title': 'Оберіть <em>час</em> для себе',
    'book.text': 'Залиште заявку — адміністратор підтвердить запис упродовж 15 хвилин. Або напишіть нам у месенджер.',
    'book.cat': 'Напрям', 'book.catPh': 'Оберіть напрям',
    'book.proc': 'Процедура', 'book.procPh': 'Оберіть процедуру', 'book.procFirst': 'Спочатку оберіть напрям',
    'book.date': 'Дата', 'book.datePh': 'Оберіть дату',
    'book.time': 'Час', 'book.timePh': 'Спочатку оберіть дату',
    'book.name': 'Ваше ім’я', 'book.phone': 'Телефон', 'book.comment': 'Коментар (необов’язково)',
    'book.send': 'Надіслати заявку',
    'book.err': 'Заповніть це поле', 'book.errPhone': 'Перевірте номер телефону',
    'book.okTitle': 'Дякуємо!',
    'book.ok': 'Заявку прийнято. Адміністратор зв’яжеться з вами, щоб підтвердити запис. (Демо-сайт: заявка нікуди не надсилається.)',
    'book.again': 'Нова заявка',
    'book.sunday': 'Неділя — вихідний',
    months: ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'],
    monthsGen: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'],
    days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],

    'contacts.label': 'Контакти',
    'contacts.title': 'Чекаємо вас у <em>Oretty</em>',
    'contacts.address': 'Адреса', 'contacts.addressV': 'Київ, Печерськ<br>(демо-адреса)',
    'contacts.hours': 'Графік', 'contacts.hoursV': 'Пн–Сб 9:00–20:00<br>Неділя — вихідний',
    'contacts.phone': 'Телефон',
    'contacts.write': 'Написати',
    'contacts.map': 'Натисніть на карту, щоб масштабувати',

    'footer.tag': 'Салон краси повного циклу · Київ',
    'footer.rights': 'Демонстраційний сайт для портфоліо. Фото — Unsplash.',
    'footer.top': 'Нагору'
  },

  en: {
    'nav.services': 'Services', 'nav.devices': 'Devices', 'nav.prices': 'Prices',
    'nav.team': 'Team', 'nav.contacts': 'Contacts',
    'cta.book': 'Book now', 'cta.services': 'All services', 'cta.more': 'Details',
    'from': 'from', 'uah': 'UAH',

    'hero.eyebrow': 'Beauty house · Kyiv',
    'hero.title': 'Beauty that speaks <em>softly</em>',
    'hero.sub': 'Nails, brows, aesthetic skincare and SPA under one roof. No rush — just you and your time.',
    'hero.note': 'Total beauty — from nails to glowing skin',
    'hero.scroll': 'Scroll',

    'about.label': 'About',
    'about.title': 'A place where you are <em>cared for</em> from the first minute',
    'about.text1': 'Oretty is a full-service beauty house: nails, brows, hair, aesthetic and device-based skincare and SPA under one roof. No need to look for different specialists across the city.',
    'about.text2': 'We value your time: several specialists can work at once — manicure, pedicure and a facial in a single visit.',
    'about.f1n': '7', 'about.f1': 'beauty directions',
    'about.f2n': '9', 'about.f2': 'modern devices',
    'about.f3n': '4', 'about.f3': 'hands — we work in pairs',
    'about.f4n': '6', 'about.f4': 'days a week',

    'services.label': 'Services',
    'services.title': 'Seven directions. <em>One</em> standard.',
    'services.hint': 'Scroll — services slide sideways like magazine spreads',
    'services.hintM': 'Swipe the cards sideways →',
    services: [
      { key: 'nails', name: 'Nails', img: '1612887390768-fb02affea7a6', from: 450,
        text: 'Manicure and pedicure in different techniques, coatings that last up to four weeks, hand and foot care.',
        tags: ['E-file', 'Combined', 'Japanese', 'Men’s', 'Kids', 'Podology'] },
      { key: 'brows', name: 'Brows, lashes & make-up', img: '1718720410649-7524fcb0f0a5', from: 300,
        text: 'Brow shaping and lamination, lash lift and tint, day, evening and bridal make-up.',
        tags: ['Shaping', 'Lamination', 'Tinting', 'Bridal make-up'] },
      { key: 'hair', name: 'Hair', img: '1560869713-7d0a29430803', from: 600,
        text: 'Cuts, styling and colouring of any complexity. Professional care that brings back strength and shine.',
        tags: ['Haircut', 'Styling', 'Colouring', 'Treatment'] },
      { key: 'face', name: 'Aesthetic skincare', img: '1761718210089-ba3bb5ccb54f', from: 1000,
        text: 'Cleansing, peels and care programmes on professional cosmetics. Clean, even, hydrated skin.',
        tags: ['Facial cleansing', 'Peels', 'Carboxytherapy', 'Facial massage'] },
      { key: 'inject', name: 'Injectables', img: '1552693673-1bf958298935', from: 2200,
        text: 'Biorevitalisation, mesotherapy, plasma lifting and fillers. Delicate, with a natural result.',
        tags: ['Biorevitalisation', 'Mesotherapy', 'Plasma lifting', 'Fillers'] },
      { key: 'device', name: 'Device treatments', img: '1782159981479-5e90597f284a', from: 900,
        text: 'Lifting, rejuvenation and body contouring on nine modern devices — for face and body.',
        tags: ['SMAS lifting', 'RF lifting', 'Laser', 'Photorejuvenation'] },
      { key: 'spa', name: 'SPA & massage', img: '1639162906614-0603b0ae95fd', from: 1100,
        text: 'Relaxing, lymphatic, sports and craniosacral massage, body wraps. An hour to breathe out.',
        tags: ['Relax', 'Lymphatic', 'Body wraps', 'Craniosacral'] }
    ],

    'devices.label': 'Device treatments',
    'devices.title': 'Nine devices — <em>one</em> goal: your skin',
    'devices.face': 'Face', 'devices.body': 'Body',
    devices: [
      { name: 'Ultraformer', type: 'SMAS lifting · HIFU', zones: ['face', 'body'], text: 'Focused ultrasound lifts the skin at the depth a surgeon works — no incisions and no long recovery.' },
      { name: 'Morpheus 8', type: 'Microneedle RF', zones: ['face'], text: 'Microneedles with radio frequency boost collagen: skin gets firmer, pores and scars become less visible.' },
      { name: 'LaseMD', type: 'Laser rejuvenation', zones: ['face'], text: 'A gentle laser evens tone and texture and brightens pigmentation. Minimal downtime.' },
      { name: 'Lumecca', type: 'Photorejuvenation', zones: ['face'], text: 'Intense light clears visible vessels and dark spots — the face looks fresh and even.' },
      { name: 'Aquapure', type: 'Multi-step facial', zones: ['face'], text: 'Vacuum hydro-peeling, electroporation, microcurrents and cryo-thermo lifting in one treatment.' },
      { name: 'OXYJET', type: 'Oxygen mesotherapy', zones: ['face'], text: 'Needle-free serum delivery with pressurised oxygen. Instant glow — perfect before an event.' },
      { name: 'DuoLift', type: 'Ultrasound + RF', zones: ['face', 'body'], text: 'Two technologies combined to lift face and body contours and improve skin firmness.' },
      { name: 'Stratosphere', type: 'Device massage', zones: ['face', 'body'], text: 'Mechanical compression and micro-vibration: lymphatic drainage, lightness and a sharper silhouette.' },
      { name: 'ROBOLEX PLUS', type: 'RF · vacuum · EMS · laser', zones: ['body', 'face'], text: 'Complete body contouring: RF lifting, shock-pulse vacuum, muscle stimulation and cold laser.' }
    ],

    'prices.label': 'Prices',
    'prices.title': 'Prices with no <em>surprises</em>',
    'prices.note': 'Starting prices shown. Your specialist will confirm the exact price after a consultation.',
    prices: [
      { tab: 'Nails', items: [['Classic manicure', 450], ['Manicure with gel polish', 750], ['Pedicure with polish', 950], ['Nail extensions', 1200], ['Men’s manicure', 500], ['Kids manicure', 300], ['SPA hand care', 400]] },
      { tab: 'Brows & make-up', items: [['Brow shaping', 350], ['Brow tint', 300], ['Brow lamination', 750], ['Lash lift', 850], ['Day make-up', 1200], ['Bridal make-up', 2500]] },
      { tab: 'Hair', items: [['Women’s haircut', 800], ['Styling', 600], ['Single-tone colour', 1800], ['Complex colouring', 3500], ['Repair treatment', 900]] },
      { tab: 'Face', items: [['Combined facial cleansing', 1400], ['Peel', 1100], ['Carboxytherapy', 1200], ['Spanish facial massage', 1000], ['Biorevitalisation', 3500], ['Mesotherapy', 2200], ['Plasma lifting', 2500], ['Dermal fillers', 6500]] },
      { tab: 'Devices', items: [['Ultraformer — SMAS lifting', 9000], ['Morpheus 8', 7500], ['LaseMD', 4500], ['Lumecca', 3500], ['Aquapure', 1800], ['OXYJET', 1600], ['DuoLift', 2500], ['Stratosphere', 900], ['ROBOLEX PLUS', 1200]] },
      { tab: 'SPA', items: [['Relaxing massage, 60 min', 1100], ['Sports massage', 1200], ['Lymphatic drainage massage', 1300], ['Craniosacral therapy', 1500], ['Body wrap', 1400]] }
    ],

    'team.label': 'Team',
    'team.title': 'Hands you can <em>trust</em>',
    'team.demo': 'Demo content — the salon’s real specialists go here',
    team: [
      { role: 'Nail artist', name: 'Specialist name', exp: 'E-file and Japanese manicure', img: '1632345031435-8727f6897d53' },
      { role: 'Brow & lash artist', name: 'Specialist name', exp: 'Brow architecture, lamination', img: '1772236617396-2f8460293c07' },
      { role: 'Hair colourist', name: 'Specialist name', exp: 'Complex colouring, haircuts', img: '1580618672591-eb180b1a973f' },
      { role: 'Aesthetic doctor', name: 'Specialist name', exp: 'Injectables and device treatments', img: '1782159981439-b99dfb84f4b8' }
    ],

    'reviews.label': 'Reviews',
    'reviews.title': 'What our <em>guests</em> say',
    'reviews.demo': 'Sample reviews for demonstration',
    reviews: [
      { text: 'I had a manicure and a facial in one visit — while my hands were being done, the cosmetologist was already prepping my skin. I left two hours later looking like I’d been on holiday.', who: 'Sample review · manicure + facial' },
      { text: 'Finally, brows I don’t have to draw in. She explained every step and chose a shape that suits my face.', who: 'Sample review · brows' },
      { text: 'After an Ultraformer course my jawline is sharper — no pain and no week at home. Special thanks for the tea and the quiet.', who: 'Sample review · device treatments' }
    ],

    'gift.label': 'Gift card',
    'gift.title': 'Give the gift of <em>time</em>',
    'gift.text': 'A gift card for an amount or a specific treatment. Valid for 6 months, issued in 10 minutes — at the salon or via messenger.',
    'gift.pick': 'Choose an amount',
    'gift.btn': 'Order a gift card',
    'gift.card': 'Gift card',

    'brands.label': 'We work with professional cosmetics',

    'faq.label': 'FAQ',
    'faq.title': 'Frequently asked <em>questions</em>',
    faq: [
      ['Can I have several treatments in one visit?', 'Yes. We plan the visit so that several specialists work at once — for example, manicure, pedicure and a facial in about two hours.'],
      ['Do I need a consultation before injectables or devices?', 'Yes. Before the first treatment our aesthetic doctor assesses your skin and contraindications and builds a programme for you.'],
      ['How do I reschedule or cancel?', 'Message us on Telegram or Viber or call at least 12 hours ahead — we reschedule with no fees.'],
      ['How are tools sterilised?', 'Metal tools go through a full cycle: disinfection, cleaning and dry-heat sterilisation. The pouch is opened in front of you.'],
      ['Is there parking?', 'Yes, there is city parking next to the salon. We will send the exact address and directions after booking.']
    ],

    'book.label': 'Booking',
    'book.title': 'Choose a <em>time</em> for yourself',
    'book.text': 'Leave a request — our administrator will confirm within 15 minutes. Or message us directly.',
    'book.cat': 'Direction', 'book.catPh': 'Choose a direction',
    'book.proc': 'Treatment', 'book.procPh': 'Choose a treatment', 'book.procFirst': 'Choose a direction first',
    'book.date': 'Date', 'book.datePh': 'Choose a date',
    'book.time': 'Time', 'book.timePh': 'Choose a date first',
    'book.name': 'Your name', 'book.phone': 'Phone', 'book.comment': 'Comment (optional)',
    'book.send': 'Send request',
    'book.err': 'Please fill in this field', 'book.errPhone': 'Please check the phone number',
    'book.okTitle': 'Thank you!',
    'book.ok': 'Request received. Our administrator will contact you to confirm. (Demo site: the request is not sent anywhere.)',
    'book.again': 'New request',
    'book.sunday': 'Sunday — day off',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsGen: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],

    'contacts.label': 'Contacts',
    'contacts.title': 'See you at <em>Oretty</em>',
    'contacts.address': 'Address', 'contacts.addressV': 'Kyiv, Pechersk<br>(demo address)',
    'contacts.hours': 'Hours', 'contacts.hoursV': 'Mon–Sat 9:00–20:00<br>Sunday — closed',
    'contacts.phone': 'Phone',
    'contacts.write': 'Message us',
    'contacts.map': 'Click the map to zoom',

    'footer.tag': 'Full-service beauty house · Kyiv',
    'footer.rights': 'Demo website for a portfolio. Photos — Unsplash.',
    'footer.top': 'Back to top'
  }
};
