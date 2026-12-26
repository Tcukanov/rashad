"use client";

import { useEffect, useRef, useState } from "react";
import QuickContact from "./QuickContact";

// Окно открывают ссылки с атрибутом data-contact. Без JavaScript они ведут к блоку консультации на главной.
export default function ContactPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(0); // новый ключ — чистая форма при каждом открытии

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target as Element | null)?.closest?.("[data-contact]")) return;
      e.preventDefault();
      setOpened((n) => n + 1);
      if (!ref.current?.open) ref.current?.showModal();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <dialog ref={ref} className="popup" aria-labelledby="popup-title" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div className="popup__in">
        <button type="button" className="popup__close" aria-label="Закрыть" onClick={() => ref.current?.close()}>×</button>
        <h2 className="quiz__q" id="popup-title">Бесплатная консультация</h2>
        <QuickContact key={opened} source="popup" message="Быстрая заявка: перезвонить по телефону" />
      </div>
    </dialog>
  );
}
