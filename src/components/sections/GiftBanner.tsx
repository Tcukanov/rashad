import Image from "next/image";
import Reveal from "@/components/Reveal";
import { giftUpTo } from "@/lib/gifts";

export default function GiftBanner() {
  return (
    <section className="section">
      <Reveal className="wrap gift-banner">
        <div className="gift-banner__text">
          <span className="eyebrow">Дизайн и ремонт МСК</span>
          <h2 className="h-section">Интерьер вашей мечты. <em>До {giftUpTo.toLocaleString("ru-RU")} ₽ в подарок</em></h2>
          <p>
            Создаём индивидуальные интерьеры и реализуем их под ключ. При заказе дизайн-проекта и ремонта
            часть стоимости направим на обустройство вашей квартиры.
          </p>
          <a href="#gifts" className="btn btn--solid">Выбрать подарок <span className="arr">→</span></a>
        </div>
        <div className="gift-banner__img">
          <Image src="/works/serdce-stolicy-2/18.webp" alt="Гостиная в тёплом орехе и графите: дизайн интерьера студии" width={1024} height={1280} sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </Reveal>
    </section>
  );
}
