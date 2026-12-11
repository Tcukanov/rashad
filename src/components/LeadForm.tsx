"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ymGoal } from "@/lib/metrika";
import { readYclid } from "@/lib/yclid";
import { site } from "@/lib/site";
import { getGift, giftLabel, type Gift } from "@/lib/gifts";

const SERVICES = ["Дизайн-проект", "Ремонт под ключ", "Дизайн + ремонт", "Комплектация", "Авторский надзор"];

// Хостинг иногда не принимает соединение: повторяем запрос при сетевой ошибке (не при ответе сервера с ошибкой).
async function sendWithRetry(url: string, init: RequestInit, tries = 3): Promise<Response> {
  for (let i = 1; ; i++) {
    try {
      return await fetch(url, { ...init, signal: AbortSignal.timeout(12000) });
    } catch (e) {
      if (i >= tries) throw e instanceof DOMException ? new TypeError("timeout") : e;
      await new Promise((r) => setTimeout(r, 800 * i));
    }
  }
}

type Status = { kind: "idle" | "sending" | "ok" | "err"; text?: string };

export default function LeadForm() {
  const [service, setService] = useState<string>(SERVICES[2]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [gift, setGift] = useState<Gift | undefined>();

  // Подарок, выбранный в блоке «Какой подарок вы выберете?» (/contacts/?gift=…).
  useEffect(() => {
    const g = getGift(new URLSearchParams(window.location.search).get("gift"));
    if (g) {
      setGift(g);
      setService("Дизайн + ремонт");
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await sendWithRetry(process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          area: fd.get("area"),
          message: fd.get("message"),
          company: fd.get("company"), // honeypot
          service,
          gift: gift ? giftLabel(gift) : "",
          yclid: readYclid(),
          consent,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Не удалось отправить заявку");
      ymGoal("lead_form", { service, gift: gift?.id ?? "" });
      setStatus({ kind: "ok", text: "Спасибо! Руслан свяжется с вами в течение рабочего дня." });
      (e.target as HTMLFormElement).reset();
      setConsent(false);
    } catch (err) {
      // fetch бросает TypeError, если соединение не установилось: показываем понятный текст вместо «Load failed»
      const text = err instanceof TypeError ? `Нет связи с сервером. Попробуйте ещё раз или позвоните: ${site.phone}` : err instanceof Error ? err.message : "Ошибка отправки";
      setStatus({ kind: "err", text });
    }
  }

  return (
    <form className="form" id="form" onSubmit={onSubmit} noValidate={false}>
      {gift && (
        <div className="gift-pick">
          <span>Подарок: {giftLabel(gift)}</span>
          <button type="button" onClick={() => setGift(undefined)}>убрать</button>
        </div>
      )}
      <div className="field">
        <span className="field__label" id="svc-label">Что вас интересует</span>
        <div className="chips" role="group" aria-labelledby="svc-label">
          {SERVICES.map((s) => (
            <button type="button" key={s} className="chip" aria-pressed={service === s} onClick={() => setService(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-name">Имя</label>
        <input className="ym-disable-keys ym-hide-content" id="f-name" name="name" required minLength={2} maxLength={80} autoComplete="given-name" />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Телефон</label>
        <input className="ym-disable-keys ym-hide-content" id="f-phone" name="phone" type="tel" required pattern="[\d\s()+\-]{10,20}" placeholder="+7" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="f-area">Площадь объекта, м²</label>
        <input className="ym-disable-keys ym-hide-content" id="f-area" name="area" inputMode="numeric" maxLength={6} />
      </div>
      <div className="field">
        <label htmlFor="f-msg">Пара слов о задаче</label>
        <textarea className="ym-disable-keys ym-hide-content" id="f-msg" name="message" maxLength={1500} placeholder="ЖК, сроки, пожелания по стилю" />
      </div>
      <div className="hp" aria-hidden>
        <label htmlFor="f-company">Компания</label>
        <input id="f-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Поля формы помечены ym-disable-keys и ym-hide-content: Вебвизор не записывает, что в них вводят. */}
      {/* Отдельное согласие (ст. 9 152-ФЗ в ред. с 01.09.2025): галочка не проставлена заранее */}
      <label className="check">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>
          Я даю <Link href="/consent" target="_blank">согласие на обработку персональных данных</Link> на условиях,
          указанных в согласии, и ознакомлен(а) с{" "}
          <Link href="/privacy" target="_blank">политикой обработки персональных данных</Link>.
        </span>
      </label>

      <div>
        <button className="btn btn--solid" type="submit" disabled={!consent || status.kind === "sending"}>
          {status.kind === "sending" ? "Отправляем…" : "Отправить заявку"} <span className="arr">→</span>
        </button>
      </div>
      {status.kind === "ok" && <p className="form__status form__status--ok" role="status">{status.text}</p>}
      {status.kind === "err" && <p className="form__status form__status--err" role="alert">{status.text}</p>}
    </form>
  );
}
