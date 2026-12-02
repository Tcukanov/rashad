import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  const { legal, socials } = site;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo" aria-label="Дизайн и ремонт МСК">
              <Image className="logo__mark" src="/logo-mark.webp" alt="" width={240} height={231} />
              <span className="logo__text">
                <b>Дизайн и ремонт МСК</b>
                <small>Студия интерьера и ремонта</small>
              </span>
            </Link>
            <p className="muted" style={{ marginTop: 20, maxWidth: 300 }}>
              Дизайн и Ремонт студия: дизайн интерьера и ремонт под ключ. {site.city}.
            </p>
          </div>
          <div>
            <h4>Навигация</h4>
            <ul>
              <li><Link href="/studio">Студия</Link></li>
              <li><Link href="/services">Услуги</Link></li>
              <li><Link href="/services/design">Дизайн-проект</Link></li>
              <li><Link href="/services/renovation">Ремонт под ключ</Link></li>
              <li><Link href="/services/novostroyka">Ремонт в новостройке</Link></li>
              <li><Link href="/services/komplektaciya">Комплектация</Link></li>
              <li><Link href="/services/nadzor">Авторский надзор</Link></li>
              <li><Link href="/projects">Проекты</Link></li>
              <li><Link href="/contacts">Контакты</Link></li>
            </ul>
          </div>
          <div>
            <h4>Мы в сетях</h4>
            <ul>
              <li><a href={socials.vk} target="_blank" rel="noopener noreferrer">ВКонтакте</a></li>
              <li><a href={socials.telegram} target="_blank" rel="noopener noreferrer">Telegram</a></li>
              <li><a href={socials.dzen} target="_blank" rel="noopener noreferrer">Дзен</a></li>
              <li><a href={socials.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
            </ul>
          </div>
          <div>
            <h4>Контакты и реквизиты</h4>
            <ul style={{ marginBottom: 18 }}>
              <li><a href={site.phoneHref}>{site.phone}</a></li>
              <li><a href={site.phone2Href}>{site.phone2Name} · {site.phone2}</a></li>
              <li><a href={site.emailHref}>{site.email}</a></li>
            </ul>
            <div className="footer__req">
              <span>{legal.entity}</span>
              <span>ИНН {legal.inn}</span>
              {legal.ogrnip && <span>ОГРНИП {legal.ogrnip}</span>}
              {legal.regAuthority && <span>Зарегистрирован: {legal.regAuthority}</span>}
              <span>{legal.address}</span>
              <span>Режим работы: {site.hours}</span>
            </div>
          </div>
        </div>
        <p className="footnote">
          Информация на сайте носит справочный характер и не является публичной офертой
          (ст. 437 ГК РФ). Стоимость и сроки определяются договором.
        </p>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Дизайн и Ремонт студия. Все права защищены.</span>
          <nav aria-label="Правовая информация">
            <Link href="/privacy">Политика обработки персональных данных</Link>
            <Link href="/consent">Согласие на обработку ПДн</Link>
            <Link href="/cookies">Политика cookie</Link>
            <CookieSettingsLink />
          </nav>
        </div>
        <div className="big-word" aria-hidden>дизайн и ремонт студия</div>
      </div>
    </footer>
  );
}
