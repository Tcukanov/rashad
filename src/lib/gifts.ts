// Подарки при заказе дизайн-проекта и ремонта под ключ.
// Суммы и условия утверждены студией 30.11.2026.
export type Gift = { id: string; icon: "clipboard" | "lamp" | "gift" | "sofa"; t: string; amount: number; p: string };

export const gifts: Gift[] = [
  { id: "nadzor", icon: "clipboard", t: "Авторский надзор", amount: 40000, p: "Первый месяц сопровождения" },
  { id: "svet", icon: "lamp", t: "Бонус на освещение", amount: 30000, p: "Для комплектации квартиры" },
  { id: "dizain", icon: "gift", t: "Бонус на дизайн-проект", amount: 50000, p: "При комплексном заказе" },
  { id: "dekor", icon: "sofa", t: "Декорирование интерьера", amount: 25000, p: "Финальный подбор декора" },
];

export const giftTerms =
  "Один подарок на заказ дизайн-проекта и ремонта под ключ. Подарок не обменивается на деньги. Подробные условия назовём при консультации.";

export const getGift = (id: string | null | undefined) => gifts.find((g) => g.id === id);
export const giftLabel = (g: Gift) => `${g.t}, ${g.amount.toLocaleString("ru-RU")} ₽`;

// Сумма в баннере «До … ₽ в подарок» = самый крупный подарок (выбирается один), иначе реклама вводит в заблуждение.
export const giftUpTo = Math.max(...gifts.map((g) => g.amount));
