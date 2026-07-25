import { useState, type FormEvent } from "react";
import { BRAND } from "../data/content";

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [state, setState] = useState<FormState>("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!email || !message) {
      setState("error");
      return;
    }

    setState("loading");
    window.setTimeout(() => {
      // placeholder — wire to your form endpoint
      setState("success");
      form.reset();
    }, 700);
  }

  return (
    <div className="px-gutter pb-4xl pt-28 md:pt-4xl">
      <header className="mb-3xl max-w-[40ch]">
        <p className="mono-label mb-sm">hire</p>
        <h1 className="font-display text-display lowercase text-ink">
          send nora the brief
        </h1>
        <p className="mt-lg text-base text-muted md:text-lg">
          agencies and product teams — share scope, timeline, and what success looks like.
          replies usually within a few days.
        </p>
      </header>

      <div className="grid gap-3xl lg:grid-cols-12">
        <form
          onSubmit={onSubmit}
          className="space-y-lg lg:col-span-7"
          noValidate
          aria-describedby="form-status"
        >
          <label className="block">
            <span className="mono-label mb-sm block">name</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              className="w-full min-w-0 rounded-[var(--radius-md)] border border-rule bg-paper-2 px-md py-md text-ink outline-none transition-colors duration-short ease-out placeholder:text-muted/50 focus-visible:border-accent"
              placeholder="your name"
            />
          </label>

          <label className="block">
            <span className="mono-label mb-sm block">email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full min-w-0 rounded-[var(--radius-md)] border border-rule bg-paper-2 px-md py-md text-ink outline-none transition-colors duration-short ease-out placeholder:text-muted/50 focus-visible:border-accent"
              placeholder="you@agency.com"
            />
          </label>

          <label className="block">
            <span className="mono-label mb-sm block">project note</span>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full min-w-0 resize-y rounded-[var(--radius-md)] border border-rule bg-paper-2 px-md py-md text-ink outline-none transition-colors duration-short ease-out placeholder:text-muted/50 focus-visible:border-accent"
              placeholder="scope, timeline, references…"
            />
          </label>

          <div className="flex flex-wrap items-center gap-md">
            <button
              type="submit"
              className="btn btn--solid"
              data-state={state === "idle" ? undefined : state}
              disabled={state === "loading"}
            >
              {state === "loading"
                ? "sending…"
                : state === "success"
                  ? "sent"
                  : state === "error"
                    ? "try again"
                    : "send brief"}
            </button>
            <p id="form-status" className="text-sm text-muted" role="status" aria-live="polite">
              {state === "success" && "thanks — i’ll be in touch."}
              {state === "error" && "add an email and a short note."}
            </p>
          </div>
        </form>

        <aside className="space-y-xl border-t border-rule pt-xl lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-2xl lg:pt-0">
          <div>
            <p className="mono-label mb-sm">direct</p>
            <a
              href={`mailto:${BRAND.email}`}
              className="font-display text-2xl lowercase text-accent no-underline transition-opacity duration-short ease-out hover:opacity-80"
            >
              {BRAND.email}
            </a>
          </div>
          <div>
            <p className="mono-label mb-sm">base</p>
            <p className="text-ink">{BRAND.location}</p>
          </div>
          <div>
            <p className="mono-label mb-sm">fit</p>
            <p className="max-w-[32ch] text-sm leading-relaxed text-muted">
              best for brand worlds, product interfaces, and campaign kits where the work has to survive a crowded review.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
