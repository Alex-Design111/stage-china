// Landing pages for the Russian- and Italian-speaking markets: /ru and /it.
// One complete page each, written in the language (not machine-translated), following Alex's wording rules:
// Hong Kong always with Shenzhen; a production partner (never "part of your team"); not limited by scale;
// no interpreter or time-zone promises; payments only as "accepted from abroad in different currencies";
// stands and pavilions: we design AND build (since 4 Dec 2026), plus space booking, consulting, staff; industries only, no client names.
import type { Faq } from "./types";
import type { LocalPage, LocalUi } from "./local-types";
import { RU_PAGES, RU_UI } from "./local-ru";
import { RU_ABOUT, RU_GUIDES_DEC, RU_GUIDES_MORE, RU_PAGES_MORE, RU_STAND_PAGES } from "./local-ru-guides";
import { RU_VENUE_PAGES } from "./local-ru-venues";
import { IT_PAGES, IT_UI } from "./local-it";

type Item = { h: string; p: string };
export type Market = {
  lang: "ru" | "it";
  htmlLang: string;
  locale: string;
  path: string;
  langName: string;          // the language's own name, for language links
  updated: string;
  metaTitle: string;
  metaDescription: string;
  nav: { about: string; services: string; cases: string; cities: string; faq: string; cta: string };
  hero: { h1: string; sub: string; promo: string };
  about: { title: string; intro: string; imageAlt: string; points: Item[] };
  services: { title: string; intro: string; items: (Item & { image: string; alt: string; key: string })[] };
  cases: { title: string; intro: string; all: string; tag: string; standTag: string; items: { id: string; title: string; sub: string; stand?: boolean }[] };
  cities: { title: string; intro: string; items: (Item & { image: string; alt: string; key: string })[] };
  process: { title: string; step: string; steps: Item[] };
  clients: { title: string; intro: string; groups: Item[]; points: Item[] };
  faqTitle: string;
  stats: { value: string; label: string }[];
  faq: Faq[];
  ending: { headline: string; sub: string; briefCtaLabel: string; briefCta: string; orEmail: string; messengers: string; photoAlt: string };
  form: {
    title: string; intro: string;
    fields: { name: string; email: string; company: string; phone: string; city: string; dates: string; guests: string; format: string; budget: string; message: string };
    formats: string[]; budgets: string[];
    submit: string; sending: string; sentTitle: string; required: string; sentBody: string; error: string; close: string;
  };
  ui: LocalUi;              // interface words for the pages under /ru/… and /it/…
  pages: LocalPage[];       // services, cities, guides and cases in this language
};

const IMG = {
  gala: "/assets/content/drum-show-gala-stage.jpg",
  conf: "/assets/projects/conference-1000-beijing-1.jpg",
  events: "/assets/content/kinetic-light-installation.jpg",
  av: "/assets/content/ballroom-stage-lighting-led.jpg",
  shows: "/assets/content/aerial-hoop-performer.jpg",
  stands: "/assets/MF_1.jpg",
  shanghai: "/assets/projects/gala-400-shanghai-3.jpg",
  beijing: "/assets/projects/great-wall-gala-beijing-1.jpg",
  south: "/assets/projects/gala-40-hongkong-2.jpg",
};

