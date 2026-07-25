import { NavLink, useLocation } from "react-router-dom";
import { BRAND, NAV } from "../data/content";

export function SideRail() {
  const { pathname } = useLocation();

  return (
    <nav
      className="nav-rail fixed inset-y-0 left-0 z-[40] hidden w-rail flex-col items-center justify-between border-r border-rule bg-paper/80 py-md backdrop-blur-md md:flex"
      aria-label="primary"
    >
      <NavLink
        to="/"
        className="mono-label rotate-180 text-ink no-underline transition-colors duration-short ease-out hover:text-accent"
        style={{ writingMode: "vertical-rl" }}
      >
        {BRAND.short}
      </NavLink>

      <ul className="flex flex-col items-center gap-lg">
        {NAV.map((item) => {
          const active =
            item.to === "/"
              ? pathname === "/"
              : pathname.startsWith(item.to);
          return (
            <li key={item.id}>
              <NavLink
                to={item.to}
                className="group relative flex h-3 w-3 items-center justify-center"
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                title={item.label}
              >
                <span
                  className={`block h-1.5 w-1.5 rounded-full transition-all duration-short ease-out ${
                    active
                      ? "scale-125 bg-accent"
                      : "bg-muted/50 group-hover:bg-ink"
                  }`}
                />
              </NavLink>
            </li>
          );
        })}
      </ul>

      <span
        className="mono-label rotate-180 opacity-60"
        style={{ writingMode: "vertical-rl" }}
      >
        ’26
      </span>
    </nav>
  );
}
