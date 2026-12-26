// Все контакты и реквизиты в одном месте.
// Значения с пометкой TODO нужно уточнить у студии до запуска сайта.

export const site = {
  name: "Дизайн и Ремонт студия",
  nameRu: "Дизайн и Ремонт студия",
  tagline: "Студия дизайна интерьера и ремонта",
  url: "https://дизайниремонт.рф",
  city: "Москва",
  address: "Москва, Огородный проезд, 16/1с1",
  // организация в Яндекс Картах: адрес, отзывы, маршрут
  yandexOrgId: "13601383179",
  coords: { lon: 37.60293, lat: 55.814927 },
  designer: "Руслан",
  hours: "пн–пт 10:00–19:00, сб по записи", // TODO: уточнить

  phone: "+7 (926) 417-24-22",
  phoneHref: "tel:+79264172422",
  phone2: "+7 (913) 001-83-93",
  phone2Href: "tel:+79130018393",
  phone2Name: "Олеся",
  // Почта студии на Majordomo. В ссылках mailto — punycode: так её понимают все почтовые программы.
  email: "info@дизайниремонт.рф",
  emailHref: "mailto:info@xn--80ahegecg0agdkv4a.xn--p1ai",

  socials: {
    vk: "https://vk.ru/elmiodesigncom",
    dzen: "https://dzen.ru/design_remont_msk",
    telegram: "https://t.me/designremontmsk",
  },

  // Кнопки «MAX» и «Telegram» в окне консультации. Telegram — канал студии (выбор владельца). Пустая строка — кнопки нет.
  chats: {
    max: "https://max.ru/u/f9LHodD0cOIMocSk_TB8DtB6U4N5dKVIRVr5Zyp1AW6f5xVQBzpTs2OHp0c",
    telegram: "https://t.me/designremontmsk",
  },

  // Оператор персональных данных и исполнитель услуг
  legal: {
    entity: "Индивидуальный предприниматель Абдель-Керим Алян Рашад",
    short: "ИП Абдель-Керим А. Р.",
    inn: "771524920018",
    regAuthority: "", // TODO: какая ИФНС зарегистрировала ИП (из листа записи ЕГРИП)
    ogrnip: "", // TODO: ОГРНИП (обязателен к размещению по ст. 9 Закона о защите прав потребителей)
    // Юридический адрес ИП — это адрес регистрации. Публиковать квартиру не обязательно;
    // для сайта достаточно города или адреса офиса/шоурума, если он есть.
    address: "г. Москва",
    privacyEmail: "info@дизайниремонт.рф",
  },

  metrikaId: process.env.NEXT_PUBLIC_YM_ID ?? "113936779",
} as const;
