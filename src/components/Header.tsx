"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav as links } from "@/lib/content";
import { site } from "@/lib/site";
import SocialIcons from "./SocialIcons";



export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={`header ${solid || open ? "is-solid" : ""}`}>
        <div className="wrap header__in">
          <Link href="/" className="logo" aria-label="Дизайн и ремонт МСК, на главную" onClick={() => setOpen(false)}>
            <Image className="logo__mark" src="/logo-mark.webp" alt="" width={240} height={231} priority />
            <span className="logo__text">
              <b>Дизайн и ремонт МСК</b>
              <small>Студия интерьера и ремонта</small>
            </span>
          </Link>
          <nav className="nav" aria-label="Основное меню">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? "is-active" : ""} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div className="header__cta">
            <SocialIcons className="header__socials" />
            <a className="header__phone" href={site.phoneHref}>{site.phone}</a>
            <Link className="btn btn--solid" href="/#calc-section" data-contact>Бесплатная консультация</Link>
            <a className="header__call" href={site.phoneHref} aria-label={`Позвонить: ${site.phone}`}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
              <span>Позвонить</span>
            </a>
            <button
              className={`burger ${open ? "is-open" : ""}`}
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <a className="call-fab" href={site.phoneHref} aria-label={`Позвонить: ${site.phone}`}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><path fill="currentColor" d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" /></svg>
      </a>
      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</Link>
        ))}
        <a href={site.phoneHref} className="muted" style={{ fontSize: 20 }} tabIndex={open ? 0 : -1}>{site.phone}</a>
        <a href={site.phone2Href} className="muted as-is" style={{ fontSize: 20 }} tabIndex={open ? 0 : -1}>{site.phone2Name} · {site.phone2}</a>
        <SocialIcons className="socials--lg" tabIndex={open ? 0 : -1} />
        <Link className="btn btn--solid" href="/#calc-section" data-contact onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Бесплатная консультация</Link>
      </div>
    </>
  );
}
