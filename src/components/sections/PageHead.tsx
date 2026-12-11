import Image from "next/image";

type Img = { src: string; w: number; h: number; alt: string };

// h1 — короткая строка с поисковыми словами над крупным заголовком; сам крупный заголовок тогда просто текст.
// image — фото проекта справа (см. DESIGN.md: страницы ведут фотографии).
export default function PageHead({ eyebrow, h1, title, lead, image, children }: { eyebrow: string; h1?: string; title: React.ReactNode; lead?: string; image?: Img; children?: React.ReactNode }) {
  const text = (
    <>
      {h1 ? <h1 className="eyebrow">{h1}</h1> : <span className="eyebrow">{eyebrow}</span>}
      {h1 ? <p className="h-display">{title}</p> : <h1 className="h-display">{title}</h1>}
      {lead && <p className="phero__lead">{lead}</p>}
      {children}
    </>
  );
  if (!image) return <section className="wrap phero">{text}</section>;
  return (
    <section className="phero phero--img">
      <div className="wrap phero__split">
        <div className="phero__text">{text}</div>
        <div className="phero__pic">
          <Image src={image.src} alt={image.alt} width={image.w} height={image.h} priority sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </div>
    </section>
  );
}
