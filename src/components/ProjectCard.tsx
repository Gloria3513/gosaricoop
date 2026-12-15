import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  showYear = true,
}: {
  project: Project;
  showYear?: boolean;
}) {
  const [first, ...rest] = project.photos;
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white">
      <img
        src={first}
        alt={project.title}
        loading="lazy"
        className="photo aspect-[4/3] w-full"
      />
      {rest.length > 0 && (
        <div className="grid grid-cols-3 gap-1 px-1 pt-1">
          {rest.slice(0, 3).map((src) => (
            <img key={src} src={src} alt="" loading="lazy" className="photo aspect-[4/3] w-full rounded" />
          ))}
        </div>
      )}
      <div className="p-6">
        <p className="text-[14px] font-medium text-brown-soft">
          {showYear && <span className="mr-2 text-gold">{project.year}</span>}
          {project.partner}
        </p>
        <h3 className="mt-2 text-[20px] font-bold leading-snug text-ink">{project.title}</h3>
        <p className="mt-3 text-[16px] leading-7 text-muted">{project.summary}</p>
      </div>
    </article>
  );
}
