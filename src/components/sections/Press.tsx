import PressVideo from "@/components/PressVideo";
import Reveal from "@/components/Reveal";

const fullUrl =
  "https://www.1tv.ru/shows/dobroe-utro/mezhdu-tem/daesh-prednovogodnyuyu-uborku-dobroe-utro-subbota-fragment-vypuska-ot-05-12-2026";

export default function Press() {
  return (
    <section className="section section--umber" id="press">
      <div className="wrap">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">О нас в эфире</span>
            <h2 className="h-section">Мы на <em>Первом канале</em></h2>
          </div>
          <p>Программа «Доброе утро. Суббота», 5&nbsp;декабря 2026&nbsp;года. Сюжет о том, как навести порядок в детской перед Новым годом.</p>
        </Reveal>
        <Reveal className="press">
          <PressVideo src="/press/perviy-kanal.mp4" poster="/press/perviy-kanal.webp" label="сюжет Первого канала, 1 минута 22 секунды" />
          <p className="press__credit">
            Видео: Первый канал. <a href={fullUrl} target="_blank" rel="noopener noreferrer">Весь выпуск на 1tv.ru</a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
