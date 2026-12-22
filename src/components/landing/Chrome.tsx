import { useEffect, useRef, useState, type ReactNode } from "react";

import { navItems, REPO_URL } from "@/data/landing";

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Chevron({ dir = "right" }: { dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={dir === "right" ? "M6 3l5 5-5 5" : "M10 3L5 8l5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/** Fades content in once it scrolls into view. */
export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "li";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      node.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={`rv ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Local time in the estuary (ICT, UTC+7), rendered only on the client to avoid hydration drift. */
function EstuaryClock() {
  const [now, setNow] = useState<string>("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="hdr-status" aria-label="Local time at the Hàm Luông estuary">
      <span>Hàm Luông · ICT</span>
      <b>{now}</b>
    </div>
  );
}

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="NUTRIX AI, back to top">
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 22c5-2 7-8 12-8s7 6 12 8" stroke="#f2f2f0" strokeWidth="1.6" />
        <path d="M4 27c5-2 7-6 12-6s7 4 12 6" stroke="#5fc8d8" strokeWidth="1.6" />
        <path
          d="M16 13V4m0 0c-3 1-4.5 3.5-4.5 6M16 4c3 1 4.5 3.5 4.5 6"
          stroke="#f2f2f0"
          strokeWidth="1.6"
        />
      </svg>
      <span className="logo-word">
        Nutrix<span>AI</span>
      </span>
    </a>
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      if (window.scrollY < window.innerHeight * 0.6) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = navItems.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`hdr${solid || open ? " is-solid" : ""}`}>
        <Logo />
        <nav className="nav" aria-label="Sections">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <EstuaryClock />
        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      {open && (
        <nav className="drawer" aria-label="Sections">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
              <Chevron />
            </a>
          ))}
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            Source on GitHub
            <Chevron />
          </a>
          <EstuaryClock />
        </nav>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-inner">
        <Logo />
        <nav aria-label="Footer">
          <a href="#forecast">Forecast</a>
          <a href="#record">Data record</a>
          <a href="#asia">Asia</a>
          <a href="#sources">Sources</a>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
        <small>© 2026 NUTRIX AI · Research prototype</small>
      </div>
    </footer>
  );
}
