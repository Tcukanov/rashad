import Image from "next/image";
import Link from "next/link";
import ProjectIndex from "@/components/ProjectIndex";
import Quiz from "@/components/Quiz";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import GiftBanner from "@/components/sections/GiftBanner";
import Gifts from "@/components/sections/Gifts";
import DzenGrid from "@/components/sections/DzenGrid";
import Location from "@/components/sections/Location";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
import { projects } from "@/lib/projects";
import { designPricePerM2 } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="hero__mark" aria-hidden>интерьер.</span>
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1 className="eyebrow">Дизайн-проект квартиры в Москве</h1>
            <p className="h-display hero__title">
              <span><i>Интерьеры,</i></span>
              <span><i>в которых</i></span>
              <span><i><em>тихо и тепло</em></i></span>
            </p>
            <p className="hero__lead">
              Планировка, 3D-визуализация каждой комнаты и рабочие чертежи, по которым строители работают без догадок.
            </p>
            <p className="hero__price"><b>от {designPricePerM2.toLocaleString("ru-RU")} ₽</b> за м²</p>
            <div className="hero__actions">
              <a href="#calc-section" className="btn btn--solid">Рассчитать стоимость за 1 минуту <span className="arr">→</span></a>
              <Link href="/projects" className="btn">Смотреть работы</Link>
            </div>
            <div className="hero__trust">
              <a href={`https://yandex.ru/maps/org/dizayn_i_remont_msk/${site.yandexOrgId}/reviews/`} target="_blank" rel="noopener noreferrer">
                <b>5,0<span className="star">★</span></b><span>53 оценки на Яндекс Картах</span>
              </a>
              <div><b>110+</b><span>проектов</span></div>
              <div><b>10+</b><span>лет на рынке</span></div>
            </div>
          </div>
          <div className="hero__media">
            <div className="hero__frame" aria-hidden />
            <div className="hero__img">
              <Image src="/hero.webp" alt="Гостиная с кухней-столовой" width={1603} height={2000} priority sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee__track">
          {[...Array(2)].flatMap((_, k) =>
            ["Дизайн-проект", "Планировка", "3D-визуализация", "Рабочие чертежи", "Комплектация", "Авторский надзор"].map((w) => (
              <span key={w + k}>{w}</span>
            )),
          )}
        </div>
      </div>

      <section className="section" id="calc-section">
        <div className="wrap calc">
          <Reveal className="calc__text">
            <span className="eyebrow">Калькулятор</span>
            <h2 className="h-section">Сколько стоит <em>ваш проект</em></h2>
            <p>Ответьте на четыре вопроса — покажем ориентировочную стоимость сразу, а точный расчёт дизайнер пришлёт в удобный мессенджер.</p>
            <ul>
              <li>Без звонков, если вам удобнее переписка</li>
              <li>Стоимость фиксируется в договоре</li>
              <li>Ни к чему не обязывает</li>
            </ul>
          </Reveal>
          <Quiz />
        </div>
      </section>

      <Team compact>
        <div className="more"><Link href="/studio" className="btn">О студии <span className="arr">→</span></Link></div>
      </Team>

      <Gifts />

      <GiftBanner />

      <Services>
        <div className="more"><Link href="/services" className="btn">Услуги и этапы работы <span className="arr">→</span></Link></div>
      </Services>

      <section className="section">
        <div className="wrap">
          <Reveal className="section__head">
            <div>
              <span className="eyebrow">Портфолио</span>
              <h2 className="h-section">Избранные <em>проекты</em></h2>
            </div>
            <p>Квартиры в московских жилых комплексах. Откройте проект, чтобы увидеть все визуализации.</p>
          </Reveal>
          <ProjectIndex projects={projects.slice(0, 5)} />
          <div className="more"><Link href="/projects" className="btn">Все проекты <span className="arr">→</span></Link></div>
        </div>
      </section>

      <DzenGrid />

      <Location />

      <CtaBand />
    </>
  );
}
