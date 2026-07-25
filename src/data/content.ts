export const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_064411_9e9d7f84-9277-41f4-ab10-59172d89e6be.mp4";

export const BRAND = {
  name: "Nora Veld",
  short: "N. Veld",
  email: "hello@noraveld.studio",
  location: "Rotterdam",
  tagline: "interfaces with a pulse",
  lede: "i design digital worlds for agencies who need craft that survives the client room.",
} as const;

export const NAV = [
  { to: "/", label: "home", id: "home" },
  { to: "/work", label: "work", id: "work" },
  { to: "/about", label: "about", id: "about" },
  { to: "/contact", label: "hire", id: "contact" },
] as const;

export const ROLES = ["designer", "director", "prototyper", "partner"] as const;

export const PROJECTS = [
  {
    slug: "harbor-light",
    title: "harbor light",
    client: "tide & timber",
    year: "2026",
    role: "brand · site",
    summary:
      "a coastal hospitality brand and booking site — soft type, tide-timed motion, and a room gallery that feels like walking the pier at dusk.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=80",
  },
  {
    slug: "ledger-room",
    title: "ledger room",
    client: "folio capital",
    year: "2025",
    role: "product · ui",
    summary:
      "a calm investment dashboard for advisors — dense data, quiet chrome, and charts that read before they decorate.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80",
  },
  {
    slug: "night-circuit",
    title: "night circuit",
    client: "volt festival",
    year: "2025",
    role: "campaign · motion",
    summary:
      "a festival identity and aftermovie kit — neon typography, stage plates, and a modular edit pack for social cutdowns.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1400&q=80",
  },
  {
    slug: "paper-route",
    title: "paper route",
    client: "northbound press",
    year: "2024",
    role: "editorial · web",
    summary:
      "a digital magazine for long essays — serif measure, image essays, and a reading mode that respects attention.",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1400&q=80",
  },
  {
    slug: "kiln-studio",
    title: "kiln studio",
    client: "kiln ceramics",
    year: "2024",
    role: "shop · identity",
    summary:
      "an online atelier for hand-thrown pieces — tactile photography, glaze swatches, and a cart that feels handmade.",
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1400&q=80",
  },
] as const;

export const JOURNAL = [
  {
    title: "the case for quieter dashboards",
    date: "Apr 2, 2026",
    read: "5 min",
  },
  {
    title: "festival type that still reads at 2am",
    date: "Mar 9, 2026",
    read: "4 min",
  },
  {
    title: "prototyping with the client in the room",
    date: "Jan 22, 2026",
    read: "7 min",
  },
] as const;

export const SERVICES = [
  {
    title: "brand worlds",
    body: "name, type, colour, and motion rules that hold when three teams touch the file at once.",
  },
  {
    title: "product interfaces",
    body: "dashboards, tools, and flows built for people who live in them eight hours a day.",
  },
  {
    title: "campaign kits",
    body: "launch films, social cutdowns, and templates agencies can re-skin without losing the idea.",
  },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "listen",
    body: "a short brief call. constraints, stakeholders, and what “done” looks like.",
  },
  {
    step: "02",
    title: "frame",
    body: "mood, structure, and a prototype path before pixels get precious.",
  },
  {
    step: "03",
    title: "build",
    body: "design + motion in tight loops with your team reviewing live.",
  },
  {
    step: "04",
    title: "hand off",
    body: "documented tokens, components, and edit kits — not a orphaned figma.",
  },
] as const;

export const CAPABILITIES = [
  "identity systems",
  "product ui",
  "art direction",
  "motion design",
  "design systems",
  "web experiences",
  "campaign film",
  "prototyping",
] as const;

export const COLLABORATORS = [
  "ember & co",
  "northline",
  "atelier quay",
  "signal press",
  "volt works",
] as const;
