"use client";

import Link from "next/link";
import { useState } from "react";
import { designPricePerM2 } from "@/lib/content";
import { ymGoal } from "@/lib/metrika";
import { site } from "@/lib/site";
import { readYclid } from "@/lib/yclid";

// Калькулятор стоимости дизайн-проекта: 4 вопроса → ориентировочная цена → контакт.
const STEPS = [
  { key: "object", q: "Какой у вас объект?", a: ["Новостройка", "Вторичное жильё", "Загородный дом", "Апартаменты"] },
  { key: "scope", q: "Что нужно сделать?", a: ["Полный дизайн-проект", "Только планировка", "Дизайн-проект и авторский надзор", "Дизайн-проект и комплектация"] },
  { key: "when", q: "Когда планируете начать?", a: ["Как можно скорее", "В ближайшие 1–3 месяца", "Позже", "Ещё не получили ключи"] },
] as const;
const CONTACT_WAYS = ["Звонок", "WhatsApp", "Telegram"];

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

async function send(body: unknown) {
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

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [area, setArea] = useState(60);
  const [way, setWay] = useState(CONTACT_WAYS[0]);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [err, setErr] = useState("");

  const total = STEPS.length + 2; // вопросы + площадь + контакт
  const pick = (key: string, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }));
    setStep((s) => s + 1);
    if (step === 0) ymGoal("quiz_start");
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await send({
        name: fd.get("name"),
        phone: fd.get("phone"),
        area: String(area),
        service: answers.scope ?? "Дизайн-проект",
        message: `Консультация (квиз): ${answers.object}; ${answers.scope}; старт — ${answers.when}; ${area} м²; связаться: ${way}`,
        company: fd.get("company"),
        gift: "",
        yclid: readYclid(),
        consent,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Не удалось отправить заявку");
      ymGoal("lead_form", { service: "quiz" });
      setState("ok");
    } catch (e2) {
      setErr(e2 instanceof TypeError ? `Нет связи с сервером. Позвоните: ${site.phone}` : e2 instanceof Error ? e2.message : "Ошибка отправки");
      setState("err");
    }
  }

  return (
    <div className="quiz" id="calc">
      <div className="quiz__bar" aria-hidden><i style={{ width: `${((Math.min(step, total - 1) + 1) / total) * 100}%` }} /></div>
      <p className="quiz__count">Шаг {Math.min(step + 1, total)} из {total}</p>

      {step < STEPS.length && (
        <fieldset className="quiz__step">
          <legend className="quiz__q">{STEPS[step].q}</legend>
          <div className="quiz__opts">
            {STEPS[step].a.map((v) => (
              <button type="button" key={v} className="quiz__opt" aria-pressed={answers[STEPS[step].key] === v} onClick={() => pick(STEPS[step].key, v)}>
                {v}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === STEPS.length && (
        <div className="quiz__step">
          <label className="quiz__q" htmlFor="q-area">Площадь квартиры: <b>{area} м²</b></label>
          <input id="q-area" className="quiz__range" type="range" min={20} max={300} step={5} value={area} onChange={(e) => setArea(Number(e.target.value))} />
          <p className="quiz__price">Ориентировочно от <b>{rub(area * designPricePerM2)}</b> <span>({rub(designPricePerM2)} за м²)</span></p>
          <button type="button" className="btn btn--solid" onClick={() => setStep((s) => s + 1)}>Записаться на консультацию <span className="arr">→</span></button>
        </div>
      )}

      {step === STEPS.length + 1 && state !== "ok" && (
        <form className="quiz__step form" onSubmit={submit}>
          <p className="quiz__q">Как с вами связаться?</p>
          <p className="muted">Дизайнер свяжется в течение рабочего дня, чтобы договориться о бесплатной консультации.</p>
          <div className="chips" role="group" aria-label="Как с вами связаться">
            {CONTACT_WAYS.map((w) => (
              <button type="button" key={w} className="chip" aria-pressed={way === w} onClick={() => setWay(w)}>{w}</button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="q-name">Имя</label>
            <input className="ym-disable-keys ym-hide-content" id="q-name" name="name" required minLength={2} maxLength={80} autoComplete="given-name" />
          </div>
          <div className="field">
            <label htmlFor="q-phone">Телефон</label>
            <input className="ym-disable-keys ym-hide-content" id="q-phone" name="phone" type="tel" required pattern="[\d\s()+\-]{10,20}" placeholder="+7" autoComplete="tel" />
          </div>
          <div className="hp" aria-hidden>
            <input name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
            <span>
              Я даю <Link href="/consent" target="_blank">согласие на обработку персональных данных</Link> и ознакомлен(а) с{" "}
              <Link href="/privacy" target="_blank">политикой обработки персональных данных</Link>.
            </span>
          </label>
          <div>
            <button className="btn btn--solid" type="submit" disabled={!consent || state === "sending"}>
              {state === "sending" ? "Отправляем…" : "Записаться на консультацию"} <span className="arr">→</span>
            </button>
          </div>
          {state === "err" && <p className="form__status form__status--err" role="alert">{err}</p>}
        </form>
      )}

      {state === "ok" && (
        <div className="quiz__step">
          <p className="quiz__q">Спасибо! Вы записаны</p>
          <p className="muted">{site.designer} свяжется с вами в течение рабочего дня ({way.toLowerCase()}), чтобы договориться о времени консультации.</p>
        </div>
      )}

      {step > 0 && state !== "ok" && (
        <button type="button" className="quiz__back" onClick={() => setStep((s) => s - 1)}>← Назад</button>
      )}
    </div>
  );
}
