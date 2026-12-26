"use client";

import { useState } from "react";
import { ymGoal } from "@/lib/metrika";
import QuickContact from "@/components/QuickContact";

// Запись на бесплатную консультацию: 3 вопроса + площадь → контакт.
import QuizIcon from "@/components/QuizIcon";
const STEPS = [
  { key: "object", q: "Какой у вас объект?", a: ["Новостройка", "Вторичное жильё", "Загородный дом", "Апартаменты"] },
  { key: "scope", q: "Что нужно сделать?", a: ["Полный дизайн-проект", "Только планировка", "Дизайн-проект и авторский надзор", "Дизайн-проект и комплектация"] },
  { key: "when", q: "Когда планируете начать?", a: ["Как можно скорее", "В ближайшие 1–3 месяца", "Позже", "Ещё не получили ключи"] },
] as const;

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [area, setArea] = useState(60);
  const [sent, setSent] = useState(false);

  const total = STEPS.length + 2; // вопросы + площадь + контакт
  const pick = (key: string, v: string) => {
    setAnswers((a) => ({ ...a, [key]: v }));
    setStep((s) => s + 1);
    if (step === 0) ymGoal("quiz_start");
  };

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
                <QuizIcon name={v} />
                <span>{v}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === STEPS.length && (
        <div className="quiz__step">
          <label className="quiz__q" htmlFor="q-area">Площадь квартиры: <b>{area} м²</b></label>
          <input id="q-area" className="quiz__range" type="range" min={20} max={300} step={5} value={area} onChange={(e) => setArea(Number(e.target.value))} />
          <button type="button" className="btn btn--solid" onClick={() => setStep((s) => s + 1)}>Записаться на консультацию <span className="arr">→</span></button>
        </div>
      )}

      {step === STEPS.length + 1 && (
        <div className="quiz__step">
          <p className="quiz__q">{sent ? "Вы записаны" : "Как с вами связаться?"}</p>
          <QuickContact
            source="quiz"
            service={answers.scope}
            area={String(area)}
            message={`Консультация (квиз): ${answers.object}; ${answers.scope}; старт — ${answers.when}; ${area} м²`}
            onSent={() => setSent(true)}
          />
        </div>
      )}

      {step > 0 && !sent && (
        <button type="button" className="quiz__back" onClick={() => setStep((s) => s - 1)}>← Назад</button>
      )}
    </div>
  );
}
