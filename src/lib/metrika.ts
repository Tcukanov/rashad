import { site } from "@/lib/site";

// Цели Метрики. Не срабатывают, если посетитель отказался от аналитики (тогда ym нет или он отключён).
// Те же идентификаторы нужно завести в Метрике: Цели → «JavaScript-событие».
export type Goal = "quiz_start" | "lead_form" | "phone_click" | "telegram_click" | "max_click" | "email_click" | "gift_cta";

export function ymGoal(goal: Goal, params?: Record<string, unknown>) {
  const ym = (window as unknown as { ym?: (...a: unknown[]) => void }).ym;
  ym?.(Number(site.metrikaId), "reachGoal", goal, params);
}

// Клики по телефону, почте и Telegram в любом месте сайта.
export function goalForLink(href: string): Goal | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.includes("t.me/")) return "telegram_click";
  if (href.startsWith("https://max.ru/")) return "max_click";
  return null;
}
