import Image from "next/image";
import Link from "next/link";
import ProjectGrid from "@/components/ProjectGrid";
import Quiz from "@/components/Quiz";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/sections/CtaBand";
import NewYearOffer from "@/components/sections/NewYearOffer";
import PromoPrice from "@/components/PromoPrice";
import DzenGrid from "@/components/sections/DzenGrid";
import Location from "@/components/sections/Location";
import Press from "@/components/sections/Press";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero hero--full">
        <Image className="hero__bg" src="/hero.webp" alt="Гостиная с кухней-столовой — проект студии" width={1603} height={2000} priority sizes="100vw" />
        <div className="hero__shade" aria-hidden />
        <div className="wrap hero__content">
          <div className="hero__text">
            <h1 className="hero__h1">Дизайн-проект квартиры в&nbsp;Москве</h1>
            <p className="hero__lead">
              <span className="only-wide">
                Планировка, 3D-визуализация каждой комнаты и рабочие чертежи. Ведём проект до готового интерьера:
                комплектация и авторский надзор.
              </span>
              <span className="only-narrow">Планировка, 3D и рабочие чертежи</span>
            </p>
            <PromoPrice />
            <div className="hero__actions">
              <a href="#calc-section" data-contact className="btn btn--solid">Бесплатная консультация дизайнера <span className="arr">→</span></a>
              <Link href="/projects" className="btn">Смотреть работы</Link>
            </div>
          </div>
          <div className="hero__trust">
            <a href={`https://yandex.ru/maps/org/dizayn_i_remont_msk/${site.yandexOrgId}/reviews/`} target="_blank" rel="noopener noreferrer">
              <b>5,0<span className="star">★</span></b><span>53 оценки на Яндекс Картах</span>
            </a>
            <div><b>110+</b><span>проектов</span></div>
            <div><b>10+</b><span>лет на рынке</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="calc-section">
        <div className="wrap calc">
          <Reveal className="calc__text">
            <span className="eyebrow">Бесплатная консультация</span>
            <h2 className="h-section">Обсудим ваш проект бесплатно</h2>
            <p>Ответьте на четыре вопроса — дизайнер подготовится к разговору: предложит идеи для вашей квартиры и назовёт точную стоимость проекта.</p>
            <ul>
              <li>Звонок или переписка — как вам удобнее</li>
              <li>Идеи для вашей планировки уже на первой встрече</li>
              <li>Ни к чему не обязывает</li>
            </ul>
          </Reveal>
          <Quiz />
        </div>
      </section>

      <Team compact>
        <div className="more"><Link href="/studio" className="btn">О студии <span className="arr">→</span></Link></div>
      </Team>

      <Press />

      <NewYearOffer />

      <Services>
        <div className="more"><Link href="/services" className="btn">Услуги и этапы работы <span className="arr">→</span></Link></div>
      </Services>

      <section className="section">
        <div className="wrap">
          <Reveal className="section__head">
            <div>
              <span className="eyebrow">Портфолио</span>
              <h2 className="h-section">Избранные проекты</h2>
            </div>
            <p>Квартиры в московских жилых комплексах. Откройте проект, чтобы увидеть все визуализации.</p>
          </Reveal>
          <ProjectGrid projects={projects.slice(0, 5)} />
          <div className="more"><Link href="/projects" className="btn">Все проекты <span className="arr">→</span></Link></div>
        </div>
      </section>

      <DzenGrid />

      <Location />

      <CtaBand />
    </>
  );
}
