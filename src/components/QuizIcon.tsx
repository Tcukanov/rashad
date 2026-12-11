// Тонкие линейные иконки для ответов квиза (24×24, обводка currentColor).
const P: Record<string, React.ReactNode> = {
  // объект
  "Новостройка": <><path d="M5 21V5l7-2v18M12 8h7v13M3 21h18" /><path d="M8 7v.01M8 10v.01M8 13v.01M15 11v.01M15 14v.01M15 17v.01" /></>,
  "Вторичное жильё": <><path d="M4 21V9l8-5 8 5v12M2 21h20" /><path d="M9 21v-6h6v6" /></>,
  "Загородный дом": <><path d="M3 11l9-7 9 7M5 9.5V20h14V9.5" /><path d="M10 20v-5h4v5M17 5v3" /></>,
  "Апартаменты": <><rect x="5" y="3" width="14" height="18" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" /></>,
  // что нужно
  "Полный дизайн-проект": <><path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z" /><path d="M14 7l3 3" /></>,
  "Только планировка": <><rect x="3" y="4" width="18" height="16" /><path d="M11 4v7H3M11 15v5M15 11h6" /></>,
  "Дизайн-проект и авторский надзор": <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="2.5" /></>,
  "Дизайн-проект и комплектация": <><path d="M4 11h16v6H4zM6 17v3M18 17v3M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" /></>,
  // когда
  "Как можно скорее": <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M10 2h4" /></>,
  "В ближайшие 1–3 месяца": <><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  "Позже": <><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9" /></>,
  "Ещё не получили ключи": <><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M18 5l2 2" /></>,
};

export default function QuizIcon({ name }: { name: string }) {
  const p = P[name];
  if (!p) return null;
  return (
    <svg className="quiz__ico" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {p}
    </svg>
  );
}
