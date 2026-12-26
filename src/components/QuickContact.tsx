"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ymGoal } from "@/lib/metrika";
import { site } from "@/lib/site";
import { readYclid } from "@/lib/yclid";
import { icons } from "./SocialIcons";

// Знак MAX с официального сайта max.ru, одним цветом.
const maxIcon = "M50.76 0c27.53 0 49.12 22.34 49.12 49.89S77.61 99.23 51.02 99.23c-9.43 0-14.01-1.33-21.37-6.54-.5-.36-1.2-.26-1.63.19-5.66 6.04-20.17 10.28-20.83 2.03C7.19 80.53 0 71.18 0 49.61 0 21.3 23.22 0 50.76 0m.77 24.55c-13.07-.68-23.26 8.39-25.51 22.58-1.86 11.75 1.44 26.07 4.26 26.8 1.2.3 4.08-1.9 6.18-3.88.4-.37.99-.44 1.45-.15 3.27 2 6.97 3.5 11.05 3.71 13.42.7 25.3-9.8 26-23.21.71-13.42-10.01-25.14-23.43-25.85";

async function send(body: unknown) {
  // Хостинг иногда не принимает соединение: повторяем запрос при сетевой ошибке.
  for (let i = 1; ; i++) {
    try {
      return await fetch(process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(12000),
      });
    } catch (e) {
      if (i >= 3) throw new TypeError(String(e));
      await new Promise((r) => setTimeout(r, 800 * i));
    }
  }
}

type Props = { source: "popup" | "quiz"; message: string; service?: string; area?: string; onSent?: () => void };

// Быстрая связь: чат в MAX или Telegram (открывается приложение) либо только номер телефона.
export default function QuickContact({ source, message, service = "Дизайн-проект", area = "", onSent }: Props) {
  const id = useId();
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [err, setErr] = useState("");
  const chats = [
    { label: "MAX", href: site.chats.max as string, box: 100, path: maxIcon },
    { label: "Telegram", href: site.chats.telegram as string, box: 24, path: icons.telegram.path },
  ].filter((c) => c.href);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await send({
        name: "",
        phone: fd.get("phone"),
        area,
        service,
        message,
        company: fd.get("company"), // honeypot
        gift: "",
        yclid: readYclid(),
        consent,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Не удалось отправить заявку");
      ymGoal("lead_form", { service: source });
      setState("ok");
      onSent?.();
    } catch (e2) {
      setErr(e2 instanceof TypeError ? `Нет связи с сервером. Позвоните: ${site.phone}` : e2 instanceof Error ? e2.message : "Ошибка отправки");
      setState("err");
    }
  }

  if (state === "ok") {
    return <p className="form__status form__status--ok" role="status">Спасибо! {site.designer} позвонит вам в течение рабочего дня.</p>;
  }

  return (
    <div className="quick">
      {chats.length > 0 && (
        <>
          <div className="quick__chats">
            {chats.map((c) => (
              <a key={c.label} className="btn btn--solid" href={c.href} target="_blank" rel="noopener noreferrer">
                <svg viewBox={`0 0 ${c.box} ${c.box}`} width="22" height="22" aria-hidden><path fill="currentColor" fillRule="evenodd" d={c.path} /></svg>
                {c.label}
              </a>
            ))}
          </div>
          <p className="quick__or">или оставьте телефон, мы перезвоним</p>
        </>
      )}
      <form className="form" onSubmit={submit}>
        <div className="field">
          <label htmlFor={`${id}-phone`}>Ваш телефон</label>
          {/* ym-disable-keys и ym-hide-content: Вебвизор не записывает номер */}
          <input className="ym-disable-keys ym-hide-content" id={`${id}-phone`} name="phone" type="tel" required pattern="[\d\s()+\-]{10,20}" placeholder="+7" autoComplete="tel" />
        </div>
        <div className="hp" aria-hidden>
          <input name="company" tabIndex={-1} autoComplete="off" />
        </div>
        {/* Отдельное согласие (ст. 9 152-ФЗ): галочка не проставлена заранее */}
        <label className="check">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
          <span>
            Я даю <Link href="/consent" target="_blank">согласие на обработку персональных данных</Link> и ознакомлен(а) с{" "}
            <Link href="/privacy" target="_blank">политикой обработки персональных данных</Link>.
          </span>
        </label>
        <div>
          <button className={`btn ${chats.length ? "" : "btn--solid"}`} type="submit" disabled={state === "sending"}>
            {state === "sending" ? "Отправляем…" : "Перезвоните мне"}
          </button>
        </div>
        {state === "err" && <p className="form__status form__status--err" role="alert">{err}</p>}
      </form>
    </div>
  );
}
