import { Link } from "react-router-dom";
import { PROJECTS } from "../data/content";

export default function Work() {
  return (
    <div className="px-gutter pb-4xl pt-28 md:pt-4xl">
      <header className="mb-3xl max-w-[42ch]">
        <p className="mono-label mb-sm">archive</p>
        <h1 className="font-display text-display lowercase text-ink">selected work</h1>
        <p className="mt-lg text-base text-muted md:text-lg">
          hospitality, finance tools, festival campaigns, editorial, and shop experiences —
          built with agencies and in-house teams.
        </p>
      </header>

      <div className="grid gap-2xl md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <article key={project.slug} className="group min-w-0">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-rule bg-paper-2">
              <img
                src={project.image}
                alt=""
                className="aspect-[4/3] w-full min-w-0 object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                loading={i < 2 ? "eager" : "lazy"}
              />
            </figure>
            <div className="mt-md flex items-baseline justify-between gap-md">
              <h2 className="font-display text-2xl lowercase text-ink">{project.title}</h2>
              <span className="mono-label tabular-nums">{project.year}</span>
            </div>
            <p className="mt-xs text-sm text-muted">{project.client}</p>
            <p className="mt-md max-w-[42ch] text-sm leading-relaxed text-muted">{project.summary}</p>
            <p className="mono-label mt-md">{project.role}</p>
          </article>
        ))}
      </div>

      <div className="mt-4xl flex flex-wrap gap-md border-t border-rule pt-2xl">
        <Link to="/contact" className="btn btn--solid">
          hire for a similar brief
        </Link>
        <Link to="/about" className="btn btn--ghost">
          about the studio
        </Link>
      </div>
    </div>
  );
}
