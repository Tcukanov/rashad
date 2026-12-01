// Ролики из канала dzen.ru/design_remont_msk. Обложки скачаны в public/dzen, чтобы страница не грузила картинки с серверов Яндекса.
// Новый ролик: положить обложку 405×720 в public/dzen/<id>.webp и добавить строку сюда. Без ids сетка показывает первые 4.

export type DzenVideo = { id: string; title: string };

export const dzenVideos: DzenVideo[] = [
  { id: "6b087d6c11538061227d2a88", title: "3 ошибки при ремонте, из-за которых можно потерять миллионы" },
  { id: "6b0879406918c839a296970e", title: "Гипсовая лепнина с натяжным потолком" },
  { id: "6b0838fc38801b1d7d94dd56", title: "Корзина для белья — прошлый век" },
  { id: "6b08805938801b1d7d3f7bd4", title: "Стоит ли делать камин в квартире" },
  { id: "6b0872f4af372f2eca9bccf1", title: "Стиральная и сушильная машина: встроить и забыть" },
  { id: "6b0882daf95c8c4cc4bb1daa", title: "Электрокарниз: лишняя трата или стоит того" },
];

export const dzenUrl = (id: string) => `https://dzen.ru/shorts/${id}`;
