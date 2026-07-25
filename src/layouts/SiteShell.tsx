import type { ReactNode } from "react";
import { SideRail } from "../components/SideRail";
import { SiteFooter } from "../components/SiteFooter";
import { MobileNav } from "../components/MobileNav";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-paper-2 focus:px-3 focus:py-2 focus:text-sm"
      >
        skip to content
      </a>
      <SideRail />
      <MobileNav />
      <div className="md:pl-rail">
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
