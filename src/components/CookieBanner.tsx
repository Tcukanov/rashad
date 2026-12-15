"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { goalForLink, ymGoal } from "@/lib/metrika";
import { rememberYclid } from "@/lib/yclid";

const KEY = "elmio-cookie-consent"; // "all" | "necessary"

type Choice = "all" | "necessary" | null;
const EVT = "elmio:cookie-change";

function read(): Choice {
  try {
    if (sessionStorage.getItem(KEY + ":reopen")) return null;
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

function subscribe(cb: () => void) {
  const reopen = () => {
    try { sessionStorage.setItem(KEY + ":reopen", "1"); } catch {}
    cb();
  };
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  window.addEventListener("elmio:cookie-settings", reopen);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener("elmio:cookie-settings", reopen);
  };
}

// Виджеты Яндекса (карта, отзывы) грузятся сразу; не грузятся, только если посетитель нажал «Отказаться».
export function useConsentAll() {
  const allowed = () => {
    try { return localStorage.getItem(KEY) !== "necessary"; } catch { return true; }
  };
  return useSyncExternalStore(subscribe, allowed, () => false);
}

// Яндекс Метрика подключается сразу и отключается, если посетитель нажал «Отказаться».
export default function CookieBanner({ metrikaId }: { metrikaId: string }) {
  const analyticsAllowed = useConsentAll();
  // "pending" на сервере: баннер не рендерится до гидрации
  const choice = useSyncExternalStore<Choice | "pending">(subscribe, read, () => "pending");

  const save = (c: Exclude<Choice, null>) => {
    try {
      localStorage.setItem(KEY, c);
      sessionStorage.removeItem(KEY + ":reopen");
    } catch {}
    // Метрика уже загружена — после отказа она перестаёт отправлять данные.
    if (metrikaId) {
      (window as unknown as Record<string, unknown>)["disableYaCounter" + Number(metrikaId)] = c === "necessary";
    }
    window.dispatchEvent(new Event(EVT));
  };

  // Переходы внутри сайта идут без перезагрузки — сообщаем Метрике о каждой новой странице.
  // Первый просмотр Метрика засчитывает сама при init.
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);
  useEffect(() => {
    const prev = lastPath.current;
    lastPath.current = pathname;
    if (prev === null || prev === pathname || !metrikaId) return;
    const ym = (window as unknown as { ym?: (...a: unknown[]) => void }).ym;
    ym?.(Number(metrikaId), "hit", window.location.href, { referer: window.location.origin + prev });
  }, [pathname, metrikaId]);
  // Номер рекламного клика из Директа — для офлайн-конверсий (см. lib/yclid.ts).
  useEffect(() => {
    rememberYclid();
  }, [pathname]);

  // Цели: клик по телефону, почте, Telegram — где бы ни была ссылка.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const goal = a && goalForLink(a.getAttribute("href") ?? "");
      if (goal) ymGoal(goal);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const metrika =
    analyticsAllowed && metrikaId ? (
      <Script id="ym-init" strategy="afterInteractive">{`
        (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
        (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
        ym(${Number(metrikaId)}, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
      `}</Script>
    ) : null;

  if (choice !== null) return metrika;

  return (
    <>
    {metrika}
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Использование cookie">
      <p>
        Сайт использует cookie и Яндекс&nbsp;Метрику, чтобы понимать, какие разделы полезны и где сайт
        неудобен. Вы можете отказаться от аналитики. Подробнее в{" "}
        <Link href="/cookies">политике cookie</Link>.
      </p>
      <div className="cookie__btns">
        <button className="btn" onClick={() => save("necessary")}>Отказаться</button>
        <button className="btn btn--solid" onClick={() => save("all")}>Понятно</button>
      </div>
    </div>
    </>
  );
}
