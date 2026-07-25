import { Link } from "react-router-dom";
import {
  CAPABILITIES,
  COLLABORATORS,
  JOURNAL,
  PROCESS,
  SERVICES,
} from "../data/content";
import { FeatureStack } from "../components/FeatureStack";
import { Hero } from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStack />

      <section
        className="border-t border-rule px-gutter py-3xl"
        aria-label="collaborators"
      >
        <p className="mono-label mb-lg">recent collaborators</p>
        <ul className="flex flex-wrap gap-x-xl gap-y-md">
          {COLLABORATORS.map((name) => (
            <li
              key={name}
              className="font-display text-xl lowercase text-muted md:text-2xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section
        className="border-t border-rule px-gutter py-4xl"
        aria-labelledby="services-heading"
      >
        <p className="mono-label mb-sm">engagements</p>
        <h2
          id="services-heading"
          className="mb-2xl max-w-[20ch] font-display text-display-s lowercase"
        >
          how teams bring me in
        </h2>
        <div className="grid gap-xl md:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.title} className="border-t border-rule pt-lg">
              <h3 className="font-display text-2xl lowercase text-ink">{s.title}</h3>
              <p className="mt-md max-w-[36ch] text-sm leading-relaxed text-muted">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-t border-rule px-gutter py-4xl"
        aria-labelledby="process-heading"
      >
        <p className="mono-label mb-sm">method</p>
        <h2
          id="process-heading"
          className="mb-2xl max-w-[16ch] font-display text-display-s lowercase"
        >
          a four-step pass
        </h2>
        <ol className="grid gap-xl sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.step} className="border-t border-rule pt-lg">
              <p className="mono-label mb-sm text-accent">{p.step}</p>
              <h3 className="font-display text-xl lowercase text-ink">{p.title}</h3>
              <p className="mt-md text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="border-t border-rule px-gutter py-4xl"
        aria-labelledby="cap-heading"
      >
        <p className="mono-label mb-sm">toolkit</p>
        <h2 id="cap-heading" className="mb-2xl font-display text-display-s lowercase">
          what i ship
        </h2>
        <ul className="grid grid-cols-2 gap-md md:grid-cols-4">
          {CAPABILITIES.map((cap) => (
            <li
              key={cap}
              className="rounded-[var(--radius-md)] border border-rule bg-paper-2 px-md py-lg text-sm lowercase text-ink"
            >
              {cap}
            </li>
          ))}
        </ul>
      </section>

      <section
        className="border-t border-rule px-gutter py-4xl"
        aria-labelledby="notes-heading"
      >
        <div className="mb-2xl flex flex-col gap-md sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-label mb-sm">studio notes</p>
            <h2 id="notes-heading" className="font-display text-display-s lowercase">
              recent writing
            </h2>
          </div>
          <Link to="/about" className="btn btn--ghost self-start">
            about nora
          </Link>
        </div>
        <ul className="divide-y divide-[var(--color-rule)] border-y border-rule">
          {JOURNAL.map((item) => (
            <li key={item.title}>
              <Link
                to="/about"
                className="group flex flex-col gap-sm py-lg no-underline transition-colors duration-short ease-out sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="font-display text-xl lowercase text-ink group-hover:text-accent md:text-2xl">
                  {item.title}
                </span>
                <span className="mono-label shrink-0">
                  {item.date} · {item.read}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-rule px-gutter py-4xl">
        <div className="flex flex-col items-start gap-xl rounded-[var(--radius-md)] border border-rule bg-paper-2 px-xl py-2xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mono-label mb-sm">availability</p>
            <h2 className="max-w-[18ch] font-display text-display-s lowercase text-ink">
              taking agency retainers this quarter
            </h2>
          </div>
          <Link to="/contact" className="btn btn--solid">
            start a brief
          </Link>
        </div>
      </section>
    </>
  );
}
