import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

// Портфолио на главной: крупные фото, первое — главное.
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="pgrid">
      {projects.map((p, i) => (
        <Link key={p.slug} href={`/projects/${p.slug}`}>
          <Image src={p.cover.src} alt={`${p.title}: ${p.cover.room ?? "интерьер"}`} width={p.cover.w} height={p.cover.h} sizes={i === 0 ? "(max-width: 760px) 100vw, 66vw" : "(max-width: 760px) 100vw, 33vw"} />
          <span><b>{p.title}</b><small>{p.rooms.join(" · ")}</small></span>
        </Link>
      ))}
    </div>
  );
}
