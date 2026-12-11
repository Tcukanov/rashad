// yclid — номер рекламного клика, который Яндекс Директ добавляет в адрес (?yclid=…).
// Храним его 30 дней только в браузере посетителя и отправляем лишь вместе с заявкой:
// сервер сообщает Метрике «по этому клику была заявка» (офлайн-конверсия), без имени и телефона.
const KEY = "yclid";
const TTL = 30 * 24 * 3600 * 1000;

export function rememberYclid() {
  try {
    const v = new URLSearchParams(window.location.search).get("yclid");
    if (v && /^\d{1,30}$/.test(v)) localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() }));
  } catch {}
}

export function readYclid(): string {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return "";
    const { v, t } = JSON.parse(raw) as { v: string; t: number };
    if (Date.now() - t > TTL) {
      localStorage.removeItem(KEY);
      return "";
    }
    return v;
  } catch {
    return "";
  }
}
