"use client";

import { useEffect, useState } from "react";
import { designPricePerM2 } from "@/lib/content";
import { promo, promoActive } from "@/lib/promo";

const fmt = (n: number) => n.toLocaleString("ru-RU");

// Цена в первом экране: во время акции — новогодняя цена и зачёркнутая обычная.
export default function PromoPrice() {
  const [active, setActive] = useState(promoActive());
  useEffect(() => setActive(promoActive()), []);
  if (!active) return <p className="hero__price"><b>от {fmt(designPricePerM2)} ₽</b> за м²</p>;
  return (
    <p className="hero__price">
      <b>от {fmt(promo.price)} ₽</b> <s>{fmt(promo.oldPrice)} ₽</s> за м² — новогодняя цена до {promo.untilLabel}
    </p>
  );
}
