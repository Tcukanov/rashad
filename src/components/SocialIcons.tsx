import { site } from "@/lib/site";

const icons = {
  vk: {
    label: "ВКонтакте",
    path: "M13.07 18.5c-6.15 0-9.66-4.22-9.8-11.23h3.08c.1 5.15 2.37 7.33 4.17 7.78V7.27h2.9v4.44c1.78-.19 3.65-2.22 4.28-4.44h2.9a8.58 8.58 0 0 1-3.95 5.6 8.9 8.9 0 0 1 4.63 5.63h-3.19c-.69-2.14-2.4-3.8-4.67-4.02v4.02h-.35z",
  },
  dzen: {
    label: "Дзен",
    // круг с четырёхлучевой звездой, вырезанной через evenodd
    path: "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm0 3.2c.1 4.9 3.9 8.7 8.8 8.8-4.9.1-8.7 3.9-8.8 8.8-.1-4.9-3.9-8.7-8.8-8.8 4.9-.1 8.7-3.9 8.8-8.8z",
  },
  telegram: {
    label: "Telegram",
    // круг с вырезанным бумажным самолётиком (evenodd)
    path: "M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.56 7.17-1.97 9.28c-.15.66-.54.82-1.09.51l-3-2.21-1.45 1.39c-.16.16-.3.3-.6.3l.21-3.05 5.56-5.02c.24-.21-.05-.33-.38-.12l-6.87 4.33-2.96-.92c-.64-.2-.66-.64.13-.95l11.57-4.46c.54-.2 1.01.13.85.92z",
  },
  youtube: {
    label: "YouTube",
    // кнопка с вырезанным треугольником (evenodd)
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
} as const;

type Key = keyof typeof icons;
const order: Key[] = ["vk", "telegram", "dzen", "youtube"];

export default function SocialIcons({ className = "", tabIndex }: { className?: string; tabIndex?: number }) {
  return (
    <ul className={`socials ${className}`}>
      {order.map((k) => (
        <li key={k}>
          <a href={site.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={icons[k].label} title={icons[k].label} tabIndex={tabIndex}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fillRule="evenodd">
              <path d={icons[k].path} fill="currentColor" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
