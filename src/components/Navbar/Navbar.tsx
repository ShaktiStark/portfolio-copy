import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

export type PillItem = {
  label: string;
  href: string; 
};

type Props = {
  items: PillItem[];
  activeHref?: string;
  ctaLabel?: string;
  ctaCount?: string;
};

const PillNavWithCTA: React.FC<Props> = ({
  items,
  activeHref: activeHrefProp,
  ctaLabel,
  ctaCount,
}) => {
  const location = useLocation();
  const pathname = location?.pathname ?? "/";
  const [activeHref, setActiveHref] = useState<string | undefined>(activeHrefProp ?? pathname);

  useEffect(() => {
    if (activeHrefProp) setActiveHref(activeHrefProp);
  }, [activeHrefProp]);

  useEffect(() => {
    if (activeHrefProp) return;

    const hasAnchors = items.some((it) => it.href && it.href.startsWith("#"));
    if (hasAnchors) {
      const sections: (Element | null)[] = items.map((it) =>
        it.href && it.href.startsWith("#") ? document.querySelector(it.href) : null
      );

      const observerOptions: IntersectionObserverInit = {
        root: null,
        rootMargin: "0px 0px -60% 0px",
        threshold: [0, 0.1, 0.4, 0.6],
      };

      let current = activeHref;

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.target) return;
          const id = `#${(entry.target as Element).id}`;
          if (entry.isIntersecting) {
            current = id;
            setActiveHref(id);
          }
        });
      }, observerOptions);

      sections.forEach((el) => {
        if (el) io.observe(el);
      });

      const visible = sections.find((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.15;
      });
      if (visible && visible.id) setActiveHref(`#${visible.id}`);

      return () => io.disconnect();
    }

    if (!hasAnchors) {
      setActiveHref(pathname);
    }
  }, [items, pathname, activeHrefProp]);

  useEffect(() => {
    if (activeHrefProp) return;
    const hasAnchors = items.some((it) => it.href && it.href.startsWith("#"));
    if (!hasAnchors) {
      setActiveHref(pathname);
    }
  }, [pathname, items, activeHrefProp]);

  // helper to resolve classNames from CSS module
  const s = (name: string) => (styles as any)[name] ?? name;

  return (
    <div className={s("pnw-container")} aria-hidden={false}>
      <nav className={s("pnw-nav")} role="navigation" aria-label="Primary">
        <div className={s("pnw-inner")}>
          <ul className={`${s("pnw-list")} ${s("desktop-only")}`} role="menubar" aria-hidden={false}>
            {items.map((it) => {
              const isActive = activeHref === it.href || (it.href === "/" && activeHref === "/");
              const isAnchor = it.href.startsWith("#");

              if (isAnchor) {
                return (
                  <li key={it.href} role="none" className={s("pnw-item")}>
                    <a
                      href={it.href}
                      className={`${s("pnw-pill")} ${isActive ? s("is-active") : ""}`}
                      role="menuitem"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setActiveHref(it.href)}
                    >
                      <span className={s("pnw-pill-label")}>{it.label}</span>
                    </a>
                  </li>
                );
              }

              // route link (react-router-dom)
              return (
                <li key={it.href} role="none" className={s("pnw-item")}>
                  <Link
                    to={it.href}
                    className={`${s("pnw-pill")} ${isActive ? s("is-active") : ""}`}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setActiveHref(it.href)}
                  >
                    <span className={s("pnw-pill-label")}>{it.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className={s("pnw-cta-wrap")} aria-hidden={false}>
            {ctaLabel ? (
              <a className={s("pnw-cta")} href="#" role="button" aria-label={ctaLabel}>
                <span className={s("pnw-cta-text")}>{ctaLabel}</span>
                {ctaCount && <span className={s("pnw-cta-count")}>★ {ctaCount}</span>}
              </a>
            ) : null}

            <button className={`${s("pnw-hamburger")} ${s("mobile-only")}`} aria-label="Open menu" type="button">
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default PillNavWithCTA;
