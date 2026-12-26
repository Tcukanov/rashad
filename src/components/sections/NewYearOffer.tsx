"use client";

import { useEffect, useState } from "react";
import { promo, promoActive } from "@/lib/promo";
import { ymGoal } from "@/lib/metrika";

const fmt = (n: number) => n.toLocaleString("ru-RU");
// Скидка считается от цен в lib/promo.ts, округляем вниз, чтобы не обещать лишнего.
const discount = Math.floor((1 - promo.price / promo.oldPrice) * 100);

function left(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

// Новогоднее предложение с таймером до настоящего срока акции (не сбрасывается).
export default function NewYearOffer() {
  const end = new Date(promo.until).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!promoActive(now ?? undefined)) return null;
  const t = left(end - (now ?? end));
  const cells: [number, string][] = [[t.d, "дней"], [t.h, "часов"], [t.m, "минут"], [t.s, "секунд"]];

  return (
    <section className="section offer" id="offer">
      <div className="wrap offer__in">
        <div>
          <span className="eyebrow">Новогоднее предложение</span>
          <h2 className="h-section">Дизайн-проект <em>со&nbsp;скидкой&nbsp;{discount}%</em></h2>
          <p className="offer__price">
            <b>{fmt(promo.price)} ₽</b> <s>{fmt(promo.oldPrice)} ₽</s> <span>за м²</span>
          </p>
          <p className="offer__text">
            Планировка, 3D-визуализация каждой комнаты и рабочие чертежи — тот же состав проекта, на {fmt(promo.oldPrice - promo.price)} ₽ за м² дешевле.
          </p>
          <a href="#calc-section" data-contact className="btn btn--solid" onClick={() => ymGoal("gift_cta", { offer: "ny" })}>
            Записаться на бесплатную консультацию <span className="arr">→</span>
          </a>
          <p className="offer__terms">{promo.terms}</p>
        </div>
        <div className="offer__timer" aria-label={`До конца акции: ${t.d} дн. ${t.h} ч. ${t.m} мин.`}>
          <p>До конца акции</p>
          <div className="offer__cells">
            {cells.map(([v, l]) => (
              <div key={l}><b suppressHydrationWarning>{now === null ? "—" : String(v).padStart(2, "0")}</b><span>{l}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
