import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { BRAND, ROLES, VIDEO_SRC } from "../data/content";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [markOn, setMarkOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => {
      /* autoplay may be blocked — poster frame still shows */
    });
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMarkOn(true);
      return;
    }
    const t = window.setTimeout(() => setMarkOn(true), 400);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const [first, ...rest] = BRAND.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden pt-24 md:items-center md:pt-0">
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
          src={VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[var(--color-overlay)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-paper via-paper/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper/50 to-transparent" />
      </div>

      <div className="relative z-[10] w-full px-gutter pb-3xl md:pb-4xl">
        <p className="mono-label mb-lg reveal is-in" style={{ "--i": 0 } as CSSProperties}>
          studio ’26 · {BRAND.location}
        </p>

        <h1
          className="reveal is-in max-w-[12ch] font-display text-display lowercase text-ink"
          style={{ "--i": 1 } as CSSProperties}
        >
          {first}{" "}
          <span className={`verb-mark ${markOn ? "is-on" : ""}`}>{last}</span>
        </h1>

        <p
          className="reveal is-in mt-lg max-w-[38ch] text-base text-muted md:text-lg"
          style={{ "--i": 2 } as CSSProperties}
        >
          a{" "}
          <span
            key={roleIndex}
            className="inline-block animate-role-swap font-display not-italic text-ink"
          >
            {ROLES[roleIndex]}
          </span>{" "}
          in {BRAND.location.toLowerCase()} — {BRAND.lede}
        </p>

        <div
          className="reveal is-in mt-2xl flex flex-wrap gap-md"
          style={{ "--i": 3 } as CSSProperties}
        >
          <Link to="/work" className="btn btn--solid">
            view work
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            book a call
          </Link>
        </div>
      </div>
    </section>
  );
}
