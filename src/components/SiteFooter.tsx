import { Link } from "react-router-dom";
import { BRAND, NAV } from "../data/content";

export function SiteFooter() {
  return (
    <footer className="foot-stmt border-t border-rule px-gutter pb-2xl pt-4xl">
      <p className="max-w-[20ch] font-display text-display-s lowercase leading-[1.05] text-ink">
        make the next brief the one they{" "}
        <span className="text-accent">keep</span>.
      </p>

      <div className="mt-2xl flex flex-col gap-lg border-t border-rule pt-lg sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl lowercase text-ink">{BRAND.name}</p>
          <p className="mt-sm max-w-prose text-sm text-muted">
            {BRAND.location} · {BRAND.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-lg gap-y-sm">
          {NAV.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="mono-label text-muted no-underline transition-colors duration-short ease-out hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${BRAND.email}`}
            className="mono-label text-muted no-underline transition-colors duration-short ease-out hover:text-accent"
          >
            email
          </a>
        </div>
      </div>

      <p className="mono-label mt-xl opacity-50">© 2026 · nora veld studio</p>
    </footer>
  );
}
