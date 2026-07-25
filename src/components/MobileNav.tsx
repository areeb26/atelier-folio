import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BRAND, NAV } from "../data/content";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[40] border-b border-rule bg-paper/85 px-gutter py-md backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-md">
        <NavLink to="/" className="font-display text-xl lowercase text-ink no-underline">
          {BRAND.name}
        </NavLink>
        <button
          type="button"
          className="btn btn--ghost !min-h-10 !px-md !py-sm"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "close" : "menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="mt-md flex flex-col gap-sm pb-sm" aria-label="mobile">
          {NAV.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-md px-md py-sm text-lg lowercase no-underline transition-colors duration-short ease-out ${
                  isActive ? "bg-paper-2 text-accent" : "text-ink hover:bg-paper-2"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