export const RU: Market = {
  lang: "ru",
  htmlLang: "ru",
  locale: "ru_RU",
  path: "/ru",
  langName: "Русский",
  updated: "2026-12-20",
  metaTitle: "Stagency China | Организация мероприятий в Китае",
  metaDescription: "Продакшн и организация мероприятий в Китае: гала-ужины, конференции, шоу и техника в Шанхае, Пекине, Шэньчжэне и Гонконге. Общаемся на русском.",
  nav: { about: "О нас", services: "Услуги", cases: "Кейсы", cities: "Города", faq: "Вопросы", cta: "Обсудить проект" },
  hero: {
    h1: "Stagency China — ивент-агентство в Китае с русскоязычной командой",
    sub: "Ведём проекты на русском языке, от идеи до последнего гостя",
    promo: "Смотреть промо",
  },
  about: {
    title: "Кто мы",
    intro: "Stagency China — продакшн-команда New Imagination DMC Group China, DMC-компании из Шанхая. Мы организуем мероприятия в Китае для международных компаний, агентств и частных клиентов: от идеи и концепции до техники, шоу и работы на площадке.",
    imageAlt: "Команда Stagency China на сцене гала-ужина у Великой стены в Пекине",
    points: [
      { h: "Продакшн и DMC вместе", p: "Сцена, техника и шоу, а также отели, трансферы и программа: один план и одна смета." },
      { h: "Говорим по-русски", p: "Команда работает на русском, английском, итальянском и китайском языках." },
      { h: "Без ограничений по масштабу", p: "От частного ужина до гала-вечеров и конференций на 1 000+ гостей." },
      { h: "Прямые поставщики", p: "Давние связи с подрядчиками по технике, сценам и декору по всему Китаю: честные цены и короткие сроки." },
    ],
  },
  services: {
    title: "Что мы делаем",
    intro: "Любой формат, одна продакшн-команда.",
    items: [
      { h: "Гала-ужины", p: "Весь вечер под ключ: площадка, сцена, декор, шоу-программа, кейтеринг и техника.", image: IMG.gala, alt: "Барабанщики на сцене гала-ужина на фоне LED-экрана с фонарями", key: "svc:gala-dinners" },
      { h: "Конференции", p: "Сцена, LED-экраны, звук, регистрация делегатов и оборудование для синхронного перевода.", image: IMG.conf, alt: "Широкая сцена конференции с LED-экранами перед залом на 1 000 делегатов", key: "svc:conferences" },
      { h: "Корпоративные события", p: "Вечеринки, запуски продуктов, тимбилдинги и активации в необычных местах.", image: IMG.events, alt: "Кинетическая световая инсталляция над гостями вечеринки", key: "svc:events" },
      { h: "Техника и AV", p: "Звук, свет, LED, спецэффекты и шоу-контроль с репетициями до начала мероприятия.", image: IMG.av, alt: "Бальный зал отеля с фермой световых приборов, LED-сценой и боковыми экранами", key: "svc:av-technical" },
      { h: "Шоу и артисты", p: "Китайские традиционные шоу, акробаты, танец льва и дракона, группы, DJ и ведущие.", image: IMG.shows, alt: "Воздушная гимнастка на кольце перед красно-золотым LED-экраном", key: "svc:shows-entertainment" },
      { h: "Выставочные стенды", p: "Дизайн и застройка стендов и павильонов, бронирование площади и персонал.", image: IMG.stands, alt: "3D-визуализация павильона медицинского ИИ площадью 260 м²", key: "svc:exhibition-stands" },
    ],
  },
  cases: {
    title: "Наши кейсы",
    intro: "Несколько проектов последних лет: гала-ужины, конференции, мероприятия и выставочные стенды по всему Китаю.",
    all: "Все кейсы",
    tag: "Событие",
    standTag: "Стенд",
    items: [
      { id: "great-wall-gala-beijing", title: "Гала-ужин у Великой стены", sub: "Пекин, 250 гостей, 2026" },
      { id: "wild-dining-yangshuo", title: "Гала-ужин среди гор Яншо", sub: "Яншо, 40 гостей, 2025" },
      { id: "gala-1000-beijing", title: "Гала-ужин на 1 000 гостей", sub: "Пекин, 2026" },
      { id: "conference-1000-beijing", title: "Конференция на 1 000 делегатов", sub: "Пекин, 2026" },
      { id: "conference-400-shanghai", title: "Конференция в 1933 Shanghai", sub: "Шанхай, 400 делегатов, 2025" },
      { id: "tech-pavilion", title: "Павильон медицинского ИИ", sub: "Шанхай, 260 м², 2024", stand: true },
    ],
  },
  cities: {
    title: "Где мы работаем",
    intro: "Офисы в Шанхае, Пекине, Шэньчжэне и Гонконге. Мероприятия по всему Китаю, от Яншо до Великой стены.",
    items: [
      { h: "Шанхай", p: "Главный офис и креативный центр. Набережная Бунд, арт-пространства West Bund, залы отелей и выставочные центры.", image: IMG.shanghai, alt: "Шанхайский выставочный центр в красной подсветке на гала-вечере", key: "city:shanghai" },
      { h: "Пекин", p: "Великая стена, исторические площадки и большие залы для гала-ужинов и конференций на 1 000+ гостей.", image: IMG.beijing, alt: "Сцена с золотыми драконами у надвратной башни Великой стены", key: "city:beijing" },
      { h: "Шэньчжэнь и Гонконг", p: "Команда в Шэньчжэне и Гонконге с местными сотрудниками, говорящими на кантонском: крыши и круизы в Гонконге, площадки и шоурумы в Шэньчжэне.", image: IMG.south, alt: "Столы у панорамных окон с видом на ночную гавань Виктория", key: "city:shenzhen-hong-kong" },
    ],
  },
  process: {
    title: "Как мы работаем",
    step: "Шаг",
    steps: [
      { h: "Бриф и звонок", p: "Вы рассказываете о цели, гостях, датах и бюджете. Мы задаём вопросы, которые влияют на стоимость." },
      { h: "Концепция", p: "Предлагаем концепцию и варианты площадок, а при необходимости — 3D-визуализацию сцены и зала." },
      { h: "Подробная смета", p: "Каждая позиция отдельной строкой, от сцены до бейджей, с вариантами и альтернативами." },
      { h: "График производства", p: "У каждой позиции свои сроки, крайняя дата запуска и статус, который мы отслеживаем до площадки." },
      { h: "Команда на площадке", p: "Техническая репетиция, запасной план на погоду и питание, продюсеры на площадке до последнего гостя." },
    ],
  },
  clients: {
    title: "С кем мы работаем",
    intro: "Мы независимый продакшн-партнёр в Китае для компаний, агентств и частных клиентов.",
    groups: [
      { h: "Компании", p: "Корпоративные конференции, гала-ужины, запуски и инсентив-программы в Китае." },
      { h: "Ивент-агентства", p: "Клиент и креатив ваши. Мы реализуем проект в Китае по вашему дизайну и стандартам." },
      { h: "DMC и туроператоры", p: "Инсентив-группы, которым нужны гала-ужины, активности и шоу на месте." },
      { h: "Частные клиенты", p: "Частные праздники и мероприятия в Китае с тем же уровнем продакшна." },
    ],
    points: [
      { h: "Своя команда в Китае", p: "Продюсеры и техники в Шанхае, Пекине, Шэньчжэне и Гонконге, переводчики и техподдержка на русском." },
      { h: "Оплата из-за рубежа", p: "Принимаем оплату из-за рубежа в разных валютах." },
      { h: "Один продюсер", p: "Один контакт ведёт проект от первой сметы до демонтажа." },
      { h: "Продакшн и DMC", p: "Отели, трансферы и программа поездки — вместе с New Imagination DMC Group China." },
    ],
  },
  faqTitle: "Вопросы",
  stats: [
    { value: "100+", label: "Мероприятий проведено" },
    { value: "4", label: "Офиса в Китае" },
    { value: "18", label: "Человек в команде" },
    { value: "1 000", label: "Гостей на самом крупном мероприятии" },
  ],
  faq: [
    { q: "Чем занимается Stagency China?", a: "Мы организуем и продюсируем мероприятия в Китае: гала-ужины, конференции, корпоративные события и шоу, а также проектируем и строим выставочные стенды. Одна команда отвечает за планирование, дизайн, технику, артистов и работу на площадке." },
    { q: "В каких городах вы работаете?", a: "Наши команды находятся в Шанхае, Пекине, Шэньчжэне и Гонконге, а мероприятия мы проводим по всему Китаю." },
    { q: "Какого масштаба мероприятия вы проводите?", a: "Мы не ограничены масштабом: от частных ужинов до гала-вечеров и конференций на 1 000 гостей и больше." },
    { q: "Работаете ли вы с агентствами и частными клиентами?", a: "Да. Многие проекты приходят от агентств и DMC из-за рубежа: работаем по вашему брифу и стандартам и держим вас в курсе на каждом этапе. Частные праздники делаем с тем же уровнем продакшна." },
    { q: "На каком языке мы будем общаться?", a: "Наша команда работает на русском, английском, итальянском и китайском языках." },
    { q: "Можно ли оплатить из-за рубежа?", a: "Да. Мы принимаем оплату из-за рубежа в разных валютах по подробной смете." },
  ],
  ending: {
    headline: "Обсудим\nваш проект",
    sub: "Расскажите, в каком городе, когда и сколько будет гостей. Мы предложим идеи и бюджет.",
    briefCtaLabel: "Займёт минуту",
    briefCta: "Отправить бриф",
    orEmail: "Или напишите нам на",
    messengers: "Или пишите в",
    photoAlt: "Длинные столы под люстрами на закате среди карстовых гор Яншо",
  },
  form: {
    title: "Расскажите о мероприятии",
    intro: "Достаточно нескольких деталей. Мы вернёмся с первыми идеями и диапазоном бюджета.",
    fields: { name: "Ваше имя", email: "Email", company: "Компания", phone: "WhatsApp, Telegram или телефон", city: "Город", dates: "Даты", guests: "Количество гостей", format: "Формат", budget: "Бюджет", message: "О мероприятии" },
    formats: ["Гала-ужин", "Конференция", "Мероприятие или активность", "Выставочный стенд", "Партнёрство для агентства", "Другое"],
    budgets: ["До US$30 000", "US$30 000–100 000", "US$100 000–300 000", "Более US$300 000", "Пока не знаю"],
    submit: "Отправить бриф",
    sending: "Отправляем…",
    sentTitle: "Спасибо, ваш бриф у нас.",
    required: "* обязательно",
    sentBody: "Мы скоро с вами свяжемся. Если вопрос срочный, напишите на stagency@newimaginationdmc.com.",
    error: "Что-то пошло не так, и бриф не отправился. Напишите нам на почту:",
    close: "Закрыть",
  },
  ui: RU_UI,
  pages: [...RU_PAGES, ...RU_PAGES_MORE, ...RU_VENUE_PAGES, ...RU_GUIDES_MORE, ...RU_STAND_PAGES, ...RU_GUIDES_DEC, ...RU_ABOUT],
};

