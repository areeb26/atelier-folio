import { Link } from "react-router-dom";
import {
  BRAND,
  CAPABILITIES,
  JOURNAL,
  PROCESS,
  SERVICES,
} from "../data/content";

export default function About() {
  return (
    <div className="px-gutter pb-4xl pt-28 md:pt-4xl">
      <header className="mb-3xl max-w-[48ch]">
        <p className="mono-label mb-sm">about</p>
        <h1 className="font-display text-display lowercase text-ink">
          nora veld — independent design studio
        </h1>
        <p className="mt-lg text-base leading-relaxed text-muted md:text-lg">
          based in {BRAND.location.toLowerCase()}. i build {BRAND.tagline} for agencies
          and product teams who need craft that holds under scrutiny.
        </p>
      </header>

      <section className="mb-4xl grid gap-2xl border-t border-rule pt-2xl lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-display-s lowercase">how i work</h2>
        </div>
        <div className="space-y-lg text-base leading-relaxed text-muted lg:col-span-7">
          <p>
            most briefs arrive through agencies: i join as a specialist for brand,
            product ui, or campaign motion — then leave systems your team can keep
            shipping without me in every stand-up.
          </p>
          <p>
            placeholder bio — swap in real clients, years, and the kind of work you
            want more of. until then, this page is the shape of the story.
          </p>
        </div>
      </section>

      <section className="mb-4xl border-t border-rule pt-2xl" aria-labelledby="method-heading">
        <p className="mono-label mb-sm">method</p>
        <h2 id="method-heading" className="mb-2xl font-display text-display-s lowercase">
          from brief to handoff
        </h2>
        <ol className="grid gap-xl sm:grid-cols-2">
          {PROCESS.map((p) => (
            <li key={p.step} className="rounded-[var(--radius-md)] border border-rule bg-paper-2 p-lg">
              <p className="mono-label mb-sm text-accent">{p.step}</p>
              <h3 className="font-display text-xl lowercase text-ink">{p.title}</h3>
              <p className="mt-md text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-4xl border-t border-rule pt-2xl" aria-labelledby="offer-heading">
        <p className="mono-label mb-sm">offerings</p>
        <h2 id="offer-heading" className="mb-2xl font-display text-display-s lowercase">
          what you can book
        </h2>
        <div className="grid gap-xl md:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.title} className="rounded-[var(--radius-md)] border border-rule bg-paper-2 p-lg">
              <h3 className="font-display text-xl lowercase text-ink">{s.title}</h3>
              <p className="mt-md text-sm leading-relaxed text-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-4xl border-t border-rule pt-2xl" aria-labelledby="cap-heading">
        <p className="mono-label mb-sm">capabilities</p>
        <h2 id="cap-heading" className="mb-xl font-display text-display-s lowercase">
          craft areas
        </h2>
        <ul className="flex flex-wrap gap-sm">
          {CAPABILITIES.map((cap) => (
            <li
              key={cap}
              className="rounded-[var(--radius-pill)] border border-rule px-md py-sm text-sm lowercase text-muted"
            >
              {cap}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-4xl border-t border-rule pt-2xl" aria-labelledby="notes-heading">
        <p className="mono-label mb-sm">notes</p>
        <h2 id="notes-heading" className="mb-xl font-display text-display-s lowercase">
          writing
        </h2>
        <ul className="divide-y divide-[var(--color-rule)] border-y border-rule">
          {JOURNAL.map((item) => (
            <li key={item.title} className="flex flex-col gap-sm py-lg sm:flex-row sm:justify-between">
              <span className="font-display text-xl lowercase text-ink">{item.title}</span>
              <span className="mono-label">
                {item.date} · {item.read}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/contact" className="btn btn--solid">
        work with nora
      </Link>
    </div>
  );
}
