"use client";

import { useRef, useState } from "react";

// Файл лежит на нашем сервере и грузится только после нажатия.
export default function PressVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    ref.current?.play().catch(() => {});
    ref.current?.focus();
  };

  return (
    <div className="press__video">
      <video ref={ref} src={src} poster={poster} preload="none" controls={started} playsInline aria-label={label} />
      {!started && (
        <button className="press__play" onClick={play} aria-label={`Смотреть: ${label}`}>
          <span aria-hidden>
            <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