export const IT: Market = {
  lang: "it",
  htmlLang: "it",
  locale: "it_IT",
  path: "/it",
  langName: "Italiano",
  updated: "2026-12-20",
  metaTitle: "Stagency China | Organizzazione eventi in Cina",
  metaDescription: "Produzione e organizzazione di eventi in Cina: cene di gala, conferenze, show e tecnica a Shanghai, Pechino, Shenzhen e Hong Kong. Parliamo italiano.",
  nav: { about: "Chi siamo", services: "Servizi", cases: "Progetti", cities: "Città", faq: "Domande", cta: "Parliamo del progetto" },
  hero: {
    h1: "Stagency China — organizzazione e produzione di eventi in Cina",
    sub: "Seguiamo il vostro progetto in italiano, dall'idea all'ultimo ospite",
    promo: "Guarda il video",
  },
  about: {
    title: "Chi siamo",
    intro: "Stagency China è il team di produzione eventi di New Imagination DMC Group China, DMC con sede a Shanghai. Organizziamo eventi in Cina per aziende internazionali, agenzie e clienti privati: dall'idea e dal concept alla tecnica, agli show e al team in loco.",
    imageAlt: "Il team di Stagency China sul palco della cena di gala alla Grande Muraglia, a Pechino",
    points: [
      { h: "Produzione e DMC insieme", p: "Palco, tecnica e show, ma anche hotel, transfer e programma: un solo piano e un solo preventivo." },
      { h: "Parliamo italiano", p: "Il team lavora in italiano, inglese, russo e cinese." },
      { h: "Nessun limite di scala", p: "Dalla cena privata ai gala e alle conferenze per oltre 1.000 ospiti." },
      { h: "Fornitori diretti", p: "Rapporti di lunga data con fornitori di tecnica, allestimenti e décor in tutta la Cina: prezzi corretti e tempi brevi." },
    ],
  },
  services: {
    title: "Cosa facciamo",
    intro: "Ogni formato, un solo team di produzione.",
    items: [
      { h: "Cene di gala", p: "La serata chiavi in mano: location, palco, décor, spettacolo, catering e tecnica.", image: IMG.gala, alt: "Percussionisti sul palco di una cena di gala davanti a uno schermo LED con lanterne", key: "svc:gala-dinners" },
      { h: "Conferenze", p: "Palco, schermi LED, audio, accoglienza dei delegati e attrezzature per l'interpretariato.", image: IMG.conf, alt: "Ampio palco di una conferenza con schermi LED davanti a 1.000 delegati", key: "svc:conferences" },
      { h: "Eventi aziendali", p: "Feste, lanci di prodotto, team building e attivazioni in luoghi inaspettati.", image: IMG.events, alt: "Installazione luminosa cinetica sopra gli ospiti di una festa", key: "svc:events" },
      { h: "Tecnica e AV", p: "Audio, luci, LED, effetti speciali e regia, con prove prima dell'apertura delle porte.", image: IMG.av, alt: "Sala di un hotel con americana di teste mobili, palco LED e schermi laterali", key: "svc:av-technical" },
      { h: "Show e intrattenimento", p: "Spettacoli tradizionali cinesi, acrobati, danza del leone e del drago, band, DJ e presentatori.", image: IMG.shows, alt: "Acrobata al cerchio aereo davanti a uno schermo LED rosso e oro", key: "svc:shows-entertainment" },
      { h: "Stand fieristici", p: "Progettazione e allestimento di stand e padiglioni, spazio in fiera e personale.", image: IMG.stands, alt: "Rendering 3D di un padiglione di IA medica di 260 m²", key: "svc:exhibition-stands" },
    ],
  },
  cases: {
    title: "I nostri progetti",
    intro: "Alcuni progetti recenti: cene di gala, conferenze, eventi e stand fieristici in tutta la Cina.",
    all: "Tutti i progetti",
    tag: "Evento",
    standTag: "Stand",
    items: [
      { id: "great-wall-gala-beijing", title: "Cena di gala alla Grande Muraglia", sub: "Pechino, 250 ospiti, 2026" },
      { id: "wild-dining-yangshuo", title: "Cena di gala tra i monti di Yangshuo", sub: "Yangshuo, 40 ospiti, 2025" },
      { id: "gala-1000-beijing", title: "Cena di gala per 1.000 ospiti", sub: "Pechino, 2026" },
      { id: "conference-1000-beijing", title: "Conferenza per 1.000 delegati", sub: "Pechino, 2026" },
      { id: "conference-400-shanghai", title: "Conferenza al 1933 Shanghai", sub: "Shanghai, 400 delegati, 2025" },
      { id: "tech-pavilion", title: "Padiglione di IA medica", sub: "Shanghai, 260 m², 2024", stand: true },
    ],
  },
  cities: {
    title: "Dove lavoriamo",
    intro: "Uffici a Shanghai, Pechino, Shenzhen e Hong Kong. Eventi in tutta la Cina, da Yangshuo alla Grande Muraglia.",
    items: [
      { h: "Shanghai", p: "Sede principale e centro creativo. Il Bund, gli spazi d'arte del West Bund, le sale degli hotel e i centri espositivi.", image: IMG.shanghai, alt: "Lo Shanghai Exhibition Center illuminato di rosso per una gala", key: "city:shanghai" },
      { h: "Pechino", p: "La Grande Muraglia, luoghi storici e grandi sale per gala e conferenze per oltre 1.000 ospiti.", image: IMG.beijing, alt: "Palco con draghi dorati davanti a una torre della Grande Muraglia", key: "city:beijing" },
      { h: "Shenzhen e Hong Kong", p: "Il team di Shenzhen e Hong Kong, con collaboratori locali che parlano cantonese: terrazze e crociere a Hong Kong, location e showroom a Shenzhen.", image: IMG.south, alt: "Tavoli davanti alle vetrate con vista notturna sul porto di Victoria", key: "city:shenzhen-hong-kong" },
    ],
  },
  process: {
    title: "Come lavoriamo",
    step: "Fase",
    steps: [
      { h: "Brief e call", p: "Ci raccontate obiettivo, ospiti, date e budget. Noi facciamo le domande che incidono sul prezzo." },
      { h: "Concept", p: "Proponiamo un concept e le location possibili e, se serve, rendering 3D del palco e della sala." },
      { h: "Preventivo dettagliato", p: "Ogni voce su una riga separata, dal palco ai badge, con opzioni e alternative." },
      { h: "Cronoprogramma", p: "Ogni voce ha i suoi tempi, una data di avvio limite e uno stato che seguiamo fino alla consegna." },
      { h: "Team in loco", p: "Prova tecnica, un piano B per meteo e corrente, e i nostri producer in loco fino all'ultimo ospite." },
    ],
  },
  clients: {
    title: "Per chi lavoriamo",
    intro: "Siamo un partner di produzione indipendente in Cina per aziende, agenzie e clienti privati.",
    groups: [
      { h: "Aziende", p: "Conferenze, cene di gala, lanci e viaggi incentive in Cina." },
      { h: "Agenzie di eventi", p: "Cliente e idea creativa restano vostri. Noi realizziamo il progetto in Cina secondo il vostro design e i vostri standard." },
      { h: "DMC e tour operator", p: "Gruppi incentive che hanno bisogno di gala, attività e show sul posto." },
      { h: "Clienti privati", p: "Feste ed eventi privati in Cina con lo stesso livello di produzione." },
    ],
    points: [
      { h: "Il nostro team in Cina", p: "Producer e tecnici a Shanghai, Pechino, Shenzhen e Hong Kong, con interpreti e assistenza tecnica in loco." },
      { h: "Pagamenti dall'estero", p: "Accettiamo pagamenti dall'estero in diverse valute." },
      { h: "Un solo producer", p: "Un unico referente segue il progetto dal primo preventivo allo smontaggio." },
      { h: "Produzione e DMC", p: "Hotel, transfer e programma del viaggio insieme a New Imagination DMC Group China." },
    ],
  },
  faqTitle: "Domande",
  stats: [
    { value: "100+", label: "Eventi realizzati" },
    { value: "4", label: "Uffici in Cina" },
    { value: "18", label: "Persone nel team" },
    { value: "1.000", label: "Ospiti al nostro evento più grande" },
  ],
  faq: [
    { q: "Di cosa si occupa Stagency China?", a: "Organizziamo e produciamo eventi in Cina: cene di gala, conferenze, eventi aziendali e show, e progettiamo e realizziamo stand fieristici. Un solo team si occupa di pianificazione, design, tecnica, artisti e gestione in loco." },
    { q: "In quali città lavorate?", a: "I nostri team sono a Shanghai, Pechino, Shenzhen e Hong Kong, e realizziamo eventi in tutta la Cina." },
    { q: "Che dimensioni hanno gli eventi che gestite?", a: "Non abbiamo limiti di scala: dalle cene private ai gala e alle conferenze per 1.000 ospiti e oltre." },
    { q: "Lavorate con agenzie e clienti privati?", a: "Sì. Molti progetti arrivano da agenzie e DMC dall'estero: lavoriamo sul vostro brief e sui vostri standard e vi aggiorniamo a ogni fase. Per gli eventi privati offriamo lo stesso livello di produzione." },
    { q: "In che lingua comunicheremo?", a: "Il nostro team lavora in italiano, inglese, russo e cinese." },
    { q: "Si può pagare dall'estero?", a: "Sì. Accettiamo pagamenti dall'estero in diverse valute, sulla base di un preventivo dettagliato." },
  ],
  ending: {
    headline: "Parliamone\ninsieme",
    sub: "Diteci la città, le date e il numero di ospiti. Torneremo da voi con idee e un budget.",
    briefCtaLabel: "Basta un minuto",
    briefCta: "Inviate il brief",
    orEmail: "Oppure scriveteci a",
    messengers: "Oppure su",
    photoAlt: "Lunghe tavolate sotto i lampadari al tramonto tra i monti carsici di Yangshuo",
  },
  form: {
    title: "Raccontateci il vostro evento",
    intro: "Bastano pochi dettagli. Torneremo da voi con le prime idee e una stima del budget.",
    fields: { name: "Nome", email: "Email", company: "Azienda", phone: "WhatsApp, WeChat o telefono", city: "Città", dates: "Date", guests: "Numero di ospiti", format: "Formato", budget: "Budget", message: "L'evento in breve" },
    formats: ["Cena di gala", "Conferenza", "Evento o attività", "Stand fieristico", "Collaborazione per agenzie", "Altro"],
    budgets: ["Meno di US$30.000", "US$30.000–100.000", "US$100.000–300.000", "Oltre US$300.000", "Non ancora definito"],
    submit: "Invia il brief",
    sending: "Invio in corso…",
    sentTitle: "Grazie, abbiamo ricevuto il vostro brief.",
    required: "* obbligatorio",
    sentBody: "Vi contatteremo presto. Se è urgente, scriveteci a stagency@newimaginationdmc.com.",
    error: "Qualcosa è andato storto e il brief non è stato inviato. Scriveteci via email:",
    close: "Chiudi",
  },
  ui: IT_UI,
  pages: IT_PAGES,
};

export const MARKETS: Market[] = [RU, IT];
export const marketById = (id: string) => MARKETS.find((m) => m.lang === id);

// "ru" -> the Russian landing page; "ru/<slug>" -> one of its pages
export function marketPage(id: string): { m: Market; page?: LocalPage } | undefined {
  const [lang, ...rest] = id.split("/");
  const m = marketById(lang);
  if (!m) return undefined;
  if (!rest.length) return { m };
  const page = m.pages.find((p) => p.slug === rest.join("/"));
  return page ? { m, page } : undefined;
}
export const localPath = (m: Market, p: LocalPage) => `${m.path}/${p.slug}`;
export const pageByKey = (m: Market, key: string) => m.pages.find((p) => p.key === key);
