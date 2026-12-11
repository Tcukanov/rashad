"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { gifts, giftTerms, type Gift } from "@/lib/gifts";
import { ymGoal } from "@/lib/metrika";

const rub = (n: number) => `${n.toLocaleString("ru-RU")} ₽`;

// Простые линейные иконки в стиле сайта.
function Icon({ name }: { name: Gift["icon"] }) {
  const paths: Record<Gift["icon"], React.ReactNode> = {
    clipboard: <><rect x="6" y="4" width="12" height="17" rx="2" /><path d="M9 4.5h6V3H9z" /><path d="m9 13 2 2 4-4" /></>,
    lamp: <><path d="M8 3h8l3 8H5z" /><path d="M12 11v7" /><path d="M8 21h8" /></>,
    gift: <><rect x="3" y="8" width="18" height="4" /><path d="M5 12v9h14v-9" /><path d="M12 8v13" /><path d="M12 8c-2-4-6-4-6-1.5S10 8 12 8c2 0 6 1 6-1.5S14 4 12 8" /></>,
    sofa: <><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" /><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z" /><path d="M6 18v2M18 18v2" /></>,
  };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

export default function Gifts() {
  const [picked, setPicked] = useState(gifts[2].id);
  const gift = gifts.find((g) => g.id === picked) ?? gifts[0];
  return (
    <section className="section section--umber" id="gifts">
      <div className="wrap">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">Подарок клиентам студии</span>
            <h2 className="h-section">Какой подарок <em>вы выберете?</em></h2>
          </div>
          <p>Закажите дизайн-проект и ремонт под ключ и выберите одну привилегию.</p>
        </Reveal>
        <Reveal className="gifts" delay={90}>
          <div className="gifts__grid" role="radiogroup" aria-label="Выберите подарок">
            {gifts.map((g) => (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={g.id === picked}
                className="gift"
                onClick={() => setPicked(g.id)}
              >
                <span className="gift__icon"><Icon name={g.icon} /></span>
                <span className="gift__mark" aria-hidden />
                <span className="gift__t">{g.t}</span>
                <span className="gift__sum">{rub(g.amount)}</span>
                <span className="gift__p">{g.p}</span>
              </button>
            ))}
          </div>
          <Link href={`/contacts/?gift=${gift.id}#form`} className="btn btn--solid gifts__cta" onClick={() => ymGoal("gift_cta", { gift: gift.id })}>
            Забронировать подарок на {rub(gift.amount)} <span className="arr">→</span>
          </Link>
          <p className="muted gifts__terms">{giftTerms}</p>
        </Reveal>
      </div>
    </section>
  );
}
