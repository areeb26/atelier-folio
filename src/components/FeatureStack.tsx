import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/content";

export function FeatureStack() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const nodes = refs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number((visible.target as HTMLElement).dataset.index);
        if (!Number.isNaN(idx)) setActive(idx);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.2, 0.5, 0.8] },
    );

    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  const current = PROJECTS[active] ?? PROJECTS[0];

  return (
    <section className="border-t border-rule px-gutter py-4xl" aria-labelledby="stack-heading">
      <div className="mb-2xl flex flex-col gap-md md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mono-label mb-sm">featured</p>
          <h2 id="stack-heading" className="font-display text-display-s lowercase text-ink">
            five projects in rotation
          </h2>
        </div>
        <Link to="/work" className="btn btn--ghost self-start md:self-auto">
          see all work
        </Link>
      </div>

      <div className="grid gap-2xl lg:grid-cols-12 lg:gap-3xl">
        <aside className="hidden lg:col-span-4 lg:block">
          <div
            className="sticky top-[calc(var(--banner-height)+var(--space-xl))] space-y-lg"
            style={{ zIndex: "var(--z-sticky)" }}
          >
            <p className="mono-label">
              {String(active + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </p>
            <h3 className="font-display text-4xl lowercase leading-[1.05] text-ink">
              {current.title}
            </h3>
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted">{current.summary}</p>
            <dl className="space-y-sm border-t border-rule pt-lg">
              <div className="flex justify-between gap-md text-sm">
                <dt className="mono-label">client</dt>
                <dd className="text-ink">{current.client}</dd>
              </div>
              <div className="flex justify-between gap-md text-sm">
                <dt className="mono-label">year</dt>
                <dd className="tabular-nums text-ink">{current.year}</dd>
              </div>
              <div className="flex justify-between gap-md text-sm">
                <dt className="mono-label">role</dt>
                <dd className="text-ink">{current.role}</dd>
              </div>
            </dl>
            <Link to="/work" className="btn btn--solid">
              view project
            </Link>
          </div>
        </aside>

        <div className="space-y-2xl lg:col-span-8">
          {PROJECTS.map((project, i) => (
            <article
              key={project.slug}
              data-index={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="group"
            >
              <figure className="overflow-hidden rounded-[var(--radius-md)] border border-rule bg-paper-2">
                <img
                  src={project.image}
                  alt=""
                  className="aspect-[16/10] w-full min-w-0 object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.02]"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </figure>
              <div className="mt-md lg:hidden">
                <p className="mono-label mb-xs">
                  {String(i + 1).padStart(2, "0")} · {project.year}
                </p>
                <h3 className="font-display text-2xl lowercase text-ink">{project.title}</h3>
                <p className="mt-sm max-w-[42ch] text-sm text-muted">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
